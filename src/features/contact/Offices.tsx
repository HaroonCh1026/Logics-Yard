import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ContactContent } from "@/types/contact";

function directionsUrl(query: string) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function Offices({ content }: { content: ContactContent["offices"] }) {
    const primary = content.items.find((item) => item.primary) ?? content.items[0];

    return (
        <Section id="offices" className="border-y border-white/[0.06] bg-white/[0.015]">
            <Reveal>
                <SectionHeading
                    eyebrow={content.eyebrow}
                    title={content.title}
                    description={content.description}
                />
            </Reveal>

            <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                {/* Office list */}
                <div className="space-y-5">
                    {content.items.map((office, index) => (
                        <Reveal key={office.id} delay={index * 0.08}>
                            <article className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                                <h3 className="text-base font-semibold text-white">
                                    {office.name}
                                </h3>

                                <address className="mt-4 flex gap-3 text-sm not-italic leading-6 text-slate-400">
                                    <MapPin
                                        aria-hidden="true"
                                        className="mt-1 size-4 shrink-0 text-slate-500"
                                    />
                                    <span>
                                        {office.address.map((line) => (
                                            <span key={line} className="block">
                                                {line}
                                            </span>
                                        ))}
                                    </span>
                                </address>

                                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                                    <li>
                                        <a
                                            href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                                            className="flex items-center gap-3 transition-colors hover:text-blue-300"
                                        >
                                            <Phone
                                                aria-hidden="true"
                                                className="size-4 shrink-0 text-slate-500"
                                            />
                                            {office.phone}
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={`mailto:${office.email}`}
                                            className="flex items-center gap-3 transition-colors hover:text-blue-300"
                                        >
                                            <Mail
                                                aria-hidden="true"
                                                className="size-4 shrink-0 text-slate-500"
                                            />
                                            {office.email}
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Clock
                                            aria-hidden="true"
                                            className="size-4 shrink-0 text-slate-500"
                                        />
                                        {office.hours}
                                    </li>
                                </ul>

                                <a
                                    href={directionsUrl(office.mapQuery)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                                >
                                    {content.directionsLabel}
                                    <Icon name="ArrowUpRight" className="size-4" />
                                </a>
                            </article>
                        </Reveal>
                    ))}
                </div>

                {/* Map preview. A real embed can replace this panel later. */}
                <Reveal delay={0.1} className="h-full">
                    <a
                        href={directionsUrl(primary.mapQuery)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${content.directionsLabel}: ${primary.name}`}
                        className="group relative isolate flex min-h-80 h-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b1220] transition-colors hover:border-blue-400/40"
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 [background-image:linear-gradient(rgba(129,160,210,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(129,160,210,0.07)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"
                        />
                        <div
                            aria-hidden="true"
                            className="hero-glow absolute inset-0 -z-10"
                        />

                        <div className="text-center">
                            <span className="relative mx-auto flex size-14 items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/15 text-blue-300">
                                <MapPin aria-hidden="true" className="size-6" />
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 animate-ping rounded-full border border-blue-400/30 motion-reduce:hidden"
                                />
                            </span>
                            <p className="mt-5 text-sm font-semibold text-white">
                                {primary.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">{content.mapLabel}</p>
                        </div>
                    </a>
                </Reveal>
            </div>
        </Section>
    );
}