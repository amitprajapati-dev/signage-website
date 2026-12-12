
import {
  MessageSquare,
  Ruler,
  PencilRuler,
  Factory,
  CheckCircle2,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Understand Your Needs",
    description:
      "We discuss your requirements, location, design preferences and project goals.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Site Survey & Planning",
    description:
      "We understand the space, take measurements and plan the right signage solution.",
    icon: Ruler,
  },
  {
    number: "03",
    title: "Design & Approval",
    description:
      "Our team prepares the design and shares it with you for review and approval.",
    icon: PencilRuler,
  },
  {
    number: "04",
    title: "Fabrication",
    description:
      "Your signage is produced using suitable materials, equipment and finishing.",
    icon: Factory,
  },
  {
    number: "05",
    title: "Installation & Delivery",
    description:
      "We complete the installation and check the final result at your location.",
    icon: CheckCircle2,
  },
];

export default function ServiceProcess() {
  return (
    <section className="bg-[#171717] py-20 text-white md:py-28">
      <div className="container-shell">

        <div className="max-w-2xl">
          <span className="eyebrow">HOW WE WORK</span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            From first conversation
            <br />
            to final installation.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">
            A clear and organised process helps us turn your
            signage requirements into a finished solution.
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="border-t border-white/20 pt-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#FF6338]">
                    {step.number}
                  </span>

                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    className="text-white/70"
                  />
                </div>

                <h3 className="mt-8 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}