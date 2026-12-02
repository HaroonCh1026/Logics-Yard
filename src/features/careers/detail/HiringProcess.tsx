import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CareerDetailContent } from "@/types/career-detail";

export function HiringProcess({ content }: { content: CareerDetailContent["process"] }) {
    return (
        <Section id="process" className="border-y border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <SectionHeading eyebrow={content.eyebrow} title={content.title} />
            </Reveal>

            <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {content.steps.map((step, index) => (
                    <li key={step.title}>
                        <Reveal delay={index * 0.08} className="h-full">
                            <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                                <span className="flex size-10 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-sm font-semibold text-blue-300">
                                    {index + 1}
                                </span>
                                <h3 className="mt-5 text-base font-semibold text-white">
                                    {step.title}
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                                    {step.description}
                                </p>
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </Section>
    );
}