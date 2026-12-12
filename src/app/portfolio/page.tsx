
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import PortfolioGrid from "@/features/portfolio/components/PortfolioGrid";
import ProjectDetails from "@/features/portfolio/components/ProjectDetails";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Portfolio Hero */}
      <section className="container-shell pb-16 pt-24 md:pb-24 md:pt-32">

        <p className="eyebrow mb-6">
          OUR WORK / SELECTED PROJECTS
        </p>

        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

          <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            Making brands
            <br />
            <span className="text-brand">impossible</span> to miss.
          </h1>

          <div className="max-w-sm">
            <p className="text-base leading-7 text-muted md:text-lg">
              Explore our signage, printing and branding projects.
              Every project is an opportunity to turn an idea into
              something people can see, experience and remember.
            </p>

            <Link
              href="#projects"
              className="mt-6 inline-flex items-center gap-2 font-semibold"
            >
              Explore projects
              <ArrowDownRight size={20} />
            </Link>
          </div>

        </div>
      </section>

      {/* Projects Grid */}
      <PortfolioGrid />

    </main>
  );
}
