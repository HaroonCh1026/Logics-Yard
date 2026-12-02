import type { AboutContent } from "@/types/about";

// Placeholder content. Later this comes from the admin dashboard / API.
export const aboutContent: AboutContent = {
    hero: {
        eyebrow: "About",
        title: "Dedicated to delivering excellence",
        description: "Placeholder copy: everyone has a story. Here is ours.",
    },
    timeline: [
        {
            id: "beginning",
            title: "The beginning",
            description:
                "Placeholder copy: our journey began when a small group of engineers decided to build technology that businesses could genuinely rely on.",
            // Placeholder image. Replace this URL later.
            image: {
                url: "https://placehold.co/800x600/0d1422/78aaff/png?text=Image+1",
                alt: "Placeholder illustration",
            },
        },
        {
            id: "mission",
            title: "Mission",
            description:
                "Placeholder copy: our mission is to give every business the power of a dedicated engineering team, with clear communication and measurable results.",
            image: {
                url: "https://placehold.co/800x600/0d1422/78aaff/png?text=Image+2",
                alt: "Placeholder illustration",
            },
        },
        {
            id: "global",
            title: "We are global",
            description:
                "Placeholder copy: our network lets us deliver best-in-class services across time zones, with specialized security and a 24/7 help desk.",
            image: {
                url: "https://placehold.co/800x600/0d1422/78aaff/png?text=Image+3",
                alt: "Placeholder illustration",
            },
        },
    ],
    whyUs: {
        eyebrow: "Why us",
        text: "Placeholder copy: we understand that business can be chaotic. That is where we come in. We are focused on adding some much-needed balance to the mix. We accomplish this by forging real partnerships with our clients. When you work with us, you are working with a team who understands your pain points and your goals, and who will help you find order in the midst of the chaos.",
        cta: { label: "Learn more", href: "/services" },
    },
    values: {
        eyebrow: "Our core values",
        title: "Our culture is built around five key attributes that differentiate us from our competition.",
        items: [
            {
                id: "passionate",
                title: "Passionate",
                description:
                    "Placeholder: we are intensely enthusiastic about providing a superior experience.",
                icon: "Lightbulb",
            },
            {
                id: "respectful",
                title: "Respectful",
                description:
                    "Placeholder: we are polite and kind to one another, even when it gets tough.",
                icon: "Users",
            },
            {
                id: "ownership",
                title: "Ownership",
                description:
                    "Placeholder: we are empowered to do our jobs and work towards a common goal.",
                icon: "ShieldCheck",
            },
            {
                id: "unified",
                title: "Unified",
                description:
                    "Placeholder: we work as a team and trust each other to create a seamless experience.",
                icon: "Layers",
            },
            {
                id: "growth",
                title: "Growth",
                description:
                    "Placeholder: we keep learning, improving and raising the bar for ourselves and our clients.",
                icon: "TrendingUp",
            },
        ],
    },
    team: {
        title: "A team built on experience",
        description:
            "Placeholder copy: we are continuing to build our network, bringing together a vibrant team with best-in-class service and technical skills alike. Our team is growing fast.",
        cta: { label: "Meet the team", href: "/team" },
    },
    awards: {
        label: "Awards and recognitions",
        items: [
            { id: "a1", name: "Award 1", image: { url: "https://placehold.co/240x240/0d1422/78aaff/png?text=Award+1", alt: "Award 1 placeholder" } },
            { id: "a2", name: "Award 2", image: { url: "https://placehold.co/240x240/0d1422/78aaff/png?text=Award+2", alt: "Award 2 placeholder" } },
            { id: "a3", name: "Award 3", image: { url: "https://placehold.co/240x240/0d1422/78aaff/png?text=Award+3", alt: "Award 3 placeholder" } },
            { id: "a4", name: "Award 4", image: { url: "https://placehold.co/240x240/0d1422/78aaff/png?text=Award+4", alt: "Award 4 placeholder" } },
            { id: "a5", name: "Award 5", image: { url: "https://placehold.co/240x240/0d1422/78aaff/png?text=Award+5", alt: "Award 5 placeholder" } },
        ],
    },
    together: {
        title: "Better together",
        paragraphs: [
            "Placeholder copy: we know that work is important, but so is play. We respect all of our partnerships, and we make every effort to engage in fun ways that solve critical problems and leave a smile on your face at the same time.",
            "Placeholder copy: we love our job and love helping our clients. Life is just too short to not enjoy every minute.",
        ],
        cta: { label: "Get in touch", href: "/contact" },
        image: {
            url: "https://placehold.co/1000x660/0d1422/78aaff/png?text=Image",
            alt: "Placeholder illustration",
        },
    },
};