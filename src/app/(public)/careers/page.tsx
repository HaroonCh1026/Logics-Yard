import type { Metadata } from "next";
import {
  Benefits,
  BoardCta,
  CareersHero,
  GrowSection,
  OpenPositions,
  PeopleFirst,
  VideoFeature,
} from "@/features/careers";
import { getCareersContent } from "@/features/careers/api";
import { ServicesContact } from "@/features/services";
import { getServicesContent } from "@/features/services/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Careers | Logics Yard",
  description:
    "Placeholder description: join the Logics Yard team, explore our benefits and open positions.",
};

export default async function CareersPage() {
  const [careers, services] = await Promise.all([
    getCareersContent(),
    getServicesContent(),
  ]);

  return (
    <>
      <CareersHero content={careers.hero} />
      <PeopleFirst content={careers.people} />
      <VideoFeature content={careers.video} />
      <GrowSection content={careers.grow} />
      <Benefits content={careers.benefits} />
      <OpenPositions content={careers.positions} />
      <BoardCta content={careers.board} />
      <ServicesContact content={services.contact} />
    </>
  );
}