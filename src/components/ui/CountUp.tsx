"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface CountUpProps {
    value: number;
    suffix?: string;
    className?: string;
}

export function CountUp({ value, suffix = "", className }: CountUpProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const element = ref.current;
        if (!element || !inView || reduceMotion) return;

        const controls = animate(0, value, {
            duration: 1.4,
            ease: "easeOut",
            onUpdate: (latest) => {
                element.textContent = `${Math.round(latest)}${suffix}`;
            },
        });

        return () => controls.stop();
    }, [inView, reduceMotion, value, suffix]);

    // Final value is rendered on the server, so SEO and no-JS users see real numbers.
    return (
        <span ref={ref} className={className}>
            {value}
            {suffix}
        </span>
    );
}