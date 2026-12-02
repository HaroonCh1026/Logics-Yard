import type { CasePageData } from "@/types/work";
import { toSummary } from "../api";
import { caseStudies, workContent } from "../data";

export async function getCaseSlugs(): Promise<string[]> {
    // Later: fetch the list of published case study slugs from the API.
    return caseStudies.map((item) => item.id);
}

export async function getCaseStudy(slug: string): Promise<CasePageData | null> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/work/${slug}`, {
    //     next: { revalidate: 60 },
    // });
    // if (!res.ok) return null;
    // return res.json();
    const study = caseStudies.find((item) => item.id === slug);
    if (!study) return null;

    // Same industry first, then the rest in list order.
    const related = caseStudies
        .filter((item) => item.id !== study.id)
        .sort(
            (a, b) =>
                Number(b.industry === study.industry) - Number(a.industry === study.industry),
        )
        .slice(0, 3)
        .map(toSummary);

    return { study, related, content: workContent };
}