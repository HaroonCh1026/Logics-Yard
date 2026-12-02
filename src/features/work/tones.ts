import type { CaseStudyTone } from "@/types/home";

// Full class names are listed so Tailwind can detect them.
export const toneClasses: Record<CaseStudyTone, string> = {
    blue: "bg-linear-to-br from-blue-600/35 via-blue-500/10 to-transparent",
    indigo: "bg-linear-to-br from-indigo-500/35 via-indigo-500/10 to-transparent",
    cyan: "bg-linear-to-br from-cyan-500/30 via-cyan-500/10 to-transparent",
};