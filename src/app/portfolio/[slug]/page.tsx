
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { portfolioProjects } from "@/features/portfolio/data/portfolio.data";
import ProjectDetails from "@/features/portfolio/components/ProjectDetails";
import RelatedProjects from "@/features/portfolio/components/RelatedProjects";
import PortfolioCTA from "@/features/portfolio/components/PortfolioCTA";

export function generateStaticParams() {
    return portfolioProjects.map((project) => ({
        slug: project.id,
    }));
}

type Props = {
    params: Promise<{ slug: string }>;
};

export default function PortfolioDetailPage({ params }: Props) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#F5F3EE]" />}>
            <PortfolioDetails params={params} />
        </Suspense>
    );
}

async function PortfolioDetails({ params }: Props) {
    const { slug } = await params;

    const project = portfolioProjects.find(
        (item) => item.id === slug
    );

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background text-foreground">

            <section className="container-shell pb-12 pt-20 md:pt-28">

                <ProjectDetails
                    challenge={project.challenge}
                    solution={project.solution}
                    materials={project.materials}
                    applications={project.applications}
                />

                <RelatedProjects
                    currentProjectId={project.id}
                    serviceSlug={project.serviceSlug}
                />

                <PortfolioCTA />

            </section>

            <section className="container-shell pb-20">
                <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                </div>
            </section>

            <section className="container-shell grid gap-8 pb-28 md:grid-cols-[1fr_2fr]">
                <h2 className="text-3xl font-bold">Project Overview</h2>

                <div>
                    <p className="text-lg leading-8 text-muted">
                        {project.description}
                    </p>

                    <p className="mt-8 font-semibold">
                        Category: {project.category}
                    </p>
                </div>
            </section>

        </main>
    );
}
