
type ServiceType = {
  title: string;
  description: string;
};

type ServiceTypesProps = {
  heading: string;
  description: string;
  types: ServiceType[];
};

export default function ServiceTypes({
  heading,
  description,
  types,
}: ServiceTypesProps) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-shell">

        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">EXPLORE THE OPTIONS</span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            {heading}
          </h2>

          <p className="mt-5 text-base leading-8 text-[#6B6B66]">
            {description}
          </p>
        </div>

        <div className="grid gap-x-8 md:grid-cols-2">
          {types.map((type, index) => (
            <div
              key={type.title}
              className="border-t border-[#171717]/15 py-8"
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <span className="text-xs font-semibold tracking-widest text-[#FF6338]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight">
                    {type.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-[#6B6B66]">
                    {type.description}
                  </p>
                </div>

                <span className="text-2xl font-light text-[#FF6338]">
                  ↗
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
