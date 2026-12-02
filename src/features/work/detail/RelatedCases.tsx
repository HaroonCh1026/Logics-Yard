import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseSummary, WorkContent } from "@/types/work";
import { CaseCard } from "../CaseCard";

interface RelatedCasesProps {
    items: CaseSummary[];
    content: WorkContent;
}

export function RelatedCases({ items, content }: RelatedCasesProps) {
    if (items.length === 0) return null;

    return (
        <Section id="related" className="border-t border-white/[0.06]">
            <Reveal>
                <h2 className="section-heading">{content.detail.relatedTitle}</h2>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((study, index) => (
                    <Reveal key={study.id} delay={(index % 3) * 0.07} className="h-full">
                        <CaseCard study={study} readLabel={content.list.readLabel} />
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}