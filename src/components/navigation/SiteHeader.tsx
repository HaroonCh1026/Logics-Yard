import Link from "next/link";

const services = [
    {
        title: "Product Engineering",
        description: "Build and evolve reliable digital products.",
        href: "/services/product-engineering",
        number: "01",
    },
    {
        title: "Web Development",
        description: "Modern websites, applications, and APIs.",
        href: "/services/web-development",
        number: "02",
    },
    {
        title: "AI & Automation",
        description: "Make workflows smarter and more efficient.",
        href: "/services/ai-automation",
        number: "03",
    },
    {
        title: "Cloud & Infrastructure",
        description: "Create dependable technical foundations.",
        href: "/services/cloud-infrastructure",
        number: "04",
    },
];

const challenges = [
    { title: "Digital transformation", href: "/services/it-consulting" },
    { title: "Security & reliability", href: "/services/cyber-security" },
    { title: "Workflow automation", href: "/services/ai-automation" },
    { title: "Scalable platforms", href: "/services/cloud-infrastructure" },
];

const industries = [
    { title: "Business & enterprise", href: "/work" },
    { title: "Technology companies", href: "/work" },
    { title: "Professional services", href: "/work" },
    { title: "Explore our work", href: "/work" },
];

const companyLinks = [
    {
        title: "About us",
        description: "Our approach and engineering philosophy.",
        href: "/company-about",
    },
    {
        title: "Our team",
        description: "The people behind the work.",
        href: "/team",
    },
    {
        title: "Careers",
        description: "Explore opportunities to work with us.",
        href: "/careers",
    },
    {
        title: "Insights",
        description: "Ideas, perspectives, and technical articles.",
        href: "/insights",
    },
];

const Arrow = () => (
    <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
    >
        ↗
    </span>
);

const Brand = () => (
    <Link
        href="/"
        aria-label="Logics Yard home"
        className="group inline-flex shrink-0 items-center gap-2.5"
    >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-xs font-bold tracking-tight text-blue-300 transition-colors duration-200 group-hover:border-blue-400/70 group-hover:bg-blue-500/20">
            LY
        </span>

        <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-[13px] font-bold tracking-[0.14em] text-white">
                LOGICS YARD
            </span>
            {/* Hidden on phones and small desktops to save space, shown on tablet + large desktop */}
            <span className="mt-1 hidden whitespace-nowrap text-[9px] tracking-[0.12em] text-slate-500 sm:block lg:hidden xl:block">
                ENGINEERING WHAT&apos;S NEXT
            </span>
        </span>
    </Link>
);

const MenuHeading = ({ children }: { children: string }) => (
    <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
        {children}
    </h3>
);

const MenuLink = ({
    href,
    title,
    description,
    number,
}: {
    href: string;
    title: string;
    description?: string;
    number?: string;
}) => (
    <Link
        href={href}
        className="group flex min-w-0 gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
    >
        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[11px] font-medium text-blue-300 transition-colors group-hover:border-blue-400/30 group-hover:bg-blue-500/10">
            {number ?? <Arrow />}
        </span>

        <span className="min-w-0">
            <span className="block text-sm font-medium text-slate-200 transition-colors group-hover:text-blue-300">
                {title}
            </span>

            {description && (
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {description}
                </span>
            )}
        </span>
    </Link>
);

