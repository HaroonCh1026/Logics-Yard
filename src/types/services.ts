import type { Cta, IconName } from "@/types/home";

export interface ImageAsset {
    url: string;
    alt: string;
}

export interface ServiceCard {
    id: string;
    title: string;
    description: string;
    icon: IconName;
    href: string;
}

export interface ServicesContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        image: ImageAsset;
        lead: string;
    };
    overview: {
        title: string;
        columns: string[];
    };
    services: ServiceCard[];
    why: {
        title: string;
        description: string;
        cta: Cta;
        image: ImageAsset;
    };
    contact: {
        eyebrow: string;
        title: string;
        description: string;
        phoneLabel: string;
        phone: string;
        benefitsTitle: string;
        benefits: string[];
        stepsTitle: string;
        steps: string[];
        form: {
            title: string;
            topics: string[];
            submitLabel: string;
            successMessage: string;
            errorMessage: string;
        };
    };
}