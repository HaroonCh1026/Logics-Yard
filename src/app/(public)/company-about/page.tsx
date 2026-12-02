import type { Metadata } from "next";
import {
    AboutHero,
    AboutTimeline,
    AboutWhyUs,
    AwardsMarquee,
    BetterTogether,
    CoreValues,
    TeamCta,
} from "@/features/company";
import { getAboutContent } from "@/features/company/api";
import { ServicesContact } from "@/features/services";
import { getServicesContent } from "@/features/services/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
    title: "About us | Logics Yard",
    description:
        "Placeholder description: learn about our story, mission, values and the team behind Logics Yard.",
};

export default async function CompanyAboutPage() {
    const [about, services] = await Promise.all([
        getAboutContent(),
        getServicesContent(),
    ]);

    return (
        <>
            <AboutHero content={about.hero} />
            <AboutTimeline items={about.timeline} />
            <AboutWhyUs content={about.whyUs} />
            <CoreValues content={about.values} />
            <TeamCta content={about.team} />

            <section className="border-y border-white/[0.06] py-10">
                <AwardsMarquee
                    label={about.awards.label}
                    items={about.awards.items}
                />
            </section>

            <BetterTogether content={about.together} />
            <ServicesContact content={services.contact} />
        </>
    );
}