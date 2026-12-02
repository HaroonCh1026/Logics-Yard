import type { Metadata } from "next";
import { Leadership, SupportCta, TeamHero, TeamMembers } from "@/features/team";
import { getTeamContent } from "@/features/team/api";
import { ServicesContact } from "@/features/services";
import { getServicesContent } from "@/features/services/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Our Team | Logics Yard",
  description:
    "Placeholder description: meet the leadership and engineers behind Logics Yard.",
};

export default async function TeamPage() {
  const [team, services] = await Promise.all([
    getTeamContent(),
    getServicesContent(),
  ]);

  return (
    <>
      <TeamHero content={team.hero} />
      <Leadership content={team.leadership} />
      <TeamMembers content={team.members} />
      <SupportCta content={team.support} />
      <ServicesContact content={services.contact} />
    </>
  );
}