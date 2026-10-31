/**
 * Background worker (SPEC-3 §5): processes the jobs table — base expansion, content generation, book ingestion,
 * course pre-generation. Run: `pnpm worker` (several instances may run in parallel).
 */
import '../src/lib/jobs/handlers';
import { processDue, requeueStale } from '../src/lib/jobs/queue';

const IDLE_MS = Number(process.env.WORKER_IDLE_MS ?? 2000);
let stopping = false;
process.on('SIGTERM', () => (stopping = true));
process.on('SIGINT', () => (stopping = true));

async function main() {
  console.log('[worker] started');
  let lastStaleCheck = 0;
  while (!stopping) {
    if (Date.now() - lastStaleCheck > 60_000) {
      await requeueStale();
      lastStaleCheck = Date.now();
    }
    const n = await processDue(5);
    if (n > 0) console.log(`[worker] processed ${n} job(s)`);
    else await new Promise((r) => setTimeout(r, IDLE_MS));
  }
  console.log('[worker] stopped');
  process.exit(0);
}

void main();
