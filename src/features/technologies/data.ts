import type { TechnologiesContent } from "@/types/technologies";

// Placeholder content. Later this comes from the admin dashboard / API.
export const technologiesContent: TechnologiesContent = {
    hero: {
        eyebrow: "Technologies & expertise",
        title: "The right technology for every project",
        description:
            "Placeholder copy: we work across the full stack and choose tools for fit and longevity, not fashion, so what we build stays easy to run and easy to grow.",
        primaryCta: { label: "Talk to an engineer", href: "/contact" },
        secondaryCta: { label: "See our services", href: "/services" },
        stats: [
            { value: 40, suffix: "+", label: "Technologies in daily use" },
            { value: 15, suffix: "+", label: "Years of experience" },
            { value: 250, suffix: "+", label: "Projects delivered" },
            { value: 12, suffix: "+", label: "Certifications held" },
        ],
    },
    stack: {
        eyebrow: "Our stack",
        title: "Tools we use and trust",
        description:
            "Placeholder copy: pick a area to see the technologies we use most and how we use them.",
        toolsLabel: "technologies",
        categories: [
            {
                id: "frontend",
                label: "Frontend",
                icon: "Code",
                description:
                    "Placeholder: fast, accessible interfaces that feel the same on every device.",
                items: [
                    { name: "React", note: "Component-driven interfaces" },
                    { name: "Next.js", note: "Server rendering and routing" },
                    { name: "TypeScript", note: "Safer, self-documenting code" },
                    { name: "Tailwind CSS", note: "Consistent, lightweight styling" },
                    { name: "Vue", note: "Progressive web apps" },
                    { name: "Motion", note: "Subtle, purposeful animation" },
                    { name: "Storybook", note: "Living component library" },
                    { name: "Vitest", note: "Fast unit testing" },
                ],
            },
            {
                id: "backend",
                label: "Backend",
                icon: "Layers",
                description:
                    "Placeholder: secure, well-tested APIs and services that scale with demand.",
                items: [
                    { name: "Node.js", note: "Event-driven services" },
                    { name: "Express", note: "Lean, flexible APIs" },
                    { name: "NestJS", note: "Structured enterprise backends" },
                    { name: "Python", note: "Data work and automation" },
                    { name: "GraphQL", note: "Flexible data queries" },
                    { name: "REST", note: "Clear, versioned contracts" },
                    { name: "Redis", note: "Caching and queues" },
                    { name: "Zod", note: "Runtime validation" },
                ],
            },
            {
                id: "mobile",
                label: "Mobile",
                icon: "Smartphone",
                description:
                    "Placeholder: apps that feel native and ship to both stores from one codebase.",
                items: [
                    { name: "React Native", note: "Cross-platform apps" },
                    { name: "Flutter", note: "Custom, high-performance UI" },
                    { name: "Expo", note: "Faster builds and releases" },
                    { name: "Swift", note: "Native iOS features" },
                    { name: "Kotlin", note: "Native Android features" },
                    { name: "Firebase", note: "Push and realtime services" },
                ],
            },
            {
                id: "data",
                label: "Data",
                icon: "Activity",
                description:
                    "Placeholder: the right database for the shape of your data and your team.",
                items: [
                    { name: "MongoDB", note: "Flexible document storage" },
                    { name: "PostgreSQL", note: "Relational data and reporting" },
                    { name: "MySQL", note: "Proven transactional storage" },
                    { name: "Elasticsearch", note: "Search and analytics" },
                    { name: "Prisma", note: "Typed database access" },
                    { name: "Metabase", note: "Dashboards for everyone" },
                ],
            },
            {
                id: "cloud",
                label: "Cloud & DevOps",
                icon: "Cloud",
                description:
                    "Placeholder: repeatable infrastructure and pipelines that make releases routine.",
                items: [
                    { name: "AWS", note: "Core cloud infrastructure" },
                    { name: "Docker", note: "Consistent environments" },
                    { name: "Kubernetes", note: "Container orchestration" },
                    { name: "Terraform", note: "Infrastructure as code" },
                    { name: "GitHub Actions", note: "Automated CI/CD" },
                    { name: "Nginx", note: "Reverse proxy and delivery" },
                    { name: "Grafana", note: "Monitoring and alerts" },
                    { name: "Linux", note: "Hardened server baselines" },
                ],
            },
            {
                id: "ai",
                label: "AI & Automation",
                icon: "Bot",
                description:
                    "Placeholder: practical AI that saves time and always lets a person step in.",
                items: [
                    { name: "LLM APIs", note: "Assistants and summarisation" },
                    { name: "RAG pipelines", note: "Answers grounded in your data" },
                    { name: "LangChain", note: "Orchestrating AI workflows" },
                    { name: "n8n", note: "No-code workflow automation" },
                    { name: "Python ML", note: "Classification and forecasting" },
                    { name: "Vector search", note: "Semantic retrieval" },
                ],
            },
        ],
    },
    expertise: {
        eyebrow: "Areas of expertise",
        title: "Deep skills where they matter most",
        description:
            "Placeholder copy: our teams combine hands-on engineering with the planning, security and support that keep systems healthy after launch.",
        items: [
            {
                id: "product",
                title: "Product engineering",
                description: "Placeholder: from first prototype to a platform that scales.",
                icon: "Layers",
                points: ["Discovery and scoping", "MVP to production", "Ongoing evolution"],
            },
            {
                id: "web",
                title: "Web platforms",
                description: "Placeholder: fast sites, applications and APIs that perform.",
                icon: "Code",
                points: ["Server-rendered apps", "Design systems", "SEO and Lighthouse 90+"],
            },
            {
                id: "mobile",
                title: "Mobile apps",
                description: "Placeholder: polished apps aligned with your users and brand.",
                icon: "Smartphone",
                points: ["iOS and Android", "Offline-first design", "Store release support"],
            },
            {
                id: "cloud",
                title: "Cloud & infrastructure",
                description: "Placeholder: dependable foundations that cost less to run.",
                icon: "Cloud",
                points: ["Migrations", "Infrastructure as code", "Monitoring and cost control"],
            },
            {
                id: "security",
                title: "Security",
                description: "Placeholder: protect systems and data without slowing teams down.",
                icon: "ShieldCheck",
                points: ["Risk assessments", "Secure development", "Access and data protection"],
            },
            {
                id: "ai",
                title: "AI & automation",
                description: "Placeholder: workflows that run faster with fewer manual steps.",
                icon: "Bot",
                points: ["AI assistants", "Process automation", "Human handoff built in"],
            },
        ],
    },
    approach: {
        eyebrow: "Our approach",
        title: "How we choose technology",
        description:
            "Placeholder copy: every recommendation starts with your goals and the people who will run the system long after launch.",
        items: [
            {
                title: "Start with the problem",
                description:
                    "Placeholder: we define what success looks like before we talk about tools.",
            },
            {
                title: "Prefer proven over trendy",
                description:
                    "Placeholder: mature, well-supported technologies reduce risk and hiring pain.",
            },
            {
                title: "Design for the long run",
                description:
                    "Placeholder: maintainability, security and cost are weighed from day one.",
            },
            {
                title: "Keep you in control",
                description:
                    "Placeholder: open standards, clear documentation and no hidden lock-in.",
            },
        ],
    },
    certifications: {
        eyebrow: "Certifications & partnerships",
        title: "Recognised skills, verified",
        description:
            "Placeholder copy: our engineers keep their certifications current so you work with people who have proven their skills.",
        items: [
            { id: "c1", name: "Cloud Practitioner", issuer: "Placeholder issuer" },
            { id: "c2", name: "Solutions Architect", issuer: "Placeholder issuer" },
            { id: "c3", name: "Security Specialist", issuer: "Placeholder issuer" },
            { id: "c4", name: "Kubernetes Administrator", issuer: "Placeholder issuer" },
        ],
    },
};