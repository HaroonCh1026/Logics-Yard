import type { Metadata } from "next";
import { ServicesContact } from "@/features/services";
import { getServicesContent } from "@/features/services/api";
import {
  Approach,
  Certifications,
  Expertise,
  TechHero,
  TechStack,
} from "@/features/technologies";
import { getTechnologiesContent } from "@/features/technologies/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Technologies & Expertise | Logics Yard",
  description:
    "Placeholder description: the technologies, tools and areas of expertise behind Logics Yard's engineering work.",
};

export default async function TechnologiesPage() {
  const [tech, services] = await Promise.all([
    getTechnologiesContent(),
    getServicesContent(),
  ]);

  return (
    <>
      <TechHero content={tech.hero} />
      <TechStack content={tech.stack} />
      <Expertise content={tech.expertise} />
      <Approach content={tech.approach} />
      <Certifications content={tech.certifications} />
      <ServicesContact content={services.contact} />
    </>
  );
}