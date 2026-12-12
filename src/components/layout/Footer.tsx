
import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const services = [
    { label: "Sign Boards", href: "/services" },
    { label: "LED Signage", href: "/services" },
    { label: "Flex Printing", href: "/services" },
    { label: "Digital Printing", href: "/services" },
    { label: "Vehicle Branding", href: "/services" },
];

const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
];

async function CurrentYear() {
    "use cache";
    return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
    return (
        <footer className="bg-[#171717] text-white">

            <div className="container-shell">

                {/* Main footer */}
                <div className="grid gap-12 border-b border-white/15 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:py-20">

                    {/* Brand information */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2">
                            <span className="flex size-9 items-center justify-center bg-[#FF6338] text-lg font-black text-white">
                                S
                            </span>

                            <span className="text-xl font-bold tracking-tight">
                                SIGNCRAFT<span className="text-[#FF6338]"></span>
                            </span>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
                            Complete signage, printing and branding solutions.
                            Helping businesses make their spaces and brands
                            more visible.
                        </p>

                        <Link
                            href="/quote"
                            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#FF6338] transition-all hover:gap-4"
                        >
                            Start a project
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest">
                            Our Services
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {services.map((service) => (
                                <li key={service.label}>
                                    <Link
                                        href={service.href}
                                        className="text-sm text-white/55 transition-colors hover:text-[#FF6338]"
                                    >
                                        {service.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest">
                            Explore
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {companyLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/55 transition-colors hover:text-[#FF6338]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom footer */}
                <div className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-white/40">
                        © <CurrentYear /> SignCraft. All rights reserved.
                    </p>
                    <Link
                        href="/quote"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-white/70 transition-colors hover:text-[#FF6338]"
                    >
                        Let's talk about your project
                        <MoveUpRight size={15} />
                    </Link>

                    <Link
                        href="#top"
                        className="text-xs text-white/40 transition-colors hover:text-white"
                    >
                        Back to top ↑
                    </Link>

                </div>

            </div>
        </footer>
    );
}