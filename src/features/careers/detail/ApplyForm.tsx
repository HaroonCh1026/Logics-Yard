"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Section } from "@/components/layout/Section";
import type { CareerDetailContent } from "@/types/career-detail";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_EXTENSIONS = [".pdf", ".doc", ".docx"];

const schema = z.object({
    firstName: z.string().trim().min(1, "First name is required").max(60),
    lastName: z.string().trim().min(1, "Last name is required").max(60),
    email: z.email("Enter a valid email address"),
    phone: z
        .string()
        .trim()
        .regex(/^\+?[\d\s\-()]{7,20}$/, "Enter a valid phone number"),
    profileUrl: z.union([z.literal(""), z.url("Enter a valid URL, including https://")]),
    note: z.string().trim().max(2000, "Message is too long"),
    // FileList does not exist on the server, so the check runs only in the browser.
    resume: z
        .custom<FileList>(
            (value) =>
                typeof FileList !== "undefined" &&
                value instanceof FileList &&
                value.length > 0,
            "Please attach your resume",
        )
        .refine(
            (files) => !files?.[0] || files[0].size <= MAX_FILE_SIZE,
            "File must be 5 MB or smaller",
        )
        .refine(
            (files) =>
                !files?.[0] ||
                ACCEPTED_EXTENSIONS.some((ext) => files[0].name.toLowerCase().endsWith(ext)),
            "Use a PDF, DOC or DOCX file",
        ),
    consent: z.boolean().refine((value) => value, "Please accept to continue"),
});

type ApplyValues = z.infer<typeof schema>;
type FieldName = keyof ApplyValues;

interface ApplyFormProps {
    jobId: string;
    jobTitle: string;
    content: CareerDetailContent["apply"];
}

const fieldClass =
    "h-12 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none aria-[invalid=true]:border-red-400/60";

function Field({
    name,
    label,
    error,
    optional,
    children,
}: {
    name: FieldName;
    label: string;
    error?: string;
    optional?: boolean;
    children: ReactNode;
}) {
    return (
        <div>
            <label
                htmlFor={`apply-${name}`}
                className="mb-2 block text-xs font-medium text-slate-300"
            >
                {label}
                {optional && <span className="ml-1 text-slate-500">(optional)</span>}
            </label>
            {children}
            {error && (
                <p id={`apply-${name}-error`} role="alert" className="mt-1.5 text-xs text-red-300">
                    {error}
                </p>
            )}
        </div>
    );
}

export function ApplyForm({ jobId, jobTitle, content }: ApplyFormProps) {
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ApplyValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            profileUrl: "",
            note: "",
            consent: false,
        },
    });

    const a11y = (name: FieldName) => ({
        id: `apply-${name}`,
        "aria-invalid": errors[name] ? (true as const) : undefined,
        "aria-describedby": errors[name] ? `apply-${name}-error` : undefined,
    });

    async function onSubmit(values: ApplyValues) {
        setStatus("idle");

        try {
            const body = new FormData();
            body.append("jobId", jobId);
            body.append("jobTitle", jobTitle);
            body.append("firstName", values.firstName);
            body.append("lastName", values.lastName);
            body.append("email", values.email);
            body.append("phone", values.phone);
            body.append("profileUrl", values.profileUrl);
            body.append("note", values.note);
            body.append("resume", values.resume[0]);

            // Future Express endpoint. Validate file type and size again on the
            // server, scan uploads, and rate-limit.
            const res = await fetch("/api/applications", { method: "POST", body });
            if (!res.ok) throw new Error("Request failed");

            reset();
            setStatus("success");
        } catch {
            setStatus("error");
        }
    }

    return (
        <Section id="apply">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div>
                    <span className="section-eyebrow">{content.eyebrow}</span>
                    <h2 className="section-heading">{content.title}</h2>
                    <p className="section-description">{content.description}</p>
                    <p className="mt-6 text-sm text-slate-500">
                        Applying for: <span className="text-slate-300">{jobTitle}</span>
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0b1220] p-6 shadow-2xl shadow-black/30 sm:p-8">
                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field name="firstName" label="First name" error={errors.firstName?.message}>
                                <input
                                    type="text"
                                    autoComplete="given-name"
                                    className={fieldClass}
                                    {...a11y("firstName")}
                                    {...register("firstName")}
                                />
                            </Field>
                            <Field name="lastName" label="Last name" error={errors.lastName?.message}>
                                <input
                                    type="text"
                                    autoComplete="family-name"
                                    className={fieldClass}
                                    {...a11y("lastName")}
                                    {...register("lastName")}
                                />
                            </Field>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field name="email" label="Email" error={errors.email?.message}>
                                <input
                                    type="email"
                                    autoComplete="email"
                                    className={fieldClass}
                                    {...a11y("email")}
                                    {...register("email")}
                                />
                            </Field>
                            <Field name="phone" label="Phone" error={errors.phone?.message}>
                                <input
                                    type="tel"
                                    autoComplete="tel"
                                    className={fieldClass}
                                    {...a11y("phone")}
                                    {...register("phone")}
                                />
                            </Field>
                        </div>

                        <Field
                            name="profileUrl"
                            label="LinkedIn or portfolio URL"
                            optional
                            error={errors.profileUrl?.message}
                        >
                            <input
                                type="url"
                                placeholder="https://"
                                className={fieldClass}
                                {...a11y("profileUrl")}
                                {...register("profileUrl")}
                            />
                        </Field>

                        <Field
                            name="resume"
                            label="Resume (PDF, DOC or DOCX, max 5 MB)"
                            error={errors.resume?.message as string | undefined}
                        >
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                className={`${fieldClass} flex items-center py-0 text-slate-400 file:mr-4 file:rounded-md file:border-0 file:bg-blue-500/15 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-blue-300`}
                                {...a11y("resume")}
                                {...register("resume")}
                            />
                        </Field>

                        <Field name="note" label="Message" optional error={errors.note?.message}>
                            <textarea
                                rows={4}
                                placeholder="Tell us why you are a good fit..."
                                className={`${fieldClass} h-auto resize-y py-3`}
                                {...a11y("note")}
                                {...register("note")}
                            />
                        </Field>

                        <div>
                            <label className="flex items-start gap-3 text-xs leading-5 text-slate-500">
                                <input
                                    type="checkbox"
                                    className="mt-0.5 size-4 shrink-0 accent-blue-500"
                                    {...a11y("consent")}
                                    {...register("consent")}
                                />
                                <span>{content.consent}</span>
                            </label>
                            {errors.consent && (
                                <p
                                    id="apply-consent-error"
                                    role="alert"
                                    className="mt-1.5 text-xs text-red-300"
                                >
                                    {errors.consent.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="button-primary disabled:opacity-60"
                            >
                                {isSubmitting ? "Sending..." : content.submitLabel}
                                <ArrowRight aria-hidden="true" className="size-4" />
                            </button>

                            <p
                                role="status"
                                aria-live="polite"
                                className={`text-sm ${status === "success" ? "text-emerald-300" : "text-red-300"
                                    }`}
                            >
                                {status === "success" && content.successMessage}
                                {status === "error" && content.errorMessage}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </Section>
    );
}