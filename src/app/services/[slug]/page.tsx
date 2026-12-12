import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { services } from "@/features/services/data/services.data";
import ServiceTypes from "@/features/services/components/ServiceTypes";
import { serviceDetails } from "@/features/services/data/service-details.data";
import ServiceApplications from "@/features/services/components/ServiceApplications";
import ServiceProcess from "@/features/services/components/ServiceProcess";
import ServiceFAQs from "@/features/services/components/ServiceFAQs";
import RelatedProjects from "@/features/services/components/RelatedProjects";
import ServiceCTA from "@/features/services/components/ServiceCTA";

// Generate static routes for all services
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const details = serviceDetails[slug as keyof typeof serviceDetails];

  return {
    title: service.title,
    description:
      details?.description ??
      `Explore ${service.title} solutions for your business.`,
    openGraph: {
      title: `${service.title} | SignCraft`,
      description:
        details?.description ??
        `Explore ${service.title} solutions for your business.`,
    },
  };
}

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F3EE]" />}>
      <ServiceDetails params={params} />
    </Suspense>
  );
}

async function ServiceDetails({ params }: ServiceDetailPageProps) {

  const { slug } = await params;

  const details = serviceDetails[
    slug as keyof typeof serviceDetails
  ];

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    notFound();
  }

  return (
    <main id="top" className="min-h-screen bg-[#F5F3EE] text-[#171717]">

      {/* Hero Section */}
      <section className="container-shell pb-20 pt-32 md:pt-40">

        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6B6B66] transition hover:text-[#FF6338]"
        >
          <ArrowLeft size={16} />
          All Services
        </Link>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-end">

          <div>
            <span className="eyebrow">
              OUR SERVICES / {service.number}
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
              {service.title}
              <span className="text-[#FF6338]">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#6B6B66]">
              {service.description}
            </p>

            <Link
              href="/quote"
              className="mt-9 inline-flex items-center gap-3 bg-[#FF6338] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#171717]"
            >
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative aspect-[5/4] overflow-hidden bg-[#E8E5DE]">
            <Image
              src={service.image}
              alt={service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

        </div>
      </section>

      {/* Overview Section */}
      <section className="border-t border-[#171717]/10 py-20">
        <div className="container-shell grid gap-8 md:grid-cols-2">

          <div>
            <span className="eyebrow">OVERVIEW</span>

            <h2 className="mt-5 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Making your brand impossible to miss.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-[#6B6B66]">
              Every business has a story to tell. The right signage
              helps communicate that story, attract attention and
              create a lasting impression.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex w-fit items-center gap-3 border-b border-[#171717] pb-2 text-sm font-semibold transition hover:text-[#FF6338]"
            >
              Talk to our team
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {details && (
        <ServiceTypes
          heading={details.heading}
          description={details.description}
          types={details.types}
        />
      )}

      {details && (
        <ServiceApplications
          materials={details.materials}
          applications={details.applications}
        />
      )}

      <ServiceProcess />

      {details && (
        <ServiceFAQs faqs={details.faqs} />
      )}
      <RelatedProjects serviceSlug={slug} />
      <ServiceCTA serviceName={service.title} />
    </main>
  );
}