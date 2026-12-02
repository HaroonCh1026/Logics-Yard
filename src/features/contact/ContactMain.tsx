import { CircleCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationForm } from "@/features/services/ConsultationForm";
import type { ServicesContent } from "@/types/services";
import type { ContactContent } from "@/types/contact";

interface ContactMainProps {
    content: ContactContent["main"];
    form: ServicesContent["contact"]["form"];
}

export function ContactMain({ content, form }: ContactMainProps) {
    return (
        <Section id="contact-form">
            <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                {/* Left: reassurance */}
                <Reveal className="lg:sticky lg:top-28">
                    <span className="section-eyebrow">{content.eyebrow}</span>
                    <h2 className="section-heading">{content.title}</h2>
                    <p className="section-description">{content.description}</p>

                    <h3 className="mt-10 text-sm font-semibold text-white">
                        {content.stepsTitle}
                    </h3>
                    <ol className="mt-5">
                        {content.steps.map((step, index) => (
                            <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                                {index < content.steps.length - 1 && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute bottom-0 left-[15px] top-9 w-px bg-white/10"
                                    />
                                )}
                                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-blue-400/30 bg-[#0d1422] text-xs font-semibold text-blue-300">
                                    {index + 1}
                                </span>
                                <div>
                                    <p className="text-sm font-medium text-white">{step.title}</p>
                                    <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
                                        {step.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <h3 className="mt-10 text-sm font-semibold text-white">
                        {content.promisesTitle}
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {content.promises.map((promise) => (
                            <li
                                key={promise}
                                className="flex items-center gap-3 text-sm text-slate-300"
                            >
                                <CircleCheck
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-blue-400"
                                />
                                {promise}
                            </li>
                        ))}
                    </ul>
                </Reveal>

                {/* Right: form */}
                <Reveal delay={0.08}>
                    <ConsultationForm
                        title={form.title}
                        topics={form.topics}
                        submitLabel={form.submitLabel}
                        successMessage={form.successMessage}
                        errorMessage={form.errorMessage}
                    />
                </Reveal>
            </div>
        </Section>
    );
}