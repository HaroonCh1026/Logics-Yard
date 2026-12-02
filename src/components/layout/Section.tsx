import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionProps {
    id?: string;
    className?: string;
    children: ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
    return (
        <section id={id} className={cn("section-space", className)}>
            <div className="container-shell">{children}</div>
        </section>
    );
}