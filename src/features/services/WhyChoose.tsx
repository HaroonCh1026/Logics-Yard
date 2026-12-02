import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { ServicesContent } from "@/types/services";

export function WhyChoose({ content }: { content: ServicesContent["why"] }) {
    return (
        <Section id="why-choose-us">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal>
                    <h2 className="section-heading">{content.title}</h2>
                    <p className="section-description">{content.description}</p>
                    <div className="mt-8">
                        <Button href={content.cta.href}>{content.cta.label}</Button>
                    </div>
                </Reveal>

                <Reveal delay={0.08}>
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.image.url}
                            alt={content.image.alt}
                            width={1000}
                            height={800}
                            loading="lazy"
                            className="aspect-[5/4] w-full object-cover"
                        />
                    </div>
                </Reveal>
            </div>
        </Section>
    );
}