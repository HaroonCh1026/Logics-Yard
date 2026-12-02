import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutContent } from "@/types/about";

export function BetterTogether({ content }: { content: AboutContent["together"] }) {
    return (
        <Section id="better-together">
            <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <Reveal>
                    <h2 className="section-heading">{content.title}</h2>

                    <div className="mt-6 space-y-5">
                        {content.paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className="max-w-md text-sm leading-7 text-[var(--muted)]"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </div>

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
                            height={660}
                            loading="lazy"
                            className="aspect-[3/2] w-full object-cover"
                        />
                    </div>
                </Reveal>
            </div>
        </Section>
    );
}