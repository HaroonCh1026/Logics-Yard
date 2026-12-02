
import type { Metadata } from "next";
import { LegalPage, privacyContent } from "@/features/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Logics Yard",
  description: privacyContent.description,
};

export default function PrivacyPage() {
  return <LegalPage content={privacyContent} />;
}
