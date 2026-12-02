
import type { LegalPageContent } from "@/types/legal";

export const privacyContent: LegalPageContent = {
  slug: "privacy",
  title: "Privacy Policy",
  description:
    "Learn how Logics Yard handles information when you use our website.",
  lastUpdated: "December 2, 2026",
  sections: [
    {
      id: "overview",
      title: "Overview",
      paragraphs: [
        "This policy describes how information may be collected, used, and protected when you interact with our website.",
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "Depending on the features you use, information may include details you submit through contact forms, career applications, or other communications.",
      ],
    },
    {
      id: "how-we-use-information",
      title: "How We Use Information",
      paragraphs: [
        "Information may be used to respond to enquiries, process applications, provide requested services, maintain website security, and improve website functionality.",
      ],
    },
    {
      id: "sharing-information",
      title: "Sharing Information",
      paragraphs: [
        "Information may be shared with service providers when necessary to operate the website or deliver requested services, subject to applicable obligations.",
      ],
    },
    {
      id: "security",
      title: "Data Security and Retention",
      paragraphs: [
        "Reasonable safeguards should be used to protect information. Retention periods depend on the purpose for which information was collected and applicable legal requirements.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        "Contact Logics Yard through the official contact page if you have questions about this policy.",
      ],
      bullets: ["Use the Contact page to submit a privacy-related enquiry."],
    },
  ],
};

export const termsContent: LegalPageContent = {
  slug: "terms",
  title: "Terms & Conditions",
  description:
    "Review the terms that apply when you access the Logics Yard website.",
  lastUpdated: "December 2, 2026",
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      paragraphs: [
        "By accessing this website, you agree to comply with these terms. If you do not agree, discontinue use of the website.",
      ],
    },
    {
      id: "website-use",
      title: "Permitted Website Use",
      paragraphs: [
        "You may use this website for lawful purposes. You must not attempt to disrupt its operation, bypass security controls, or misuse its forms or services.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      paragraphs: [
        "Website content, branding, and design may be protected by intellectual property laws. Do not reproduce or distribute protected material without appropriate permission.",
      ],
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      paragraphs: [
        "The website may link to third-party websites or services. Their availability, content, and terms are controlled by their respective providers.",
      ],
    },
    {
      id: "disclaimer",
      title: "Disclaimer",
      paragraphs: [
        "Website content is provided for general informational purposes. Specific services, deliverables, warranties, and obligations should be established in a separate written agreement where applicable.",
      ],
    },
    {
      id: "changes",
      title: "Changes to These Terms",
      paragraphs: [
        "These terms may be updated from time to time. The published version should identify the date of its latest revision.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        "Use the official Logics Yard Contact page to submit questions about these terms.",
      ],
    },
  ],
};
