
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeContent } from "@/types/home";

export function Solutions({
    content,
}: {
    content: HomeContent["services"];
}) {
    return (
        <Section
            id="solutions"
            className="relative overflow-hidden border-t border-white/[0.06] bg-[#080d17]"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-20 size-[360px] rounded-full bg-blue-500/[0.045] blur-[100px]"
            />

            <div className="relative">
                <Reveal>
                    <SectionHeading
                        align="center"
                        eyebrow={content.eyebrow}
                        title={content.title}
                        description={content.description}
                    />
                </Reveal>

                <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {content.items.map((service, index) => (
                        <Reveal
                            key={service.id}
                            delay={(index % 3) * 0.08}
                            className="h-full"
                        >
                            <article className="group relative flex h-full min-h-[245px] flex-col border border-white/[0.09] bg-[#0b1220] p-5 transition-colors duration-300 hover:border-blue-400/35 hover:bg-[#0e1728] sm:p-6">
                                {/* Subtle corner accent */}
                                <span
                                    aria-hidden="true"
                                    className="absolute right-0 top-0 h-7 w-7 border-r border-t border-blue-400/30 transition-all duration-300 group-hover:h-10 group-hover:w-10 group-hover:border-blue-400/70"
                                />

                                <div className="flex items-center justify-between">
                                    <span className="flex size-10 items-center justify-center border border-blue-400/20 bg-blue-500/[0.08] text-blue-300 transition-colors duration-300 group-hover:border-blue-400/40 group-hover:bg-blue-500/[0.15]">
                                        <Icon
                                            name={service.icon}
                                            className="size-[19px]"
                                        />
                                    </span>

                                    <span className="font-mono text-xs tracking-wider text-slate-600 transition-colors group-hover:text-blue-300/70">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-base font-semibold tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-blue-100 sm:text-lg">
                                    {service.title}
                                </h3>

                                <p className="mt-2.5 flex-1 text-[13px] leading-6 text-slate-400 sm:text-sm">
                                    {service.description}
                                </p>

                                <div className="mt-5 border-t border-white/[0.08] pt-4">
                                    <Link
                                        href={service.href}
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors duration-200 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
                                    >
                                        Explore service
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    </Link>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.15}>
                    <div className="mt-8 flex flex-col gap-4 border border-white/[0.08] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                        <div>
                            <p className="text-sm font-semibold text-white sm:text-base">
                                Have a project in mind?
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                                Let&apos;s find the right solution for your business.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button href={content.cta.href}>
                                {content.cta.label}
                            </Button>

                            <ArrowDownRight
                                aria-hidden="true"
                                className="hidden size-5 text-blue-400 sm:block"
                            />
                        </div>
                    </div>
                </Reveal>
            </div>
        </Section>
    );
}
