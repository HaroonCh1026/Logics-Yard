import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { CareersContent } from "@/types/careers";

export function GrowSection({ content }: { content: CareersContent["grow"] }) {
    return (
        <Section id="grow" className="border-t border-white/[0.06]">
            <Reveal>
                <h2 className="section-heading">{content.title}</h2>
            </Reveal>

            <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-14">
                {content.columns.map((text, index) => (
                    <Reveal key={index} delay={index * 0.08}>
                        <p className="text-base leading-8 text-[var(--muted)]">{text}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}