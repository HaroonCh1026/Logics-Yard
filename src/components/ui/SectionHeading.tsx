import { cn } from "@/lib/cn";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    className,
}: SectionHeadingProps) {
    const centered = align === "center";

    return (
        <div className={cn(centered && "text-center", className)}>
            <span className="section-eyebrow">{eyebrow}</span>
            <h2 className={cn("section-heading", centered && "mx-auto")}>
                {title}
            </h2>
            {description && (
                <p className={cn("section-description", centered && "mx-auto")}>
                    {description}
                </p>
            )}
        </div>
    );
}