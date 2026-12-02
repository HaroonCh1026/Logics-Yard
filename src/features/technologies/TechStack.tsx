"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import type { TechnologiesContent } from "@/types/technologies";

function monogram(name: string) {
    return name
        .replace(/[^A-Za-z0-9 ]/g, "")
        .split(" ")
        .filter(Boolean)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

export function TechStack({ content }: { content: TechnologiesContent["stack"] }) {
    const [activeId, setActiveId] = useState(content.categories[0]?.id);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const activeIndex = Math.max(
        0,
        content.categories.findIndex((category) => category.id === activeId),
    );
    const active = content.categories[activeIndex];

    function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const last = content.categories.length - 1;
        let next = activeIndex;

        if (event.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
        else if (event.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = last;
        else return;

        event.preventDefault();
        setActiveId(content.categories[next].id);
        tabRefs.current[next]?.focus();
    }

    if (!active) return null;

    return (
        <Section id="stack" className="border-t border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow={content.eyebrow}
                    title={content.title}
                    description={content.description}
                />
            </Reveal>

            {/* Tabs */}
            <div
                role="tablist"
                aria-label={content.title}
                onKeyDown={onKeyDown}
                className="mt-12 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
            >
                {content.categories.map((category, index) => {
                    const selected = category.id === active.id;

                    return (
                        <button
                            key={category.id}
                            ref={(element) => {
                                tabRefs.current[index] = element;
                            }}
                            id={`stack-tab-${category.id}`}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            aria-controls={`stack-panel-${category.id}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActiveId(category.id)}
                            className={cn(
                                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors",
                                selected
                                    ? "border-blue-400/60 bg-blue-500/15 text-blue-300"
                                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white",
                            )}
                        >
                            <Icon name={category.icon} className="size-4" />
                            {category.label}
                        </button>
                    );
                })}
            </div>

            {/* Panel. Keyed so it replays the soft entrance when the tab changes. */}
            <div
                key={active.id}
                id={`stack-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`stack-tab-${active.id}`}
                className="hero-enter mt-10"
            >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
                        {active.description}
                    </p>
                    <p className="text-xs text-slate-500">
                        {active.items.length} {content.toolsLabel}
                    </p>
                </div>

                <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {active.items.map((item) => (
                        <li
                            key={item.name}
                            className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors duration-200 hover:border-blue-400/40 hover:bg-blue-500/[0.05] sm:p-5"
                        >
                            <span
                                aria-hidden="true"
                                className="flex size-10 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-xs font-bold tracking-wide text-blue-300"
                            >
                                {monogram(item.name)}
                            </span>
                            <p className="mt-4 text-sm font-semibold text-white">{item.name}</p>
                            <p className="mt-1 text-xs leading-5 text-slate-500">{item.note}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
}