import Link from "next/link";
import { Mail, Phone, MapPin, Printer, BadgeCheck } from "lucide-react";
import Image from "next/image";
import Social from "./social";
import { company, phoneHref, hasContactDetails } from "@/lib/company";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-[#1D87A1]  via-[#30ACBF] to-[#2D89A1] text-white px-4 md:px-10">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 w-fit">
              <Link href="/" className="flex items-center gap-2 flex-shrink-0 ">
                <Image
                  width={100}
                  height={100}
                  src="/img/logow.png"
                  alt="logo"
                  className="w-24 md:w-40 h-auto object-contain"
                />
              </Link>
            </div>
            <p className="text-white text-sm">
              Your trusted partner in mortgage and home loan solutions.
            </p>
            <div className="flex gap-4">
              <Social />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/learning-center/loan-programs"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  Loan Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/buy-a-home"
                  className="text-white  hover:text-primary transition-colors text-sm"
                >
                  Refinance
                </Link>
              </li>
              <li>
                <Link
                  href="/buy-a-home"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  Mortgages
                </Link>
              </li>
              <li>
                <Link
                  href="/mortgage-Calculators"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  Calculators
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/learning-center/mortgage-basics"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  Mortgage Basics
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/loan-programs"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  Learning Center
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/faq"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/learning-center/blog"
                  className="text-white hover:text-primary transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4">Contact</h3>
            {/* Details come from lib/company.ts; unapproved values stay hidden. */}
            <ul className="space-y-3">
              {company.loanOfficer && (
                <li className="flex items-start gap-3">
                  <BadgeCheck size={16} className="text-primary flex-shrink-0 mt-1" />
                  <span className="text-white text-sm">
                    {company.loanOfficer.name}
                    <br />
                    NMLS# {company.loanOfficer.nmls}
                  </span>
                </li>
              )}
              {company.phone && (
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-primary flex-shrink-0 mt-1" />
                  <a
                    href={phoneHref(company.phone)}
                    className="text-white hover:text-primary transition-colors text-sm"
                  >
                    {company.phone}
                  </a>
                </li>
              )}
              {company.fax && (
                <li className="flex items-start gap-3">
                  <Printer size={16} className="text-primary flex-shrink-0 mt-1" />
                  <span className="text-white text-sm">Fax: {company.fax}</span>
                </li>
              )}
              {company.email && (
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-primary flex-shrink-0 mt-1" />
                  <a
                    href={`mailto:${company.email}`}
                    className="text-white hover:text-primary transition-colors text-sm"
                  >
                    {company.email}
                  </a>
                </li>
              )}
              {company.address && (
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-primary flex-shrink-0 mt-1" />
                  <a
                    href={company.address.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-primary transition-colors text-sm"
                  >
                    {company.address.line1}
                    {company.address.line2 ? `, ${company.address.line2}` : ""}
                  </a>
                </li>
              )}
              {!hasContactDetails && (
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-primary flex-shrink-0 mt-1" />
                  <Link
                    href="/about/contact"
                    className="text-white hover:text-primary transition-colors text-sm"
                  >
                    Send us a message
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white">
            <p>&copy; {currentYear} {company.name}. All rights reserved.</p>
            <div className="flex gap-6 md:justify-end">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="/mortgage-Calculators#disclaimer" className="hover:text-primary transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
