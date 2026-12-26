import { recordError } from '../errors';
import { estimateTokens, type AiUsage, type StreamEvent } from '@mathuz/ai';

/**
 * Helpers for streaming responses from route handlers. When the client goes away (the body stream is cancelled
 * or the request `signal` aborts) the generator is closed with `return()`, which runs its `finally` blocks and
 * stops the upstream AI request.
 */
function closeOnAbort(gen: AsyncGenerator<unknown>, signal?: AbortSignal) {
  const close = () => void gen.return(undefined).catch(() => {});
  if (signal?.aborted) close();
  else signal?.addEventListener('abort', close, { once: true });
  return close;
}

export function ndjsonStream(gen: AsyncGenerator<unknown>, signal?: AbortSignal): Response {
  const enc = new TextEncoder();
  let gone = false;
  const abort = closeOnAbort(gen, signal);
  const close = () => {
    gone = true; // the reader left: nothing more to send and nothing to report
    abort();
  };
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { value, done } = await gen.next();
        if (gone) return;
        if (done) controller.close();
        else controller.enqueue(enc.encode(JSON.stringify(value) + '\n'));
      } catch (e) {
        if (gone || signal?.aborted) return;
        await recordError({ source: 'server', error: e, path: 'ai stream' });
        controller.enqueue(
          enc.encode(
            JSON.stringify({ type: 'error', message: e instanceof Error ? e.message : 'error' }) +
              '\n',
          ),
        );
        controller.close();
      }
    },
    cancel: close,
  });
  return new Response(body, {
    headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export function textStream(gen: AsyncGenerator<string>, signal?: AbortSignal): Response {
  const enc = new TextEncoder();
  let gone = false;
  const abort = closeOnAbort(gen, signal);
  const close = () => {
    gone = true; // the reader left: nothing more to send and nothing to report
    abort();
  };
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { value, done } = await gen.next();
        if (gone) return;
        if (done) controller.close();
        else controller.enqueue(enc.encode(value));
      } catch (e) {
        if (gone || signal?.aborted) return;
        // the response has already started, so Next.js does not report this one
        await recordError({ source: 'server', error: e, path: 'ai stream' });
        throw e;
      }
    },
    cancel: close,
  });
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}

/**
 * Yields the text of an AI stream and reports its usage exactly once — also when the consumer stops early
 * (client disconnected) or the stream fails. Then the last running usage the provider reported is used, with at
 * least as many output tokens as the text streamed so far.
 */
export async function* meteredText(
  events: AsyncIterable<StreamEvent>,
  onUsage: (u: AiUsage) => Promise<unknown>,
): AsyncGenerator<string> {
  let running: AiUsage | null = null;
  let final: AiUsage | null = null;
  let text = '';
  try {
    for await (const ev of events) {
      if (ev.type === 'text') {
        text += ev.text;
        yield ev.text;
      } else if (ev.type === 'usage') running = ev.usage;
      else final = ev.usage;
    }
  } finally {
    const u =
      final ??
      (running
        ? { ...running, outputTokens: Math.max(running.outputTokens, estimateTokens(text)) }
        : null);
    if (u) await onUsage(u).catch((e: unknown) => console.error('[ai] could not record usage', e));
  }
}
