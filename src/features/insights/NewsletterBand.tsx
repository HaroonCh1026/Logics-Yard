import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { NewsletterForm } from "@/components/navigation/NewsletterForm";
import type { NewsletterCopy } from "@/types/insights";

export function NewsletterBand({ content }: { content: NewsletterCopy }) {
    return (
        <Section id="newsletter" className="border-t border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <div className="grid items-center gap-10 rounded-3xl border border-white/[0.08] bg-linear-to-br from-blue-600/15 via-white/[0.02] to-transparent p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <span className="section-eyebrow">{content.eyebrow}</span>
                        <h2 className="section-heading !text-3xl sm:!text-4xl">{content.title}</h2>
                        <p className="section-description">{content.description}</p>
                    </div>

                    <div>
                        <NewsletterForm
                            placeholder={content.placeholder}
                            consent={content.consent}
                            submitLabel={content.submitLabel}
                        />
                    </div>
                </div>
            </Reveal>
        </Section>
    );
}