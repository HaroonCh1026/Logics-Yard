import type { CaseStudyTone } from "@/types/home";
import type { CaseStudyFull, WorkContent } from "@/types/work";

// Placeholder content. Later this comes from the admin dashboard / API.

interface CaseInput {
    id: string;
    client: string;
    industry: string;
    title: string;
    summary: string;
    tone: CaseStudyTone;
    metric: { value: string; label: string };
    results: { value: string; label: string }[];
    services: string[];
    technologies: string[];
    duration: string;
    featured?: boolean;
}

function study(input: CaseInput): CaseStudyFull {
    const shot = (n: number) => ({
        // Placeholder image. Replace this URL later.
        url: `https://placehold.co/1200x750/0d1422/78aaff/png?text=${encodeURIComponent(
            `${input.client} screen ${n}`,
        )}`,
        alt: `${input.client} project screenshot placeholder ${n}`,
    });

    return {
        ...input,
        year: "2026",
        challenge: [
            `Placeholder copy: ${input.client} needed a more dependable way to deliver for its customers, but the existing systems were slow to change and costly to run.`,
            "Placeholder copy: the team also had tight deadlines and could not afford downtime while the work was under way.",
        ],
        solution: [
            "Placeholder copy: we started with a short discovery phase to agree goals, risks and a clear scope, then delivered in small releases so progress was visible every week.",
            "Placeholder copy: the new platform was built on modern, well-supported tools, with automated testing and monitoring from the first release.",
        ],
        gallery: [shot(1), shot(2)],
        quote: {
            text: "Placeholder testimonial: the team understood our goals quickly and delivered a platform we could rely on from day one.",
            author: "Client Name",
            role: `CTO, ${input.client}`,
        },
    };
}

export const caseStudies: CaseStudyFull[] = [
    study({
        id: "cloud-migration-without-downtime",
        client: "Placeholder Client A",
        industry: "Finance",
        title: "Cloud migration without downtime",
        summary:
            "Placeholder: moved a legacy platform to modern cloud infrastructure while keeping every service online.",
        tone: "blue",
        featured: true,
        metric: { value: "$750k", label: "Saved per year" },
        results: [
            { value: "$750k", label: "Saved per year" },
            { value: "99.99%", label: "Uptime after migration" },
            { value: "60%", label: "Faster deployments" },
        ],
        services: ["Cloud & Infrastructure", "DevOps"],
        technologies: ["AWS", "Terraform", "Docker", "GitHub Actions"],
        duration: "6 months",
    }),
    study({
        id: "storefront-rebuilt-for-speed",
        client: "Placeholder Client B",
        industry: "Retail",
        title: "A storefront rebuilt for speed",
        summary:
            "Placeholder: replaced a slow monolith with a fast, scalable web platform and automated releases.",
        tone: "indigo",
        metric: { value: "3x", label: "Faster releases" },
        results: [
            { value: "3x", label: "Faster releases" },
            { value: "92", label: "Lighthouse performance score" },
            { value: "28%", label: "More completed checkouts" },
        ],
        services: ["Web Development", "Product Engineering"],
        technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
        duration: "5 months",
    }),
    study({
        id: "support-workflows-with-ai",
        client: "Placeholder Client C",
        industry: "Services",
        title: "Support workflows with AI",
        summary:
            "Placeholder: added an AI assistant with human handoff to handle routine requests around the clock.",
        tone: "cyan",
        metric: { value: "40%", label: "Fewer support tickets" },
        results: [
            { value: "40%", label: "Fewer support tickets" },
            { value: "24/7", label: "Response coverage" },
            { value: "2 min", label: "Average first response" },
        ],
        services: ["AI & Automation"],
        technologies: ["LLM APIs", "RAG pipelines", "Node.js", "PostgreSQL"],
        duration: "3 months",
    }),
    study({
        id: "patient-portal-for-clinics",
        client: "Placeholder Client D",
        industry: "Healthcare",
        title: "A secure portal for patients and clinics",
        summary:
            "Placeholder: built a compliant portal for bookings, records and messaging, with strong access controls.",
        tone: "blue",
        metric: { value: "45%", label: "Fewer missed appointments" },
        results: [
            { value: "45%", label: "Fewer missed appointments" },
            { value: "12k", label: "Active patients" },
            { value: "0", label: "Security incidents" },
        ],
        services: ["Web Development", "Cyber Security"],
        technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
        duration: "8 months",
    }),
    study({
        id: "fleet-tracking-mobile-app",
        client: "Placeholder Client E",
        industry: "Logistics",
        title: "Fleet tracking in drivers' pockets",
        summary:
            "Placeholder: a mobile app that gives drivers and dispatchers one live view of every delivery.",
        tone: "indigo",
        metric: { value: "18%", label: "Lower fuel costs" },
        results: [
            { value: "18%", label: "Lower fuel costs" },
            { value: "35%", label: "Fewer late deliveries" },
            { value: "4.8", label: "Average app store rating" },
        ],
        services: ["Mobile Development"],
        technologies: ["React Native", "Node.js", "Redis", "Firebase"],
        duration: "5 months",
    }),
    study({
        id: "learning-platform-for-schools",
        client: "Placeholder Client F",
        industry: "Education",
        title: "A learning platform that scales with demand",
        summary:
            "Placeholder: rebuilt a course platform so thousands of students can learn at the same time without slowdowns.",
        tone: "cyan",
        metric: { value: "10x", label: "More concurrent learners" },
        results: [
            { value: "10x", label: "More concurrent learners" },
            { value: "70%", label: "Lower hosting cost per user" },
            { value: "95%", label: "Learner satisfaction" },
        ],
        services: ["Product Engineering", "Cloud & Infrastructure"],
        technologies: ["Next.js", "NestJS", "PostgreSQL", "Kubernetes"],
        duration: "7 months",
    }),
];

export const workContent: WorkContent = {
    hero: {
        eyebrow: "Our work",
        title: "Results our clients can measure",
        description:
            "Placeholder copy: a selection of projects where thoughtful engineering turned complex problems into measurable outcomes.",
        stats: [
            { value: 250, suffix: "+", label: "Projects delivered" },
            { value: 98, suffix: "%", label: "Client satisfaction" },
            { value: 15, suffix: "+", label: "Industries served" },
            { value: 15, suffix: "+", label: "Years of experience" },
        ],
    },
    list: {
        allLabel: "All industries",
        featuredLabel: "Featured case study",
        readLabel: "Read case study",
        emptyMessage: "No case studies in this industry yet.",
    },
    detail: {
        backLabel: "All case studies",
        factsTitle: "Project facts",
        factLabels: {
            client: "Client",
            industry: "Industry",
            year: "Year",
            duration: "Duration",
            services: "Services",
            technologies: "Technologies",
        },
        challengeTitle: "The challenge",
        solutionTitle: "Our solution",
        resultsEyebrow: "Results",
        resultsTitle: "What changed",
        galleryEyebrow: "The work",
        galleryTitle: "A closer look",
        relatedTitle: "More case studies",
        ctaLabel: "Start a similar project",
    },
};