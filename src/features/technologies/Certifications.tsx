import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechnologiesContent } from "@/types/technologies";

export function Certifications({
    content,
}: {
    content: TechnologiesContent["certifications"];
}) {
    return (
        <Section id="certifications">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow={content.eyebrow}
                    title={content.title}
                    description={content.description}
                />
            </Reveal>

            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {content.items.map((item, index) => (
                    <li key={item.id}>
                        <Reveal delay={index * 0.07} className="h-full">
                            <div className="flex h-full flex-col items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 text-center">
                                <span className="flex size-14 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-blue-300">
                                    <Icon name="ShieldCheck" className="size-6" />
                                </span>
                                <p className="mt-5 text-sm font-semibold text-white">{item.name}</p>
                                <p className="mt-1 text-xs text-slate-500">{item.issuer}</p>
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </Section>
    );
}