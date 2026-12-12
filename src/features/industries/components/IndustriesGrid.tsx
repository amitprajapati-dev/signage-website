
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { industries } from "@/features/industries/data/industries.data";

export default function IndustriesGrid() {
  return (
    <section className="container-shell pb-24">

      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">WHO WE WORK WITH</p>

          <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">
            Signage solutions for every industry.
          </h2>
        </div>

        <p className="max-w-sm leading-7 text-muted">
          Every industry has different communication needs.
          We create signage and branding solutions that fit
          the way each business works.
        </p>
      </div>

      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

        {industries.map((industry, index) => (
          <Link
            key={industry.id}
            href={`/industries/${industry.id}`}
            className="group block"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">

              <Image
                src={industry.image}
                alt={industry.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <span className="absolute left-4 top-4 bg-white px-3 py-2 text-xs font-bold text-foreground">
                0{index + 1}
              </span>

              <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-white text-foreground transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>

            </div>

            <div className="mt-5">
              <h3 className="text-2xl font-semibold tracking-tight">
                {industry.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {industry.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {industry.solutions.slice(0, 3).map((solution) => (
                  <span
                    key={solution}
                    className="border border-border px-3 py-2 text-xs text-muted"
                  >
                    {solution}
                  </span>
                ))}
              </div>
            </div>

          </Link>
        ))}

      </div>

    </section>
  );
}
