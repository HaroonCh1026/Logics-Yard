"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
    firstName: z.string().trim().min(1, "First name is required").max(60),
    lastName: z.string().trim().min(1, "Last name is required").max(60),
    company: z.string().trim().min(1, "Company is required").max(120),
    email: z.email("Enter a valid email address"),
    phone: z
        .string()
        .trim()
        .regex(/^\+?[\d\s\-()]{7,20}$/, "Enter a valid phone number"),
    topic: z.string().min(1, "Please select an option"),
    message: z
        .string()
        .trim()
        .min(10, "Please add a few more details")
        .max(2000, "Message is too long"),
});

type LeadValues = z.infer<typeof schema>;
type FieldName = keyof LeadValues;

interface ConsultationFormProps {
    title: string;
    topics: string[];
    submitLabel: string;
    successMessage: string;
    errorMessage: string;
}

const fieldClass =
    "h-12 w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none aria-[invalid=true]:border-red-400/60";

function Field({
    name,
    label,
    error,
    children,
}: {
    name: FieldName;
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div>
            <label
                htmlFor={`lead-${name}`}
                className="mb-2 block text-xs font-medium text-slate-300"
            >
                {label}
            </label>
            {children}
            {error && (
                <p
                    id={`lead-${name}-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-red-300"
                >
                    {error}
                </p>
            )}
        </div>
    );
}

export function ConsultationForm({
    title,
    topics,
    submitLabel,
    successMessage,
    errorMessage,
}: ConsultationFormProps) {
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<LeadValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            firstName: "",
            lastName: "",
            company: "",
            email: "",
            phone: "",
            topic: "",
            message: "",
        },
    });

    const a11y = (name: FieldName) => ({
        id: `lead-${name}`,
        "aria-invalid": errors[name] ? (true as const) : undefined,
        "aria-describedby": errors[name] ? `lead-${name}-error` : undefined,
    });

    async function onSubmit(values: LeadValues) {
        setStatus("idle");

        try {
            // Future Express endpoint. Validate again and rate-limit on the server.
            const res = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...values, source: "services-page" }),
            });

            if (!res.ok) throw new Error("Request failed");

            reset();
            setStatus("success");
        } catch {
            setStatus("error");
        }
    }

    return (
        <div className="rounded-2xl border border-white/10 bg-[#0b1220] p-6 shadow-2xl shadow-black/30 sm:p-8">
            <h3 className="border-b border-white/[0.08] pb-5 text-center text-base font-semibold text-white">
                {title}
            </h3>

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-6 space-y-5"
            >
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

                <Field name="company" label="Company / Organization" error={errors.company?.message}>
                    <input
                        type="text"
                        autoComplete="organization"
                        className={fieldClass}
                        {...a11y("company")}
                        {...register("company")}
                    />
                </Field>

                <Field name="email" label="Company email" error={errors.email?.message}>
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

                <Field name="topic" label="How can we help you?" error={errors.topic?.message}>
                    <select
                        className={`${fieldClass} bg-[#0d1422]`}
                        {...a11y("topic")}
                        {...register("topic")}
                    >
                        <option value="">Select option</option>
                        {topics.map((topic) => (
                            <option key={topic} value={topic}>
                                {topic}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field name="message" label="Message" error={errors.message?.message}>
                    <textarea
                        rows={4}
                        placeholder="To better assist you, please describe how we can help..."
                        className={`${fieldClass} h-auto resize-y py-3`}
                        {...a11y("message")}
                        {...register("message")}
                    />
                </Field>

                <div className="flex flex-wrap items-center gap-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="button-primary disabled:opacity-60"
                    >
                        {isSubmitting ? "Sending..." : submitLabel}
                        <ArrowRight aria-hidden="true" className="size-4" />
                    </button>

                    <p
                        role="status"
                        aria-live="polite"
                        className={`text-sm ${status === "success" ? "text-emerald-300" : "text-red-300"
                            }`}
                    >
                        {status === "success" && successMessage}
                        {status === "error" && errorMessage}
                    </p>
                </div>
            </form>
        </div>
    );
}