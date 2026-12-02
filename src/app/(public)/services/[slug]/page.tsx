import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ServicesContact } from "@/features/services";
import {
    DetailBenefits,
    DetailHero,
    DetailSplit,
    DetailTestimonials,
    DetailTools,
} from "@/features/services/detail";
import {
    getServiceDetail,
    getServiceSlugs,
} from "@/features/services/detail/api";

interface ServicePageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = await getServiceSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const data = await getServiceDetail(slug);

    if (!data) return { title: "Service not found | Logics Yard" };

    return {
        title: `${data.service.title} | Logics Yard`,
        description: data.detail.hero.description,
    };
}

// Reads the URL (params), so it must render inside <Suspense>.
async function ServiceContent({ params }: ServicePageProps) {
    const { slug } = await params;
    const data = await getServiceDetail(slug);

    if (!data) notFound();

    const { detail, contact } = data;

    return (
        <>
            <DetailHero content={detail.hero} />
            <DetailBenefits content={detail.benefits} />
            <DetailSplit content={detail.split} />
            <DetailTools content={detail.tools} />
            <DetailTestimonials content={detail.testimonials} />
            <ServicesContact content={contact} />
        </>
    );
}

export default function ServicePage(props: ServicePageProps) {
    return (
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
            <ServiceContent {...props} />
        </Suspense>
    );
}