"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import type { TeamMember } from "@/types/team";
import { TeamAvatar } from "./TeamAvatar";

function LinkedInIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

export function LeadershipCard({ member }: { member: TeamMember }) {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const hasDetails = Boolean(member.bio || member.linkedin);

    return (
        <article className="group">
            <TeamAvatar image={member.image} className="group-hover:border-blue-400/40" />

            <h3 className="mt-4 text-sm font-semibold text-white">{member.name}</h3>
            <p className="mt-0.5 text-xs text-[var(--muted)]">{member.role}</p>

            {hasDetails && (
                <>
                    <button
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                        aria-controls={panelId}
                        className="mt-3.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300 transition-colors duration-300 hover:text-blue-300"
                    >
                        <span
                            aria-hidden="true"
                            className={cn(
                                "relative flex size-[10px] items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-500",
                                open
                                    ? "border-blue-400 bg-blue-500/20 text-blue-300"
                                    : "border-white/20 bg-white/[0.05] text-slate-300",
                            )}
                        >
                            <Plus
                                className={cn(
                                    "absolute size-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                                    open ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
                                )}
                            />
                            <Minus
                                className={cn(
                                    "absolute size-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                                    open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
                                )}
                            />
                        </span>
                        <span className="text-xs">View more</span>
                    </button>

                    {/* Grid-rows trick: animates height from 0 to auto without measuring */}
                    <div
                        id={panelId}
                        aria-hidden={!open}
                        className={cn(
                            "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                        )}
                    >
                        <div className="overflow-hidden">
                            {/* Content fades and rises slightly, a beat after the height starts moving */}
                            <div
                                className={cn(
                                    "pt-4 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                                    open
                                        ? "translate-y-0 opacity-100 delay-100 duration-500"
                                        : "-translate-y-1 opacity-0 duration-200",
                                )}
                            >
                                {member.bio && (
                                    <p className="text-xs leading-6 text-[var(--muted)]">
                                        {member.bio}
                                    </p>
                                )}

                                {member.linkedin && (
                                    <a
                                        href={member.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        tabIndex={open ? 0 : -1}
                                        aria-label={`${member.name} on LinkedIn`}
                                        className="mt-4 inline-flex size-9 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-colors duration-300 hover:border-blue-400/60 hover:bg-blue-500/20"
                                    >
                                        <LinkedInIcon />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}

            <div className="mt-4 border-t border-white/[0.08]" />
        </article>
    );
}