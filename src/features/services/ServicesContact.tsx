import { CircleCheck, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import type { ServicesContent } from "@/types/services";
import { ConsultationForm } from "./ConsultationForm";

export function ServicesContact({
    content,
}: {
    content: ServicesContent["contact"];
}) {
    return (
        <Section id="contact" className="border-t border-white/[0.06]">
            <div className="rounded-3xl border border-white/[0.08] bg-linear-to-br from-blue-600/15 via-white/[0.02] to-transparent p-6 sm:p-10 lg:p-14">
                <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
                    <Reveal>
                        <span className="section-eyebrow">{content.eyebrow}</span>
                        <h2 className="section-heading">{content.title}</h2>
                        <p className="section-description">{content.description}</p>

                        <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-300">
                            <Phone aria-hidden="true" className="size-4 text-blue-300" />
                            <span>{content.phoneLabel}</span>
                            <a
                                href={`tel:${content.phone.replace(/[^+\d]/g, "")}`}
                                className="font-semibold text-white transition-colors hover:text-blue-300"
                            >
                                {content.phone}
                            </a>
                        </p>

                        <h3 className="mt-10 text-sm font-semibold text-white">
                            {content.benefitsTitle}
                        </h3>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {content.benefits.map((benefit) => (
                                <li
                                    key={benefit}
                                    className="flex items-center gap-3 text-sm text-slate-300"
                                >
                                    <CircleCheck
                                        aria-hidden="true"
                                        className="size-5 shrink-0 text-blue-400"
                                    />
                                    {benefit}
                                </li>
                            ))}
                        </ul>

                        <h3 className="mt-10 text-sm font-semibold text-white">
                            {content.stepsTitle}
                        </h3>
                        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
                            {content.steps.map((step, index) => (
                                <li
                                    key={step}
                                    className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                                >
                                    <span className="text-2xl font-semibold leading-none text-blue-300">
                                        {index + 1}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </Reveal>

                    <Reveal delay={0.08}>
                        <ConsultationForm
                            title={content.form.title}
                            topics={content.form.topics}
                            submitLabel={content.form.submitLabel}
                            successMessage={content.form.successMessage}
                            errorMessage={content.form.errorMessage}
                        />
                    </Reveal>
                </div>
            </div>
        </Section>
    );
}