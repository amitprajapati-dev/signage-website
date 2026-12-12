
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { portfolioProjects } from "@/features/portfolio/data/portfolio.data";

type RelatedProjectsProps = {
  serviceSlug: string;
};

export default function RelatedProjects({
  serviceSlug,
}: RelatedProjectsProps) {

  // Current service ke matching projects filter karna
  const relatedProjects = portfolioProjects.filter(
    (project) => project.serviceSlug === serviceSlug
  );

  // Agar matching project nahi mila toh section show nahi hoga
  if (relatedProjects.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-shell">

        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">OUR RECENT WORK</span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
              Projects that make
              <br />
              an impression.
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold transition hover:text-[#FF6338]"
          >
            View all projects
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {relatedProjects.map((project) => (
            <article key={project.id} className="group">

              <div className="relative aspect-[5/4] overflow-hidden bg-[#E8E5DE]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6338]">
                    {project.category}
                  </span>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-[#6B6B66]">
                    {project.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={22}
                  className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
