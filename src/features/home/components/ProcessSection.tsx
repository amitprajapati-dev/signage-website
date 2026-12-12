
const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand your requirements, location and project goals before getting started.",
  },
  {
    number: "02",
    title: "Design & Plan",
    description:
      "We plan the design, materials and execution approach according to your project.",
  },
  {
    number: "03",
    title: "Make It",
    description:
      "Your signage and branding materials are produced with attention to detail.",
  },
  {
    number: "04",
    title: "Install & Deliver",
    description:
      "We complete the installation and hand over the finished project.",
  },
];

export default function ProcessSection() {
  return (
    <section className="section-space bg-[#171717] text-white">
      <div className="container-shell">
        <div className="mb-16 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <span className="eyebrow">
              HOW WE WORK
            </span>

            <h2 className="display-heading mt-5 max-w-xl">
              From first idea to final installation.
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-white/60 md:justify-self-end">
            Every project follows a clear process. From understanding
            your requirement to installing the final product, we focus
            on getting the details right.
          </p>
        </div>

        <div className="grid border-t border-white/20 md:grid-cols-4">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="group border-b border-white/20 py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
            >
              <span className="text-sm text-[#FF6338]">
                {step.number}
              </span>

              <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/60">
                {step.description}
              </p>

              <div className="mt-8 h-1 w-10 bg-[#FF6338] transition-all duration-300 group-hover:w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
