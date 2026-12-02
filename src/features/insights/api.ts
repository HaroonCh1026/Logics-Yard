import type { InsightsListData, PostSummary } from "@/types/insights";
import { insightsContent, posts } from "./data";

export function toSummary(post: (typeof posts)[number]): PostSummary {
    // Drop the article body so list pages never ship it to the browser.
    const { blocks, ...summary } = post;
    void blocks;
    return summary;
}

export async function getInsightsList(): Promise<InsightsListData> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/insights`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    const sorted = [...posts].sort((a, b) =>
        b.publishedAt.localeCompare(a.publishedAt),
    );
    const categories = Array.from(new Set(sorted.map((item) => item.category)));

    return {
        content: insightsContent,
        posts: sorted.map(toSummary),
        categories,
    };
}