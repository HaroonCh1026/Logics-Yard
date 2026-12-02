import type { FooterContent } from "@/types/site";

// Placeholder content. Later this comes from the admin dashboard / API.
export const footerContent: FooterContent = {
    brand: {
        name: "LOGICS YARD",
        tagline: "Engineering what's next.",
    },
    columns: [
        {
            title: "Solutions",
            links: [
                { label: "Product Engineering", href: "/services" },
                { label: "Mobile Development", href: "/services" },
                { label: "Web Development", href: "/services" },
                { label: "Cloud & Infrastructure", href: "/technologies" },
                { label: "AI & Automation", href: "/services" },
                { label: "Cyber Security", href: "/services" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About us", href: "/about" },
                { label: "Insights", href: "/insights" },
                { label: "Our team", href: "/team" },
                { label: "Case studies", href: "/work" },
                { label: "Careers", href: "/careers" },
                { label: "Technologies", href: "/technologies" },
            ],
        },
    ],
    newsletter: {
        title: "Stay up to date",
        placeholder: "Don't miss out on updates",
        consent:
            "I agree to the Privacy Policy and give my permission to process my personal data for the purposes specified in the Privacy Policy.",
        submitLabel: "Send",
    },
    consultation: {
        cta: { label: "Schedule Consultation", href: "/contact" },
        // Placeholder image. Replace this URL later.
        imageUrl: "https://placehold.co/300x300/0d1422/78aaff/png?text=Image",
        imageAlt: "Placeholder illustration",
    },
    rating: {
        label: "Reviewed on",
        source: "Review platform",
        stars: 5,
        count: "31 reviews",
    },
    contact: {
        location: ["Lahore, Punjab", "Pakistan"],
        phone: "+92-324-4748714",
        email: "hello@example.com",
    },
    social: [
        { label: "LinkedIn", short: "in", href: "https://www.linkedin.com" },
        { label: "GitHub", short: "GH", href: "https://github.com" },
        { label: "X", short: "X", href: "https://x.com" },
        { label: "Facebook", short: "f", href: "https://www.facebook.com" },
        { label: "YouTube", short: "YT", href: "https://www.youtube.com" },
    ],
    legal: [
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
    ],
    copyright: "Logics Yard. All rights reserved.",
};