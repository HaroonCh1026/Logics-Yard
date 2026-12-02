import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps {
    href: string;
    variant?: "primary" | "secondary";
    className?: string;
    children: ReactNode;
}

export function Button({
    href,
    variant = "primary",
    className,
    children,
}: ButtonProps) {
    return (
        <Link
            href={href}
            className={cn(
                variant === "primary" ? "button-primary" : "button-secondary",
                className,
            )}
        >
            {children}
        </Link>
    );
}