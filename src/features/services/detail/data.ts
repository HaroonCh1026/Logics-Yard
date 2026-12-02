import type { ServiceDetailContent } from "@/types/service-detail";

// Placeholder content. Later each service gets its own record from the admin dashboard / API.
export function buildServiceDetail(title: string): ServiceDetailContent {
    return {
        hero: {
            eyebrow: "Solutions",
            title,
            description:
                "Placeholder copy: why hire an internal specialist when you can have an entire team of experts for a fraction of the cost?",
            cta: { label: "Schedule a free consultation", href: "/contact" },
        },
        benefits: {
            title: `Benefits of ${title} provided by Logics Yard`,
            description:
                "Placeholder copy: are you busy putting out fires instead of focusing on your core business? If your technology is draining resources rather than optimizing them, a professional team can get you back on track and give you the decisive edge to:",
            bullets: [
                "Grow your business while our experts handle your technology",
                "Get more done with technology that increases productivity and efficiency",
                "Eliminate budgeting surprises with a flat monthly rate",
                "Protect your business and your data from unexpected problems",
            ],
            features: [
                {
                    title: "Service built for you",
                    description:
                        "Placeholder: every business's needs are different, so we offer packages for any business size or budget.",
                },
                {
                    title: "Keeping your team productive",
                    description:
                        "Placeholder: round-the-clock monitoring of your key infrastructure, computers and network services.",
                },
                {
                    title: "Predictable costs",
                    description:
                        "Placeholder: no surprise charges. Flat monthly programs cover all of that whenever you need it.",
                },
                {
                    title: "Always ready to help",
                    description:
                        "Placeholder: our team is available regardless of time or holiday.",
                },
            ],
            // Placeholder image. Replace this URL later.
            image: {
                url: "https://placehold.co/800x1000/0d1422/78aaff/png?text=Image",
                alt: "Placeholder illustration",
            },
        },
        split: {
            title: `Our ${title} let you concentrate on what matters`,
            description:
                "Placeholder copy: are you busy putting out fires instead of focusing on your core business? If your technology is draining resources rather than optimizing them, our team can get you back on track and give you the decisive edge.",
            // Placeholder image. Replace this URL later.
            image: {
                url: "https://placehold.co/1000x760/0d1422/78aaff/png?text=Image",
                alt: "Placeholder illustration",
            },
        },
        tools: {
            title: "Cutting-edge tools that drive performance",
            description:
                "If your technology is draining resources rather than optimizing them, we can get you back on track. A professionally managed services provider can give you the decisive edge to:",
            items: [
                {
                    title: "Technical Implementation",
                    description:
                        "We offer affordable IT solutions that help you reduce costs and improve your bottom line.",
                },
                {
                    title: "IT Helpdesk Support",
                    description:
                        "We offer affordable IT solutions that help you reduce costs and improve your bottom line.",
                },
                {
                    title: "Managed IT Services",
                    description:
                        "We offer affordable IT solutions that help you reduce costs and improve your bottom line.",
                },
                {
                    title: "IT Consulting",
                    description:
                        "We offer affordable IT solutions that help you reduce costs and improve your bottom line.",
                },
                {
                    title: "Network Support",
                    description:
                        "We offer affordable IT solutions that help you reduce costs and improve your bottom line.",
                },
                {
                    title: "Field Tech Support",
                    description:
                        "We offer affordable IT solutions that help you reduce costs and improve your bottom line.",
                },
            ],
        },
        testimonials: {
            title: `What clients say about our ${title}`,
            items: [
                {
                    id: "dt-one",
                    quote: "Placeholder testimonial: the team delivered a powerful platform, and we had no break in service when our employees suddenly had to work remotely. The transition was seamless.",
                    author: "Client Name",
                    role: "Network Manager, Healthcare Organization",
                },
                {
                    id: "dt-two",
                    quote: "Placeholder testimonial: clear communication, predictable delivery and genuinely useful technical advice from the first call to launch.",
                    author: "Client Name",
                    role: "Operations Director, Retail Company",
                },
                {
                    id: "dt-three",
                    quote: "Placeholder testimonial: they simplified a complicated project and left us with systems that are easy to maintain.",
                    author: "Client Name",
                    role: "Founder, Software Startup",
                },
            ],
            badges: [
                { label: "Reviewed on", value: "Review platform", note: "31 reviews" },
                { label: "Rating", value: "4.9 / 5", note: "Customer reviews" },
            ],
        },
    };
}