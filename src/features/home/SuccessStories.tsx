
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ChartNoAxesCombined } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseStudyTone, HomeContent } from "@/types/home";

const toneClasses: Record<CaseStudyTone, string> = {
    blue: "from-blue-500/25 via-blue-500/[0.06] to-transparent",
    indigo: "from-indigo-500/25 via-indigo-500/[0.06] to-transparent",
    cyan: "from-cyan-500/25 via-cyan-500/[0.06] to-transparent",
};

const toneAccents: Record<CaseStudyTone, string> = {
    blue: "text-blue-300 border-blue-300/20 bg-blue-300/[0.06]",
    indigo: "text-indigo-300 border-indigo-300/20 bg-indigo-300/[0.06]",
    cyan: "text-cyan-300 border-cyan-300/20 bg-cyan-300/[0.06]",
};

const cardClip =
    "polygon(0 0, 91% 0, 100% 7%, 100% 100%, 0 100%)";

export function SuccessStories({
    content,
}: {
    content: HomeContent["successStories"];
}) {
    return (
        <Section
            id="success-stories"
            className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#080d16]"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-48 top-24 -z-10 size-[460px] rounded-full bg-blue-600/[0.05] blur-[120px]"
            />

            <Reveal>
                <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                        <SectionHeading
                            eyebrow={content.eyebrow}
                            title={content.title}
                            description={content.description}
                        />
                    </div>

                    <div className="hidden shrink-0 border-l border-white/10 pb-1 pl-5 lg:block">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                            Selected work
                        </p>
                        <p className="mt-2 text-sm text-slate-300">
                            Outcomes over output.
                        </p>
                    </div>
                </div>
            </Reveal>

            <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-4">
                {content.items.map((study, index) => (
                    <Reveal
                        key={study.id}
                        delay={index * 0.08}
                        className="h-full"
                    >
                        <article
                            className="group relative flex h-full min-h-[440px] flex-col overflow-hidden border border-white/[0.09] bg-[#0b1220] transition-colors duration-300 hover:border-white/20 hover:bg-[#0d1625]"
                            style={{ clipPath: cardClip }}
                        >
                            {/* Result-led visual header */}
                            <div
                                className={`relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-br ${toneClasses[study.tone]} p-6 sm:p-7`}
                            >
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage:
                                            "linear-gradient(rgba(148,163,184,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.18) 1px, transparent 1px)",
                                        backgroundSize: "24px 24px",
                                        maskImage:
                                            "linear-gradient(135deg, black, transparent 85%)",
                                    }}
                                />

                                <div className="relative flex items-start justify-between gap-3">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                        {study.industry}
                                    </span>

                                    <span className="font-mono text-[10px] text-slate-500">
                                        CASE / {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <div className="relative mt-9 flex items-end justify-between gap-3">
                                    <div>
                                        <p className="font-mono text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                                            {study.metric.value}
                                        </p>
                                        <p className="mt-2 max-w-[220px] text-xs leading-5 text-slate-300">
                                            {study.metric.label}
                                        </p>
                                    </div>

                                    <div
                                        className={`mb-1 flex size-10 shrink-0 items-center justify-center border ${toneAccents[study.tone]} transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1`}
                                    >
                                        <ChartNoAxesCombined
                                            size={18}
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </div>
                                </div>

                                <div className="relative mt-7 h-px overflow-hidden bg-white/10">
                                    <div className="case-study-line h-full w-1/3 bg-current opacity-60" />
                                </div>
                            </div>

                            {/* Case-study details */}
                            <div className="flex flex-1 flex-col p-6 sm:p-7">
                                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                                    {study.client}
                                </p>

                                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-white">
                                    {study.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
                                    {study.summary}
                                </p>

                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {study.tags.map((tag) => (
                                        <li
                                            key={tag}
                                            className="border border-white/[0.09] bg-white/[0.025] px-2.5 py-1.5 text-[10px] text-slate-400 transition-colors duration-200 group-hover:border-white/[0.14] group-hover:text-slate-300"
                                        >
                                            {tag}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={study.href}
                                    className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                                >
                                    <span>Read case study</span>
                                    <span className="flex size-8 items-center justify-center border border-white/10 transition-all duration-300 group-hover:border-blue-300/30 group-hover:bg-blue-300/[0.08]">
                                        <ArrowUpRight
                                            size={16}
                                            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                </Link>
                            </div>

                            <ArrowDownRight
                                className="pointer-events-none absolute right-3 top-3 size-3 text-white/20"
                                aria-hidden="true"
                            />
                        </article>
                    </Reveal>
                ))}
            </div>

            <Reveal delay={0.15}>
                <div className="mt-8 flex flex-col gap-5 border border-white/[0.09] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                    <div>
                        <p className="text-sm font-medium text-white">
                            Have a challenge worth solving?
                        </p>
                        <p className="mt-1.5 text-sm leading-6 text-slate-400">
                            Let’s talk about the outcome you need to achieve.
                        </p>
                    </div>

                    <Button
                        href={content.cta.href}
                        variant="secondary"
                        className="shrink-0 self-start sm:self-auto"
                    >
                        {content.cta.label}
                    </Button>
                </div>
            </Reveal>
        </Section>
    );
}
