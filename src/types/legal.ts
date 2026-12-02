export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPageContent {
  slug: "privacy" | "terms";
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}