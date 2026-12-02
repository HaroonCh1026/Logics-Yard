import type { Cta } from "@/types/home";
import type { ImageAsset } from "@/types/services";

export interface CareerBenefit {
    id: string;
    title: string;
    description: string;
}

export interface JobPreview {
    id: string;
    title: string;
    department: string;
    location: string;
    type: string;
    href: string;
}

export interface CareersContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        cta: Cta;
        image: ImageAsset;
    };
    people: {
        eyebrow: string;
        paragraphs: string[];
    };
    video: {
        poster: ImageAsset;
        /** Optional. When empty, the play badge is decorative only. */
        videoUrl: string;
        playLabel: string;
    };
    grow: {
        title: string;
        columns: string[];
    };
    benefits: {
        eyebrow: string;
        title: string;
        items: CareerBenefit[];
        cta: Cta;
    };
    positions: {
        eyebrow: string;
        title: string;
        description: string;
        items: JobPreview[];
        emptyMessage: string;
    };
    board: {
        title: string;
        description: string;
        cta: Cta;
        image: ImageAsset;
    };
}