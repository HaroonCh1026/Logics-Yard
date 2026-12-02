"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import { Section } from "@/components/layout/Section";
import type { ServiceDetailContent } from "@/types/service-detail";

export function DetailTestimonials({
    content,
}: {
    content: ServiceDetailContent["testimonials"];
}) {
    const [index, setIndex] = useState(0);
    const total = content.items.length;
    const item = content.items[index];

    const previous = () => setIndex((current) => (current - 1 + total) % total);
    const next = () => setIndex((current) => (current + 1) % total);

    return (
        <Section
            id="testimonials"
            className="border-t border-white/[0.06] bg-white/[0.015]"
        >
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {content.title}
            </h2>

            <div className="mt-12 max-w-4xl">
                <Quote
                    aria-hidden="true"
                    className="size-10 text-blue-400/70"
                />

                <div aria-live="polite" className="mt-6">
                    <blockquote className="text-xl leading-9 text-slate-100 sm:text-2xl sm:leading-10">
                        {item.quote}
                    </blockquote>
                    <p className="mt-6 text-sm font-semibold text-white">{item.author}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.role}</p>
                </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={previous}
                        aria-label="Previous testimonial"
                        className="flex size-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-blue-300"
                    >
                        <ArrowLeft aria-hidden="true" className="size-4" />
                    </button>
                    <button
                        type="button"
                        onClick={next}
                        aria-label="Next testimonial"
                        className="flex size-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-blue-300"
                    >
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </button>
                    <span className="ml-2 text-xs text-slate-500">
                        {index + 1} / {total}
                    </span>
                </div>

                <ul className="flex flex-wrap gap-8">
                    {content.badges.map((badge) => (
                        <li key={badge.label}>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                {badge.label}
                            </p>
                            <p className="mt-1 text-lg font-semibold text-white">
                                {badge.value}
                            </p>
                            <p className="text-xs text-slate-500">{badge.note}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
}