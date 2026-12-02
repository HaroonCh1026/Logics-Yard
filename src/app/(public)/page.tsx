import type { Metadata } from "next";
import {
    Hero,
    Industries,
    Intro,
    Solutions,
    SuccessStories,
    Technologies,
    Testimonials,
    TrustBar,
} from "@/features/home";
import { getHomeContent } from "@/features/home/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
    title: "Logics Yard | Software & IT Engineering",
    description:
        "Placeholder description: product engineering, web development, AI automation and cloud solutions.",
};

export default async function HomePage() {
    const content = await getHomeContent();

    return (
        <>
            <Hero content={content.hero} />
            <TrustBar stats={content.stats} />
            <Intro content={content.intro} />
            <Solutions content={content.services} />
            <Industries content={content.industries} />
            <Technologies content={content.technologies} />
            <SuccessStories content={content.successStories} />
            <Testimonials content={content.testimonials} />
        </>
    );
}