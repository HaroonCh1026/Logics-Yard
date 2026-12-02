import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { CaseSummary } from "@/types/work";
import { toneClasses } from "./tones";

interface CaseCardProps {
    study: CaseSummary;
    readLabel: string;
}

export function CaseCard({ study, readLabel }: CaseCardProps) {
    const href = `/work/${study.id}`;

    return (
        <article className="surface-card group flex h-full flex-col overflow-hidden">
            <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className={`${toneClasses[study.tone]} block border-b border-white/[0.07] p-7`}
            >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {study.industry}
                </p>
                <p className="text-gradient mt-6 text-5xl font-semibold tracking-tight">
                    {study.metric.value}
                </p>
                <p className="mt-2 text-sm text-slate-300">{study.metric.label}</p>
            </Link>

            <div className="flex flex-1 flex-col p-7">
                <p className="text-xs text-slate-500">{study.client}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
                    <Link href={href} className="transition-colors hover:text-blue-300">
                        {study.title}
                    </Link>
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                    {study.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                    {study.services.map((service) => (
                        <li
                            key={service}
                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400"
                        >
                            {service}
                        </li>
                    ))}
                </ul>

                <Link
                    href={href}
                    aria-label={`${readLabel}: ${study.title}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                >
                    {readLabel}
                    <Icon
                        name="ArrowUpRight"
                        className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                </Link>
            </div>
        </article>
    );
}