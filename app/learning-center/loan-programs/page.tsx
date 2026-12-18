"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ExpandPanel } from "@/components/ExpandPanel";
import {
  PieChart,
  Activity,
  DollarSign,
  TrendingUp,
  Building2,
  Shield,
  Award,
  ArrowRight,
  Phone,
  MessageCircle,
} from "lucide-react";

type Program = {
  id: string;
  title: string;
  // Short card introduction (first sentence of the approved expanded copy)
  description: string;
  // Remaining expanded copy shown behind "Learn more"
  details: string[];
  icon: React.ElementType;
  link?: { label: string; href: string };
};

const rateOptions: Program[] = [
  {
    id: "fixed-rate",
    title: "Fixed Rate",
    description:
      "A fixed-rate mortgage keeps the same interest rate for the life of the loan, making principal and interest payments predictable.",
    details: [
      "Common terms include 15 and 30 years, with shorter terms generally requiring higher monthly payments but less total interest. Taxes and insurance can still change over time. This option can be attractive to borrowers who value payment stability.",
    ],
    icon: PieChart,
  },
  {
    id: "adjustable-arm",
    title: "Adjustable ARM",
    description:
      "An adjustable-rate mortgage typically begins with a fixed interest rate for a set period, after which the rate can change based on an index and margin.",
    details: [
      "Rate caps generally limit how much the rate can change at each adjustment and over the life of the loan. An ARM may offer a lower initial rate, but future payments can rise. Review the adjustment schedule and maximum potential payment before choosing this option.",
    ],
    icon: Activity,
  },
  {
    id: "interest-only",
    title: "Interest Only",
    description:
      "An interest-only mortgage allows eligible borrowers to pay only interest during an initial period.",
    details: [
      "During that time, the principal balance generally does not decline unless additional principal payments are made. Payments may increase substantially when principal repayment begins. This option requires careful planning and is subject to lender availability and qualification.",
    ],
    icon: DollarSign,
  },
  {
    id: "graduated-payments",
    title: "Graduated Payments",
    description:
      "A graduated-payment mortgage starts with lower scheduled payments that increase over a predetermined period.",
    details: [
      "It may appeal to borrowers who expect their income to grow, but future payment increases must be affordable. Some structures may allow unpaid interest to increase the loan balance. Availability and terms vary, so review the full payment schedule with a mortgage professional.",
    ],
    icon: TrendingUp,
  },
];

const loanPrograms: Program[] = [
  {
    id: "conventional",
    title: "Conventional Loans",
    description:
      "Conventional mortgages are not insured or guaranteed by a federal government agency.",
    details: [
      "They offer a variety of down payment and term options, depending on credit, income and property eligibility. Some eligible borrowers may qualify with a down payment as low as 3%, while private mortgage insurance is generally required below 20% down. A mortgage professional can help compare conforming and other conventional options.",
    ],
    icon: Building2,
  },
  {
    id: "fha",
    title: "FHA Home Loans",
    description:
      "FHA loans are insured by the Federal Housing Administration and may offer more flexible credit and down payment requirements than some conventional loans.",
    details: [
      "Eligible borrowers may qualify with as little as 3.5% down, subject to credit and other requirements. FHA loans generally include upfront and annual mortgage insurance premiums. They can be useful for first-time buyers and other qualifying borrowers.",
    ],
    icon: Shield,
  },
  {
    id: "va",
    title: "VA Loans",
    description:
      "VA loans are backed by the U.S. Department of Veterans Affairs and are available to eligible service members, veterans and certain surviving spouses.",
    details: [
      "Qualifying borrowers may purchase a home without a down payment or monthly mortgage insurance. A VA funding fee may apply unless the borrower qualifies for an exemption. Eligibility, entitlement, property and lender requirements still apply.",
    ],
    icon: Award,
  },
  {
    id: "jumbo",
    title: "Jumbo Loans",
    // Outdated hard-coded conforming loan limit removed; link to FHFA instead.
    description:
      "Jumbo mortgages finance loan amounts above the applicable conforming loan limit for the property location and unit count.",
    details: [
      "They can help buyers finance higher-priced properties, but may require stronger credit, additional reserves or a larger down payment. Rates and qualification requirements vary by lender. Ask a mortgage professional about the current local loan limit and available options.",
    ],
    icon: TrendingUp,
    link: {
      label: "View current conforming loan limits (FHFA)",
      href: "https://www.fhfa.gov/data/conforming-loan-limit",
    },
  },
];

function ProgramCard({
  program,
  open,
  onToggle,
}: {
  program: Program;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `program-${program.id}-details`;
  return (
    <motion.div
      // Prefixed: a bare id like "va" would become window.va and break
      // Vercel Analytics (which uses a global window.va function).
      id={`loan-program-${program.id}`}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
      className={`group bg-white rounded-2xl border hover:shadow-lg transition-all duration-300 p-5 scroll-mt-24 ${
        open
          ? "border-[#1D87A1]/30 shadow-lg"
          : "border-gray-200 hover:border-[#1D87A1]/30"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#1D87A1]/10 flex items-center justify-center text-[#1D87A1] group-hover:bg-[#1D87A1] group-hover:text-white transition-colors duration-300">
          <program.icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-[#1D87A1] group-hover:text-[#2D89A1] transition-colors">
            {program.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {program.description}
          </p>

          <ExpandPanel open={open} id={panelId}>
            <div className="pt-2 space-y-2">
              {program.details.map((para, i) => (
                <p key={i} className="text-xs text-gray-600 leading-relaxed">
                  {para}
                </p>
              ))}
              {program.link && (
                <a
                  href={program.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D87A1] hover:text-[#2D89A1] hover:underline transition-colors"
                >
                  {program.link.label}
                  <ArrowRight size={12} />
                </a>
              )}
            </div>
          </ExpandPanel>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1D87A1] hover:text-[#2D89A1] mt-2 transition-colors group/link"
          >
            {open ? "Show less" : "Learn more"}
            <ArrowRight
              size={14}
              className={`transition-transform ${
                open ? "-rotate-90" : "group-hover/link:translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function MortgageRateOptions() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-6 sm:p-8 md:p-10">
            {/* ===== MORTGAGE RATE OPTIONS ===== */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-10"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-[#1D87A1] mb-6">
                Mortgage Rate Options
              </h2>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 items-start"
              >
                {rateOptions.map((option) => (
                  <ProgramCard
                    key={option.id}
                    program={option}
                    open={openId === option.id}
                    onToggle={() => toggle(option.id)}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* ===== LOAN PROGRAM OPTIONS ===== */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-[#1D87A1] mb-6">
                Loan Program Options
              </h2>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 items-start"
              >
                {loanPrograms.map((program) => (
                  <ProgramCard
                    key={program.id}
                    program={program}
                    open={openId === program.id}
                    onToggle={() => toggle(program.id)}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* ===== CTA BANNER ===== */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] p-6 sm:p-8 text-center"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4">
                  Get Your Mortgage Questions Answered Today!
                </h3>
                <Link
                  href="/about/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1D87A1] rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <Phone size={18} />
                  CONTACT US
                  <MessageCircle size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}