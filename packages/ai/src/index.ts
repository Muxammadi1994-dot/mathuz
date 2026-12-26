export * from './config';
export * from './types';
export * from './redact';
export * from './provider';
export { MockProvider } from './mock-provider';
export { AiRefusalError, sanitizeSchema } from './claude-provider';
export * from './features/content';
export * from './features/tutor';
export * from './pricing';
export * from './features/whiteboard';
export * from './features/live';
export * from './features/stage';
export * from './features/books';
export * from './features/kb';
export * from './features/book-problems';
export * from './features/remedial';
export * from './features/proof';
export * from './features/lesson-engine';
// the golden lessons (16 MB of lesson files) are NOT re-exported here: client components import this package,
// and bundling the reserve into every browser build exhausted the server's memory. Server code imports
// them from '@mathuz/ai/golden'.
