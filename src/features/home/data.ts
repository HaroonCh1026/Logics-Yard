import type { HomeContent } from "@/types/home";

// Placeholder content. Later this comes from the admin dashboard / API.
export const homeContent: HomeContent = {
    hero: {
        eyebrow: "Software & IT engineering",
        title: "We engineer technology",
        highlight: "your business can rely on.",
        description:
            "Placeholder copy: from product engineering to AI automation and cloud, we help teams build, scale and run dependable digital systems.",
        primaryCta: { label: "Schedule a free consultation", href: "/contact" },
        secondaryCta: { label: "Explore services", href: "/services" },
        panel: {
            title: "Platform health",
            status: "All systems operational",
            metrics: [
                { label: "Uptime", value: "99.9%", progress: 99 },
                { label: "Deployments this month", value: "48", progress: 72 },
                { label: "Avg. response time", value: "5 min", progress: 88 },
            ],
        },
    },
    stats: [
        { value: 15, suffix: "+", label: "Years of experience" },
        { value: 98, suffix: "%", label: "Client satisfaction" },
        { value: 250, suffix: "+", label: "Projects delivered" },
        { value: 5, suffix: " min", label: "Average response time" },
    ],
    intro: {
        eyebrow: "Why Logics Yard",
        title: "Simplifying technology for a complex world.",
        description:
            "Placeholder copy: we combine engineering depth with a clear, practical approach so technology supports your goals instead of slowing them down.",
        cta: { label: "About us", href: "/about" },
        benefits: [
            {
                title: "Cost-effective",
                description:
                    "Placeholder: reduce overhead and get more value from every technology investment.",
                icon: "CircleDollarSign",
            },
            {
                title: "Innovative technology",
                description:
                    "Placeholder: we stay current with modern tools so you stay ahead of the competition.",
                icon: "Lightbulb",
            },
            {
                title: "Industry expertise",
                description:
                    "Placeholder: experience across sectors means faster delivery and fewer surprises.",
                icon: "Users",
            },
            {
                title: "Scalability",
                description:
                    "Placeholder: platforms designed to grow smoothly with your business.",
                icon: "TrendingUp",
            },
        ],
    },
    services: {
        eyebrow: "What we do",
        title: "Solutions built around your goals.",
        description:
            "Placeholder copy: a focused set of services that cover the full lifecycle of modern digital products.",
        cta: { label: "View all solutions", href: "/services" },
        items: [
            {
                id: "product-engineering",
                title: "Product Engineering",
                description: "Build and evolve reliable digital products from idea to scale.",
                icon: "Layers",
                href: "/services",
            },
            {
                id: "web-development",
                title: "Web Development",
                description: "Modern websites, web applications and APIs that perform.",
                icon: "Code",
                href: "/services",
            },
            {
                id: "ai-automation",
                title: "AI & Automation",
                description: "Make workflows smarter, faster and more efficient.",
                icon: "Bot",
                href: "/services",
            },
            {
                id: "cloud-infrastructure",
                title: "Cloud & Infrastructure",
                description: "Create dependable technical foundations that scale.",
                icon: "Cloud",
                href: "/technologies",
            },
            {
                id: "cyber-security",
                title: "Cyber Security",
                description: "Identify risks and protect your systems and data.",
                icon: "ShieldCheck",
                href: "/services",
            },
            {
                id: "mobile-development",
                title: "Mobile Development",
                description: "Custom mobile apps aligned with your users and goals.",
                icon: "Smartphone",
                href: "/services",
            },
        ],
    },
    industries: {
        eyebrow: "Industries",
        title: "Solving technology challenges in every industry.",
        description:
            "Placeholder copy: deep sector experience helps us deliver faster and avoid the mistakes that cost time and money.",
        items: [
            {
                id: "finance",
                title: "Finance & Banking",
                description: "Secure, compliant platforms for modern financial services.",
                icon: "Landmark",
            },
            {
                id: "healthcare",
                title: "Healthcare",
                description: "Reliable systems that protect sensitive data and support care.",
                icon: "HeartPulse",
            },
            {
                id: "retail",
                title: "Retail & E-commerce",
                description: "Fast, scalable storefronts and back-office automation.",
                icon: "ShoppingCart",
            },
            {
                id: "education",
                title: "Education",
                description: "Learning platforms and tools that grow with your community.",
                icon: "GraduationCap",
            },
            {
                id: "manufacturing",
                title: "Manufacturing",
                description: "Connected operations, reporting and process automation.",
                icon: "Factory",
            },
            {
                id: "logistics",
                title: "Logistics",
                description: "Tracking, routing and workflow tools for moving businesses.",
                icon: "Truck",
            },
        ],
    },
    technologies: {
        eyebrow: "Technologies",
        title: "A modern stack, chosen for the job.",
        description:
            "Placeholder copy: we use proven tools across the full stack and pick the right one for each project.",
        cta: { label: "Explore our technologies", href: "/technologies" },
        groups: [
            {
                id: "frontend",
                title: "Frontend",
                items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
            },
            {
                id: "backend",
                title: "Backend",
                items: ["Node.js", "Express", "Python", "REST & GraphQL"],
            },
            {
                id: "data-cloud",
                title: "Data & Cloud",
                items: ["MongoDB", "PostgreSQL", "AWS", "Docker"],
            },
            {
                id: "ai",
                title: "AI & Automation",
                items: ["LLM integration", "RAG pipelines", "n8n", "Python ML"],
            },
        ],
    },
    successStories: {
        eyebrow: "Success stories",
        title: "Results our clients can measure.",
        description:
            "Placeholder copy: a few examples of how we turned complex problems into measurable outcomes.",
        cta: { label: "View all case studies", href: "/work" },
        items: [
            {
                id: "case-one",
                client: "Placeholder Client A",
                industry: "Finance",
                title: "Cloud migration without downtime",
                summary:
                    "Placeholder: moved a legacy platform to modern cloud infrastructure while keeping every service online.",
                metric: { value: "$750k", label: "Saved per year" },
                tags: ["Cloud", "Migration"],
                href: "/work",
                tone: "blue",
            },
            {
                id: "case-two",
                client: "Placeholder Client B",
                industry: "Retail",
                title: "A storefront rebuilt for speed",
                summary:
                    "Placeholder: replaced a slow monolith with a fast, scalable web platform and automated releases.",
                metric: { value: "3x", label: "Faster releases" },
                tags: ["Web", "DevOps"],
                href: "/work",
                tone: "indigo",
            },
            {
                id: "case-three",
                client: "Placeholder Client C",
                industry: "Services",
                title: "Support workflows with AI",
                summary:
                    "Placeholder: added an AI assistant with human handoff to handle routine requests around the clock.",
                metric: { value: "40%", label: "Fewer support tickets" },
                tags: ["AI", "Automation"],
                href: "/work",
                tone: "cyan",
            },
        ],
    },
    testimonials: {
        eyebrow: "Testimonials",
        title: "What clients say about working with us.",
        description: "Placeholder copy: honest feedback from teams we have delivered for.",
        items: [
            {
                id: "t-one",
                quote:
                    "Placeholder testimonial: the team understood our goals quickly and delivered a platform we could rely on from day one.",
                author: "Client Name",
                role: "CTO",
                company: "Company A",
                rating: 5,
            },
            {
                id: "t-two",
                quote:
                    "Placeholder testimonial: clear communication, predictable delivery and genuinely useful technical advice throughout.",
                author: "Client Name",
                role: "Operations Director",
                company: "Company B",
                rating: 5,
            },
            {
                id: "t-three",
                quote:
                    "Placeholder testimonial: they simplified a complicated project and left us with systems that are easy to maintain.",
                author: "Client Name",
                role: "Founder",
                company: "Company C",
                rating: 5,
            },
        ],
    },
};