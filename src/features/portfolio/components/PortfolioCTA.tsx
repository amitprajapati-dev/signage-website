
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PortfolioCTA() {
  return (
    <section className="bg-brand py-20 text-white md:py-28">
      <div className="container-shell">
        <div className="max-w-4xl">

          <p className="text-xs font-bold uppercase tracking-[0.18em]">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Let's create something worth noticing.
          </h2>

          <p className="mt-6 max-w-xl leading-7 text-white/85">
            Tell us about your signage, printing or branding
            requirements. Let's explore the right solution for your space.
          </p>

          <Link
            href="/quote"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-foreground transition hover:bg-foreground hover:text-white"
          >
            Start your project
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </div>
    </section>
  );
}
