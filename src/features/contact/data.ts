import type { ContactContent } from "@/types/contact";

// Placeholder content. Later this comes from the admin dashboard / API
// (contact info is one of the editable items in the client brief).
export const contactContent: ContactContent = {
    hero: {
        eyebrow: "Contact us",
        title: "Let's talk about your project",
        description:
            "Placeholder copy: tell us what you are working on and an engineer, not a call centre, will get back to you with practical next steps.",
        badges: ["Reply within 1 business day", "Free initial consultation"],
    },
    methods: {
        items: [
            {
                id: "phone",
                kind: "phone",
                title: "Call us",
                value: "+92-324-4748714",
                note: "Mon to Fri, 9:00 to 18:00",
                href: "tel:+923244748714",
            },
            {
                id: "email",
                kind: "email",
                title: "Email us",
                value: "hello@example.com",
                note: "We reply within one business day",
                href: "mailto:hello@example.com",
            },
            {
                id: "location",
                kind: "location",
                title: "Visit us",
                value: "Lahore, Punjab, Pakistan",
                note: "By appointment",
                href: "https://www.google.com/maps/search/?api=1&query=Lahore%2C%20Punjab%2C%20Pakistan",
            },
            {
                id: "hours",
                kind: "hours",
                title: "Opening hours",
                value: "Mon to Fri, 9:00 to 18:00",
                note: "Pakistan Standard Time",
            },
        ],
    },
    main: {
        eyebrow: "Get in touch",
        title: "Tell us how we can help",
        description:
            "Placeholder copy: share a few details and we will come back with questions, ideas or a clear plan. There is no obligation and no sales pressure.",
        stepsTitle: "What happens next?",
        steps: [
            {
                title: "We review your message",
                description: "Placeholder: the right person on our team reads every request.",
            },
            {
                title: "We schedule a call",
                description: "Placeholder: a short call at a time that suits you.",
            },
            {
                title: "You get a clear proposal",
                description: "Placeholder: scope, timeline and cost, in plain language.",
            },
        ],
        promisesTitle: "Our promise",
        promises: [
            "Client-oriented",
            "Results-driven",
            "Transparent",
            "Problem-solving",
        ],
    },
    offices: {
        eyebrow: "Our offices",
        title: "Find us",
        description:
            "Placeholder copy: drop in for a coffee or join us online. We work with clients across time zones.",
        mapLabel: "Map preview",
        directionsLabel: "Get directions",
        items: [
            {
                id: "lahore",
                name: "Lahore office",
                address: ["Placeholder Street 12", "Lahore, Punjab", "Pakistan"],
                phone: "+92-324-4748714",
                email: "hello@example.com",
                hours: "Mon to Fri, 9:00 to 18:00",
                mapQuery: "Lahore, Punjab, Pakistan",
                primary: true,
            },
            {
                id: "remote",
                name: "Remote team",
                address: ["Distributed across several time zones", "Available by video call"],
                phone: "+92-324-4748714",
                email: "hello@example.com",
                hours: "By appointment",
                mapQuery: "Pakistan",
            },
        ],
    },
    faq: {
        eyebrow: "FAQ",
        title: "Questions we hear often",
        description:
            "Placeholder copy: a quick look at what to expect before you get in touch.",
        items: [
            {
                id: "timeline",
                question: "How quickly will you reply?",
                answer: "Placeholder: we reply to every enquiry within one business day, usually sooner.",
            },
            {
                id: "cost",
                question: "Is the first consultation really free?",
                answer: "Placeholder: yes. The first call is free and without obligation. We use it to understand your goals and tell you honestly whether we are a good fit.",
            },
            {
                id: "size",
                question: "Do you work with small businesses and startups?",
                answer: "Placeholder: yes. We work with teams of all sizes and shape the engagement to your budget and stage.",
            },
            {
                id: "remote",
                question: "Can we work together remotely?",
                answer: "Placeholder: absolutely. Most of our projects are delivered remotely, with regular calls and clear written updates.",
            },
            {
                id: "support",
                question: "Do you offer support after launch?",
                answer: "Placeholder: yes. We offer monitoring, maintenance and improvement plans so your system stays healthy after it goes live.",
            },
        ],
    },
};