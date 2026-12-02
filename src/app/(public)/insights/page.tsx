import type { Metadata } from "next";
import { InsightsHero, NewsletterBand, PostExplorer } from "@/features/insights";
import { getInsightsList } from "@/features/insights/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Insights | Logics Yard",
  description:
    "Placeholder description: articles on cloud, AI, web development and security from the Logics Yard team.",
};

export default async function InsightsPage() {
  const { content, posts, categories } = await getInsightsList();

  return (
    <>
      <InsightsHero content={content.hero} />
      <PostExplorer posts={posts} categories={categories} labels={content.list} />
      <NewsletterBand content={content.newsletter} />
    </>
  );
}