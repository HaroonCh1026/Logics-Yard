import type { Metadata } from "next";
import {
  ContactFaq,
  ContactHero,
  ContactMain,
  ContactMethods,
  Offices,
} from "@/features/contact";
import { getContactContent } from "@/features/contact/api";
import { getServicesContent } from "@/features/services/api";

// Placeholder SEO. Later this is editable from the admin dashboard.
export const metadata: Metadata = {
  title: "Contact us | Logics Yard",
  description:
    "Placeholder description: get in touch with Logics Yard for a free consultation on software, cloud, AI and security.",
};

export default async function ContactPage() {
  const [contact, services] = await Promise.all([
    getContactContent(),
    getServicesContent(),
  ]);

  return (
    <>
      <ContactHero content={contact.hero} />
      <ContactMethods content={contact.methods} />
      <ContactMain content={contact.main} form={services.contact.form} />
      <Offices content={contact.offices} />
      <ContactFaq content={contact.faq} />
    </>
  );
}