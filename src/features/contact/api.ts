import type { ContactContent } from "@/types/contact";
import { contactContent } from "./data";

export async function getContactContent(): Promise<ContactContent> {
    // Later, replace with the Express/MongoDB API:
    // const res = await fetch(`${process.env.API_URL}/api/contact`, {
    //     next: { revalidate: 60 },
    // });
    // return res.json();
    return contactContent;
}