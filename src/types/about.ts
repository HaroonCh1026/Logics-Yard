import type { Cta, IconName } from "@/types/home";
import type { ImageAsset } from "@/types/services";

export interface TimelineItem {
    id: string;
    title: string;
    description: string;
    image: ImageAsset;
}

export interface ValueItem {
    id: string;
    title: string;
    description: string;
    icon: IconName;
}

export interface AwardLogo {
    id: string;
    name: string;
    image: ImageAsset;
}

export interface AboutContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
    };
    timeline: TimelineItem[];
    whyUs: {
        eyebrow: string;
        text: string;
        cta: Cta;
    };
    values: {
        eyebrow: string;
        title: string;
        items: ValueItem[];
    };
    team: {
        title: string;
        description: string;
        cta: Cta;
    };
    awards: {
        label: string;
        items: AwardLogo[];
    };
    together: {
        title: string;
        paragraphs: string[];
        cta: Cta;
        image: ImageAsset;
    };
}