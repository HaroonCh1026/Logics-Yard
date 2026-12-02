"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { AwardLogo } from "@/types/about";

interface AwardsMarqueeProps {
    label: string;
    items: AwardLogo[];
    /** Auto-scroll speed in pixels per second. */
    speed?: number;
}

export function AwardsMarquee({ label, items, speed = 45 }: AwardsMarqueeProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLUListElement>(null);

    const x = useRef(0);
    const velocity = useRef(-speed);
    const dragging = useRef(false);
    const lastPointerX = useRef(0);
    const lastPointerTime = useRef(0);

    useEffect(() => {
        const root = rootRef.current;
        const track = trackRef.current;
        if (!root || !track) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const base = reduce ? 0 : -speed;
        velocity.current = base;

        let frame = 0;
        let last = performance.now();

        const loop = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;

            if (!dragging.current) {
                // Ease back to the normal right-to-left speed after a flick.
                velocity.current += (base - velocity.current) * Math.min(1, dt * 2.5);
                x.current += velocity.current * dt;
            }

            // The track holds two identical halves, so wrap at half its width.
            const half = track.scrollWidth / 2;
            if (half > 0) {
                let next = x.current % half;
                if (next > 0) next -= half;
                x.current = next;
            }

            track.style.transform = `translate3d(${x.current}px, 0, 0)`;
            frame = requestAnimationFrame(loop);
        };

        // Only animate while the strip is on screen.
        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) {
                last = performance.now();
                frame = requestAnimationFrame(loop);
            }
        });
        observer.observe(root);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [speed]);

    function onPointerDown(event: PointerEvent<HTMLDivElement>) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        dragging.current = true;
        lastPointerX.current = event.clientX;
        lastPointerTime.current = performance.now();
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event: PointerEvent<HTMLDivElement>) {
        if (!dragging.current) return;

        const now = performance.now();
        const dx = event.clientX - lastPointerX.current;
        const dt = Math.max((now - lastPointerTime.current) / 1000, 0.001);

        x.current += dx;
        velocity.current = Math.max(-4000, Math.min(4000, dx / dt));
        lastPointerX.current = event.clientX;
        lastPointerTime.current = now;
    }

    function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
        dragging.current = false;

        // If the pointer was held still before release, do not fling.
        if (performance.now() - lastPointerTime.current > 80) {
            velocity.current = 0;
        }

        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    }

    // One half = the logos twice, so each half is wider than most screens.
    const half = [...items, ...items];
    const loop = [...half, ...half];

    return (
        <div
            ref={rootRef}
            role="region"
            aria-label={label}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onDragStart={(event) => event.preventDefault()}
            className="cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
            <ul ref={trackRef} className="flex w-max will-change-transform">
                {loop.map((logo, index) => (
                    <li
                        key={`${logo.id}-${index}`}
                        aria-hidden={index >= items.length ? true : undefined}
                        className="shrink-0 px-6 sm:px-10"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={logo.image.url}
                            alt={index < items.length ? logo.image.alt : ""}
                            width={240}
                            height={240}
                            draggable={false}
                            className="pointer-events-none h-24 w-auto sm:h-28"
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}