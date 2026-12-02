import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ApplyForm,
  HiringProcess,
  JobBody,
  JobHero,
  RelatedJobs,
} from "@/features/careers/detail";
import { getJobDetail, getJobSlugs } from "@/features/careers/detail/api";

interface JobPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getJobSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getJobDetail(slug);

  if (!data) return { title: "Position not found | Logics Yard" };

  return {
    title: `${data.job.title} | Careers | Logics Yard`,
    description: data.job.summary,
  };
}

// Reads the URL (params), so it must render inside <Suspense>.
async function JobContent({ params }: JobPageProps) {
  const { slug } = await params;
  const data = await getJobDetail(slug);

  if (!data) notFound();

  const { job, related, content } = data;

  return (
    <>
      <JobHero job={job} backLabel={content.backLabel} applyLabel={content.applyLabel} />
      <JobBody job={job} content={content} />
      <HiringProcess content={content.process} />
      <ApplyForm jobId={job.id} jobTitle={job.title} content={content.apply} />
      <RelatedJobs title={content.related.title} items={related} />
    </>
  );
}

export default function JobPage(props: JobPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <JobContent {...props} />
    </Suspense>
  );
}