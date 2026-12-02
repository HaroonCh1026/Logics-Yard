import type { ImageAsset } from "@/types/services";

export type PostBlock =
    | { type: "paragraph"; text: string }
    | { type: "heading"; text: string }
    | { type: "list"; items: string[] }
    | { type: "quote"; text: string; cite?: string };

export interface PostAuthor {
    name: string;
    role: string;
}

export interface Post {
    id: string; // used as the URL slug
    title: string;
    excerpt: string;
    category: string;
    tags: string[];
    publishedAt: string; // ISO date, for example "2026-11-18"
    readTime: string;
    author: PostAuthor;
    cover: ImageAsset;
    featured?: boolean;
    blocks: PostBlock[];
}

/** List pages never need the article body, so it is not sent to the browser. */
export type PostSummary = Omit<Post, "blocks">;

export interface NewsletterCopy {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
    consent: string;
    submitLabel: string;
}

export interface InsightsContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
    };
    list: {
        allLabel: string;
        searchLabel: string;
        searchPlaceholder: string;
        emptyMessage: string;
        featuredLabel: string;
        readLabel: string;
    };
    detail: {
        backLabel: string;
        tocTitle: string;
        authorLabel: string;
        tagsLabel: string;
        relatedTitle: string;
    };
    newsletter: NewsletterCopy;
}

export interface InsightsListData {
    content: InsightsContent;
    posts: PostSummary[];
    categories: string[];
}

export interface PostPageData {
    post: Post;
    related: PostSummary[];
    content: InsightsContent;
}