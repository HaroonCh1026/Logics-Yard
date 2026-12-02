import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { CareersContent } from "@/types/careers";

export function PeopleFirst({ content }: { content: CareersContent["people"] }) {
    return (
        <Section id="people-first">
            <Reveal className="mx-auto max-w-3xl">
                <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {content.eyebrow}
                </span>

                <div className="mt-8 space-y-5">
                    {content.paragraphs.map((paragraph, index) => (
                        <p
                            key={index}
                            className="text-lg leading-9 text-slate-200 sm:text-xl sm:leading-10"
                        >
                            {paragraph}
                        </p>
                    ))}
                </div>
            </Reveal>
        </Section>
    );
}