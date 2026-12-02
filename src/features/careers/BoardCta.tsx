import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { CareersContent } from "@/types/careers";

export function BoardCta({ content }: { content: CareersContent["board"] }) {
    return (
        <Section id="board" className="border-t border-white/[0.06] bg-white/[0.015]">
            <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <Reveal>
                    <h2 className="section-heading">{content.title}</h2>
                    <p className="section-description">{content.description}</p>
                    <div className="mt-8">
                        <Button href={content.cta.href}>{content.cta.label}</Button>
                    </div>
                </Reveal>

                <Reveal delay={0.08}>
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.image.url}
                            alt={content.image.alt}
                            width={1000}
                            height={640}
                            loading="lazy"
                            className="aspect-[3/2] w-full object-cover"
                        />
                    </div>
                </Reveal>
            </div>
        </Section>
    );
}