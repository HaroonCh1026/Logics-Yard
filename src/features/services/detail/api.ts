import type { ServiceCard, ServicesContent } from "@/types/services";
import type { ServiceDetailContent } from "@/types/service-detail";
import { getServicesContent } from "../api";
import { buildServiceDetail } from "./data";

export interface ServiceDetailPageData {
    service: ServiceCard;
    detail: ServiceDetailContent;
    contact: ServicesContent["contact"];
}

export async function getServiceSlugs(): Promise<string[]> {
    const { services } = await getServicesContent();
    return services.map((service) => service.id);
}

export async function getServiceDetail(
    slug: string,
): Promise<ServiceDetailPageData | null> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/services/${slug}`, {
    //     next: { revalidate: 60 },
    // });
    // if (!res.ok) return null;
    // return res.json();
    const { services, contact } = await getServicesContent();
    const service = services.find((item) => item.id === slug);
    if (!service) return null;

    return { service, detail: buildServiceDetail(service.title), contact };
}