import type {
    InsightsContent,
    Post,
    PostAuthor,
    PostBlock,
} from "@/types/insights";

// Placeholder content. Later this comes from the admin dashboard / API.

const authors: PostAuthor[] = [
    { name: "Author One", role: "Head of Engineering" },
    { name: "Author Two", role: "Senior Cloud Architect" },
    { name: "Author Three", role: "Product Lead" },
];

// Placeholder article body. Replace per post later.
function body(topic: string): PostBlock[] {
    return [
        {
            type: "paragraph",
            text: `Placeholder copy: ${topic} is one of the questions we hear most from growing teams. This article walks through the practical side, without the jargon.`,
        },
        { type: "heading", text: "Why it matters" },
        {
            type: "paragraph",
            text: "Placeholder copy: small decisions made early tend to compound. Getting the foundations right saves time, money and a lot of rework later on.",
        },
        {
            type: "list",
            items: [
                "Start from the business goal, not the tool",
                "Prefer simple, proven approaches over fashionable ones",
                "Measure results so you know what is working",
                "Keep documentation close to the code",
            ],
        },
        { type: "heading", text: "A practical approach" },
        {
            type: "paragraph",
            text: "Placeholder copy: break the work into small steps that each deliver something useful. That keeps risk low and makes progress visible to everyone involved.",
        },
        {
            type: "quote",
            text: "Placeholder quote: good engineering is mostly about making the right thing easy to do.",
            cite: "Logics Yard team",
        },
        { type: "heading", text: "Common mistakes to avoid" },
        {
            type: "paragraph",
            text: "Placeholder copy: the most common problems are rarely technical. Unclear ownership, missing feedback loops and rushed handovers cause far more trouble than any single technology choice.",
        },
        { type: "heading", text: "Next steps" },
        {
            type: "paragraph",
            text: "Placeholder copy: if you would like a second opinion on your own situation, our team is happy to talk it through with no obligation.",
        },
    ];
}

function post(
    id: string,
    title: string,
    excerpt: string,
    category: string,
    publishedAt: string,
    readTime: string,
    tags: string[],
    authorIndex: number,
    featured = false,
): Post {
    return {
        id,
        title,
        excerpt,
        category,
        tags,
        publishedAt,
        readTime,
        author: authors[authorIndex],
        // Placeholder image. Replace this URL later.
        cover: {
            url: `https://placehold.co/1200x750/0d1422/78aaff/png?text=${encodeURIComponent(category)}`,
            alt: `${title} cover placeholder`,
        },
        featured,
        blocks: body(title.toLowerCase()),
    };
}

export const posts: Post[] = [
    post(
        "cloud-migration-checklist",
        "A practical checklist for migrating to the cloud",
        "Placeholder: the steps that keep a migration predictable, from inventory and sizing to cutover and rollback.",
        "Cloud",
        "2026-11-18",
        "7 min read",
        ["Cloud", "Migration", "Infrastructure"],
        1,
        true,
    ),
    post(
        "ai-assistants-with-human-handoff",
        "Designing AI assistants that hand off to humans well",
        "Placeholder: how to automate routine requests while making sure people can always reach a person.",
        "AI",
        "2026-11-04",
        "6 min read",
        ["AI", "Automation", "Support"],
        0,
    ),
    post(
        "nextjs-performance-basics",
        "Next.js performance basics for marketing sites",
        "Placeholder: the handful of habits that take most sites from average to a Lighthouse score above 90.",
        "Web",
        "2026-10-22",
        "5 min read",
        ["Web", "Next.js", "Performance"],
        0,
    ),
    post(
        "security-habits-for-small-teams",
        "Security habits every small team should have",
        "Placeholder: low-cost practices that remove most of the everyday risk, without a dedicated security team.",
        "Security",
        "2026-10-09",
        "6 min read",
        ["Security", "Best practices"],
        1,
    ),
    post(
        "scoping-a-software-project",
        "How to scope a software project without the surprises",
        "Placeholder: turning a rough idea into a plan with clear milestones, costs and decision points.",
        "Product",
        "2026-09-25",
        "8 min read",
        ["Product", "Planning"],
        2,
    ),
    post(
        "automating-repetitive-workflows",
        "Automating repetitive workflows: where to start",
        "Placeholder: finding the processes that are worth automating first, and how to prove the value quickly.",
        "AI",
        "2026-09-11",
        "5 min read",
        ["Automation", "Productivity"],
        2,
    ),
    post(
        "choosing-a-database",
        "Choosing between MongoDB and PostgreSQL",
        "Placeholder: a plain comparison of when each database fits, based on data shape and team habits.",
        "Web",
        "2026-08-28",
        "7 min read",
        ["Databases", "Architecture"],
        0,
    ),
    post(
        "zero-downtime-deployments",
        "Zero-downtime deployments, explained simply",
        "Placeholder: the patterns behind releasing during business hours without anyone noticing.",
        "Cloud",
        "2026-08-14",
        "6 min read",
        ["DevOps", "Cloud"],
        1,
    ),
];

export const insightsContent: InsightsContent = {
    hero: {
        eyebrow: "Insights",
        title: "Ideas and practical guidance",
        description:
            "Placeholder copy: articles from our engineers and consultants on cloud, AI, web development and security.",
    },
    list: {
        allLabel: "All",
        searchLabel: "Search articles",
        searchPlaceholder: "Search articles",
        emptyMessage: "No articles match your search. Try a different word or category.",
        featuredLabel: "Featured",
        readLabel: "Read article",
    },
    detail: {
        backLabel: "All insights",
        tocTitle: "On this page",
        authorLabel: "Written by",
        tagsLabel: "Topics",
        relatedTitle: "Keep reading",
    },
    newsletter: {
        eyebrow: "Newsletter",
        title: "Get new articles in your inbox",
        description:
            "Placeholder copy: a short email when we publish something worth reading. No spam, unsubscribe any time.",
        placeholder: "Enter your email",
        consent:
            "I agree to the Privacy Policy and give my permission to process my personal data for the purposes specified in the Privacy Policy.",
        submitLabel: "Subscribe",
    },
};