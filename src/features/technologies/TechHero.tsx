import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import type { TechnologiesContent } from "@/types/technologies";

export function TechHero({ content }: { content: TechnologiesContent["hero"] }) {
    return (
        <section className="relative isolate overflow-hidden">
            <div className="grid-overlay absolute inset-0 -z-10" />
            <div className="hero-glow absolute left-1/2 top-[-160px] -z-10 h-[460px] w-[820px] max-w-full -translate-x-1/2" />

            <div className="container-shell pb-16 pt-16 text-center sm:pt-20 lg:pb-20 lg:pt-24">
                <span className="hero-enter inline-flex rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                    {content.eyebrow}
                </span>

                <h1 className="hero-enter hero-enter-delay-1 mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                    <span className="text-gradient">{content.title}</span>
                </h1>

                <p className="hero-enter hero-enter-delay-2 mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                    {content.description}
                </p>

                <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap justify-center gap-3">
                    <Button href={content.primaryCta.href}>{content.primaryCta.label}</Button>
                    <Button href={content.secondaryCta.href} variant="secondary">
                        {content.secondaryCta.label}
                    </Button>
                </div>

                <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-y-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] py-8 lg:grid-cols-4">
                    {content.stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`px-4 text-center ${index > 0 ? "lg:border-l lg:border-white/[0.08]" : ""
                                }`}
                        >
                            <dd className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                <CountUp value={stat.value} suffix={stat.suffix} />
                            </dd>
                            <dt className="mt-2 text-xs text-[var(--muted)] sm:text-sm">
                                {stat.label}
                            </dt>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}