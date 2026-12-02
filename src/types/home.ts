export type IconName =
    | "Layers"
    | "Code"
    | "Bot"
    | "Cloud"
    | "ShieldCheck"
    | "Smartphone"
    | "CircleDollarSign"
    | "Lightbulb"
    | "Users"
    | "TrendingUp"
    | "ArrowUpRight"
    | "Activity"
    | "Landmark"
    | "HeartPulse"
    | "ShoppingCart"
    | "GraduationCap"
    | "Factory"
    | "Truck"
    | "Star";

export interface Cta {
    label: string;
    href: string;
}

export interface Stat {
    value: number;
    suffix?: string;
    label: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: IconName;
    href: string;
}

export interface Benefit {
    title: string;
    description: string;
    icon: IconName;
}

export interface Industry {
    id: string;
    title: string;
    description: string;
    icon: IconName;
}

export interface TechGroup {
    id: string;
    title: string;
    items: string[];
}

export type CaseStudyTone = "blue" | "indigo" | "cyan";

export interface CaseStudy {
    id: string;
    client: string;
    industry: string;
    title: string;
    summary: string;
    metric: { value: string; label: string };
    tags: string[];
    href: string;
    tone: CaseStudyTone;
}

export interface Testimonial {
    id: string;
    quote: string;
    author: string;
    role: string;
    company: string;
    rating: number; // 1 to 5
}

interface SectionIntro {
    eyebrow: string;
    title: string;
    description: string;
}

export interface HomeContent {
    hero: {
        eyebrow: string;
        title: string;
        highlight: string;
        description: string;
        primaryCta: Cta;
        secondaryCta: Cta;
        panel: {
            title: string;
            status: string;
            metrics: { label: string; value: string; progress: number }[];
        };
    };
    stats: Stat[];
    intro: {
        eyebrow: string;
        title: string;
        description: string;
        cta: Cta;
        benefits: Benefit[];
    };
    services: {
        eyebrow: string;
        title: string;
        description: string;
        cta: Cta;
        items: Service[];
    };
    industries: SectionIntro & {
        items: Industry[];
    };
    technologies: SectionIntro & {
        cta: Cta;
        groups: TechGroup[];
    };
    successStories: SectionIntro & {
        cta: Cta;
        items: CaseStudy[];
    };
    testimonials: SectionIntro & {
        items: Testimonial[];
    };
}