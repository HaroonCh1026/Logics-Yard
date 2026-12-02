import type { TechnologiesContent } from "@/types/technologies";
import { technologiesContent } from "./data";

export async function getTechnologiesContent(): Promise<TechnologiesContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/technologies`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return technologiesContent;
}