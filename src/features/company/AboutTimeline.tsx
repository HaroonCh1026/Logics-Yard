
"use client";

import {
    motion,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Section } from "@/components/layout/Section";
import { cn } from "@/lib/cn";
import type { TimelineItem } from "@/types/about";

export function AboutTimeline({ items }: { items: TimelineItem[] }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const [active, setActive] = useState(-1);

    const reduceMotion = useReducedMotion();
    const { scrollY } = useScroll();

    const target = useMotionValue(0);
    const spring = useSpring(target, {
        stiffness: 130,
        damping: 26,
        mass: 0.7,
    });

    const position = reduceMotion ? target : spring;

    const update = useCallback(() => {
        const container = containerRef.current;
        if (!container) return;

        const box = container.getBoundingClientRect();

        // Circle positions relative to the timeline container.
        const points = dotRefs.current.map((dot) => {
            if (!dot) return null;

            const rect = dot.getBoundingClientRect();
            return rect.top + rect.height / 2 - box.top;
        });

        // Track the vertical center of the viewport.
        const viewportPosition = window.innerHeight * 0.5 - box.top;

        // Clamp the circle to the full timeline, including its end.
        const nextPosition = Math.max(
            0,
            Math.min(viewportPosition, box.height),
        );

        target.set(nextPosition);

        // Highlight checkpoints as the circle passes them.
        let reached = -1;

        points.forEach((point, index) => {
            if (point !== null && nextPosition >= point - 8) {
                reached = index;
            }
        });

        setActive((current) => (current === reached ? current : reached));
    }, [target]);

    useMotionValueEvent(scrollY, "change", update);


    useEffect(() => {
        update();

        window.addEventListener("resize", update);

        const container = containerRef.current;
        const observer = container ? new ResizeObserver(update) : null;

        if (container && observer) {
            observer.observe(container);
        }

        return () => {
            window.removeEventListener("resize", update);
            observer?.disconnect();
        };
    }, [update]);


    return (
        <Section id="story">
            <div
                ref={containerRef}
                className="relative mx-auto max-w-5xl"
            >
                {/* Full timeline track */}
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-4 top-0 w-px bg-white/10 lg:left-1/2"
                />

                {/* Progress line follows the moving circle */}
                <motion.div
                    aria-hidden="true"
                    style={{ height: position }}
                    className="absolute left-4 top-0 w-px bg-blue-400 lg:left-1/2"
                />

                {/* Circle moves continuously along the line */}
                <div
                    aria-hidden="true"
                    className="absolute left-4 top-0 z-10 lg:left-1/2"
                >
                    <motion.span
                        style={{ y: position }}
                        className="-ml-3 -mt-3 block size-6 rounded-full border-4 border-[#070b14] bg-blue-500 shadow-[0_0_0_2px_rgba(77,141,255,0.6),0_0_24px_rgba(77,141,255,0.6)]"
                    />
                </div>

                {items.map((item, index) => {
                    const reverse = index % 2 === 1;
                    const reached = index <= active;
                    const isActive = index === active;

                    return (
                        <div
                            key={item.id}
                            className="relative grid items-center gap-8 py-12 pl-12 lg:grid-cols-2 lg:gap-28 lg:py-20 lg:pl-0"
                        >
                            {/* Checkpoint */}
                            <span
                                ref={(element) => {
                                    dotRefs.current[index] = element;
                                }}
                                aria-hidden="true"
                                className={cn(
                                    "absolute left-4 top-1/2 z-[5] -ml-[7px] -mt-[7px] size-3.5 rounded-full border-2 transition-colors duration-300 lg:left-1/2",
                                    reached
                                        ? "border-blue-400 bg-blue-400 shadow-[0_0_16px_rgba(77,141,255,0.7)]"
                                        : "border-slate-600 bg-[#070b14]",
                                )}
                            />

                            <div className={cn(reverse && "lg:order-2")}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={item.image.url}
                                    alt={item.image.alt}
                                    width={800}
                                    height={600}
                                    loading="lazy"
                                    className={cn(
                                        "aspect-[4/3] w-full rounded-xl border object-cover transition-colors duration-500",
                                        isActive
                                            ? "border-blue-400/60"
                                            : "border-white/[0.08]",
                                    )}
                                />
                            </div>

                            <div
                                className={cn(
                                    "transition-opacity duration-500",
                                    reverse && "lg:order-1",
                                    isActive ? "opacity-100" : "opacity-60",
                                )}
                            >
                                <h3
                                    className={cn(
                                        "text-2xl font-semibold transition-colors duration-500",
                                        isActive
                                            ? "text-blue-300"
                                            : "text-white",
                                    )}
                                >
                                    {item.title}
                                </h3>

                                <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
}
