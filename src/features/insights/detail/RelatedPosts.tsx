import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { InsightsContent, PostSummary } from "@/types/insights";
import { PostCard } from "../PostCard";

interface RelatedPostsProps {
    title: string;
    items: PostSummary[];
    readLabel: InsightsContent["list"]["readLabel"];
}

export function RelatedPosts({ title, items, readLabel }: RelatedPostsProps) {
    if (items.length === 0) return null;

    return (
        <Section id="related" className="border-t border-white/[0.06]">
            <Reveal>
                <h2 className="section-heading">{title}</h2>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((post, index) => (
                    <Reveal key={post.id} delay={(index % 3) * 0.07} className="h-full">
                        <PostCard post={post} readLabel={readLabel} />
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}