"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

interface NewsletterFormProps {
    placeholder: string;
    consent: string;
    submitLabel: string;
}

type Status = "idle" | "loading" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({
    placeholder,
    consent,
    submitLabel,
}: NewsletterFormProps) {
    const [email, setEmail] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [status, setStatus] = useState<Status>("idle");
    const [message, setMessage] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!emailPattern.test(email)) {
            setStatus("error");
            setMessage("Please enter a valid email address.");
            return;
        }

        if (!agreed) {
            setStatus("error");
            setMessage("Please accept the privacy policy to continue.");
            return;
        }

        setStatus("loading");
        setMessage("");

        try {
            // Future Express endpoint.
            const res = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!res.ok) throw new Error("Request failed");

            setStatus("success");
            setMessage("Thank you, you are subscribed.");
            setEmail("");
            setAgreed(false);
        } catch {
            setStatus("error");
            setMessage("Something went wrong. Please try again later.");
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
                Email address
            </label>
            <input
                id="newsletter-email"
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={placeholder}
                className="ft-input"
            />

            <label className="ft-consent">
                <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(event) => setAgreed(event.target.checked)}
                />
                <span>{consent}</span>
            </label>

            <div className="ft-form-row">
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="button-primary"
                    style={status === "loading" ? { opacity: 0.6 } : undefined}
                >
                    {status === "loading" ? "Sending..." : submitLabel}
                    <ArrowRight aria-hidden="true" size={16} />
                </button>

                <p
                    role="status"
                    aria-live="polite"
                    className={`ft-status ${status === "success" ? "ft-status--ok" : "ft-status--error"
                        }`}
                >
                    {message}
                </p>
            </div>
        </form>
    );
}