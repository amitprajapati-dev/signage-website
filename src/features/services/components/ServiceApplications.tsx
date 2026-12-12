
type ServiceApplicationsProps = {
  materials: string[];
  applications: string[];
};

export default function ServiceApplications({
  materials,
  applications,
}: ServiceApplicationsProps) {
  return (
    <section className="bg-[#E8E5DE] py-20 md:py-28">
      <div className="container-shell">

        <div className="max-w-2xl">
          <span className="eyebrow">BUILT FOR YOUR REQUIREMENTS</span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            The right materials.
            <br />
            The right application.
          </h2>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2">

          <div>
            <h3 className="border-b border-[#171717]/20 pb-5 text-xl font-semibold">
              Materials we work with
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {materials.map((material) => (
                <span
                  key={material}
                  className="border border-[#171717]/15 bg-[#F5F3EE] px-4 py-3 text-sm"
                >
                  {material}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="border-b border-[#171717]/20 pb-5 text-xl font-semibold">
              Where it works best
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {applications.map((application, index) => (
                <div
                  key={application}
                  className="border-b border-[#171717]/15 py-3"
                >
                  <span className="text-xs text-[#FF6338]">
                    0{index + 1}
                  </span>

                  <p className="mt-2 text-sm font-medium">
                    {application}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}