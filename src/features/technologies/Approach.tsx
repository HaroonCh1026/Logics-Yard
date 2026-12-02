import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechnologiesContent } from "@/types/technologies";

export function Approach({ content }: { content: TechnologiesContent["approach"] }) {
    return (
        <Section id="approach" className="border-y border-white/[0.06] bg-white/[0.015]">
            <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div className="lg:sticky lg:top-32">
                    <Reveal>
                        <SectionHeading
                            eyebrow={content.eyebrow}
                            title={content.title}
                            description={content.description}
                        />
                    </Reveal>
                </div>

                <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {content.items.map((item, index) => (
                        <li key={item.title}>
                            <Reveal delay={index * 0.06}>
                                <div className="flex gap-6 py-8">
                                    <span className="text-3xl font-semibold leading-none tracking-tight text-blue-400/80">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 max-w-md text-sm leading-7 text-[var(--muted)]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </Section>
    );
}