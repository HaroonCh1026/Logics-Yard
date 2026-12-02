import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutContent } from "@/types/about";

export function TeamCta({ content }: { content: AboutContent["team"] }) {
    return (
        <Section id="team-cta" className="border-t border-white/[0.06]">
            <Reveal>
                <div className="relative isolate overflow-hidden rounded-3xl border border-white/[0.08] bg-linear-to-br from-blue-600/25 via-indigo-500/10 to-transparent px-6 py-16 text-center sm:px-12 sm:py-20">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 [background-image:radial-gradient(circle,rgba(150,170,255,0.35)_1.5px,transparent_1.5px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black_90%)]"
                    />

                    <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                        {content.title}
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
                        {content.description}
                    </p>
                    <div className="mt-9">
                        <Button href={content.cta.href}>{content.cta.label}</Button>
                    </div>
                </div>
            </Reveal>
        </Section>
    );
}