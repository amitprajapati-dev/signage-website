
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const industries = [
  {
    number: "01",
    name: "Retail & Shopping",
    detail: "Shop fronts, display boards and in-store branding.",
  },
  {
    number: "02",
    name: "Corporate & Offices",
    detail: "Reception signs, office branding and wayfinding.",
  },
  {
    number: "03",
    name: "Hotels & Restaurants",
    detail: "Menu boards, illuminated signs and interior graphics.",
  },
  {
    number: "04",
    name: "Healthcare",
    detail: "Hospital signs, room identification and directions.",
  },
  {
    number: "05",
    name: "Education",
    detail: "Campus signage, classroom signs and branding.",
  },
  {
    number: "06",
    name: "Events & Exhibitions",
    detail: "Exhibition displays, backdrops and promotional graphics.",
  },
];

export default function IndustriesSection() {
  return (
    <section className="section-space bg-[#F5F3EE]">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="eyebrow">INDUSTRIES WE SERVE</span>

            <h2 className="display-heading mt-5 max-w-lg">
              Different spaces.
              <span className="text-[#FF6338]"> One clear identity.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-[#6B6B66]">
              From retail stores to corporate spaces, we create
              signage and branding solutions that help businesses
              communicate with clarity.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#171717] pb-2 text-sm font-semibold transition-colors hover:text-[#FF6338] hover:border-[#FF6338]"
            >
              Discuss your project
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="border-t border-[#171717]/20">
            {industries.map((industry) => (
              <div
                key={industry.number}
                className="group grid grid-cols-[42px_1fr_24px] items-center gap-3 border-b border-[#171717]/20 py-6 transition-colors hover:bg-white/60 sm:grid-cols-[55px_1fr_24px] sm:gap-5 sm:py-7"
              >
                <span className="text-xs text-[#FF6338]">
                  {industry.number}
                </span>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight sm:text-2xl">
                    {industry.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#6B6B66]">
                    {industry.detail}
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-[#6B6B66] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF6338]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
