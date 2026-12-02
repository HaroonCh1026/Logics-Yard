import type { CareersContent } from "@/types/careers";

// Placeholder content. Later this comes from the admin dashboard / API.
export const careersContent: CareersContent = {
    hero: {
        eyebrow: "Careers",
        title: "Start your journey",
        description:
            "Placeholder copy: grow your career as we grow. Join the team that's changing IT services.",
        cta: { label: "Explore open positions", href: "#positions" },
        // Placeholder image. Replace this URL later.
        image: {
            url: "https://placehold.co/1600x420/0d1422/78aaff/png?text=Team+banner",
            alt: "Placeholder team banner",
        },
    },
    people: {
        eyebrow: "People first",
        paragraphs: [
            "Placeholder copy: \"We put our people first.\" It's something a lot of companies say, but not a lot of companies do. Here at Logics Yard, it's our most important core value.",
            "Placeholder copy: we believe when we place a high value on our team's happiness, work/life balance and professional development, everybody wins, clients included.",
        ],
    },
    video: {
        // Placeholder image. Replace this URL later.
        poster: {
            url: "https://placehold.co/1100x620/0d1422/78aaff/png?text=Video+poster",
            alt: "Placeholder video poster",
        },
        videoUrl: "",
        playLabel: "Play company video",
    },
    grow: {
        title: "Logics Yard is a place to grow",
        columns: [
            "Placeholder copy: we are rapidly growing, both organically and by bringing in like-minded service providers. We're building a network that can provide exceptional levels of service to our clients.",
            "Placeholder copy: even as we grow, we're keeping it small. You'll work in smaller, fast-paced teams, making a difference to our clients and our company every day. When you're ready to grow your career, we have a place for you.",
        ],
    },
    benefits: {
        eyebrow: "Benefits",
        title: "Best-in-class benefits",
        items: [
            {
                id: "vacation",
                title: "Four weeks paid vacation",
                description: "Placeholder: our base for all employees, with extra time off as you grow with us.",
            },
            {
                id: "referral",
                title: "Referral program",
                description: "Placeholder: for all employees. Bring great people in and get rewarded for it.",
            },
            {
                id: "insurance",
                title: "Competitive insurance",
                description: "Placeholder: including vision and dental, disability and life insurance options.",
            },
            {
                id: "bonuses",
                title: "Performance bonuses",
                description: "Placeholder: company wide. Do great work, be rewarded for it. It's that simple.",
            },
            {
                id: "holidays",
                title: "Company holidays",
                description: "Placeholder: two weeks worth every year, including your birthday, of course.",
            },
            {
                id: "retirement",
                title: "Retirement plan",
                description: "Placeholder: company matching to help you save for the future.",
            },
            {
                id: "training",
                title: "Training & education",
                description: "Placeholder: internships, certification reimbursement, leadership training and more.",
            },
            {
                id: "events",
                title: "Fun events",
                description: "Placeholder: happy hours, get-togethers and other fun events with the team.",
            },
        ],
        cta: { label: "Explore open positions", href: "#positions" },
    },
    positions: {
        eyebrow: "Open positions",
        title: "Find your next role",
        description:
            "Placeholder copy: we're always looking for curious, capable people. Pick a role to see the details.",
        items: [
            {
                id: "senior-frontend-engineer",
                title: "Senior Frontend Engineer",
                department: "Engineering",
                location: "Lahore, Pakistan",
                type: "Full-time",
                href: "/careers/senior-frontend-engineer",
            },
            {
                id: "backend-developer",
                title: "Backend Developer (Node.js)",
                department: "Engineering",
                location: "Remote",
                type: "Full-time",
                href: "/careers/backend-developer",
            },
            {
                id: "devops-engineer",
                title: "DevOps Engineer",
                department: "Infrastructure",
                location: "Lahore, Pakistan",
                type: "Full-time",
                href: "/careers/devops-engineer",
            },
            {
                id: "ui-ux-designer",
                title: "UI/UX Designer",
                department: "Design",
                location: "Remote",
                type: "Contract",
                href: "/careers/ui-ux-designer",
            },
        ],
        emptyMessage: "There are no open positions right now. Please check back soon.",
    },
    board: {
        title: "Come on board! Learn more about Logics Yard",
        description:
            "Placeholder copy: Logics Yard is a digital solutions company for growing businesses around the world. Learn who we are and why we are different.",
        cta: { label: "Learn about the company", href: "/about" },
        // Placeholder image. Replace this URL later.
        image: {
            url: "https://placehold.co/1000x640/0d1422/78aaff/png?text=Team+photo",
            alt: "Placeholder team photo",
        },
    },
};