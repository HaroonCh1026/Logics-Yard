import type { ImageAsset } from "@/types/services";
import type { TeamContent, TeamMember } from "@/types/team";

// Placeholder portrait. Replace the URL with a real photo later.
const portrait = (label: string): ImageAsset => ({
    url: `https://placehold.co/600x750/0d1422/78aaff/png?text=${encodeURIComponent(label)}`,
    alt: `${label} placeholder portrait`,
});

const person = (
    id: string,
    name: string,
    role: string,
    extra?: { bio?: string; linkedin?: string },
): TeamMember => ({ id, name, role, image: portrait(name), ...extra });

// Placeholder content. Later this comes from the admin dashboard / API.
export const teamContent: TeamContent = {
    hero: {
        eyebrow: "Team",
        title: "Get to know us better",
        description:
            "Placeholder copy: our staff holds a wide variety of industry-recognized certifications and degrees.",
        // Placeholder image. Replace this URL later.
        image: {
            url: "https://placehold.co/1600x480/0d1422/78aaff/png?text=Team+banner",
            alt: "Placeholder team banner",
        },
        intro:
            "Placeholder copy: one of the many ways we deliver the best possible service is our continued investment in the education and growth of our people. We hire only highly skilled professionals and keep them up to date with the latest technologies, so we can help you win and grow your business.",
    },
        leadership: {
        title: "Meet the leadership team",
        members: [
            person("l1", "Leader One", "CEO", {
                bio: "Placeholder bio: an accomplished technology leader with decades of experience helping build industry-leading, technology-intensive companies.",
                linkedin: "https://www.linkedin.com",
            }),
            person("l2", "Leader Two", "Founder & Co-President", {
                bio: "Placeholder bio: oversees the company's strategic vision while driving growth and establishing the company as the leading partner of choice for mid-market buyers of IT.",
                linkedin: "https://www.linkedin.com",
            }),
            person("l3", "Leader Three", "Marketing Director", {
                bio: "Placeholder bio: leads with a customer-focused and insights-driven approach to branding, communications, demand generation and partner marketing.",
                linkedin: "https://www.linkedin.com",
            }),
            person("l4", "Leader Four", "Chief Marketing Officer", {
                bio: "Placeholder bio: a passionate leader with 20 years of experience that spans marketing and communications at industry-leading organizations.",
                linkedin: "https://www.linkedin.com",
            }),
        ],
    },
    members: {
        title: "Meet some of our 80+ team members",
        badge: { label: "We are hiring", href: "/careers" },
        items: [
            person("m1", "Member One", "Team Lead"),
            person("m2", "Member Two", "Team Lead"),
            person("m3", "Member Three", "Senior Backend Developer"),
            person("m4", "Member Four", "Senior Developer"),
            person("m5", "Member Five", "QA Engineer"),
            person("m6", "Member Six", "Senior Android Developer"),
            person("m7", "Member Seven", "DevOps Engineer"),
            person("m8", "Member Eight", "DevOps Engineer"),
        ],
    },
    support: {
        title: "Our team is here to support your team",
        description:
            "Placeholder copy: with years of IT experience, our engineers, consultants and account managers focus on your business and how we can help you reach your goals. Contact us today for an initial consultation.",
        cta: { label: "Get in touch", href: "/contact" },
        // Placeholder image. Replace this URL later.
        image: {
            url: "https://placehold.co/1000x760/0d1422/78aaff/png?text=Image",
            alt: "Placeholder illustration",
        },
    },
};