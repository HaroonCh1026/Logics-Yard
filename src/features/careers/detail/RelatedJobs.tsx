import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { JobPreview } from "@/types/careers";

interface RelatedJobsProps {
    title: string;
    items: JobPreview[];
}

export function RelatedJobs({ title, items }: RelatedJobsProps) {
    if (items.length === 0) return null;

    return (
        <Section id="related" className="border-t border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <h2 className="section-heading">{title}</h2>
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
                {items.map((job, index) => (
                    <Reveal key={job.id} delay={index * 0.08} className="h-full">
                        <Link
                            href={job.href}
                            className="surface-card group flex h-full flex-col p-6"
                        >
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
                                {job.department}
                            </span>
                            <h3 className="mt-3 flex-1 text-lg font-semibold text-white transition-colors group-hover:text-blue-300">
                                {job.title}
                            </h3>
                            <p className="mt-3 text-xs text-slate-500">
                                {job.location} · {job.type}
                            </p>
                            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400">
                                View role
                                <Icon
                                    name="ArrowUpRight"
                                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </span>
                        </Link>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}