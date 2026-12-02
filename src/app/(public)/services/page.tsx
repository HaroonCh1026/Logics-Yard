import type { Metadata } from "next";
import {
  ServicesContact,
  ServicesGrid,
  ServicesHero,
  ServicesOverview,
  WhyChoose,
} from "@/features/services";
import { getServicesContent } from "@/features/services/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Services & Solutions | Logics Yard",
  description:
    "Placeholder description: product engineering, web and mobile development, AI automation, cloud and cyber security services.",
};

export default async function ServicesPage() {
  const content = await getServicesContent();

  return (
    <>
      <ServicesHero content={content.hero} />
      <ServicesOverview content={content.overview} />
      <ServicesGrid items={content.services} />
      <WhyChoose content={content.why} />
      <ServicesContact content={content.contact} />
    </>
  );
}