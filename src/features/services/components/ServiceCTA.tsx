import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

type ServiceCTAProps = {
  serviceName: string;
};

export default function ServiceCTA({
  serviceName,
}: ServiceCTAProps) {
  return (
    <section className="bg-[#FF6338] py-20 text-white md:py-28">
      <div className="container-shell">

        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">
              LET'S MAKE IT HAPPEN
            </span>

            <h2 className="mt-6 text-4xl font-bold leading-[1.05] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Have a {serviceName.toLowerCase()} project in mind?
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/85">
              Tell us about your requirements. Let's explore
              the right signage solution for your business.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-3 bg-[#171717] px-6 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#171717]"
            >
              Get a Quote
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-white/60 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#171717]"
            >
              <MessageCircle size={18} />
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}