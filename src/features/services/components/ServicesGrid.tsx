
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/services.data";

export default function ServicesGrid() {
  return (
    <section className="section-space bg-[#F5F3EE]">
      <div className="container-shell">

        {/* Section heading */}
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">WHAT WE DO</span>

          <h2 className="display-heading mt-5">
            Everything your brand needs.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#6B6B66]">
            From custom sign boards to complete branding and
            installation, explore our range of signage solutions.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block"
            >
              {/* Image */}
              <div className="relative aspect-[5/4] overflow-hidden bg-[#E8E5DE]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 bg-white px-3 py-2 text-xs font-semibold text-[#171717]">
                  {service.number}
                </span>

                <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-[#FF6338] text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={21} />
                </span>
              </div>

              {/* Content */}
              <div className="mt-5">
                <h3 className="text-xl font-semibold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6B6B66]">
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
