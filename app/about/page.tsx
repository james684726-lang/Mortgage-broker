import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Phone, Printer } from "lucide-react";
import Social from "@/components/social";
import { company, phoneHref } from "@/lib/company";

export const metadata: Metadata = {
  title: "About Us | LendPro",
  description: "Learn how LendPro can help with your mortgage and home loan needs.",
};

// Only existing site copy and client-supplied contact details are used here.
// Company history, team biographies and credentials must come from the client.
const links = [
  { title: "Buy a Home", text: "Tell us about your plans and start your request.", href: "/buy-a-home" },
  { title: "Loan Programs", text: "Compare fixed, adjustable and other loan options.", href: "/learning-center/loan-programs" },
  { title: "Loan Process", text: "See each step, from prequalification to closing.", href: "/learning-center/loan-process" },
  { title: "Mortgage Calculators", text: "Estimate payments and compare scenarios.", href: "/mortgage-Calculators" },
];

export default function AboutPage() {
  return (
    <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1D87A1] mb-2">About Us</h1>
          <p className="text-lg text-gray-700 mb-8">
            Your trusted partner in mortgage and home loan solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10">
            <div className="md:col-span-3 space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
              <p>
                We know that each customer has specific needs, so we strive to
                meet those specific needs with a wide array of products,
                investment tools, mortgages and best of all quality service and
                individual attention.
              </p>
              <p>
                Every borrower has different goals, whether purchasing a first
                home, moving to a new property or refinancing. We can help you
                compare your options and understand the next steps.
              </p>
            </div>

            <div className="md:col-span-2 bg-[#1D81A8] text-white rounded-2xl p-6 space-y-3 text-sm">
              {company.loanOfficer && (
                <p className="flex items-start gap-3">
                  <BadgeCheck size={18} className="flex-shrink-0 mt-0.5" />
                  <span>
                    {company.loanOfficer.name}
                    <br />
                    NMLS# {company.loanOfficer.nmls}
                  </span>
                </p>
              )}
              {company.phone && (
                <a href={phoneHref(company.phone)} className="flex items-center gap-3 hover:underline">
                  <Phone size={18} className="flex-shrink-0" /> {company.phone}
                </a>
              )}
              {company.fax && (
                <p className="flex items-center gap-3">
                  <Printer size={18} className="flex-shrink-0" /> Fax: {company.fax}
                </p>
              )}
              {company.address && (
                <a
                  href={company.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:underline"
                >
                  <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                  <span>
                    {company.address.line1}
                    <br />
                    {company.address.line2}
                  </span>
                </a>
              )}
              <div className="flex gap-5 pt-2">
                <Social />
              </div>
            </div>
          </div>

          <h2 className="text-xl font-bold text-[#1D87A1] mb-4">How we can help</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group flex items-start justify-between gap-4 p-5 rounded-2xl border border-gray-200 hover:border-[#1D87A1]/30 hover:shadow-lg transition-all duration-300"
              >
                <span>
                  <span className="block font-semibold text-[#1D87A1]">{l.title}</span>
                  <span className="block text-sm text-gray-600 mt-1">{l.text}</span>
                </span>
                <ArrowRight size={16} className="flex-shrink-0 mt-1 text-[#1D87A1] group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>

          <Link
            href="/about/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1D87A1] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
