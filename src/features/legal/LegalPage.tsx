
import Link from "next/link";
import type { LegalPageContent } from "@/types/legal";

interface LegalPageProps {
    content: LegalPageContent;
}

export function LegalPage({ content }: LegalPageProps) {
    return (
        <main className="container-shell py-16 sm:py-20 lg:py-24">
            <header className="mb-12 max-w-3xl">
                <p className="section-eyebrow">Legal</p>

                <h1 className="section-heading">{content.title}</h1>

                <p className="section-description mt-4">
                    {content.description}
                </p>

                <p className="mt-5 text-sm text-[#96a4bb]">
                    Last updated: {content.lastUpdated}
                </p>
            </header>

            <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
                <aside className="h-fit lg:sticky lg:top-28">
                    <p className="mb-4 text-sm font-semibold text-[#f3f7ff]">
                        On this page
                    </p>

                    <nav aria-label="Legal page sections">
                        <ul className="space-y-3">
                            {content.sections.map((section) => (
                                <li key={section.id}>
                                    <a
                                        href={`#${section.id}`}
                                        className="text-sm text-[#96a4bb] transition-colors hover:text-[#78aaff]"
                                    >
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>

                <article className="min-w-0 space-y-10">
                    {content.sections.map((section) => (
                        <section
                            key={section.id}
                            id={section.id}
                            aria-labelledby={`${section.id}-heading`}
                            className="scroll-mt-28"
                        >
                            <h2
                                id={`${section.id}-heading`}
                                className="mb-4 text-xl font-semibold text-[#f3f7ff] sm:text-2xl"
                            >
                                {section.title}
                            </h2>

                            {section.paragraphs?.map((paragraph, index) => (
                                <p
                                    key={`${section.id}-paragraph-${index}`}
                                    className="mb-4 leading-7 text-[#96a4bb] last:mb-0"
                                >
                                    {paragraph}
                                </p>
                            ))}

                            {section.bullets && (
                                <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-[#96a4bb]">
                                    {section.bullets.map((bullet, index) => (
                                        <li key={`${section.id}-bullet-${index}`}>
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                    <div className="border-t border-white/[0.08] pt-6">
                        <Link
                            href="/contact"
                            className="text-sm font-medium text-[#78aaff] transition-colors hover:text-[#f3f7ff]"
                        >
                            Contact Logics Yard
                        </Link>
                    </div>
                </article>
            </div>
        </main>
    );
}
