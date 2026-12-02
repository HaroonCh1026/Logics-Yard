// Formats a stored ISO date. A fixed UTC timezone keeps server and browser output identical.
export function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
    });
}