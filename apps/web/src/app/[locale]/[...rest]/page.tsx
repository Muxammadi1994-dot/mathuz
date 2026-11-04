import { notFound } from 'next/navigation';

/** Any unknown address inside a language shows that language's 404 page (not the default English one). */
export default function CatchAll() {
  notFound();
}
