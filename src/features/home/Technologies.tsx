
import { ArrowDownRight, ArrowUpRight, Cpu, Layers3, Network, Workflow } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeContent } from "@/types/home";

const groupIcons = [Layers3, Workflow, Network, Cpu];

const groupNumbers = ["01", "02", "03", "04"];

const cornerClip =
    "polygon(0 0, 91% 0, 100% 9%, 100% 100%, 9% 100%, 0 91%)";

export function Technologies({
    content,
}: {
    content: HomeContent["technologies"];
}) {
    return (
        <Section
            id="technologies"
            className="relative isolate overflow-hidden border-t border-white/[0.07] bg-[#080d16]"
        >
            {/* Subtle technical background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(148,163,184,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.13) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                    maskImage:
                        "linear-gradient(to bottom, black, transparent 90%)",
                }}
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-12 -z-10 size-[420px] rounded-full bg-blue-500/[0.07] blur-[110px]"
            />

            {/* Section heading */}
            <Reveal>
                <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end lg:gap-16">
                    <SectionHeading
                        align="left"
                        eyebrow={content.eyebrow}
                        title={content.title}
                        description={content.description}
                    />

                    <div className="hidden border-l border-white/10 pl-5 pb-1 lg:block">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300/80">
                            Our technology stack
                        </p>
                        <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">
                            Proven tools, selected for the problems they solve
                            — not for the trends they follow.
                        </p>
                    </div>
                </div>
            </Reveal>

            {/* Technology groups */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-3">
                {content.groups.map((group, index) => {
                    const Icon = groupIcons[index % groupIcons.length];
                    const number = groupNumbers[index % groupNumbers.length];

                    return (
                        <Reveal
                            key={group.id}
                            delay={index * 0.08}
                            className="h-full"
                        >
                            <article
                                className="group relative h-full min-h-[250px] overflow-hidden border border-white/[0.09] bg-[#0b1220]/90 p-5 transition-colors duration-300 hover:border-blue-400/35 hover:bg-[#0e192a]"
                                style={{ clipPath: cornerClip }}
                            >
                                {/* Hover accent */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-sky-300/80 via-blue-400/50 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                                />

                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex size-11 items-center justify-center border border-blue-300/20 bg-blue-400/[0.06] text-blue-300 transition-colors duration-300 group-hover:border-blue-300/40 group-hover:bg-blue-400/[0.12]">
                                        <Icon
                                            size={19}
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <span className="font-mono text-[11px] tracking-wider text-slate-600 transition-colors group-hover:text-blue-300/80">
                                        {number}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-sm font-semibold tracking-wide text-slate-100">
                                    {group.title}
                                </h3>

                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <li
                                            key={item}
                                            className="border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 text-[11px] leading-4 text-slate-400 transition-colors duration-200 group-hover:border-white/[0.13] group-hover:text-slate-300"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-3">
                                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">
                                        Technology domain
                                    </span>
                                    <ArrowDownRight
                                        size={15}
                                        className="text-slate-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-sky-300"
                                        aria-hidden="true"
                                    />
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>

            {/* Closing CTA strip */}
            <Reveal delay={0.15}>
                <div className="relative mt-8 overflow-hidden border border-white/[0.09] bg-gradient-to-r from-[#0d1726] via-[#0b1320] to-[#0a101b]">
                    <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                        <div className="flex items-start gap-4">
                            <div className="hidden size-10 shrink-0 items-center justify-center border border-sky-300/20 bg-sky-300/[0.05] text-sky-300 sm:flex">
                                <Cpu
                                    size={18}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-white">
                                    The right tools for your next build.
                                </p>
                                <p className="mt-1.5 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm">
                                    Have a specific challenge? Let’s find the
                                    right architecture and stack for it.
                                </p>
                            </div>
                        </div>

                        <Button
                            href={content.cta.href}
                            variant="secondary"
                            className="group shrink-0 self-start sm:self-auto"
                        >
                            {content.cta.label}
                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </Button>
                    </div>

                    <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-sky-400/70 to-transparent"
                    />
                </div>
            </Reveal>
        </Section>
    );
}
