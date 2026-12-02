import { Plus } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ContactContent } from "@/types/contact";

export function ContactFaq({ content }: { content: ContactContent["faq"] }) {
    // Structured data for search engines. "<" is escaped so content cannot break out of the script tag.
    const jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
    }).replace(/</g, "\\u003c");

    return (
        <Section id="faq">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLd }}
            />

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <Reveal>
                    <SectionHeading
                        eyebrow={content.eyebrow}
                        title={content.title}
                        description={content.description}
                    />
                </Reveal>

                {/* Native <details>: keyboard accessible and works without JavaScript */}
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {content.items.map((item, index) => (
                        <Reveal key={item.id} delay={index * 0.05}>
                            <details className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-medium text-white transition-colors hover:text-blue-300 [&::-webkit-details-marker]:hidden">
                                    {item.question}
                                    <span
                                        aria-hidden="true"
                                        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 group-open:rotate-45 group-open:border-blue-400/50 group-open:text-blue-300"
                                    >
                                        <Plus className="size-4" />
                                    </span>
                                </summary>
                                <p className="mt-4 max-w-xl pr-12 text-sm leading-7 text-[var(--muted)]">
                                    {item.answer}
                                </p>
                            </details>
                        </Reveal>
                    ))}
                </div>
            </div>
        </Section>
    );
}