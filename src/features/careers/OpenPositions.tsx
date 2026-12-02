import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CareersContent } from "@/types/careers";

export function OpenPositions({ content }: { content: CareersContent["positions"] }) {
    return (
        <Section id="positions">
            <Reveal>
                <SectionHeading
                    eyebrow={content.eyebrow}
                    title={content.title}
                    description={content.description}
                />
            </Reveal>

            {content.items.length === 0 ? (
                <p className="mt-12 text-sm text-[var(--muted)]">{content.emptyMessage}</p>
            ) : (
                <ul className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {content.items.map((job, index) => (
                        <li key={job.id}>
                            <Reveal delay={index * 0.06}>
                                <Link
                                    href={job.href}
                                    className="group flex flex-col gap-4 py-6 transition-colors sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div>
                                        <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-blue-300">
                                            {job.title}
                                        </h3>
                                        <ul className="mt-3 flex flex-wrap gap-2">
                                            {[job.department, job.location, job.type].map((tag) => (
                                                <li
                                                    key={tag}
                                                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400"
                                                >
                                                    {tag}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors group-hover:text-blue-300">
                                        View role
                                        <Icon
                                            name="ArrowUpRight"
                                            className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    </span>
                                </Link>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    );
}