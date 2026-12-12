
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "../data/portfolio.data";

export default function PortfolioSection() {
  return (
    <section className="section-space bg-white">
      <div className="container-shell">

        {/* Section heading */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">SELECTED WORK</span>

            <h2 className="display-heading mt-5 max-w-2xl">
              Ideas made
              <span className="text-[#FF6338]"> visible.</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-[#6B6B66]">
              A closer look at signage, displays and branding
              possibilities for different spaces and businesses.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex w-fit items-center gap-2 border-b border-[#171717] pb-2 text-sm font-semibold transition-colors hover:border-[#FF6338] hover:text-[#FF6338]"
          >
            Explore all work
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Project gallery */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">

          {portfolioProjects.map((project) => (
            <Link
              href="/portfolio"
              key={project.number}
              className="group block"
            >
              <div
                className={`relative overflow-hidden bg-[#E8E5DE] ${
                  project.size === "large"
                    ? "aspect-[5/4]"
                    : "aspect-[5/3]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-[#171717] transition-colors group-hover:bg-[#FF6338] group-hover:text-white">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#6B6B66]">
                    {project.category}
                  </p>
                </div>

                <span className="pt-1 text-xs text-[#FF6338]">
                  {project.number}
                </span>
              </div>
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}