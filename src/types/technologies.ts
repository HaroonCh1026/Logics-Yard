import type { Cta, IconName, Stat } from "@/types/home";

export interface TechItem {
    name: string;
    note: string;
}

export interface TechCategory {
    id: string;
    label: string;
    icon: IconName;
    description: string;
    items: TechItem[];
}

export interface ExpertiseArea {
    id: string;
    title: string;
    description: string;
    icon: IconName;
    points: string[];
}

export interface Principle {
    title: string;
    description: string;
}

export interface Certification {
    id: string;
    name: string;
    issuer: string;
}

export interface TechnologiesContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        primaryCta: Cta;
        secondaryCta: Cta;
        stats: Stat[];
    };
    stack: {
        eyebrow: string;
        title: string;
        description: string;
        categories: TechCategory[];
        toolsLabel: string;
    };
    expertise: {
        eyebrow: string;
        title: string;
        description: string;
        items: ExpertiseArea[];
    };
    approach: {
        eyebrow: string;
        title: string;
        description: string;
        items: Principle[];
    };
    certifications: {
        eyebrow: string;
        title: string;
        description: string;
        items: Certification[];
    };
}2