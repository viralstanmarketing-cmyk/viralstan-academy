import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, type FaqItem } from "@/lib/seo";

/** Question-based accordion (server-rendered, no JS) with FAQPage JSON-LD. */
export function FaqSection({
  id,
  eyebrow = "FAQ",
  title,
  items,
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  items: FaqItem[];
}) {
  return (
    <section aria-labelledby={id} className="px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd data={faqSchema(items)} />
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8b5cf6]">{eyebrow}</p>
          <h2 id={id} className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="mt-8 space-y-3">
          {items.map((f) => (
            <details
              key={f.question}
              className="group rounded-2xl border border-[#D8E0FB] bg-white p-5 shadow-xs open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0F172A] [&::-webkit-details-marker]:hidden">
                <h3 className="min-w-0 flex-1 text-left text-base font-bold">{f.question}</h3>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#2546F0] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 break-words text-sm leading-relaxed text-[#475569]">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
