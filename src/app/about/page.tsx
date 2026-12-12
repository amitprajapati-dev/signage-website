
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* About Hero */}
      <section className="container-shell pb-20 pt-24 md:pb-28 md:pt-32">

        <p className="eyebrow mb-6">
          ABOUT US / WHO WE ARE
        </p>

        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:items-end">

          <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            We make
            <br />
            brands <span className="text-brand">visible.</span>
          </h1>

          <div>
            <p className="text-lg leading-8 text-muted">
              We bring ideas to life through signage, printing
              and visual branding solutions. From the first
              concept to final installation, our focus is on
              helping businesses stand out.
            </p>

            <Link
              href="#our-approach"
              className="mt-6 inline-flex items-center gap-2 font-semibold"
            >
              Discover our approach
              <ArrowDownRight size={19} />
            </Link>
          </div>

        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-foreground py-20 text-white md:py-28">
        <div className="container-shell grid gap-10 md:grid-cols-[1fr_2fr]">

          <p className="eyebrow">
            OUR PURPOSE
          </p>

          <div>
            <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Good signage does more than display a name.
              It creates recognition, communicates identity
              and helps businesses connect with people.
            </h2>

            <p className="mt-8 max-w-2xl leading-8 text-white/60">
              That is why we approach every project with
              attention to design, material, visibility and
              practical execution.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section
        id="our-approach"
        className="container-shell grid gap-12 py-20 md:grid-cols-[1fr_2fr] md:py-28"
      >

        <div>
          <p className="eyebrow">HOW WE WORK</p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
            From idea to installation.
          </h2>
        </div>

        <div className="border-t border-border">

          {[
            {
              number: "01",
              title: "Understand",
              description:
                "We understand your business, requirements, location and project goals.",
            },
            {
              number: "02",
              title: "Plan & Design",
              description:
                "We work on the right visual direction, materials and practical design.",
            },
            {
              number: "03",
              title: "Create",
              description:
                "We bring the approved concept to life through production and fabrication.",
            },
            {
              number: "04",
              title: "Install",
              description:
                "We coordinate installation and delivery to complete the project.",
            },
          ].map((step) => (
            <div
              key={step.number}
              className="grid gap-4 border-b border-border py-8 sm:grid-cols-[60px_1fr]"
            >
              <span className="text-sm font-semibold text-brand">
                {step.number}
              </span>

              <div>
                <h3 className="text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-xl leading-7 text-muted">
                  {step.description}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* What We Focus On */}
      <section className="bg-surface-secondary py-20 md:py-28">
        <div className="container-shell">

          <p className="eyebrow">WHAT MATTERS TO US</p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Every detail has a purpose.
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-2">

            {[
              "Thoughtful visual design",
              "Suitable materials and finishes",
              "Practical fabrication planning",
              "Clear project communication",
              "Attention to installation details",
              "Solutions built around business needs",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 border-b border-foreground/10 pb-5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check size={17} />
                </span>

                <p className="text-lg font-medium">
                  {item}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand px-6 py-20 text-white md:py-28">
        <div className="container-shell">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em]">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Let's build something worth noticing.
          </h2>

          <Link
            href="/quote"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-foreground transition hover:bg-foreground hover:text-white"
          >
            Start a project
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
}
