import type { Cta } from "@/types/home";
import type { ImageAsset } from "@/types/services";

export interface DetailFeature {
    title: string;
    description: string;
}

export interface DetailTestimonial {
    id: string;
    quote: string;
    author: string;
    role: string;
}

export interface DetailBadge {
    label: string;
    value: string;
    note: string;
}

export interface ServiceDetailContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        cta: Cta;
    };
    benefits: {
        title: string;
        description: string;
        bullets: string[];
        features: DetailFeature[];
        image: ImageAsset;
    };
    split: {
        title: string;
        description: string;
        image: ImageAsset;
    };
    tools: {
        title: string;
        description: string;
        items: DetailFeature[];
    };
    testimonials: {
        title: string;
        items: DetailTestimonial[];
        badges: DetailBadge[];
    };
}