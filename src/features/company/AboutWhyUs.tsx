import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutContent } from "@/types/about";

export function AboutWhyUs({ content }: { content: AboutContent["whyUs"] }) {
    return (
        <Section id="why-us" className="border-t border-white/[0.06]">
            <Reveal className="mx-auto max-w-4xl">
                <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {content.eyebrow}
                </span>

                <p className="mt-8 text-xl leading-9 text-slate-200 sm:text-2xl sm:leading-10">
                    {content.text}
                </p>

                <Link
                    href={content.cta.href}
                    className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                >
                    {content.cta.label}
                    <Icon
                        name="ArrowUpRight"
                        className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                </Link>
            </Reveal>
        </Section>
    );
}