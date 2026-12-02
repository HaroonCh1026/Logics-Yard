import type { AboutContent } from "@/types/about";
import { aboutContent } from "./data";

export async function getAboutContent(): Promise<AboutContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/about`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return aboutContent;
}