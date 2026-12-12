
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";

import IndustriesGrid from "@/features/industries/components/IndustriesGrid";

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Industries Hero */}
      <section className="container-shell pb-16 pt-24 md:pb-24 md:pt-32">

        <p className="eyebrow mb-6">
          INDUSTRIES / SOLUTIONS
        </p>

        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

          <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            Different
            <br />
            industries.
            <br />
            <span className="text-brand">One vision.</span>
          </h1>

          <div className="max-w-sm">

            <p className="text-base leading-7 text-muted md:text-lg">
              Every business has a story to tell. We help
              industries communicate their identity through
              thoughtful signage, printing and visual branding.
            </p>

            <Link
              href="#industries"
              className="mt-6 inline-flex items-center gap-2 font-semibold"
            >
              Explore industries
              <ArrowDownRight size={20} />
            </Link>

          </div>

        </div>
      </section>

      {/* Industries Grid */}
      <div id="industries">
        <IndustriesGrid />
      </div>

    </main>
  );
}
