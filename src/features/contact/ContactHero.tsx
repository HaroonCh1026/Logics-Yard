import type { ContactContent } from "@/types/contact";

export function ContactHero({ content }: { content: ContactContent["hero"] }) {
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

                <ul className="hero-enter hero-enter-delay-3 mt-8 flex flex-wrap justify-center gap-3">
                    {content.badges.map((badge) => (
                        <li
                            key={badge}
                            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-300"
                        >
                            <span className="status-dot" aria-hidden="true" />
                            {badge}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}