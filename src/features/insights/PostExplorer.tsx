"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format-date";
import type { InsightsContent, PostSummary } from "@/types/insights";
import { PostCard } from "./PostCard";

interface PostExplorerProps {
    posts: PostSummary[];
    categories: string[];
    labels: InsightsContent["list"];
}

export function PostExplorer({ posts, categories, labels }: PostExplorerProps) {
    const [category, setCategory] = useState<string | null>(null);
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const text = query.trim().toLowerCase();

        return posts.filter((post) => {
            const matchesCategory = !category || post.category === category;
            const matchesText =
                !text ||
                post.title.toLowerCase().includes(text) ||
                post.excerpt.toLowerCase().includes(text) ||
                post.tags.some((tag) => tag.toLowerCase().includes(text));

            return matchesCategory && matchesText;
        });
    }, [posts, category, query]);

    // The featured layout only shows on the unfiltered view.
    const isDefaultView = !category && !query.trim();
    const featured = isDefaultView
        ? (filtered.find((post) => post.featured) ?? filtered[0])
        : undefined;
    const rest = featured ? filtered.filter((post) => post.id !== featured.id) : filtered;

    return (
        <Section id="articles">
            {/* Controls */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div role="group" aria-label="Categories" className="flex flex-wrap gap-2">
                    {[null, ...categories].map((item) => {
                        const active = item === category;

                        return (
                            <button
                                key={item ?? "all"}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setCategory(item)}
                                className={cn(
                                    "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                                    active
                                        ? "border-blue-400/60 bg-blue-500/15 text-blue-300"
                                        : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white",
                                )}
                            >
                                {item ?? labels.allLabel}
                            </button>
                        );
                    })}
                </div>

                <div className="relative w-full lg:max-w-xs">
                    <label htmlFor="insights-search" className="sr-only">
                        {labels.searchLabel}
                    </label>
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500"
                    />
                    <input
                        id="insights-search"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={labels.searchPlaceholder}
                        className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none"
                    />
                </div>
            </div>

            {/* Featured post */}
            {featured && (
                <Reveal className="mt-12">
                    <article className="surface-card group grid overflow-hidden lg:grid-cols-2">
                        <Link
                            href={`/insights/${featured.id}`}
                            className="block overflow-hidden"
                            tabIndex={-1}
                            aria-hidden="true"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={featured.cover.url}
                                alt=""
                                width={1200}
                                height={750}
                                className="h-full min-h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                            />
                        </Link>

                        <div className="flex flex-col justify-center p-7 sm:p-10">
                            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                                <span className="text-blue-400">{labels.featuredLabel}</span>
                                <span aria-hidden="true" className="h-3 w-px bg-white/20" />
                                <span className="text-slate-400">{featured.category}</span>
                            </p>

                            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                                <Link
                                    href={`/insights/${featured.id}`}
                                    className="transition-colors hover:text-blue-300"
                                >
                                    {featured.title}
                                </Link>
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                                {featured.excerpt}
                            </p>

                            <p className="mt-6 text-xs text-slate-500">
                                {featured.author.name} · {formatDate(featured.publishedAt)} ·{" "}
                                {featured.readTime}
                            </p>

                            <Link
                                href={`/insights/${featured.id}`}
                                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                            >
                                {labels.readLabel}
                                <Icon name="ArrowUpRight" className="size-4" />
                            </Link>
                        </div>
                    </article>
                </Reveal>
            )}

            {/* Grid */}
            {rest.length > 0 && (
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post, index) => (
                        <Reveal key={post.id} delay={(index % 3) * 0.07} className="h-full">
                            <PostCard post={post} readLabel={labels.readLabel} />
                        </Reveal>
                    ))}
                </div>
            )}

            <p
                role="status"
                aria-live="polite"
                className={cn(
                    "mt-12 text-center text-sm text-[var(--muted)]",
                    filtered.length > 0 && "sr-only",
                )}
            >
                {filtered.length === 0 ? labels.emptyMessage : `${filtered.length} articles`}
            </p>
        </Section>
    );
}