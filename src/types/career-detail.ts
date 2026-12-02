import type { JobPreview } from "@/types/careers";

export interface JobDetail {
    id: string; // used as the URL slug
    title: string;
    department: string;
    location: string;
    type: string;
    level: string;
    postedAt: string;
    summary: string;
    about: string[];
    responsibilities: string[];
    requirements: string[];
    niceToHave: string[];
    techStack: string[];
}

export interface ProcessStep {
    title: string;
    description: string;
}

export interface CareerDetailContent {
    backLabel: string;
    applyLabel: string;
    overviewTitle: string;
    sections: {
        about: string;
        responsibilities: string;
        requirements: string;
        niceToHave: string;
        techStack: string;
    };
    process: {
        eyebrow: string;
        title: string;
        steps: ProcessStep[];
    };
    apply: {
        eyebrow: string;
        title: string;
        description: string;
        consent: string;
        submitLabel: string;
        successMessage: string;
        errorMessage: string;
    };
    related: {
        title: string;
    };
}

export interface JobPageData {
    job: JobDetail;
    related: JobPreview[];
    content: CareerDetailContent;
}