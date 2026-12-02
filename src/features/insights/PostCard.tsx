import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatDate } from "@/lib/format-date";
import type { PostSummary } from "@/types/insights";

interface PostCardProps {
    post: PostSummary;
    readLabel: string;
}

export function PostCard({ post, readLabel }: PostCardProps) {
    return (
        <article className="surface-card group flex h-full flex-col overflow-hidden">
            <Link href={`/insights/${post.id}`} className="block overflow-hidden">
                {/* Plain img so no next.config image domains are needed yet */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={post.cover.url}
                    alt={post.cover.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
            </Link>

            <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-400">
                    {post.category}
                </span>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                    <Link
                        href={`/insights/${post.id}`}
                        className="transition-colors hover:text-blue-300"
                    >
                        {post.title}
                    </Link>
                </h3>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                    {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                    <p className="text-xs text-slate-500">
                        {formatDate(post.publishedAt)} · {post.readTime}
                    </p>
                    <Link
                        href={`/insights/${post.id}`}
                        aria-label={`${readLabel}: ${post.title}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                        {readLabel}
                        <Icon
                            name="ArrowUpRight"
                            className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
}