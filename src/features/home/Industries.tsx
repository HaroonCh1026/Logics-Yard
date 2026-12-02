
"use client";

import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeContent } from "@/types/home";

type IndustriesProps = {
    content: HomeContent["industries"];
};

const industryNumbers = ["01", "02", "03", "04", "05", "06", "07", "08"];

export function Industries({ content }: IndustriesProps) {
    const industries = content.items ?? [];

    return (
        <Section
            id="industries"
            className="relative isolate overflow-hidden bg-[#090D17] py-20 sm:py-24 lg:py-28"
        >
            {/* Restrained background detail */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <div className="absolute right-[-8rem] top-[-12rem] h-[28rem] w-[28rem] rounded-full bg-blue-500/[0.07] blur-[100px]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
            </div>

            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
                    {/* Editorial heading */}
                    <div className="lg:pt-2">
                        <Reveal>
                            <div className="mb-6 flex items-center gap-3">
                                <span className="h-px w-8 bg-blue-400" />
                                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">
                                    Industries we serve
                                </span>
                            </div>

                            <SectionHeading
                                title={content.title}
                                description={content.description}
                                align="left" eyebrow={""} />

                            <div className="mt-8 flex items-center gap-3">
                                <span className="h-1.5 w-1.5 bg-blue-400" />
                                <p className="text-xs tracking-wide text-slate-500">
                                    Digital products. Real-world impact.
                                </p>
                            </div>
                        </Reveal>
                    </div>

                    {/* Industry list */}
                    <div className="border-t border-white/[0.12]">
                        {industries.map((industry, index) => (
                            <Reveal key={industry.id}>
                                <a
                                    href={`#${industry.id}`}
                                    className="group relative grid grid-cols-[32px_44px_minmax(0,1fr)_20px] items-center gap-3 border-b border-white/[0.10] py-5 transition-colors duration-300 hover:border-blue-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400 sm:grid-cols-[40px_48px_minmax(0,1fr)_24px] sm:gap-4 sm:py-[22px]"
                                >
                                    {/* Hover indicator */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute bottom-0 left-0 top-0 w-[2px] origin-bottom scale-y-0 bg-blue-400 transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100"
                                    />

                                    <span className="pl-1 font-mono text-xs tabular-nums text-slate-600 transition-colors duration-300 group-hover:text-blue-300">
                                        {industryNumbers[index] ??
                                            String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Angular icon container */}
                                    <span className="relative grid h-10 w-10 place-items-center border border-white/[0.12] bg-white/[0.025] transition-all duration-300 group-hover:border-blue-400/40 group-hover:bg-blue-400/[0.07] sm:h-11 sm:w-11">
                                        <span
                                            aria-hidden="true"
                                            className="absolute left-0 top-0 h-2 w-2 border-l border-t border-blue-400/0 transition-colors duration-300 group-hover:border-blue-400/80"
                                        />
                                        <Icon
                                            name={industry.icon}
                                            className="h-[18px] w-[18px] text-slate-400 transition-colors duration-300 group-hover:text-blue-300"
                                        />
                                    </span>

                                    <span className="min-w-0 py-0.5">
                                        <span className="block text-[15px] font-semibold tracking-[-0.025em] text-slate-100 transition-colors duration-300 group-hover:text-white sm:text-base">
                                            {industry.title}
                                        </span>

                                        <span className="mt-1.5 block max-w-lg text-[13px] leading-[1.7] text-slate-400 transition-colors duration-300 group-hover:text-slate-300 sm:text-sm">
                                            {industry.description}
                                        </span>
                                    </span>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-[18px] w-[18px] justify-self-end text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
                                    />
                                </a>
                            </Reveal>
                        ))}

                        {industries.length === 0 && (
                            <p className="py-8 text-sm text-slate-400">
                                Industry information will be available soon.
                            </p>
                        )}

                        <div className="flex items-center justify-between gap-4 pt-5">
                            <span className="text-xs text-slate-500">
                                Built around your industry
                            </span>
                            <span className="font-mono text-[11px] tracking-[0.12em] text-slate-500">
                                {String(industries.length).padStart(2, "0")} SECTORS
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
