import type { PostPageData } from "@/types/insights";
import { toSummary } from "../api";
import { insightsContent, posts } from "../data";

export async function getPostSlugs(): Promise<string[]> {
    // Later: fetch the list of published post slugs from the API.
    return posts.map((post) => post.id);
}

export async function getPost(slug: string): Promise<PostPageData | null> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/insights/${slug}`, {
    //     next: { revalidate: 60 },
    // });
    // if (!res.ok) return null;
    // return res.json();
    const post = posts.find((item) => item.id === slug);
    if (!post) return null;

    // Same category first, then the newest of the rest.
    const related = posts
        .filter((item) => item.id !== post.id)
        .sort((a, b) => {
            const sameA = a.category === post.category ? 1 : 0;
            const sameB = b.category === post.category ? 1 : 0;
            return sameB - sameA || b.publishedAt.localeCompare(a.publishedAt);
        })
        .slice(0, 3)
        .map(toSummary);

    return { post, related, content: insightsContent };
}