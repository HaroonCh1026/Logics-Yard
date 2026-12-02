
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { HomeContent } from "@/types/home";

const capabilities = [
    "Product engineering",
    "AI & automation",
    "Cloud platforms",
];

const cornerCut = {
    clipPath:
        "polygon(0 0, 89% 0, 100% 11%, 100% 100%, 11% 100%, 0 89%)",
};

export function Hero({ content }: { content: HomeContent["hero"] }) {
    return (
        <section className="relative isolate overflow-hidden bg-[#070b14]">
            <div
                className="grid-overlay pointer-events-none absolute inset-0 -z-10 opacity-50"
                aria-hidden="true"
            />

            <div
                className="pointer-events-none absolute -right-48 top-0 -z-10 size-[620px] rounded-full bg-blue-600/[0.07] blur-[120px]"
                aria-hidden="true"
            />

            <div className="container-shell grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1fr_0.92fr] lg:gap-12 lg:py-24 xl:gap-20">
                <div className="relative z-10 max-w-2xl">
                    <div className="hero-enter inline-flex items-center gap-3 border-l-2 border-blue-400 pl-3 text-xs font-medium tracking-wide text-slate-300">
                        <span
                            className="size-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.8)]"
                            aria-hidden="true"
                        />
                        {content.eyebrow}
                    </div>

                    <h1 className="hero-enter hero-enter-delay-1 mt-7 text-[clamp(2.7rem,5.2vw,4.7rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-white">
                        {content.title}{" "}
                        <span className="text-gradient">
                            {content.highlight}
                        </span>
                    </h1>

                    <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg sm:leading-9">
                        {content.description}
                    </p>

                    <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap gap-3">
                        <Button
                            href={content.primaryCta.href}
                            className="group"
                        >
                            {content.primaryCta.label}
                            <ArrowRight
                                aria-hidden="true"
                                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                            />
                        </Button>

                        <Button
                            href={content.secondaryCta.href}
                            variant="secondary"
                        >
                            {content.secondaryCta.label}
                        </Button>
                    </div>

                    <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.08] pt-5 text-xs text-slate-400 sm:gap-x-7">
                        <span className="inline-flex items-center gap-2">
                            <Check
                                className="size-3.5 text-sky-400"
                                aria-hidden="true"
                            />
                            Purpose-built solutions
                        </span>

                        <span className="inline-flex items-center gap-2">
                            <Check
                                className="size-3.5 text-sky-400"
                                aria-hidden="true"
                            />
                            Production-minded engineering
                        </span>
                    </div>
                </div>

                <div className="hero-enter hero-enter-delay-3 relative mx-auto w-full max-w-[540px] lg:ml-auto">
                    <div
                        className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 border-r border-t border-sky-300/30 sm:-right-5 sm:-top-5 sm:h-36 sm:w-36"
                        aria-hidden="true"
                    />

                    <div
                        className="pointer-events-none absolute -bottom-4 -left-4 h-24 w-24 border-b border-l border-blue-400/25 sm:-bottom-6 sm:-left-6 sm:h-32 sm:w-32"
                        aria-hidden="true"
                    />

                    <div
                        className="relative bg-gradient-to-br from-sky-300/60 via-blue-500/20 to-white/[0.04] p-px"
                        style={cornerCut}
                    >
                        <div
                            className="relative isolate overflow-hidden bg-[#09111e]"
                            style={cornerCut}
                        >
                            <div
                                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(37,99,235,0.16),transparent_55%),linear-gradient(145deg,#101d30_0%,#09111e_55%,#070b14_100%)]"
                                aria-hidden="true"
                            />

                            <div
                                className="grid-overlay pointer-events-none absolute inset-0 opacity-35"
                                aria-hidden="true"
                            />

                            <svg
                                viewBox="0 0 520 560"
                                preserveAspectRatio="xMidYMid slice"
                                className="pointer-events-none absolute inset-0 size-full text-blue-200/20"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M0 112H78L112 146H168"
                                    stroke="currentColor"
                                />
                                <path
                                    d="M520 154H438L407 185H369"
                                    stroke="currentColor"
                                />
                                <path
                                    d="M0 386H62L100 348H131"
                                    stroke="currentColor"
                                />
                                <path
                                    d="M520 424H450L415 389H388"
                                    stroke="currentColor"
                                />
                                <path
                                    d="M260 0V68L286 94"
                                    stroke="currentColor"
                                />
                                <path
                                    d="M260 450V488L232 516H180"
                                    stroke="currentColor"
                                />
                                <circle cx="112" cy="146" r="3" fill="#7dd3fc" />
                                <circle cx="407" cy="185" r="3" fill="#7dd3fc" />
                                <circle cx="100" cy="348" r="3" fill="#7dd3fc" />
                                <circle cx="415" cy="389" r="3" fill="#7dd3fc" />
                                <path
                                    d="M36 188V226M36 188H74M484 292V330M446 330H484"
                                    stroke="currentColor"
                                />
                            </svg>

                            <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] px-4 py-4 sm:px-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-8 items-center justify-center border border-sky-300/20 bg-sky-300/[0.06]">
                                        <ShieldCheck
                                            className="size-4 text-sky-300"
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-200">
                                            Engineering systems
                                        </p>
                                        <p className="mt-1 text-[10px] text-slate-500">
                                            Designed for real-world use
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="font-mono text-[10px] tracking-wider text-slate-400">
                                        LY / 001
                                    </p>
                                    <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-sky-300/80">
                                        Core systems
                                    </p>
                                </div>
                            </div>

                            {/* Animated wave visualization */}
                            <div className="relative isolate flex min-h-[300px] items-center justify-center overflow-visible px-4 py-5 sm:min-h-[360px] sm:py-8">
                                <div
                                    className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-sky-300/20 to-transparent"
                                    aria-hidden="true"
                                />

                                <div
                                    className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-blue-300/15 to-transparent"
                                    aria-hidden="true"
                                />

                                <div
                                    className="wave-visualization relative isolate flex aspect-square w-[min(78%,320px)] items-center justify-center"
                                    role="img"
                                    aria-label="Animated concentric waves and orbital paths representing connected engineering systems"
                                >
                                    <div
                                        className="wave-glow pointer-events-none absolute h-1/2 w-1/2 rounded-full bg-blue-500/20 blur-3xl"
                                        aria-hidden="true"
                                    />

                                    <div
                                        className="wave-ring wave-ring-one"
                                        aria-hidden="true"
                                    />
                                    <div
                                        className="wave-ring wave-ring-two"
                                        aria-hidden="true"
                                    />
                                    <div
                                        className="wave-ring wave-ring-three"
                                        aria-hidden="true"
                                    />

                                    <div
                                        className="wave-orbit wave-orbit-one"
                                        aria-hidden="true"
                                    />
                                    <div
                                        className="wave-orbit wave-orbit-two"
                                        aria-hidden="true"
                                    />

                                    <span
                                        className="wave-node wave-node-one"
                                        aria-hidden="true"
                                    />
                                    <span
                                        className="wave-node wave-node-two"
                                        aria-hidden="true"
                                    />
                                    <span
                                        className="wave-node wave-node-three"
                                        aria-hidden="true"
                                    />

                                    <div className="wave-core relative z-10 flex size-[72px] items-center justify-center rounded-full border border-sky-300/40 bg-[#0b192b]/95 shadow-[0_0_45px_rgba(59,130,246,0.2)] sm:size-[84px]">
                                        <div
                                            className="absolute inset-2 rounded-full border border-sky-300/20"
                                            aria-hidden="true"
                                        />
                                        <ShieldCheck
                                            className="relative size-8 text-sky-300 sm:size-9"
                                            strokeWidth={1.25}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <span
                                        className="absolute left-0 top-[28%] font-mono text-[9px] tracking-[0.14em] text-slate-500"
                                        aria-hidden="true"
                                    >
                                        SYS.01
                                    </span>

                                    <span
                                        className="absolute bottom-[17%] right-0 font-mono text-[9px] tracking-[0.14em] text-slate-500"
                                        aria-hidden="true"
                                    >
                                        ACTIVE
                                    </span>
                                </div>

                                <span
                                    className="pointer-events-none absolute bottom-4 left-4 font-mono text-[9px] tracking-wider text-slate-600"
                                    aria-hidden="true"
                                >
                                    X: 04 / Y: 12
                                </span>

                                <span
                                    className="pointer-events-none absolute right-4 top-4 font-mono text-[9px] tracking-wider text-slate-600"
                                    aria-hidden="true"
                                >
                                    NODE 01
                                </span>
                            </div>

                            <div className="relative z-10 border-t border-white/[0.09] bg-[#070d17]/80 px-4 py-5 sm:px-6 sm:py-6">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                                    <div className="max-w-[290px]">
                                        <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-sky-300">
                                            From concept to production
                                        </p>

                                        <h2 className="mt-2 text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">
                                            Engineering you can rely on.
                                        </h2>

                                        <p className="mt-2 text-xs leading-5 text-slate-400 sm:text-sm">
                                            Reliable foundations. Thoughtful
                                            architecture. Solutions built around
                                            your goals.
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-2 self-start sm:self-auto">
                                        <span
                                            className="size-1.5 rounded-full bg-emerald-400"
                                            aria-hidden="true"
                                        />
                                        <span className="text-[9px] uppercase tracking-[0.16em] text-slate-400">
                                            Built with purpose
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4 sm:gap-x-5">
                                    {capabilities.map((capability) => (
                                        <span
                                            key={capability}
                                            className="inline-flex items-center gap-2 text-[10px] text-slate-400 sm:text-xs"
                                        >
                                            <span
                                                className="size-1 rounded-full bg-blue-400"
                                                aria-hidden="true"
                                            />
                                            {capability}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -right-2 top-[27%] hidden items-center gap-2 border border-sky-300/20 bg-[#0b1422] px-3 py-2 shadow-xl shadow-black/20 sm:flex">
                        <span className="font-mono text-[10px] text-sky-300">
                            01
                        </span>
                        <span className="h-4 w-px bg-white/15" />
                        <span className="text-[10px] text-slate-300">
                            System design
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
