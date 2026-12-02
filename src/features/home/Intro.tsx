import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeContent } from "@/types/home";

export function Intro({ content }: { content: HomeContent["intro"] }) {
    return (
        <Section id="why-us">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <Reveal>
                    <SectionHeading
                        eyebrow={content.eyebrow}
                        title={content.title}
                        description={content.description}
                    />
                    <div className="mt-8">
                        <Button href={content.cta.href} variant="secondary">
                            {content.cta.label}
                        </Button>
                    </div>
                </Reveal>

                <div className="grid gap-4 sm:grid-cols-2">
                    {content.benefits.map((benefit, index) => (
                        <Reveal key={benefit.title} delay={index * 0.08} className="h-full">
                            <article className="surface-card h-full p-6">
                                <span className="flex size-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                                    <Icon name={benefit.icon} className="size-5" />
                                </span>
                                <h3 className="mt-5 text-base font-semibold text-white">
                                    {benefit.title}
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                                    {benefit.description}
                                </p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </Section>
    );
}