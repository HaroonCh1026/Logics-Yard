import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudyFull, WorkContent } from "@/types/work";

interface CaseOverviewProps {
    study: CaseStudyFull;
    content: WorkContent["detail"];
}

export function CaseOverview({ study, content }: CaseOverviewProps) {
    const labels = content.factLabels;

    const facts: { label: string; value: string }[] = [
        { label: labels.client, value: study.client },
        { label: labels.industry, value: study.industry },
        { label: labels.year, value: study.year },
        { label: labels.duration, value: study.duration },
    ];

    return (
        <Section id="overview">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
                <div className="space-y-14">
                    <Reveal>
                        <h2 className="text-2xl font-semibold tracking-tight text-white">
                            {content.challengeTitle}
                        </h2>
                        <div className="mt-5 space-y-4">
                            {study.challenge.map((paragraph, index) => (
                                <p key={index} className="text-base leading-8 text-[var(--muted)]">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </Reveal>

                    <Reveal>
                        <h2 className="text-2xl font-semibold tracking-tight text-white">
                            {content.solutionTitle}
                        </h2>
                        <div className="mt-5 space-y-4">
                            {study.solution.map((paragraph, index) => (
                                <p key={index} className="text-base leading-8 text-[var(--muted)]">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </Reveal>
                </div>

                <aside className="lg:sticky lg:top-28">
                    <div className="surface-card !transform-none p-6">
                        <h2 className="text-sm font-semibold text-white">{content.factsTitle}</h2>

                        <dl className="mt-5 space-y-4">
                            {facts.map((fact) => (
                                <div key={fact.label}>
                                    <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                                        {fact.label}
                                    </dt>
                                    <dd className="mt-1 text-sm text-slate-200">{fact.value}</dd>
                                </div>
                            ))}

                            <div>
                                <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                                    {labels.services}
                                </dt>
                                <dd className="mt-2 flex flex-wrap gap-2">
                                    {study.services.map((service) => (
                                        <span
                                            key={service}
                                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
                                        >
                                            {service}
                                        </span>
                                    ))}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                                    {labels.technologies}
                                </dt>
                                <dd className="mt-2 flex flex-wrap gap-2">
                                    {study.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-xs text-blue-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-6 border-t border-white/[0.08] pt-6">
                            <Button href="/contact" className="w-full">
                                {content.ctaLabel}
                            </Button>
                        </div>
                    </div>
                </aside>
            </div>
        </Section>
    );
}