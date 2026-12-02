import { Mail, MapPin, Phone, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getSiteContent } from "@/lib/site-api";
import { FooterYear } from "./FooterYear";
import { NewsletterForm } from "./NewsletterForm";

// Decorative dot grid. Positions are percentages of the panel.
const dots: { x: number; y: number; size: "sm" | "lg" }[] = [
    { x: 20, y: 4, size: "sm" },
    { x: 41, y: 4, size: "sm" },
    { x: 61, y: 4, size: "sm" },
    { x: 81, y: 4, size: "sm" },

    { x: 3, y: 21, size: "sm" },
    { x: 20, y: 21, size: "sm" },
    { x: 41, y: 21, size: "lg" },
    { x: 61, y: 21, size: "lg" },
    { x: 81, y: 21, size: "sm" },
    { x: 97, y: 21, size: "sm" },

    { x: 3, y: 40, size: "sm" },
    { x: 20, y: 40, size: "lg" },
    { x: 81, y: 40, size: "lg" },
    { x: 97, y: 40, size: "sm" },

    { x: 3, y: 59, size: "sm" },
    { x: 20, y: 59, size: "lg" },
    { x: 81, y: 59, size: "lg" },
    { x: 97, y: 59, size: "sm" },

    { x: 3, y: 79, size: "sm" },
    { x: 20, y: 79, size: "sm" },
    { x: 41, y: 79, size: "lg" },
    { x: 61, y: 79, size: "lg" },
    { x: 81, y: 79, size: "sm" },
    { x: 97, y: 79, size: "sm" },

    { x: 20, y: 96, size: "sm" },
    { x: 41, y: 96, size: "sm" },
    { x: 61, y: 96, size: "sm" },
    { x: 81, y: 96, size: "sm" },
];

const SiteFooter = async () => {
    const { footer } = await getSiteContent();

    return (
        <footer className="site-footer">
            <div className="container-shell ft-main">
                {/* Left: brand, link columns, newsletter */}
                <div>
                    <Link
                        href="/"
                        aria-label={`${footer.brand.name} home`}
                        className="ft-brand"
                    >
                        <span className="brand-mark" aria-hidden="true">
                            <span style={{ fontSize: 14, fontWeight: 700 }}>LY</span>
                        </span>
                        <span>
                            <span className="ft-brand-name">{footer.brand.name}</span>
                            <span className="ft-brand-tag">{footer.brand.tagline}</span>
                        </span>
                    </Link>

                    <div className="ft-cols">
                        {footer.columns.map((column) => (
                            <nav key={column.title} aria-label={column.title}>
                                <h2 className="ft-col-title">{column.title}</h2>
                                <ul className="ft-links">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <Link href={link.href} className="ft-link">
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>

                    <div className="ft-newsletter">
                        <h2 className="ft-col-title" style={{ marginBottom: 18 }}>
                            {footer.newsletter.title}
                        </h2>
                        <NewsletterForm
                            placeholder={footer.newsletter.placeholder}
                            consent={footer.newsletter.consent}
                            submitLabel={footer.newsletter.submitLabel}
                        />
                    </div>
                </div>

                {/* Right: dot grid, image, CTA */}
                <div className="ft-visual">
                    {dots.map((dot, index) => (
                        <span
                            key={index}
                            aria-hidden="true"
                            className={`ft-dot ft-dot--${dot.size}`}
                            style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
                        />
                    ))}

                    <div className="ft-visual-center">
                        {/* Plain img so no next.config image domains are needed yet */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={footer.consultation.imageUrl}
                            alt={footer.consultation.imageAlt}
                            width={150}
                            height={150}
                            loading="lazy"
                            className="ft-visual-img"
                        />
                        <Button href={footer.consultation.cta.href}>
                            {footer.consultation.cta.label}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Info bar */}
            <div className="ft-info-wrap">
                <div className="container-shell ft-info">
                    <div>
                        <p className="ft-info-label">{footer.rating.label}</p>
                        <p className="ft-info-strong">{footer.rating.source}</p>
                        <div className="ft-stars">
                            <div
                                role="img"
                                aria-label={`${footer.rating.stars} out of 5 stars`}
                                className="ft-stars-row"
                            >
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        aria-hidden="true"
                                        size={16}
                                        fill={i < footer.rating.stars ? "#fbbf24" : "none"}
                                        color={i < footer.rating.stars ? "#fbbf24" : "#334155"}
                                    />
                                ))}
                            </div>
                            <span>{footer.rating.count}</span>
                        </div>
                    </div>

                    <div className="ft-line">
                        <MapPin aria-hidden="true" size={16} />
                        <address style={{ fontStyle: "normal" }}>
                            {footer.contact.location.map((line) => (
                                <span key={line} style={{ display: "block" }}>
                                    {line}
                                </span>
                            ))}
                        </address>
                    </div>

                    <div className="ft-stack">
                        <a
                            href={`tel:${footer.contact.phone.replace(/[^+\d]/g, "")}`}
                            className="ft-line"
                        >
                            <Phone aria-hidden="true" size={16} />
                            {footer.contact.phone}
                        </a>
                        <a href={`mailto:${footer.contact.email}`} className="ft-line">
                            <Mail aria-hidden="true" size={16} />
                            {footer.contact.email}
                        </a>
                    </div>

                    <ul aria-label="Social links" className="ft-social">
                        {footer.social.map((item) => (
                            <li key={item.label}>
                                <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span className="ft-social-glyph" aria-hidden="true">
                                        {item.short}
                                    </span>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="ft-info-wrap">
                <div className="container-shell ft-bottom">
                    <p style={{ margin: 0 }}>
                        © <FooterYear /> {footer.copyright}
                    </p>
                    <ul>
                        {footer.legal.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default SiteFooter;