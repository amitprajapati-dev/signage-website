
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Contact Hero */}
      <section className="container-shell pb-16 pt-24 md:pb-24 md:pt-32">

        <p className="eyebrow mb-6">
          CONTACT / GET IN TOUCH
        </p>

        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:items-end">

          <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl lg:text-8xl">
            Let's talk
            <br />
            about your
            <br />
            <span className="text-brand">project.</span>
          </h1>

          <p className="max-w-sm text-lg leading-8 text-muted">
            Have an idea, a requirement or a question?
            Tell us what you have in mind. Let's explore
            how we can bring it to life.
          </p>

        </div>
      </section>

      {/* Contact Information + Form Placeholder */}
      <section className="border-t border-border">
        <div className="container-shell grid gap-16 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-28">

          {/* Contact Information */}
          <div>

            <p className="eyebrow">CONTACT INFORMATION</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              We'd love to hear from you.
            </h2>

            <p className="mt-5 max-w-sm leading-7 text-muted">
              Reach out to discuss your signage, printing
              or branding requirements.
            </p>

            <div className="mt-12 space-y-8">

              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center bg-surface-secondary">
                  <Phone size={19} />
                </span>

                <div>
                  <p className="text-sm text-muted">Phone</p>
                  <p className="mt-1 font-semibold">
                    Contact details coming soon
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center bg-surface-secondary">
                  <Mail size={19} />
                </span>

                <div>
                  <p className="text-sm text-muted">Email</p>
                  <p className="mt-1 font-semibold">
                    Contact details coming soon
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center bg-surface-secondary">
                  <MapPin size={19} />
                </span>

                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="mt-1 font-semibold">
                    Location details coming soon
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Enquiry Form CTA */}
          <div className="bg-surface-secondary p-7 md:p-12">

            <p className="eyebrow">START A CONVERSATION</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Tell us about your project.
            </h2>

            <p className="mt-5 leading-7 text-muted">
              Share your project requirements with us.
              We'll use the information to understand
              what kind of solution you need.
            </p>

            <Link
              href="/quote"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 font-semibold text-white transition hover:bg-brand"
            >
              Go to enquiry form
              <ArrowUpRight size={19} />
            </Link>

          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container-shell py-20 md:py-28">

        <p className="eyebrow">NOT SURE WHERE TO START?</p>

        <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Every great project starts with a conversation.
          </h2>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-semibold"
          >
            Explore our services
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </section>

    </main>
  );
}
