import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ServicesContact } from "@/features/services";
import { getServicesContent } from "@/features/services/api";
import {
  CaseGallery,
  CaseHero,
  CaseOverview,
  CaseQuote,
  CaseResults,
  RelatedCases,
} from "@/features/work/detail";
import { getCaseSlugs, getCaseStudy } from "@/features/work/detail/api";

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getCaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCaseStudy(slug);

  if (!data) return { title: "Case study not found | Logics Yard" };

  return {
    title: `${data.study.title} | Case Study | Logics Yard`,
    description: data.study.summary,
  };
}

// Reads the URL (params), so it must render inside <Suspense>.
async function CaseContent({ params }: CasePageProps) {
  const { slug } = await params;
  const [data, services] = await Promise.all([getCaseStudy(slug), getServicesContent()]);

  if (!data) notFound();

  const { study, related, content } = data;

  return (
    <>
      <CaseHero study={study} backLabel={content.detail.backLabel} />
      <CaseOverview study={study} content={content.detail} />
      <CaseResults results={study.results} content={content.detail} />
      <CaseGallery images={study.gallery} content={content.detail} />
      <CaseQuote quote={study.quote} />
      <RelatedCases items={related} content={content} />
      <ServicesContact content={services.contact} />
    </>
  );
}

export default function CasePage(props: CasePageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <CaseContent {...props} />
    </Suspense>
  );
}