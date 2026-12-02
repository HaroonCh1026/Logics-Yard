import type { CaseStudyFull, CaseSummary, WorkListData } from "@/types/work";
import { caseStudies, workContent } from "./data";

export function toSummary(study: CaseStudyFull): CaseSummary {
    const { id, client, industry, title, summary, tone, featured, metric, services } = study;
    return { id, client, industry, title, summary, tone, featured, metric, services };
}

export async function getWorkList(): Promise<WorkListData> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/work`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return {
        content: workContent,
        cases: caseStudies.map(toSummary),
        industries: Array.from(new Set(caseStudies.map((item) => item.industry))),
    };
}