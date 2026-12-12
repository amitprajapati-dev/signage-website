
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";

import { industries } from "@/features/industries/data/industries.data";

export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.id,
  }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;

  const industry = industries.find(
    (item) => item.id === slug
  );

  if (!industry) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Industry Hero */}
      <section className="container-shell pb-12 pt-20 md:pt-28">

        <Link
          href="/industries"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Back to industries
        </Link>

        <p className="eyebrow mb-5">
          INDUSTRY SOLUTIONS
        </p>

        <h1 className="max-w-5xl text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
          {industry.title}
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-muted md:text-lg">
          {industry.description}
        </p>

      </section>

      {/* Industry Image */}
      <section className="container-shell">
        <div className="relative aspect-[16/9] overflow-hidden bg-surface-secondary">
          <Image
            src={industry.image}
            alt={industry.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="container-shell grid gap-10 py-20 md:grid-cols-[1fr_2fr] md:py-28">

        <div>
          <p className="eyebrow">WHAT WE OFFER</p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            Solutions for your industry.
          </h2>
        </div>

        <div>
          <p className="mb-8 max-w-2xl text-lg leading-8 text-muted">
            Explore signage and branding solutions designed
            around the needs of {industry.title.toLowerCase()}.
          </p>

          <div className="border-t border-border">
            {industry.solutions.map((solution, index) => (
              <div
                key={solution}
                className="flex items-center justify-between gap-4 border-b border-border py-6"
              >
                <div className="flex items-center gap-5">
                  <span className="text-sm text-brand">
                    0{index + 1}
                  </span>

                  <h3 className="text-lg font-semibold md:text-xl">
                    {solution}
                  </h3>
                </div>

                <ArrowUpRight size={20} className="shrink-0 text-muted" />
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* CTA */}
      <section className="bg-brand px-6 py-20 text-white md:py-28">
        <div className="container-shell">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em]">
            LET'S WORK TOGETHER
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Let's make your business stand out.
          </h2>

          <Link
            href="/quote"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-foreground transition hover:bg-foreground hover:text-white"
          >
            Start a project
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
}
