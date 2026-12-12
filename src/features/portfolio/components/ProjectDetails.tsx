
import { CheckCircle2, Layers3, Target } from "lucide-react";

type ProjectDetailsProps = {
  challenge: string;
  solution: string;
  materials: string[];
  applications: string[];
};

export default function ProjectDetails({
  challenge,
  solution,
  materials,
  applications,
}: ProjectDetailsProps) {
  return (
    <section className="container-shell py-20 md:py-28">

      {/* Challenge and Solution */}
      <div className="grid gap-12 border-b border-border pb-16 md:grid-cols-2 md:gap-20 md:pb-24">

        <div>
          <div className="flex items-center gap-3 text-brand">
            <Target size={22} />
            <span className="eyebrow">THE CHALLENGE</span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">
            Understanding the requirement.
          </h2>

          <p className="mt-5 leading-8 text-muted">
            {challenge}
          </p>
        </div>

        <div>
          <div className="flex items-center gap-3 text-brand">
            <CheckCircle2 size={22} />
            <span className="eyebrow">OUR APPROACH</span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">
            A solution built around the brand.
          </h2>

          <p className="mt-5 leading-8 text-muted">
            {solution}
          </p>
        </div>

      </div>

      {/* Materials and Applications */}
      <div className="grid gap-12 pt-16 md:grid-cols-2 md:pt-20">

        <div>
          <div className="flex items-center gap-3">
            <Layers3 size={21} className="text-brand" />
            <h3 className="text-xl font-bold">Materials & Finishes</h3>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {materials.map((material) => (
              <span
                key={material}
                className="border border-border bg-white px-4 py-3 text-sm"
              >
                {material}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold">Applications</h3>

          <ul className="mt-6 space-y-4">
            {applications.map((application) => (
              <li
                key={application}
                className="flex items-center gap-3 text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {application}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </section>
  );
}
