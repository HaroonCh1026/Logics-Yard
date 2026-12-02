import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutContent } from "@/types/about";

export function CoreValues({ content }: { content: AboutContent["values"] }) {
    return (
        <Section id="values">
            <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-linear-to-br from-slate-800/60 via-[#0d1422] to-[#0a101c] p-8 sm:p-12 lg:p-14">
                    <span className="section-eyebrow">{content.eyebrow}</span>
                    <h2 className="relative mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        {content.title}
                    </h2>

                    {/* Dot triangle decoration */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 right-6 hidden h-52 w-80 md:block [background-image:radial-gradient(circle,rgba(150,170,255,0.5)_1.6px,transparent_1.6px)] [background-size:16px_16px] [clip-path:polygon(50%_0,100%_100%,0_100%)]"
                    />
                </div>
            </Reveal>

            <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                {content.items.map((item, index) => (
                    <li key={item.id}>
                        <Reveal delay={index * 0.07}>
                            <span className="flex size-12 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                                <Icon name={item.icon} className="size-6" />
                            </span>
                            <h3 className="mt-5 text-lg font-semibold text-white">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                                {item.description}
                            </p>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </Section>
    );
}