const SolutionsMenu = () => (
    <div className="mega-menu mega-menu--solutions">
        <div className="mega-menu-panel">
            <div className="grid min-w-0 md:grid-cols-[1.05fr_1fr_0.95fr]">
                <div className="min-w-0 p-5 sm:p-7">
                    <MenuHeading>Solutions</MenuHeading>

                    <div className="space-y-1">
                        {services.map((service) => (
                            <MenuLink
                                key={service.title}
                                href={service.href}
                                title={service.title}
                                description={service.description}
                                number={service.number}
                            />
                        ))}
                    </div>

                    <Link
                        href="/services"
                        className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                    >
                        Explore all services <Arrow />
                    </Link>
                </div>

                <div className="min-w-0 border-y border-white/[0.07] bg-white/[0.02] p-5 sm:p-7 md:border-x md:border-y-0">
                    <MenuHeading>Business challenges</MenuHeading>

                    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-1">
                        {challenges.map((item) => (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/[0.07] p-3 transition-colors hover:border-blue-400/30 hover:bg-blue-500/[0.06] sm:p-4"
                            >
                                <span className="text-sm text-slate-300 transition-colors group-hover:text-blue-300">
                                    {item.title}
                                </span>

                                <span className="shrink-0 text-xs text-slate-600 transition-colors group-hover:text-blue-400">
                                    ↗
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="min-w-0 p-5 sm:p-7">
                    <MenuHeading>Industry focus</MenuHeading>

                    <div className="space-y-1">
                        {industries.map((item) => (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group flex min-w-0 items-center justify-between gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-blue-300"
                            >
                                <span>{item.title}</span>
                                <span className="shrink-0 text-slate-600 group-hover:text-blue-400">
                                    ↗
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-5 rounded-xl border border-blue-400/15 bg-blue-500/[0.06] p-4">
                        <p className="text-sm font-medium text-white">
                            Have a project in mind?
                        </p>

                        <p className="mt-2 text-xs leading-5 text-slate-400">
                            Let&apos;s explore the right solution for your business.
                        </p>

                        <Link
                            href="/contact"
                            className="group mt-4 inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300"
                        >
                            Discuss your project <Arrow />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const CompanyMenu = () => (
    <div className="mega-menu mega-menu--company">
        <div className="mega-menu-panel">
            <div className="grid min-w-0 md:grid-cols-[0.85fr_1.15fr]">
                <div className="flex min-w-0 flex-col justify-between border-b border-white/[0.07] bg-white/[0.02] p-6 sm:p-9 md:border-b-0 md:border-r">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                            Company
                        </span>

                        <h3 className="mt-5 max-w-xs text-2xl font-semibold leading-tight tracking-tight text-white">
                            Engineering for a more capable digital future.
                        </h3>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                            Learn about our approach, the people behind our work, and the
                            opportunities to build with us.
                        </p>
                    </div>

                    <Link
                        href="/about"
                        className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                    >
                        Get to know us <Arrow />
                    </Link>
                </div>

                <div className="min-w-0 p-5 sm:p-7">
                    <MenuHeading>Explore Logics Yard</MenuHeading>

                    <div className="grid min-w-0 gap-1 sm:grid-cols-2">
                        {companyLinks.map((item) => (
                            <MenuLink
                                key={item.title}
                                href={item.href}
                                title={item.title}
                                description={item.description}
                            />
                        ))}
                    </div>

                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                        <p className="text-xs text-slate-500">Technology areas</p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {["Web platforms", "Cloud", "AI", "Automation"].map((item) => (
                                <Link
                                    key={item}
                                    href="/technologies"
                                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-400 transition-colors hover:border-blue-400/30 hover:text-blue-300"
                                >
                                    {item}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const primaryLinks = [
    { label: "Home", href: "/" },
    { label: "Technologies", href: "/technologies" },
    { label: "Blog", href: "/insights" },
    { label: "Our Work", href: "/work" },
];

const desktopLinkClass =
    "whitespace-nowrap text-[13px] font-medium text-slate-300 transition-colors hover:text-blue-400";

const mobileLinkClass =
    "block rounded-lg px-4 py-3 text-sm text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-blue-300";

const mobileSummaryClass =
    "flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-white/[0.05] hover:text-blue-300 [&::-webkit-details-marker]:hidden";

const SiteHeader = () => (
    <header
        id="site-header"
        className="site-header sticky top-0 z-50 border-b border-white/[0.08] bg-[#070b14]/95 backdrop-blur-xl"
    >
        <div className="container-shell">
            {/* Left: logo | Center: navigation | Right: support, phone, CTA, mobile toggle */}
            <div className="flex min-h-[76px] items-center gap-3 lg:gap-5">
                {/* LEFT */}
                <Brand />

                {/* CENTER (desktop, lg and up) */}
                <nav
                    aria-label="Main navigation"
                    className="hidden min-w-0 flex-1 items-center justify-center gap-4 lg:flex xl:gap-7"
                >
                    <Link href="/" className={desktopLinkClass}>
                        Home
                    </Link>

                    <div className="nav-dropdown nav-dropdown--solutions">
                        <Link
                            href="/services"
                            className="nav-dropdown-trigger whitespace-nowrap"
                            aria-haspopup="true"
                        >
                            Solutions
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 16 16"
                                fill="none"
                                className="size-3 transition-transform duration-200"
                            >
                                <path
                                    d="m4 6 4 4 4-4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Link>
                        <SolutionsMenu />
                    </div>

                    <div className="nav-dropdown nav-dropdown--company">
                        <Link
                            href="/company-about"
                            className="nav-dropdown-trigger whitespace-nowrap"
                            aria-haspopup="true"
                        >
                            Company
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 16 16"
                                fill="none"
                                className="size-3 transition-transform duration-200"
                            >
                                <path
                                    d="m4 6 4 4 4-4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Link>
                        <CompanyMenu />
                    </div>

                    {primaryLinks.slice(1).map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={desktopLinkClass}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Spacer on mobile/tablet so the right group sits at the far right */}
                <div className="flex-1 lg:hidden" aria-hidden="true" />

                {/* RIGHT */}
                <div className="flex shrink-0 items-center gap-3 xl:gap-4">
                    {/* Phone + client support: tablet and up */}
                    <div className="hidden text-right md:block">
                        <Link
                            href="/contact"
                            className="hidden whitespace-nowrap text-[10px] leading-none text-slate-500 transition-colors hover:text-blue-400 lg:block"
                        >
                            Client support <span aria-hidden="true">↗</span>
                        </Link>

                        <a
                            href="tel:+923244748714"
                            className="block whitespace-nowrap text-[13px] font-medium text-slate-200 transition-colors hover:text-blue-400 lg:mt-1 xl:text-sm"
                        >
                            +92 300-00000000                        </a>
                    </div>

                    {/* Contact CTA: tablet and up */}
                    <Link
                        href="/contact"
                        className="button-primary group hidden whitespace-nowrap md:inline-flex !min-h-0 !px-4 !py-2.5 !text-xs xl:!px-5 xl:!py-3"
                    >
                        Contact us <Arrow />
                    </Link>

                    {/* Mobile + tablet menu toggle (below lg) */}
                    <details className="mobile-nav relative lg:hidden">
                        <summary
                            aria-label="Toggle navigation menu"
                            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-blue-400/40 hover:text-blue-300 [&::-webkit-details-marker]:hidden"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="none"
                                className="size-5"
                            >
                                <path
                                    d="M4 7h16M4 12h16M4 17h16"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </summary>

                        <nav
                            aria-label="Mobile navigation"
                            className="absolute right-0 top-[calc(100%+18px)] max-h-[calc(100dvh-110px)] w-[min(92vw,380px)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#0b1220] p-3 shadow-2xl shadow-black/40"
                        >
                            <Link href="/" className={mobileLinkClass}>
                                Home
                            </Link>

                            <details className="group/mobile-solutions">
                                <summary className={mobileSummaryClass}>
                                    Solutions
                                    <span className="transition-transform group-open/mobile-solutions:rotate-180">
                                        ↓
                                    </span>
                                </summary>
                                <div className="ml-3 border-l border-white/10 pl-2">
                                    {services.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className="block rounded-lg px-4 py-3 text-sm text-slate-400 hover:text-blue-300"
                                        >
                                            {item.title}
                                        </Link>
                                    ))}
                                </div>
                            </details>

                            <details className="group/mobile-company">
                                <summary className={mobileSummaryClass}>
                                    Company
                                    <span className="transition-transform group-open/mobile-company:rotate-180">
                                        ↓
                                    </span>
                                </summary>
                                <div className="ml-3 border-l border-white/10 pl-2">
                                    {companyLinks.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className="block rounded-lg px-4 py-3 text-sm text-slate-400 hover:text-blue-300"
                                        >
                                            {item.title}
                                        </Link>
                                    ))}
                                </div>
                            </details>

                            {primaryLinks.slice(1).map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={mobileLinkClass}
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <div className="mt-3 border-t border-white/10 pt-3">
                                <Link
                                    href="/contact"
                                    className="block rounded-lg px-4 py-3 text-sm text-slate-400 transition-colors hover:text-blue-300"
                                >
                                    Client support
                                </Link>

                                <a
                                    href="tel:+923244748714"
                                    className="block px-4 py-2 text-sm text-slate-200 transition-colors hover:text-blue-400"
                                >
                                    +92 300-00000000                                </a>

                                <Link
                                    href="/contact"
                                    className="button-primary group mt-3 flex w-full justify-center !py-3"
                                >
                                    Contact us <Arrow />
                                </Link>
                            </div>
                        </nav>
                    </details>
                </div>
            </div>
        </div>
    </header>
);

export default SiteHeader;