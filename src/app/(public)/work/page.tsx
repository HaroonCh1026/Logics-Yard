import type { Metadata } from "next";
import { ServicesContact } from "@/features/services";
import { getServicesContent } from "@/features/services/api";
import { WorkExplorer, WorkHero } from "@/features/work";
import { getWorkList } from "@/features/work/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Our Work & Case Studies | Logics Yard",
  description:
    "Placeholder description: case studies showing how Logics Yard turns complex problems into measurable results.",
};

export default async function WorkPage() {
  const [work, services] = await Promise.all([getWorkList(), getServicesContent()]);

  return (
    <>
      <WorkHero content={work.content.hero} />
      <WorkExplorer
        cases={work.cases}
        industries={work.industries}
        labels={work.content.list}
      />
      <ServicesContact content={services.contact} />
    </>
  );
}