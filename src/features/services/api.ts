import type { ServicesContent } from "@/types/services";
import { servicesContent } from "./data";

export async function getServicesContent(): Promise<ServicesContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/services-page`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return servicesContent;
}