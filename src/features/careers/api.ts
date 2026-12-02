import type { CareersContent } from "@/types/careers";
import { careersContent } from "./data";

export async function getCareersContent(): Promise<CareersContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/careers`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return careersContent;
}