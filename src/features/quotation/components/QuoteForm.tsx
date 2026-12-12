
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{10,15}$/, "Enter a valid phone number"),
  company: z.string().trim().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your project in at least 10 characters"),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

const inputClass =
  "mt-2 w-full border border-border bg-white px-4 py-3.5 text-sm outline-none transition focus:border-foreground";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
  });

  const onSubmit = (data: QuoteFormData) => {
    console.log("Quote form data:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-surface-secondary p-8 md:p-12">
        <CheckCircle2 size={42} className="text-brand" />

        <h2 className="mt-6 text-3xl font-bold">
          Form validated successfully!
        </h2>

        <p className="mt-4 leading-7 text-muted">
          This is currently a frontend demo. Your enquiry has
          not been sent or saved to a database yet.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 font-semibold underline underline-offset-4"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-surface-secondary p-6 md:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">

        <div>
          <label className="text-sm font-semibold">Full Name *</label>
          <input
            {...register("name")}
            placeholder="Your name"
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-2 text-sm text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold">Email Address *</label>
          <input
            {...register("email")}
            type="email"
            placeholder="you@example.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold">Phone Number *</label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="Your phone number"
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-2 text-sm text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold">Company Name</label>
          <input
            {...register("company")}
            placeholder="Your company (optional)"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-semibold">
            Service Required *
          </label>

          <select {...register("service")} className={inputClass}>
            <option value="">Select a service</option>
            <option value="Sign Boards">Sign Boards</option>
            <option value="LED Signage">LED Signage</option>
            <option value="Flex Printing">Flex Printing</option>
            <option value="Digital Printing">Digital Printing</option>
            <option value="Indoor Signage">Indoor Signage</option>
            <option value="Outdoor Advertising">Outdoor Advertising</option>
            <option value="Vehicle Branding">Vehicle Branding</option>
            <option value="Displays & Fabrication">
              Displays & Fabrication
            </option>
            <option value="Other">Other</option>
          </select>

          {errors.service && (
            <p className="mt-2 text-sm text-red-600">
              {errors.service.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="text-sm font-semibold">
            Project Details *
          </label>

          <textarea
            {...register("message")}
            rows={5}
            placeholder="Tell us about your project, requirements and approximate size..."
            className={`${inputClass} resize-y`}
          />

          {errors.message && (
            <p className="mt-2 text-sm text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 font-semibold text-white transition hover:bg-brand disabled:opacity-50"
      >
        Submit Enquiry
        <ArrowUpRight size={19} />
      </button>

      <p className="mt-4 text-xs leading-5 text-muted">
        * Required fields. Your information will be used to understand
        your project requirements.
      </p>
    </form>
  );
}
