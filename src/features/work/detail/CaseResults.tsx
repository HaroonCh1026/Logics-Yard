import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseMetric, WorkContent } from "@/types/work";

interface CaseResultsProps {
    results: CaseMetric[];
    content: WorkContent["detail"];
}

export function CaseResults({ results, content }: CaseResultsProps) {
    return (
        <Section id="results" className="border-y border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <span className="section-eyebrow">{content.resultsEyebrow}</span>
                <h2 className="section-heading">{content.resultsTitle}</h2>
            </Reveal>

            <dl className="mt-14 grid gap-5 sm:grid-cols-3">
                {results.map((result, index) => (
                    <Reveal key={result.label} delay={index * 0.08} className="h-full">
                        <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8">
                            <dd className="text-gradient text-5xl font-semibold tracking-tight">
                                {result.value}
                            </dd>
                            <dt className="mt-3 text-sm text-slate-300">{result.label}</dt>
                        </div>
                    </Reveal>
                ))}
            </dl>
        </Section>
    );
}