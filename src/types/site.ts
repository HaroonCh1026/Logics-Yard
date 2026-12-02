import type { Cta } from "@/types/home";

export interface FooterLink {
    label: string;
    href: string;
}

export interface FooterSocial extends FooterLink {
    short: string; // glyph shown until real icons are added
}

export interface FooterColumn {
    title: string;
    links: FooterLink[];
}

export interface FooterContent {
    brand: { name: string; tagline: string };
    columns: FooterColumn[];
    newsletter: {
        title: string;
        placeholder: string;
        consent: string;
        submitLabel: string;
    };
    consultation: {
        cta: Cta;
        imageUrl: string;
        imageAlt: string;
    };
    rating: {
        label: string;
        source: string;
        stars: number; // 1 to 5
        count: string;
    };
    contact: {
        location: string[];
        phone: string;
        email: string;
    };
    social: FooterSocial[];
    legal: FooterLink[];
    copyright: string;
}