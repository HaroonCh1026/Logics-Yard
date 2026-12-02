import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { CaseStudyFull, WorkContent } from "@/types/work";
import { toneClasses } from "../tones";

interface CaseHeroProps {
    study: CaseStudyFull;
    backLabel: WorkContent["detail"]["backLabel"];
}

export function CaseHero({ study, backLabel }: CaseHeroProps) {
    return (
        <section className="relative isolate overflow-hidden border-b border-white/[0.06]">
            <div className="grid-overlay absolute inset-0 -z-10" />
            <div className="hero-glow absolute left-0 top-[-180px] -z-10 h-[460px] w-[820px] max-w-full" />

            <div className="container-shell py-16 sm:py-20 lg:py-24">
                <Link
                    href="/work"
                    className="hero-enter inline-flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-blue-300"
                >
                    <ArrowLeft aria-hidden="true" className="size-3.5" />
                    {backLabel}
                </Link>

                <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                    <div>
                        <span className="hero-enter hero-enter-delay-1 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                            {study.industry}
                        </span>

                        <h1 className="hero-enter hero-enter-delay-1 mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                            <span className="text-gradient">{study.title}</span>
                        </h1>

                        <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                            {study.summary}
                        </p>

                        <ul className="hero-enter hero-enter-delay-3 mt-6 flex flex-wrap gap-2">
                            {study.services.map((service) => (
                                <li
                                    key={service}
                                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                                >
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div
                        className={`${toneClasses[study.tone]} hero-enter hero-enter-delay-2 rounded-2xl border border-white/[0.08] p-8 sm:p-10`}
                    >
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                            {study.client}
                        </p>
                        <p className="text-gradient mt-10 text-6xl font-semibold tracking-tight sm:text-7xl">
                            {study.metric.value}
                        </p>
                        <p className="mt-3 text-sm text-slate-300">{study.metric.label}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}