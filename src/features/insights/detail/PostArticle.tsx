import { Section } from "@/components/layout/Section";
import type { InsightsContent, Post } from "@/types/insights";

interface PostArticleProps {
    post: Post;
    labels: InsightsContent["detail"];
}

function initials(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

export function PostArticle({ post, labels }: PostArticleProps) {
    // Stable ids for the contents list. Headings are numbered in order.
    let headingCount = 0;
    const blocks = post.blocks.map((block) =>
        block.type === "heading"
            ? { ...block, id: `section-${++headingCount}` }
            : { ...block, id: undefined },
    );
    const toc = blocks.flatMap((block) =>
        block.type === "heading" && block.id ? [{ id: block.id, text: block.text }] : [],
    );

    // Structured data for search engines.
    const jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        author: { "@type": "Person", name: post.author.name },
        keywords: post.tags.join(", "),
    }).replace(/</g, "\\u003c");

    return (
        <Section id="article">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLd }}
            />

            <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
                {/* Article */}
                <article className="mx-auto w-full max-w-3xl">
                    <p className="text-lg leading-9 text-slate-200">{post.excerpt}</p>

                    <div className="mt-10 space-y-6">
                        {blocks.map((block, index) => {
                            switch (block.type) {
                                case "heading":
                                    return (
                                        <h2
                                            key={index}
                                            id={block.id}
                                            className="pt-6 text-2xl font-semibold tracking-tight text-white"
                                        >
                                            {block.text}
                                        </h2>
                                    );
                                case "paragraph":
                                    return (
                                        <p
                                            key={index}
                                            className="text-base leading-8 text-[var(--muted)]"
                                        >
                                            {block.text}
                                        </p>
                                    );
                                case "list":
                                    return (
                                        <ul key={index} className="space-y-3">
                                            {block.items.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex gap-3 text-base leading-8 text-slate-300"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="mt-3 size-1.5 shrink-0 rounded-full bg-blue-400"
                                                    />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    );
                                case "quote":
                                    return (
                                        <blockquote
                                            key={index}
                                            className="rounded-r-xl border-l-2 border-blue-400 bg-white/[0.03] px-6 py-5"
                                        >
                                            <p className="text-lg leading-8 text-slate-100">
                                                {block.text}
                                            </p>
                                            {block.cite && (
                                                <footer className="mt-3 text-xs text-slate-500">
                                                    {block.cite}
                                                </footer>
                                            )}
                                        </blockquote>
                                    );
                            }
                        })}
                    </div>

                    {post.tags.length > 0 && (
                        <div className="mt-14 border-t border-white/[0.08] pt-6">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                {labels.tagsLabel}
                            </p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <li
                                        key={tag}
                                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </article>

                {/* Sidebar */}
                <aside className="space-y-6 lg:sticky lg:top-28">
                    {toc.length > 0 && (
                        <nav
                            aria-label={labels.tocTitle}
                            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
                        >
                            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                {labels.tocTitle}
                            </h2>
                            <ol className="mt-4 space-y-3">
                                {toc.map((item) => (
                                    <li key={item.id}>
                                        <a
                                            href={`#${item.id}`}
                                            className="text-sm text-slate-400 transition-colors hover:text-blue-300"
                                        >
                                            {item.text}
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    )}

                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                            {labels.authorLabel}
                        </p>
                        <div className="mt-4 flex items-center gap-3">
                            <span
                                aria-hidden="true"
                                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-xs font-semibold text-blue-300"
                            >
                                {initials(post.author.name)}
                            </span>
                            <div>
                                <p className="text-sm font-medium text-white">
                                    {post.author.name}
                                </p>
                                <p className="text-xs text-slate-500">{post.author.role}</p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </Section>
    );
}