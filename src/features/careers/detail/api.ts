import type { JobPageData } from "@/types/career-detail";
import { careerDetailContent, jobDetails } from "./data";

export async function getJobSlugs(): Promise<string[]> {
    // Later: fetch the list of published job slugs from the API.
    return jobDetails.map((job) => job.id);
}

export async function getJobDetail(slug: string): Promise<JobPageData | null> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/careers/${slug}`, {
    //     next: { revalidate: 60 },
    // });
    // if (!res.ok) return null;
    // return res.json();
    const job = jobDetails.find((item) => item.id === slug);
    if (!job) return null;

    const related = jobDetails
        .filter((item) => item.id !== job.id)
        .slice(0, 3)
        .map((item) => ({
            id: item.id,
            title: item.title,
            department: item.department,
            location: item.location,
            type: item.type,
            href: `/careers/${item.id}`,
        }));

    return { job, related, content: careerDetailContent };
}