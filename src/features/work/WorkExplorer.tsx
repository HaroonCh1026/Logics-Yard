"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { CaseSummary, WorkContent } from "@/types/work";
import { CaseCard } from "./CaseCard";
import { toneClasses } from "./tones";

interface WorkExplorerProps {
    cases: CaseSummary[];
    industries: string[];
    labels: WorkContent["list"];
}

export function WorkExplorer({ cases, industries, labels }: WorkExplorerProps) {
    const [industry, setIndustry] = useState<string | null>(null);

    const filtered = useMemo(
        () => (industry ? cases.filter((item) => item.industry === industry) : cases),
        [cases, industry],
    );

    // The featured layout only shows on the unfiltered view.
    const featured = industry ? undefined : (cases.find((item) => item.featured) ?? cases[0]);
    const rest = featured ? filtered.filter((item) => item.id !== featured.id) : filtered;

    return (
        <Section id="case-studies" className="border-t border-white/[0.06]">
            <div role="group" aria-label="Industries" className="flex flex-wrap gap-2">
                {[null, ...industries].map((item) => {
                    const active = item === industry;

                    return (
                        <button
                            key={item ?? "all"}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setIndustry(item)}
                            className={cn(
                                "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                                active
                                    ? "border-blue-400/60 bg-blue-500/15 text-blue-300"
                                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white",
                            )}
                        >
                            {item ?? labels.allLabel}
                        </button>
                    );
                })}
            </div>

            {featured && (
                <Reveal className="mt-10">
                    <article className="surface-card group grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
                        <Link
                            href={`/work/${featured.id}`}
                            tabIndex={-1}
                            aria-hidden="true"
                            className={`${toneClasses[featured.tone]} flex flex-col justify-between border-b border-white/[0.07] p-8 sm:p-10 lg:border-b-0 lg:border-r`}
                        >
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                                {featured.industry}
                            </p>
                            <div className="mt-16">
                                <p className="text-gradient text-6xl font-semibold tracking-tight sm:text-7xl">
                                    {featured.metric.value}
                                </p>
                                <p className="mt-3 text-sm text-slate-300">
                                    {featured.metric.label}
                                </p>
                            </div>
                        </Link>

                        <div className="flex flex-col justify-center p-7 sm:p-10">
                            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                                <span className="text-blue-400">{labels.featuredLabel}</span>
                                <span aria-hidden="true" className="h-3 w-px bg-white/20" />
                                <span className="text-slate-400">{featured.client}</span>
                            </p>

                            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                                <Link
                                    href={`/work/${featured.id}`}
                                    className="transition-colors hover:text-blue-300"
                                >
                                    {featured.title}
                                </Link>
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                                {featured.summary}
                            </p>

                            <ul className="mt-6 flex flex-wrap gap-2">
                                {featured.services.map((service) => (
                                    <li
                                        key={service}
                                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400"
                                    >
                                        {service}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href={`/work/${featured.id}`}
                                className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                            >
                                {labels.readLabel}
                                <Icon name="ArrowUpRight" className="size-4" />
                            </Link>
                        </div>
                    </article>
                </Reveal>
            )}

            {rest.length > 0 && (
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((study, index) => (
                        <Reveal key={study.id} delay={(index % 3) * 0.07} className="h-full">
                            <CaseCard study={study} readLabel={labels.readLabel} />
                        </Reveal>
                    ))}
                </div>
            )}

            <p
                role="status"
                aria-live="polite"
                className={cn(
                    "mt-12 text-center text-sm text-[var(--muted)]",
                    filtered.length > 0 && "sr-only",
                )}
            >
                {filtered.length === 0 ? labels.emptyMessage : `${filtered.length} case studies`}
            </p>
        </Section>
    );
}