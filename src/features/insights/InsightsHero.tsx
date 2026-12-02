import type { InsightsContent } from "@/types/insights";

export function InsightsHero({ content }: { content: InsightsContent["hero"] }) {
    return (
        <section className="relative isolate overflow-hidden">
            <div className="grid-overlay absolute inset-0 -z-10" />
            <div className="hero-glow absolute left-1/2 top-[-160px] -z-10 h-[460px] w-[820px] max-w-full -translate-x-1/2" />

            <div className="container-shell pb-10 pt-16 text-center sm:pt-20 lg:pt-24">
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
        </section>
    );
}