import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CareersContent } from "@/types/careers";

export function Benefits({ content }: { content: CareersContent["benefits"] }) {
    return (
        <Section id="benefits" className="border-y border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <SectionHeading eyebrow={content.eyebrow} title={content.title} />
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {content.items.map((item, index) => (
                    <Reveal key={item.id} delay={(index % 4) * 0.07} className="h-full">
                        <article className="surface-card h-full p-7">
                            <span className="text-xs font-semibold tracking-[0.16em] text-blue-400">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <h3 className="mt-5 text-lg font-semibold leading-snug text-white">
                                {item.title}
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                {item.description}
                            </p>
                        </article>
                    </Reveal>
                ))}
            </div>

            <div className="mt-12 text-center">
                <Button href={content.cta.href}>{content.cta.label}</Button>
            </div>
        </Section>
    );
}