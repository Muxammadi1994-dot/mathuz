import type { Instrumentation } from 'next';

/** Every error a page, an action or an API route throws on the server goes to /admin/errors. */
export const onRequestError: Instrumentation.onRequestError = async (error, request) => {
  // written this way round so that the edge build (middleware) drops the import: it has no database or node:crypto
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { recordError } = await import('./lib/errors');
    await recordError({ source: 'server', error, path: request.path });
  }
};
