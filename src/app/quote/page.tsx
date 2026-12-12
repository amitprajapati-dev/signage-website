
import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import QuoteForm from "@/features/quotation/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Tell us about your signage, printing or branding project and request a quotation.",
};

export default function QuotePage() {
  return (
    <main>
      {/* Hero */}
      <section className="container-shell pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="max-w-4xl">
          <span className="eyebrow">LET'S WORK TOGETHER</span>

          <h1 className="display-heading mt-6 text-balance">
            Let's bring your
            <span className="text-brand"> next idea </span>
            to life.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-muted md:text-lg">
            Tell us a little about your project. Share your requirements
            and our team can understand the right signage, printing
            or branding solution for your business.
          </p>

          <a
            href="#quote-form"
            className="mt-9 inline-flex items-center gap-3 font-semibold"
          >
            Start your enquiry
            <ArrowDown size={18} />
          </a>
        </div>
      </section>

      {/* Form Section */}
      <section
        id="quote-form"
        className="border-t border-border bg-white py-16 md:py-24"
      >
        <div className="container-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">

          <div>
            <span className="eyebrow">PROJECT ENQUIRY</span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Tell us what you have in mind.
            </h2>

            <p className="mt-5 leading-7 text-muted">
              From a simple signboard to complete business branding,
              share your requirements with us.
            </p>

            <div className="mt-10 border-l-2 border-brand pl-5">
              <p className="font-semibold">A little detail goes a long way.</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Include the type of signage, approximate size,
                installation location and any design references
                you already have.
              </p>
            </div>
          </div>

          <div>
            <QuoteForm />
          </div>

        </div>
      </section>
    </main>
  );
}
