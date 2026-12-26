/**
 * Background worker (SPEC-3 §5): processes the jobs table — base expansion, content generation, book ingestion,
 * course pre-generation. Run: `pnpm worker` (several instances may run in parallel).
 */
import { writeFileSync } from 'node:fs';
import { hostname } from 'node:os';
import '../src/lib/jobs/handlers';
import {
  WORKER_HEARTBEAT_MS,
  cleanupDoneJobs,
  processDue,
  requeueStale,
  writeWorkerHeartbeat,
} from '../src/lib/jobs/queue';
import { botConfigured } from '../src/lib/telegram/api';
import { runBot } from '../src/lib/telegram/bot';
import { runNotifications } from '../src/lib/telegram/notify';
import { cleanupErrors, recordError } from '../src/lib/errors';
import { calibrateDifficulty } from '../src/lib/services/calibration';

const IDLE_MS = Number(process.env.WORKER_IDLE_MS ?? 2000);
/** touched with every heartbeat — the Docker healthcheck reads its age */
const HEARTBEAT_FILE = process.env.WORKER_HEARTBEAT_FILE ?? '/tmp/worker-heartbeat';
let stopping = false;
process.on('SIGTERM', () => (stopping = true));
process.on('SIGINT', () => (stopping = true));

/** Runs on a timer, so a long job (book OCR) does not make the worker look dead. */
function heartbeat() {
  try {
    writeFileSync(HEARTBEAT_FILE, new Date().toISOString());
  } catch {
    // read-only /tmp: only the database heartbeat is used
  }
  writeWorkerHeartbeat({ host: hostname(), pid: process.pid }).catch((e) =>
    console.error('[worker] heartbeat failed:', e instanceof Error ? e.message : e),
  );
}

/** One failing housekeeping query must not stop the worker. */
async function safely<T>(name: string, fn: () => Promise<T>): Promise<T | undefined> {
  try {
    return await fn();
  } catch (e) {
    console.error(`[worker] ${name} failed:`, e instanceof Error ? e.message : e);
    await recordError({ source: 'worker', error: e, path: name });
  }
}

async function main() {
  console.log('[worker] started');
  heartbeat();
  setInterval(heartbeat, WORKER_HEARTBEAT_MS).unref();
  let lastStaleCheck = 0;
  let lastCleanup = 0;
  let lastNotify = 0;
  let lastCalibration = 0;
  // the students'/parents' Telegram bot: long polling next to the job loop (only one worker should run it)
  const bot = botConfigured() && process.env.WORKER_TELEGRAM !== 'off';
  if (bot) {
    console.log('[worker] telegram bot on');
    void runBot(() => stopping);
  }
  while (!stopping) {
    if (Date.now() - lastStaleCheck > 60_000) {
      lastStaleCheck = Date.now();
      const r = await safely('requeueStale', () => requeueStale());
      if (r && (r.requeued || r.failed)) {
        console.log(
          `[worker] stale jobs: ${r.requeued} re-queued, ${r.failed} failed (attempts used up)`,
        );
      }
    }
    if (Date.now() - lastCleanup > 3_600_000) {
      lastCleanup = Date.now();
      const n = await safely('cleanupDoneJobs', () => cleanupDoneJobs(30));
      if (n) console.log(`[worker] deleted ${n} done job(s) older than 30 days`);
      await safely('cleanupErrors', () => cleanupErrors());
    }
    if (bot && Date.now() - lastNotify > 5 * 60_000) {
      lastNotify = Date.now();
      const r = await safely('telegram notifications', () => runNotifications());
      if (r && (r.reminders || r.homework || r.weekly))
        console.log(
          `[worker] telegram: ${r.reminders} reminders, ${r.homework} homework, ${r.weekly} weekly`,
        );
    }
    if (Date.now() - lastCalibration > 6 * 3_600_000) {
      lastCalibration = Date.now();
      const r = await safely('difficulty calibration', () => calibrateDifficulty());
      if (r?.changed) console.log(`[worker] difficulty re-calibrated for ${r.changed} question(s)`);
    }
    const n = await processDue(5);
    if (n > 0) console.log(`[worker] processed ${n} job(s)`);
    else await new Promise((r) => setTimeout(r, IDLE_MS));
  }
  console.log('[worker] stopped');
  process.exit(0);
}

void main();
