import type { Faq as FaqItem } from "@/content/services";
import { JsonLd } from "./JsonLd";

export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  return (
    <section aria-labelledby="faq-heading" className="py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <h2 id="faq-heading" className="text-2xl font-bold text-brand-900 md:text-3xl">
        {title}
      </h2>
      <div className="mt-6 divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white">
        {items.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-brand-900">
              {f.q}
              <span aria-hidden className="text-xl text-brand-600 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-brand-800/90">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
