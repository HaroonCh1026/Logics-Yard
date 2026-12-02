import { CountUp } from "@/components/ui/CountUp";
import type { Stat } from "@/types/home";

export function TrustBar({ stats }: { stats: Stat[] }) {
    return (
        <section aria-label="Company statistics" className="border-y border-white/[0.08] bg-white/[0.015]">
            <div className="container-shell">
                <dl className="grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`px-4 text-center sm:px-6 lg:text-left ${index > 0 ? "lg:border-l lg:border-white/[0.08]" : ""
                                }`}
                        >
                            <dd className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                <CountUp value={stat.value} suffix={stat.suffix} />
                            </dd>
                            <dt className="mt-2 text-xs text-[var(--muted)] sm:text-sm">
                                {stat.label}
                            </dt>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}