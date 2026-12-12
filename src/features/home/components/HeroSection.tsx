
import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";

const serviceHighlights = [
  "Custom Sign Boards",
  "LED Displays",
  "Large Format Printing",
  "Fabrication & Installation",
];

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-background">

      <div className="container-shell grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-20">

        {/* LEFT: CONTENT */}
        <div className="max-w-2xl">

          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-brand" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Signage · Printing · Branding
            </p>
          </div>

          <h1 className="mt-7 text-balance text-[clamp(46px,6.2vw,82px)] font-bold leading-[0.98] tracking-[-0.065em]">
            Your brand
            <br />
            deserves to be
            <br />
            <span className="text-brand">seen.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            From custom sign boards and illuminated LED displays
            to large-format printing and on-site installation.
            We help businesses turn their identity into something
            people can actually see.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">

            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-sm font-semibold !text-white transition duration-300 hover:bg-brand"
            >
              Explore Our Services
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold transition duration-300 hover:border-brand hover:text-brand"
            >
              Discuss Your Project
              <MoveRight size={17} />
            </Link>

          </div>

          <p className="mt-8 text-xs font-medium tracking-wide text-muted">
            FROM THE FIRST IDEA TO THE FINAL INSTALLATION.
          </p>

        </div>

        {/* RIGHT: VISUAL */}
        <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">

          {/* Main image */}
          <div
            role="img"
            aria-label="Illuminated commercial signage and storefront branding"
            className="relative min-h-[430px] overflow-hidden rounded-[4px] bg-[#252525] bg-cover bg-center sm:min-h-[550px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.65) 100%), url('/images/hero/signage-showcase.jpg')",
            }}
          >

            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                Made to stand out
              </p>

              <h2 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                More than a sign.
                A lasting impression.
              </h2>
            </div>

          </div>

          {/* Small project label */}
          <div className="absolute -left-3 top-8 max-w-[190px] border border-border bg-background p-4 shadow-lg sm:-left-8 sm:p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand">
              What we create
            </p>

            <p className="mt-2 text-sm font-semibold leading-6">
              Signage that brings your brand into the real world.
            </p>
          </div>

          {/* Bottom label */}
          <div className="absolute -bottom-5 right-5 bg-brand px-5 py-4 shadow-lg sm:right-8">
            <p className="text-xs font-semibold text-white">
              DESIGN. MAKE. INSTALL.
            </p>
          </div>

        </div>

      </div>

      {/* SERVICE HIGHLIGHTS */}
      <div className="border-y border-border bg-surface">
        <div className="container-shell grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">

          {serviceHighlights.map((service, index) => (
            <div
              key={service}
              className="flex min-h-[76px] items-center justify-between gap-3 px-4 py-5 sm:px-5"
            >
              <span className="text-sm font-semibold sm:text-base">
                {service}
              </span>

              <span className="text-xs text-brand">
                0{index + 1}
              </span>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}
