
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { HomeContent } from "@/types/home";

function initials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

function TestimonialCard({
    item,
    index,
    className,
}: {
    item: HomeContent["testimonials"]["items"][number];
    index: number;
    className?: string;
}) {
    const rating = Number.isFinite(item.rating)
        ? Math.max(0, Math.min(5, Math.floor(item.rating)))
        : 0;

    return (
        <Reveal delay={index * 0.1} className={cn("h-full", className)}>
            <figure
                className={cn(
                    "group relative flex h-full min-h-[175px] flex-col",
                    "border border-white/10 bg-[#0b1220] p-4",
                    "transition-colors duration-300",
                    "hover:border-blue-400/40 hover:bg-[#0e1728]",
                )}
            >
                <div
                    aria-hidden="true"
                    className="absolute right-0 top-0 h-5 w-5 border-r border-t border-blue-400/50 transition-all duration-300 group-hover:h-8 group-hover:w-8"
                />

                <div className="flex items-center justify-between">
                    <div
                        role="img"
                        aria-label={`${rating} out of 5 stars`}
                        className="flex gap-1"
                    >
                        {Array.from({ length: 5 }, (_, i) => (
                            <Star
                                key={i}
                                aria-hidden="true"
                                className={cn(
                                    "size-3",
                                    i < rating
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-slate-700",
                                )}
                            />
                        ))}
                    </div>

                    <Quote
                        aria-hidden="true"
                        className="size-4 text-blue-400/40 transition-colors duration-300 group-hover:text-blue-400/80"
                        strokeWidth={1.5}
                    />
                </div>

                <blockquote className="mt-3 flex-1 text-xs leading-5 text-slate-300">
                    {item.quote}
                </blockquote>

                <figcaption className="mt-4 flex items-center gap-2.5 border-t border-white/[0.08] pt-3">
                    <span
                        aria-hidden="true"
                        className="flex size-8 shrink-0 items-center justify-center border border-blue-400/25 bg-blue-500/[0.08] text-[10px] font-semibold text-blue-300"
                    >
                        {initials(item.author)}
                    </span>

                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold text-white">
                            {item.author}
                        </span>

                        <span className="mt-0.5 block truncate text-[10px] text-slate-500">
                            {item.role}, {item.company}
                        </span>
                    </span>

                    <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
                    />
                </figcaption>
            </figure>
        </Reveal>
    );
}

export function Testimonials({
    content,
}: {
    content: HomeContent["testimonials"];
}) {
    const [first, second, third, ...remaining] = content.items;

    return (
        <Section
            id="testimonials"
            className="relative overflow-hidden border-t border-white/[0.07] bg-[#080d17]"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-16 size-[420px] rounded-full bg-blue-500/[0.05] blur-[100px]"
            />

            <div className="relative grid gap-6 lg:grid-cols-[0.9fr_0.9fr_0.85fr] lg:items-center lg:gap-4 xl:gap-6">
                {/* Left: two compact testimonial cards */}
                <div className="flex flex-col gap-3">
                    {first && (
                        <TestimonialCard item={first} index={0} />
                    )}

                    {second && (
                        <TestimonialCard item={second} index={1} />
                    )}
                </div>

                {/* Center: third testimonial */}
                <div className="flex items-center">
                    {third && (
                        <TestimonialCard
                            item={third}
                            index={2}
                            className="w-full"
                        />
                    )}
                </div>

                {/* Right: heading and supporting content */}
                <div className="flex flex-col justify-center py-2 lg:pl-2 xl:pl-4">
                    <Reveal>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-8 bg-blue-400" />

                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                                {content.eyebrow}
                            </span>
                        </div>

                        <h2 className="max-w-md text-4xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-[2.65rem] xl:text-[2.8rem]">
                            {content.title}
                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                            {content.description}
                        </p>

                        <div className="mt-7 border-l-2 border-blue-400/60 py-1 pl-4">
                            <p className="text-sm font-medium leading-6 text-slate-200">
                                Built on trust.
                                <span className="block font-normal text-slate-400">
                                    Proven through partnership.
                                </span>
                            </p>
                        </div>

                        <div className="mt-8 flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {content.items.slice(0, 3).map((item) => (
                                    <span
                                        key={item.id}
                                        aria-hidden="true"
                                        className="flex size-8 items-center justify-center border border-[#080d17] bg-[#14233b] text-[10px] font-semibold text-blue-200"
                                    >
                                        {initials(item.author)}
                                    </span>
                                ))}
                            </div>

                            <span className="text-xs leading-5 text-slate-400">
                                Real experiences.
                                <span className="block text-slate-200">
                                    Meaningful results.
                                </span>
                            </span>
                        </div>
                    </Reveal>
                </div>
            </div>

            {/* Additional testimonials */}
            {remaining.length > 0 && (
                <div className="relative mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {remaining.map((item, index) => (
                        <TestimonialCard
                            key={item.id}
                            item={item}
                            index={index + 3}
                        />
                    ))}
                </div>
            )}
        </Section>
    );
}
