import type { Cta } from "@/types/home";
import type { ImageAsset } from "@/types/services";

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    image: ImageAsset;
    /** Short bio shown when "View more" is opened (leadership cards). */
    bio?: string;
    /** LinkedIn profile URL. The icon only shows when this is set. */
    linkedin?: string;
}

export interface TeamContent {
    hero: {
        eyebrow: string;
        title: string;
        description: string;
        image: ImageAsset;
        intro: string;
    };
    leadership: {
        title: string;
        members: TeamMember[];
    };
    members: {
        title: string;
        badge: Cta;
        items: TeamMember[];
    };
    support: {
        title: string;
        description: string;
        cta: Cta;
        image: ImageAsset;
    };
}