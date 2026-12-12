import Link from "next/link";
import { ArrowDown } from "lucide-react";
import ServicesGrid from "@/features/services/components/ServicesGrid";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F5F3EE] text-[#171717]">

      {/* Services Hero */}
      <section className="container-shell pb-16 pt-28 md:pb-24 md:pt-36">

        <span className="eyebrow">
          OUR SERVICES
        </span>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">

          <h1 className="max-w-4xl text-balance text-5xl font-bold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
            Signage that
            <br />
            makes your brand
            <span className="text-[#FF6338]"> stand out.</span>
          </h1>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-base leading-7 text-[#6B6B66]">
              Explore our complete range of signage, printing,
              fabrication and branding solutions. From a single
              sign board to complete business visibility.
            </p>

            <Link
              href="#all-services"
              className="mt-7 inline-flex items-center gap-3 text-sm font-semibold"
            >
              Explore our services
              <ArrowDown size={18} />
            </Link>
          </div>

        </div>

        <div className="mt-16 border-t border-[#171717]/20 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6B66]">
            SIGN BOARDS · LED · PRINTING · BRANDING · FABRICATION
          </p>
        </div>

      </section>

      {/* All services */}
      <div id="all-services">
        <ServicesGrid />
      </div>

    </main>
  );
}