import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ServicesContent } from "@/types/services";

export function ServicesHero({ content }: { content: ServicesContent["hero"] }) {
    return (
        <section className="relative isolate overflow-hidden">
            <div className="grid-overlay absolute inset-0 -z-10" />
            <div className="hero-glow absolute left-1/2 top-[-160px] -z-10 h-[460px] w-[820px] max-w-full -translate-x-1/2" />

            <div className="container-shell pb-8 pt-16 text-center sm:pt-20 lg:pt-24">
                <span className="hero-enter inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                    {content.eyebrow}
                </span>

                <h1 className="hero-enter hero-enter-delay-1 mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                    <span className="text-gradient">{content.title}</span>
                </h1>

                <p className="hero-enter hero-enter-delay-2 mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                    {content.description}
                </p>
            </div>

            <div className="container-shell pb-4">
                <Reveal>
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                        {/* Plain img so no next.config image domains are needed yet */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.image.url}
                            alt={content.image.alt}
                            width={1600}
                            height={480}
                            className="aspect-[2/1] w-full object-cover sm:aspect-[3/1]"
                        />
                    </div>
                </Reveal>

                <Reveal delay={0.05}>
                    <p className="mx-auto mt-14 max-w-3xl text-lg leading-9 text-slate-300">
                        {content.lead}
                    </p>
                </Reveal>
            </div>
        </section>
    );
}