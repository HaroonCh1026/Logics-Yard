import type { ServicesContent } from "@/types/services";

// Placeholder content. Later this comes from the admin dashboard / API.
export const servicesContent: ServicesContent = {
    hero: {
        eyebrow: "Solutions",
        title: "Services & Solutions",
        description:
            "Placeholder copy: take your company to new heights with reliable and efficient technology.",
        // Placeholder image. Replace this URL later.
        image: {
            url: "https://placehold.co/1600x480/0d1422/78aaff/png?text=Banner+image",
            alt: "Placeholder banner",
        },
        lead: "Placeholder copy: Logics Yard is your trusted partner for software engineering, data security and cloud technology, with one goal in mind: to transform the way your business works so you save time and money.",
    },
    overview: {
        title: "Comprehensive IT services for businesses",
        columns: [
            "Placeholder copy: when we say comprehensive, we mean comprehensive. Logics Yard has the experience and expertise to provide an excellent experience across spheres, for truly holistic IT.",
            "Placeholder copy: some providers struggle to offer consulting or network services. But your organization needs the entire experience to stop worrying about IT. Learn more about our services below.",
        ],
    },
    services: [
        {
            id: "managed-services",
            title: "Managed IT Services",
            description:
                "Placeholder: free up your internal resources to focus on the business by letting us handle day-to-day support and monitoring.",
            icon: "Activity",
            href: "/services/managed-services",
        },
        {
            id: "it-consulting",
            title: "IT Consulting & Advisory",
            description:
                "Placeholder: the right technology, implemented properly, appropriately managed and monitored, can lead to significant gains.",
            icon: "Users",
            href: "/services/it-consulting",
        },
        {
            id: "cyber-security",
            title: "Cyber Security",
            description:
                "Placeholder: our experts identify vulnerabilities, assess risks and implement robust security measures to protect your systems and data.",
            icon: "ShieldCheck",
            href: "/services/cyber-security",
        },
        {
            id: "web-development",
            title: "Web Development",
            description:
                "Placeholder: modern websites, web applications and APIs that help you build an impactful online presence.",
            icon: "Code",
            href: "/services/web-development",
        },
        {
            id: "mobile-development",
            title: "Mobile Development",
            description:
                "Placeholder: customized mobile apps that align with your brand and goals, across the major mobile platforms.",
            icon: "Smartphone",
            href: "/services/mobile-development",
        },
        {
            id: "cloud-infrastructure",
            title: "Cloud & Infrastructure",
            description:
                "Placeholder: with our expertise in cloud technologies, we help you find the right solutions for your needs and goals.",
            icon: "Cloud",
            href: "/services/cloud-infrastructure",
        },
        {
            id: "product-engineering",
            title: "Product Engineering",
            description:
                "Placeholder: build and evolve reliable digital products, from first idea to a platform that scales.",
            icon: "Layers",
            href: "/services/product-engineering",
        },
        {
            id: "ai-automation",
            title: "AI & Automation",
            description:
                "Placeholder: make workflows smarter and faster with AI assistants, integrations and process automation.",
            icon: "Bot",
            href: "/services/ai-automation",
        },
    ],
    why: {
        title: "Why choose our services?",
        description:
            "Placeholder copy: our services give businesses an edge over the competition with a variety of benefits. They improve efficiency, build trust with customers and clients, and can be tailored to match your specific needs.",
        cta: { label: "Get in touch", href: "/contact" },
        // Placeholder image. Replace this URL later.
        image: {
            url: "https://placehold.co/1000x800/0d1422/78aaff/png?text=Image",
            alt: "Placeholder illustration",
        },
    },
    contact: {
        eyebrow: "Contact us",
        title: "Partner with us for comprehensive IT",
        description:
            "Placeholder copy: we are happy to answer any questions you may have and help you determine which of our services best fit your needs.",
        phoneLabel: "Call us at:",
        phone: "+92-324-4748714",
        benefitsTitle: "Your benefits:",
        benefits: [
            "Client-oriented",
            "Results-driven",
            "Independent",
            "Problem-solving",
            "Competent",
            "Transparent",
        ],
        stepsTitle: "What happens next?",
        steps: [
            "We schedule a call at your convenience",
            "We do a discovery and consulting meeting",
            "We prepare a proposal",
        ],
        form: {
            title: "Schedule a free consultation",
            topics: [
                "Product Engineering",
                "Web Development",
                "Mobile Development",
                "AI & Automation",
                "Cloud & Infrastructure",
                "Cyber Security",
                "Managed IT Services",
                "IT Consulting",
                "Something else",
            ],
            submitLabel: "Submit",
            successMessage: "Thank you. We have received your request and will be in touch soon.",
            errorMessage: "Something went wrong. Please try again later.",
        },
    },
};