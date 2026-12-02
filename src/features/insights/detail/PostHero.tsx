import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/format-date";
import type { InsightsContent, Post } from "@/types/insights";

interface PostHeroProps {
    post: Post;
    backLabel: InsightsContent["detail"]["backLabel"];
}

export function PostHero({ post, backLabel }: PostHeroProps) {
    return (
        <section className="relative isolate overflow-hidden">
            <div className="grid-overlay absolute inset-0 -z-10" />
            <div className="hero-glow absolute left-0 top-[-180px] -z-10 h-[460px] w-[820px] max-w-full" />

            <div className="container-shell pb-10 pt-14 sm:pt-16 lg:pt-20">
                <Link
                    href="/insights"
                    className="hero-enter inline-flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-blue-300"
                >
                    <ArrowLeft aria-hidden="true" className="size-3.5" />
                    {backLabel}
                </Link>

                <div className="mx-auto mt-8 max-w-3xl text-center">
                    <span className="hero-enter hero-enter-delay-1 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                        {post.category}
                    </span>

                    <h1 className="hero-enter hero-enter-delay-1 mt-6 text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
                        <span className="text-gradient">{post.title}</span>
                    </h1>

                    <p className="hero-enter hero-enter-delay-2 mt-6 text-sm text-slate-400">
                        {post.author.name} · {formatDate(post.publishedAt)} · {post.readTime}
                    </p>
                </div>

                <div className="hero-enter hero-enter-delay-3 mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-white/[0.08]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={post.cover.url}
                        alt={post.cover.alt}
                        width={1200}
                        height={750}
                        className="aspect-[2/1] w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}