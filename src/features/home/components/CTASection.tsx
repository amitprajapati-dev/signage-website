
import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-[#FF6338] py-20 md:py-28">
      <div className="container-shell">

        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

          {/* Left content */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#171717]/70">
              <span className="size-2 rounded-full bg-[#171717]" />
              HAVE A PROJECT IN MIND?
            </span>

            <h2 className="mt-7 max-w-4xl text-balance text-5xl font-bold leading-[0.98] tracking-[-0.06em] text-[#171717] sm:text-6xl lg:text-8xl">
              Let's make your
              <br />
              brand impossible
              <br />
              to miss.
            </h2>

            <p className="mt-7 max-w-lg text-base leading-7 text-[#171717]/70">
              From signage and printing to complete brand visibility
              solutions, let's discuss what your business needs.
            </p>
          </div>

          {/* Right action */}
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <Link
              href="/quote"
              className="group flex size-36 items-center justify-center rounded-full bg-[#171717] text-white transition-transform duration-300 hover:scale-105 sm:size-44"
            >
              <div className="flex flex-col items-center gap-2">
                <ArrowUpRight
                  size={36}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
                <span className="text-sm font-semibold">
                  Start a project
                </span>
              </div>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] transition-all hover:gap-4"
            >
              Have a question? Contact us
              <MoveRight size={18} />
            </Link>
          </div>

        </div>

        {/* Bottom divider */}
        <div className="mt-16 border-t border-[#171717]/25 pt-5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#171717]/60">
            SIGNAGE · PRINTING · BRANDING · INSTALLATION
          </p>
        </div>

      </div>
    </section>
  );
}
