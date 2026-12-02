import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NewsletterBand } from "@/features/insights";
import { PostArticle, PostHero, RelatedPosts } from "@/features/insights/detail";
import { getPost, getPostSlugs } from "@/features/insights/detail/api";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPost(slug);

  if (!data) return { title: "Article not found | Logics Yard" };

  return {
    title: `${data.post.title} | Insights | Logics Yard`,
    description: data.post.excerpt,
  };
}

// Reads the URL (params), so it must render inside <Suspense>.
async function PostContent({ params }: PostPageProps) {
  const { slug } = await params;
  const data = await getPost(slug);

  if (!data) notFound();

  const { post, related, content } = data;

  return (
    <>
      <PostHero post={post} backLabel={content.detail.backLabel} />
      <PostArticle post={post} labels={content.detail} />
      <RelatedPosts
        title={content.detail.relatedTitle}
        items={related}
        readLabel={content.list.readLabel}
      />
      <NewsletterBand content={content.newsletter} />
    </>
  );
}

export default function PostPage(props: PostPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <PostContent {...props} />
    </Suspense>
  );
}