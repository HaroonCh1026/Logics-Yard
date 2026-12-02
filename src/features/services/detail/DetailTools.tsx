import { Section } from "@/components/layout/Section";
import { ScrollFade } from "@/components/ui/ScrollFade";
import type { ServiceDetailContent } from "@/types/service-detail";

export function DetailTools({ content }: { content: ServiceDetailContent["tools"] }) {
    return (
        <Section id="tools">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                {/* Fixed side: stays in view while the list scrolls */}
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <div className="relative">
                        {/* Dot arrow decoration */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-10 right-0 hidden size-40 sm:block [background-image:radial-gradient(circle,rgba(150,170,255,0.55)_1.6px,transparent_1.6px)] [background-size:16px_16px] [clip-path:polygon(0_0,62%_0,100%_50%,62%_100%,0_100%,38%_50%)]"
                        />

                        <h2 className="relative max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            {content.title}
                        </h2>
                    </div>

                    <p className="mt-6 max-w-md text-sm leading-7 text-[var(--muted)]">
                        {content.description}
                    </p>
                </div>

                {/* Scrolling side: items fade and slide in as you scroll */}
                <ul className="space-y-12 lg:space-y-24 lg:py-16">
                    {content.items.map((item) => (
                        <li key={item.title}>
                            <ScrollFade>
                                <div className="border-b border-white/[0.08] pb-10">
                                    <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                                        <span
                                            aria-hidden="true"
                                            className="size-3.5 shrink-0 rounded-full bg-blue-400 ring-4 ring-blue-400/20"
                                        />
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 max-w-md pl-[26px] text-sm leading-7 text-[var(--muted)]">
                                        {item.description}
                                    </p>
                                </div>
                            </ScrollFade>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
}