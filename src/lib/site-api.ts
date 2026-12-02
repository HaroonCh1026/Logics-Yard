import type { FooterContent } from "@/types/site";
import { footerContent } from "./site-data";

export async function getSiteContent(): Promise<{ footer: FooterContent }> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/site`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return { footer: footerContent };
}