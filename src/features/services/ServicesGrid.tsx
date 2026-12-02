import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceCard } from "@/types/services";

export function ServicesGrid({ items }: { items: ServiceCard[] }) {
    // With 8 cards the last desktop row has a free slot: fill it with a dot pattern.
    const hasGap = items.length % 3 === 2;

    return (
        <Section
            id="services"
            className="border-y border-white/[0.06] bg-white/[0.015]"
        >
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service, index) => (
                    <Reveal
                        key={service.id}
                        delay={(index % 3) * 0.08}
                        className="h-full"
                    >
                        <article className="surface-card group flex h-full flex-col overflow-hidden">
                            <div className="flex flex-1 flex-col p-7">
                                <span className="flex size-12 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-colors group-hover:bg-blue-500/20">
                                    <Icon name={service.icon} className="size-6" />
                                </span>

                                <h3 className="mt-6 text-lg font-semibold text-white">
                                    {service.title}
                                </h3>
                                <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">
                                    {service.description}
                                </p>
                            </div>

                            <div className="border-t border-white/[0.07] px-7 py-4">
                                <Link
                                    href={service.href}
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                                >
                                    Learn more
                                    <Icon
                                        name="ArrowUpRight"
                                        className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </Link>
                            </div>
                        </article>
                    </Reveal>
                ))}

                {hasGap && (
                    <div
                        aria-hidden="true"
                        className="hidden min-h-48 lg:block [background-image:radial-gradient(circle,rgba(150,170,255,0.35)_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]"
                    />
                )}
            </div>
        </Section>
    );
}