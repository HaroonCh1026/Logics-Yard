import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechnologiesContent } from "@/types/technologies";

export function Expertise({ content }: { content: TechnologiesContent["expertise"] }) {
    return (
        <Section id="expertise">
            <Reveal>
                <SectionHeading
                    eyebrow={content.eyebrow}
                    title={content.title}
                    description={content.description}
                />
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {content.items.map((area, index) => (
                    <Reveal key={area.id} delay={(index % 3) * 0.08} className="h-full">
                        <article className="surface-card group flex h-full flex-col p-7">
                            <span className="flex size-12 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-colors group-hover:bg-blue-500/20">
                                <Icon name={area.icon} className="size-6" />
                            </span>

                            <h3 className="mt-6 text-lg font-semibold text-white">{area.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                {area.description}
                            </p>

                            <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-5">
                                {area.points.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-center gap-3 text-sm text-slate-300"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="size-1.5 shrink-0 rounded-full bg-blue-400"
                                        />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}