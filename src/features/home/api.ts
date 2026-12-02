import type { HomeContent } from "@/types/home";
import { homeContent } from "./data";

export async function getHomeContent(): Promise<HomeContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/home`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return homeContent;
}