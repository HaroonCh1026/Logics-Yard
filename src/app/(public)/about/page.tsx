
import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "Engineering first",
    description:
      "We solve the underlying problem before choosing the technology. Every architectural decision should serve a clear purpose.",
    tags: ["Architecture", "Reliability"],
  },
  {
    number: "02",
    title: "Built to scale",
    description:
      "We design software around maintainable foundations, clear boundaries, and the flexibility to evolve as businesses grow.",
    tags: ["Scalability", "Maintainability"],
  },
  {
    number: "03",
    title: "Designed for people",
    description:
      "Technology creates value when people can use it confidently. We bring usability, accessibility, and performance into the engineering process.",
    tags: ["UX", "Accessibility"],
  },
];

const capabilities = [
  {
    number: "01",
    title: "Product engineering",
    description:
      "From early product architecture to production-ready applications, we build software around real business requirements.",
  },
  {
    number: "02",
    title: "Web platforms",
    description:
      "Modern web applications, robust APIs, and connected systems designed for performance and long-term growth.",
  },
  {
    number: "03",
    title: "AI & automation",
    description:
      "Practical AI capabilities and intelligent workflows that help teams reduce repetitive work and make better use of data.",
  },
];

const AboutPage = () => (
  <>
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div
        className="grid-overlay pointer-events-none absolute inset-0 -z-10 opacity-40"
        aria-hidden="true"
      />
      <div
        className="hero-glow pointer-events-none absolute -right-40 -top-32 -z-10 h-96 w-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="container-shell section-space">
        <div className="max-w-4xl">
          <div className="section-eyebrow">
            <span className="status-dot" />
            About Logics Yard
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-7xl">
            We turn complex ideas into{" "}
            <span className="text-gradient">engineered solutions.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Logics Yard is a technology company focused on building thoughtful
            digital products, dependable web platforms, and practical
            AI-powered solutions for modern businesses.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/services" className="button-primary">
              Explore our services <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/contact" className="button-secondary">
              Start a conversation
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Our focus", value: "Digital products" },
            { label: "Our approach", value: "Engineering-led" },
            { label: "Our mindset", value: "Built for growth" },
          ].map((item) => (
            <div
              key={item.label}
              className="surface-card rounded-2xl p-5 sm:p-6"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {item.label}
              </p>
              <p className="mt-3 text-lg font-medium text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-space">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="section-eyebrow">Who we are</p>
          <h2 className="section-heading mt-5">
            Technology should solve problems, not create new ones.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-8 text-slate-400">
          <p>
            Businesses need more than code. They need technology that fits
            their workflows, supports their goals, and remains dependable as
            their needs change.
          </p>
          <p>
            That is the perspective behind Logics Yard. We approach each
            challenge by understanding the problem, choosing the right tools,
            and building a solution with a clear path from concept to
            production.
          </p>
          <p>
            Our focus is on practical engineering: understandable systems,
            deliberate technical decisions, and digital experiences that
            create meaningful value.
          </p>
        </div>
      </div>
    </section>

    <section className="section-space border-y border-white/10 bg-white/[0.02]">
      <div className="container-shell">
        <div className="max-w-2xl">
          <p className="section-eyebrow">What guides us</p>
          <h2 className="section-heading mt-5">
            Principles behind every build.
          </h2>
          <p className="section-description mt-5">
            The quality of a product depends on the thinking behind it, not
            just the technology used to create it.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="surface-card group rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <span className="text-sm font-semibold tracking-widest text-blue-400">
                {principle.number}
              </span>

              <h3 className="mt-8 text-xl font-semibold text-white">
                {principle.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {principle.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {principle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section-space">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow">What we do</p>
            <h2 className="section-heading mt-5">
              From technical foundations to real-world impact.
            </h2>
          </div>

          <Link
            href="/services"
            className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            View all services <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {capabilities.map((capability) => (
            <article
              key={capability.number}
              className="grid gap-4 py-7 sm:grid-cols-[70px_1fr] sm:gap-8 sm:py-9"
            >
              <span className="pt-1 text-sm font-semibold tracking-widest text-blue-400">
                {capability.number}
              </span>

              <div className="grid gap-3 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {capability.title}
                </h3>
                <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                  {capability.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section-space">
      <div className="container-shell">
        <div className="relative isolate overflow-hidden rounded-3xl border border-blue-400/20 bg-[#0b1425] p-7 sm:p-10 lg:p-14">
          <div
            className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="max-w-2xl">
            <p className="section-eyebrow">Let&apos;s build something meaningful</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have a challenge worth solving?
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-400">
              Tell us what you are working on. We can explore the requirements,
              identify the right approach, and determine the next steps
              together.
            </p>

            <Link href="/contact" className="button-primary mt-8">
              Talk to our team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default AboutPage;
