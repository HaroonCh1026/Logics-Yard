import type { CareerDetailContent, JobDetail } from "@/types/career-detail";

// Placeholder content. Later each job comes from the admin dashboard / API.
// To add a job: add a record here. Its page and static params are generated from `id`.
export const jobDetails: JobDetail[] = [
    {
        id: "senior-frontend-engineer",
        title: "Senior Frontend Engineer",
        department: "Engineering",
        location: "Lahore, Pakistan",
        type: "Full-time",
        level: "Senior",
        postedAt: "Recently posted",
        summary:
            "Placeholder: build fast, accessible interfaces for client products and lead frontend quality across our teams.",
        about: [
            "Placeholder copy: you will join a small, fast-moving engineering team that builds web platforms for clients across industries.",
            "Placeholder copy: you will own features end to end, from design handoff to production, and help raise the bar for frontend quality.",
        ],
        responsibilities: [
            "Build responsive, accessible interfaces with React and Next.js",
            "Turn designs into reusable, well-tested components",
            "Review code and mentor mid-level and junior developers",
            "Work with backend engineers on API design and performance",
            "Improve Lighthouse scores, accessibility and core web vitals",
        ],
        requirements: [
            "5+ years of professional frontend experience",
            "Strong TypeScript, React and modern CSS skills",
            "Experience shipping production apps with Next.js",
            "Good communication and a habit of writing clear code",
        ],
        niceToHave: [
            "Experience with Tailwind CSS and design systems",
            "Familiarity with testing tools such as Vitest or Playwright",
            "Contributions to open source",
        ],
        techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    },
    {
        id: "backend-developer",
        title: "Backend Developer (Node.js)",
        department: "Engineering",
        location: "Remote",
        type: "Full-time",
        level: "Mid to Senior",
        postedAt: "Recently posted",
        summary:
            "Placeholder: design secure, scalable APIs and services that power client platforms.",
        about: [
            "Placeholder copy: you will build and maintain the APIs and services behind our client products.",
            "Placeholder copy: you will work closely with frontend, DevOps and product teams to ship reliable features.",
        ],
        responsibilities: [
            "Design and build REST APIs with Node.js and Express",
            "Model data and write efficient queries in MongoDB and PostgreSQL",
            "Implement authentication, validation and rate limiting",
            "Write tests and keep services observable and maintainable",
            "Collaborate on architecture decisions and code reviews",
        ],
        requirements: [
            "3+ years of backend experience with Node.js",
            "Solid understanding of REST, databases and security basics",
            "Experience with Git workflows and automated testing",
            "Clear written and spoken English",
        ],
        niceToHave: [
            "Experience with Docker and cloud platforms",
            "Knowledge of queues, caching and background jobs",
            "Experience integrating AI or LLM services",
        ],
        techStack: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Docker"],
    },
    {
        id: "devops-engineer",
        title: "DevOps Engineer",
        department: "Infrastructure",
        location: "Lahore, Pakistan",
        type: "Full-time",
        level: "Mid to Senior",
        postedAt: "Recently posted",
        summary:
            "Placeholder: automate delivery pipelines and keep our cloud infrastructure reliable and secure.",
        about: [
            "Placeholder copy: you will own the pipelines and infrastructure that let our teams ship safely and often.",
            "Placeholder copy: you will help clients move to the cloud and keep their systems healthy.",
        ],
        responsibilities: [
            "Build and maintain CI/CD pipelines",
            "Manage cloud infrastructure with infrastructure-as-code",
            "Set up monitoring, alerting and incident response",
            "Harden systems and manage secrets and access",
            "Support developers with environments and releases",
        ],
        requirements: [
            "3+ years of DevOps or SRE experience",
            "Hands-on experience with AWS or a comparable cloud",
            "Strong Linux, networking and scripting skills",
            "Experience with Docker and CI/CD tools",
        ],
        niceToHave: [
            "Experience with Terraform and Kubernetes",
            "Security or compliance experience",
            "Experience with cost optimization",
        ],
        techStack: ["AWS", "Docker", "Terraform", "GitHub Actions", "Linux"],
    },
    {
        id: "ui-ux-designer",
        title: "UI/UX Designer",
        department: "Design",
        location: "Remote",
        type: "Contract",
        level: "Mid level",
        postedAt: "Recently posted",
        summary:
            "Placeholder: design clear, modern interfaces and flows for web and mobile products.",
        about: [
            "Placeholder copy: you will shape the look and feel of products from first sketch to final handoff.",
            "Placeholder copy: you will work with engineers daily so designs ship the way they were intended.",
        ],
        responsibilities: [
            "Run discovery, wireframes and user flows",
            "Design polished UI and maintain a shared design system",
            "Prototype interactions and test them with users",
            "Hand off specs and assets to engineers",
            "Review the built result and refine details",
        ],
        requirements: [
            "3+ years of product or web design experience",
            "A portfolio that shows process and shipped work",
            "Strong skills in Figma",
            "Understanding of accessibility and responsive design",
        ],
        niceToHave: [
            "Basic HTML and CSS knowledge",
            "Experience with motion and micro-interactions",
            "Experience designing for B2B products",
        ],
        techStack: ["Figma", "Design systems", "Prototyping"],
    },
];

export const careerDetailContent: CareerDetailContent = {
    backLabel: "All open positions",
    applyLabel: "Apply now",
    overviewTitle: "Role overview",
    sections: {
        about: "About the role",
        responsibilities: "What you will do",
        requirements: "What we are looking for",
        niceToHave: "Nice to have",
        techStack: "Tools and technologies",
    },
    process: {
        eyebrow: "Hiring process",
        title: "What happens after you apply",
        steps: [
            {
                title: "Application review",
                description: "Placeholder: our team reviews every application within a few days.",
            },
            {
                title: "Intro call",
                description: "Placeholder: a short conversation about your experience and goals.",
            },
            {
                title: "Technical interview",
                description: "Placeholder: a practical discussion or task relevant to the role.",
            },
            {
                title: "Offer",
                description: "Placeholder: we share the offer and welcome you to the team.",
            },
        ],
    },
    apply: {
        eyebrow: "Apply",
        title: "Ready to join us?",
        description:
            "Placeholder copy: tell us a little about yourself and attach your resume. We read every application.",
        consent:
            "I agree to the Privacy Policy and allow Logics Yard to process my data for this application.",
        submitLabel: "Submit application",
        successMessage: "Thank you. We have received your application and will be in touch soon.",
        errorMessage: "Something went wrong. Please try again later.",
    },
    related: {
        title: "Other open positions",
    },
};