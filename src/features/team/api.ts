import type { TeamContent } from "@/types/team";
import { teamContent } from "./data";

export async function getTeamContent(): Promise<TeamContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/team`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return teamContent;
}