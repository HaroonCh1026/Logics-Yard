import { CircleCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceDetailContent } from "@/types/service-detail";

export function DetailBenefits({
    content,
}: {
    content: ServiceDetailContent["benefits"];
}) {
    return (
        <Section id="benefits">
            <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <Reveal>
                    <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                        {content.title}
                    </h2>
                    <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)]">
                        {content.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                        {content.bullets.map((bullet) => (
                            <li
                                key={bullet}
                                className="flex gap-3 text-sm leading-6 text-slate-300"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400"
                                />
                                {bullet}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                        {content.features.map((feature) => (
                            <div key={feature.title}>
                                <h3 className="flex items-center gap-2.5 text-sm font-semibold text-white">
                                    <CircleCheck
                                        aria-hidden="true"
                                        className="size-5 shrink-0 text-blue-400"
                                    />
                                    {feature.title}
                                </h3>
                                <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>

                <Reveal delay={0.08}>
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.image.url}
                            alt={content.image.alt}
                            width={800}
                            height={1000}
                            loading="lazy"
                            className="aspect-[4/5] w-full object-cover"
                        />
                    </div>
                </Reveal>
            </div>
        </Section>
    );
}