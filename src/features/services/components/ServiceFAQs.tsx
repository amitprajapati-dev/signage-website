
import { Plus } from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
};

type ServiceFAQsProps = {
  faqs: FAQ[];
};

export default function ServiceFAQs({
  faqs,
}: ServiceFAQsProps) {
  return (
    <section className="bg-[#F5F3EE] py-20 md:py-28">
      <div className="container-shell">

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <span className="eyebrow">GOT QUESTIONS?</span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Things you might want to know.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#6B6B66]">
              Find answers to common questions about our
              signage solutions and services.
            </p>
          </div>

          <div>
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-[#171717]/15 py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                  <span className="flex gap-4 text-base font-semibold">
                    <span className="text-xs text-[#FF6338]">
                      0{index + 1}
                    </span>
                    {faq.question}
                  </span>

                  <Plus
                    size={20}
                    className="shrink-0 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>

                <p className="mt-5 max-w-xl pl-9 text-sm leading-7 text-[#6B6B66]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}