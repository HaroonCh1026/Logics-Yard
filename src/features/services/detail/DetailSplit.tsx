import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceDetailContent } from "@/types/service-detail";

export function DetailSplit({ content }: { content: ServiceDetailContent["split"] }) {
    return (
        <Section
            id="overview"
            className="border-y border-white/[0.06] bg-white/[0.015]"
        >
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <Reveal>
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.image.url}
                            alt={content.image.alt}
                            width={1000}
                            height={760}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                        />
                    </div>
                </Reveal>

                <Reveal delay={0.08}>
                    <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                        {content.title}
                    </h2>
                    <p className="mt-6 max-w-md text-sm leading-7 text-[var(--muted)]">
                        {content.description}
                    </p>
                </Reveal>
            </div>
        </Section>
    );
}