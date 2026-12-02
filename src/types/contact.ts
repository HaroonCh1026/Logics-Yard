export type ContactMethodKind = "phone" | "email" | "location" | "hours";

export interface ContactMethod {
    id: string;
    kind: ContactMethodKind;
    title: string;
    value: string;
    note: string;
    /** tel:, mailto: or a URL. Omit for plain text cards. */
    href?: string;
}

export interface Office {
    id: string;
    name: string;
    address: string[];
    phone: string;
    email: string;
    hours: string;
    /** Used to build the directions link. */
    mapQuery: string;
    primary?: boolean;
}

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export interface ContactContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        badges: string[];
    };
    methods: {
        items: ContactMethod[];
    };
    main: {
        eyebrow: string;
        title: string;
        description: string;
        stepsTitle: string;
        steps: { title: string; description: string }[];
        promisesTitle: string;
        promises: string[];
    };
    offices: {
        eyebrow: string;
        title: string;
        description: string;
        items: Office[];
        mapLabel: string;
        directionsLabel: string;
    };
    faq: {
        eyebrow: string;
        title: string;
        description: string;
        items: FaqItem[];
    };
}