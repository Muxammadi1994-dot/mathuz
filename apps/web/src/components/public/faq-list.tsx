import { headers } from 'next/headers';

/** Questions and answers of an open page, also as FAQPage data for search engines. */
export async function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <div className="space-y-2">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-xl border border-border bg-card p-4"
          data-testid="faq-item"
        >
          <summary className="flex cursor-pointer list-none items-center gap-2 font-medium">
            <span className="flex-1">{f.q}</span>
            <span className="text-muted-foreground transition-transform group-open:rotate-90">
              ›
            </span>
          </summary>
          <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
      <script
        nonce={nonce}
        type="application/ld+json"
        // the text is our own; '<' is escaped so it cannot close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
