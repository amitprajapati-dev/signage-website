
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/features/portfolio/data/portfolio.data";

type RelatedProjectsProps = {
  currentProjectId: string;
  serviceSlug: string;
};

export default function RelatedProjects({
  currentProjectId,
  serviceSlug,
}: RelatedProjectsProps) {
  const relatedProjects = portfolioProjects
    .filter(
      (project) =>
        project.id !== currentProjectId &&
        project.serviceSlug === serviceSlug
    )
    .slice(0, 3);

  if (relatedProjects.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border bg-white py-20 md:py-28">
      <div className="container-shell">

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">EXPLORE MORE</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
              Related projects.
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-brand"
          >
            View all projects
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProjects.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.id}`}
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand">
                {project.category}
              </p>

              <div className="mt-2 flex items-center justify-between gap-4">
                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>
                <ArrowUpRight
                  size={20}
                  className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
