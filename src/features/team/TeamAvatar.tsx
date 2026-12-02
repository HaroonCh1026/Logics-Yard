import { cn } from "@/lib/cn";
import type { TeamMember } from "@/types/team";

interface TeamAvatarProps {
    image: TeamMember["image"];
    className?: string;
}

export function TeamAvatar({ image, className }: TeamAvatarProps) {
    return (
        <div
            className={cn(
                "overflow-hidden rounded-xl border border-white/[0.08] transition-colors duration-200",
                className,
            )}
        >
            {/* Plain img so no next.config image domains are needed yet */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={image.url}
                alt={image.alt}
                width={600}
                height={750}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
            />
        </div>
    );
}