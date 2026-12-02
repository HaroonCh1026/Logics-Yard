import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { TeamContent } from "@/types/team";
import { TeamAvatar } from "./TeamAvatar";

export function TeamMembers({ content }: { content: TeamContent["members"] }) {
    return (
        <Section id="team-members">
            <Reveal className="relative">
                <h2 className="section-heading max-w-xl">{content.title}</h2>

                <Link
                    href={content.badge.href}
                    className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-blue-300"
                >
                    <span className="status-dot" aria-hidden="true" />
                    {content.badge.label}
                </Link>

                {/* Dot triangle decoration */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 right-0 hidden h-40 w-64 md:block [background-image:radial-gradient(circle,rgba(150,170,255,0.5)_1.6px,transparent_1.6px)] [background-size:16px_16px] [clip-path:polygon(50%_0,100%_100%,0_100%)]"
                />
            </Reveal>

            <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4 lg:gap-x-5">
                {content.items.map((member, index) => (
                    <li key={member.id}>
                        <Reveal delay={(index % 4) * 0.06}>
                            <TeamAvatar image={member.image} />
                            <h3 className="mt-4 text-center text-sm font-semibold text-white sm:text-base">
                                {member.name}
                            </h3>
                            <p className="mt-1 text-center text-xs text-[var(--muted)] sm:text-sm">
                                {member.role}
                            </p>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </Section>
    );
}