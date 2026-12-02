
import type { Metadata } from "next";
import { LegalPage, termsContent } from "@/features/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions | Logics Yard",
  description: termsContent.description,
};

export default function TermsPage() {
  return <LegalPage content={termsContent} />;
}
