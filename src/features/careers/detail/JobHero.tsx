import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { CareerDetailContent, JobDetail } from "@/types/career-detail";

interface JobHeroProps {
    job: JobDetail;
    backLabel: CareerDetailContent["backLabel"];
    applyLabel: CareerDetailContent["applyLabel"];
}

export function JobHero({ job, backLabel, applyLabel }: JobHeroProps) {
    return (
        <section className="relative isolate overflow-hidden border-b border-white/[0.06]">
            <div className="grid-overlay absolute inset-0 -z-10" />
            <div className="hero-glow absolute left-0 top-[-180px] -z-10 h-[460px] w-[820px] max-w-full" />

            <div className="container-shell py-16 sm:py-20 lg:py-24">
                <Link
                    href="/careers#positions"
                    className="hero-enter inline-flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-blue-300"
                >
                    <ArrowLeft aria-hidden="true" className="size-3.5" />
                    {backLabel}
                </Link>

                <div className="hero-enter hero-enter-delay-1 mt-6">
                    <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                        {job.department}
                    </span>
                </div>

                <h1 className="hero-enter hero-enter-delay-1 mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                    <span className="text-gradient">{job.title}</span>
                </h1>

                <p className="hero-enter hero-enter-delay-2 mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                    {job.summary}
                </p>

                <ul className="hero-enter hero-enter-delay-2 mt-6 flex flex-wrap gap-2">
                    {[job.location, job.type, job.level].map((tag) => (
                        <li
                            key={tag}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                        >
                            {tag}
                        </li>
                    ))}
                </ul>

                <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap gap-3">
                    <Button href="#apply">{applyLabel}</Button>
                    <Button href="/careers#positions" variant="secondary">
                        {backLabel}
                    </Button>
                </div>
            </div>
        </section>
    );
}