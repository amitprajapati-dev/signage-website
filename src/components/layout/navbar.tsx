
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const serviceGroups = [
  {
    title: "Sign Boards",
    description: "Custom signs for every business",
    items: [
      "3D Acrylic Sign Boards",
      "ACP Sign Boards",
      "Glow Sign Boards",
      "Metal & Steel Signs",
    ],
  },
  {
    title: "LED Signage",
    description: "Make your brand stand out",
    items: [
      "Indoor LED Displays",
      "Outdoor LED Displays",
      "LED Channel Letters",
      "LED Video Walls",
    ],
  },
  {
    title: "Printing Solutions",
    description: "Prints that make an impact",
    items: [
      "Flex Printing",
      "Vinyl Printing",
      "Sticker Printing",
      "Large Format Printing",
    ],
  },
  {
    title: "Branding & Displays",
    description: "Complete visual brand solutions",
    items: [
      "Vehicle Branding",
      "Indoor Signage",
      "Outdoor Hoardings",
      "Exhibition Displays",
    ],
  },
];

const navigation = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] =
    useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">

      <div className="container-shell flex h-[76px] items-center justify-between">

        {/* LOGO */}
        <Link
          href="/"
          className="shrink-0 text-2xl font-black tracking-tight"
          aria-label="SignCraft Home"
        >
          SIGN<span className="text-brand">CRAFT.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">

          <Link
            href="/"
            className="text-sm font-medium transition hover:text-brand"
          >
            Home
          </Link>

          {/* SERVICES MEGA MENU */}
          <div className="group relative">

            <button
              type="button"
              className="flex items-center gap-1 py-6 text-sm font-medium transition hover:text-brand"
              aria-haspopup="true"
            >
              Services
              <ChevronDown
                size={15}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </button>

            <div className="invisible absolute left-1/2 top-full w-[760px] -translate-x-1/2 translate-y-2 rounded-2xl border border-border bg-white p-7 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand">
                    What We Do
                  </p>
                  <h3 className="mt-2 text-xl font-bold">
                    Explore Our Solutions
                  </h3>
                </div>

                <Link
                  href="/services"
                  className="flex items-center gap-1 text-sm font-semibold transition hover:text-brand"
                >
                  All Services
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-7">

                {serviceGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="font-semibold">
                      {group.title}
                    </h4>

                    <p className="mt-1 text-xs text-muted">
                      {group.description}
                    </p>

                    <ul className="mt-3 space-y-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Link
                            href="/services"
                            className="block text-sm text-muted transition hover:translate-x-1 hover:text-brand"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

              </div>

              <div className="mt-7 flex items-center justify-between rounded-xl bg-[#F5F3EE] p-4">
                <div>
                  <p className="font-semibold">
                    Have a project in mind?
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Let's create something impactful.
                  </p>
                </div>

                <Link
                  href="/quote"
                  className="flex items-center gap-2 text-sm font-bold text-brand"
                >
                  Get a Quote
                  <ArrowUpRight size={16} />
                </Link>
              </div>

            </div>
          </div>

          {/* OTHER NAV LINKS */}
          {navigation.slice(1).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium transition hover:text-brand"
            >
              {item.label}
            </Link>
          ))}

        </nav>

        {/* DESKTOP CTA */}
        <Link
          href="/quote"
          className="hidden items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-foreground lg:flex"
        >
          Get a Quote
          <ArrowUpRight size={16} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-6 lg:hidden">

          <nav className="flex flex-col">

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="border-b border-border py-4 font-medium"
            >
              Home
            </Link>

            <div className="border-b border-border">

              <button
                type="button"
                onClick={() =>
                  setMobileServicesOpen(!mobileServicesOpen)
                }
                className="flex w-full items-center justify-between py-4 font-medium"
                aria-expanded={mobileServicesOpen}
              >
                Services
                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="space-y-3 pb-5 pl-4">
                  {serviceGroups.map((group) => (
                    <div key={group.title}>
                      <p className="mb-2 text-sm font-semibold text-brand">
                        {group.title}
                      </p>

                      {group.items.map((item) => (
                        <Link
                          key={item}
                          href="/services"
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-sm text-muted"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  ))}

                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block pt-2 text-sm font-bold"
                  >
                    View All Services →
                  </Link>
                </div>
              )}

            </div>

            {navigation.slice(1).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border py-4 font-medium"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="mt-6 rounded-full bg-brand px-6 py-4 text-center font-semibold text-white"
            >
              Get a Quote ↗
            </Link>

          </nav>
        </div>
      )}

    </header>
  );
}
