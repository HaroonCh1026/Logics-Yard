import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ContactContent, ContactMethodKind } from "@/types/contact";

const icons: Record<ContactMethodKind, LucideIcon> = {
    phone: Phone,
    email: Mail,
    location: MapPin,
    hours: Clock,
};

export function ContactMethods({ content }: { content: ContactContent["methods"] }) {
    return (
        <Section id="methods" className="!pt-6 !pb-0">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {content.items.map((method, index) => {
                    const Icon = icons[method.kind];
                    const external = method.href?.startsWith("http");

                    const body = (
                        <>
                            <span className="flex size-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-colors group-hover:bg-blue-500/20">
                                <Icon aria-hidden="true" className="size-5" />
                            </span>
                            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                {method.title}
                            </p>
                            <p className="mt-2 text-base font-semibold text-white">
                                {method.value}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">{method.note}</p>
                        </>
                    );

                    return (
                        <li key={method.id}>
                            <Reveal delay={index * 0.07} className="h-full">
                                {method.href ? (
                                    <a
                                        href={method.href}
                                        {...(external
                                            ? { target: "_blank", rel: "noopener noreferrer" }
                                            : {})}
                                        className="surface-card group block h-full p-6"
                                    >
                                        {body}
                                    </a>
                                ) : (
                                    <div className="h-full rounded-[14px] border border-white/[0.08] bg-white/[0.02] p-6">
                                        {body}
                                    </div>
                                )}
                            </Reveal>
                        </li>
                    );
                })}
            </ul>
        </Section>
    );
}