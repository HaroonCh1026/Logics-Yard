import type { CaseStudyTone, Stat } from "@/types/home";
import type { ImageAsset } from "@/types/services";

export interface CaseMetric {
    value: string;
    label: string;
}

export interface CaseStudyFull {
    id: string; // used as the URL slug
    client: string;
    industry: string;
    title: string;
    summary: string;
    tone: CaseStudyTone;
    featured?: boolean;
    year: string;
    duration: string;
    services: string[];
    technologies: string[];
    metric: CaseMetric; // headline result, used on cards
    challenge: string[];
    solution: string[];
    results: CaseMetric[];
    gallery: ImageAsset[];
    quote: { text: string; author: string; role: string };
}

/** List pages do not need the long article fields, so they are not sent to the browser. */
export type CaseSummary = Pick<
    CaseStudyFull,
    "id" | "client" | "industry" | "title" | "summary" | "tone" | "featured" | "metric" | "services"
>;

export interface WorkContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        stats: Stat[];
    };
    list: {
        allLabel: string;
        featuredLabel: string;
        readLabel: string;
        emptyMessage: string;
    };
    detail: {
        backLabel: string;
        factsTitle: string;
        factLabels: {
            client: string;
            industry: string;
            year: string;
            duration: string;
            services: string;
            technologies: string;
        };
        challengeTitle: string;
        solutionTitle: string;
        resultsEyebrow: string;
        resultsTitle: string;
        galleryEyebrow: string;
        galleryTitle: string;
        relatedTitle: string;
        ctaLabel: string;
    };
}

export interface WorkListData {
    content: WorkContent;
    cases: CaseSummary[];
    industries: string[];
}

export interface CasePageData {
    study: CaseStudyFull;
    related: CaseSummary[];
    content: WorkContent;
}