import { Quote } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { CaseStudyFull } from "@/types/work";

export function CaseQuote({ quote }: { quote: CaseStudyFull["quote"] }) {
    return (
        <Section id="quote" className="border-t border-white/[0.06] bg-white/[0.015]">
            <Reveal className="mx-auto max-w-4xl">
                <Quote aria-hidden="true" className="size-10 text-blue-400/70" />
                <blockquote className="mt-6 text-xl leading-9 text-slate-100 sm:text-2xl sm:leading-10">
                    {quote.text}
                </blockquote>
                <p className="mt-6 text-sm font-semibold text-white">{quote.author}</p>
                <p className="mt-1 text-xs text-slate-500">{quote.role}</p>
            </Reveal>
        </Section>
    );
}