import { Briefcase, Clock, Layers, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { CareerDetailContent, JobDetail } from "@/types/career-detail";

interface JobBodyProps {
    job: JobDetail;
    content: CareerDetailContent;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
    return (
        <Reveal>
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {title}
            </h2>
            <div className="mt-5">{children}</div>
        </Reveal>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="space-y-3">
            {items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300">
                    <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue-400"
                    />
                    {item}
                </li>
            ))}
        </ul>
    );
}

export function JobBody({ job, content }: JobBodyProps) {
    const facts = [
        { label: "Department", value: job.department, Icon: Layers },
        { label: "Location", value: job.location, Icon: MapPin },
        { label: "Employment", value: job.type, Icon: Briefcase },
        { label: "Posted", value: job.postedAt, Icon: Clock },
    ];

    return (
        <Section id="details">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
                {/* Main content */}
                <div className="space-y-14">
                    <Block title={content.sections.about}>
                        <div className="space-y-4">
                            {job.about.map((paragraph, index) => (
                                <p key={index} className="text-base leading-8 text-[var(--muted)]">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </Block>

                    <Block title={content.sections.responsibilities}>
                        <BulletList items={job.responsibilities} />
                    </Block>

                    <Block title={content.sections.requirements}>
                        <BulletList items={job.requirements} />
                    </Block>

                    {job.niceToHave.length > 0 && (
                        <Block title={content.sections.niceToHave}>
                            <BulletList items={job.niceToHave} />
                        </Block>
                    )}

                    {job.techStack.length > 0 && (
                        <Block title={content.sections.techStack}>
                            <ul className="flex flex-wrap gap-2">
                                {job.techStack.map((tech) => (
                                    <li
                                        key={tech}
                                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                                    >
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </Block>
                    )}
                </div>

                {/* Sticky summary */}
                <aside className="lg:sticky lg:top-28">
                    <div className="surface-card !transform-none p-6">
                        <h2 className="text-sm font-semibold text-white">
                            {content.overviewTitle}
                        </h2>

                        <dl className="mt-5 space-y-4">
                            {facts.map(({ label, value, Icon }) => (
                                <div key={label} className="flex items-start gap-3">
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-300">
                                        <Icon aria-hidden="true" className="size-4" />
                                    </span>
                                    <div>
                                        <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
                                            {label}
                                        </dt>
                                        <dd className="mt-0.5 text-sm text-slate-200">{value}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-6 border-t border-white/[0.08] pt-6">
                            <Button href="#apply" className="w-full">
                                {content.applyLabel}
                            </Button>
                        </div>
                    </div>
                </aside>
            </div>
        </Section>
    );
}