"use client";

import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

interface ScrollFadeProps {
    children: ReactNode;
    className?: string;
}

export function ScrollFade({ children, className }: ScrollFadeProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 95%", "end 15%"],
    });

    const opacity = useTransform(
        scrollYProgress,
        [0, 0.3, 0.65, 1],
        [0.1, 1, 1, 0.25],
    );
    const y = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], [48, 0, 0, -24]);

    return (
        <motion.div
            ref={ref}
            className={className}
            style={reduceMotion ? undefined : { opacity, y }}
        >
            {children}
        </motion.div>
    );
}