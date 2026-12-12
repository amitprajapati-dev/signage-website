
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/features/portfolio/data/portfolio.data";

const categories = [
  "All Projects",
  "Sign Boards",
  "LED Signage",
  "Indoor Signage",
  "Vehicle Branding",
];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") {
      return portfolioProjects;
    }

    return portfolioProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section id="projects" className="container-shell pb-24">

      {/* Category Filters */}
      <div className="mb-12 flex flex-wrap gap-3 border-b border-border pb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
              activeCategory === category
                ? "border-foreground bg-foreground text-white"
                : "border-border text-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">

        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            href={`/portfolio/${project.id}`}
            className="group block"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 50vw"
              />

              <div className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-white text-foreground transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </div>
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">
                  {project.category}
                </p>

                <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {project.title}
                </h2>

                <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                  {project.description}
                </p>
              </div>
            </div>
          </Link>
        ))}

      </div>

      {filteredProjects.length === 0 && (
        <p className="py-16 text-center text-muted">
          No projects found in this category yet.
        </p>
      )}

    </section>
  );
}
