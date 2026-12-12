
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homeServices } from "../data/home.data";

export default function ServicesSection() {
  return (
    <section className="section-space bg-surface">

      <div className="container-shell">

        {/* SECTION HEADING */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="eyebrow">
              What We Create
            </p>

            <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Complete solutions.
              <br />
              <span className="text-muted">
                No limits on creativity.
              </span>
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm leading-7 text-muted">
              From a single custom sign to complete brand
              installations, we bring ideas to life through
              signage, printing and fabrication.
            </p>

            <Link
              href="/services"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-brand"
            >
              Explore all services
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* SERVICE GRID */}
        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">

          {homeServices.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block"
            >

              {/* IMAGE */}
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">

                <Image
                  src={service.image}
                  alt={`${service.title} solutions`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background text-foreground transition duration-300 group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight size={17} />
                </div>

              </div>

              {/* CONTENT */}
              <div className="mt-5">

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-brand">
                    {service.number}
                  </span>

                  <span className="h-px flex-1 mx-4 bg-border" />
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight transition group-hover:text-brand">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {service.description}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}
