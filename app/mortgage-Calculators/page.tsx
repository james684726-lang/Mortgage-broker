"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calculator,
  RefreshCw,
  Home,
  TrendingUp,
  BarChart,
  DollarSign,
  Layers,
  Clock,
  PieChart,
  Percent,
  ArrowRight,
} from "lucide-react";

type CalculatorCard = {
  title: string;
  description: string;
  details: string;
  icon: React.ElementType;
  href?: string;
};

const calculators: CalculatorCard[] = [
  {
    title: "Mortgage Calculator",
    // Opens the working payment calculator on the homepage. The other nine
    // calculators do not exist in the project yet (pending client decision).
    href: "/#mortgage-calculator",
    details:
      "Estimate your monthly mortgage payment using the home price, down payment, interest rate and loan term. Include estimated property taxes, homeowners insurance and mortgage insurance where applicable for a more complete picture. Adjust the inputs to explore how different financing options affect your monthly budget.",
    description: "Calculate your monthly payments",
    icon: Calculator,
  },
  {
    title: "Refinance Calculator",
    details:
      "Explore what your monthly payment could look like if you replace your existing mortgage with a new loan. Enter the proposed balance, rate and term to compare your current and potential payments. Consider closing costs and any change in the repayment period before making a decision.",
    description: "Calculate your monthly refinance payment",
    icon: RefreshCw,
  },
  {
    title: "Home Affordability",
    details:
      "Find an estimated home price range based on your income, monthly debts, down payment and anticipated housing expenses. This tool helps you establish a realistic starting budget before shopping for a home. Actual qualification depends on lender requirements and your financial profile.",
    description: "How much can you afford?",
    icon: Home,
  },
  {
    title: "Should I Refinance?",
    details:
      "Compare your current mortgage with a potential new loan to estimate monthly savings and the time needed to recover refinancing costs. This break-even period can help you evaluate whether refinancing fits your plans. Consider total interest and how long you expect to keep the loan as well.",
    description: "Break even period, new payment",
    icon: TrendingUp,
  },
  {
    title: "Buy vs Rent Calculator",
    details:
      "Compare the estimated costs of renting and owning a home over a selected period. Consider rent, mortgage payments, maintenance, taxes and potential equity growth. Results depend on assumptions about future costs and property values.",
    description: "Compare the cost of renting vs owning",
    icon: BarChart,
  },
  {
    title: "Extra Payment",
    details:
      "See how making additional payments toward your mortgage principal could reduce interest costs and shorten your repayment period. Try different recurring or one-time payment amounts to compare potential savings. Check your loan terms and confirm that extra payments are applied to principal.",
    description: "Calculate savings with extra payments",
    icon: DollarSign,
  },
  {
    title: "Blended Calculator",
    details:
      "Calculate the combined interest rate of multiple debts by weighting each rate according to its outstanding balance. This can help you compare existing obligations with a possible consolidation loan. Remember to consider fees, repayment terms and the risks of securing debt against your home.",
    description: "Calculate blended rate of debts",
    icon: Layers,
  },
  {
    title: "Should I Buy Points?",
    details:
      "Explore whether paying discount points upfront to obtain a lower mortgage rate could make financial sense. Estimate the monthly savings and how long it would take to recover the upfront expense. Compare that break-even period with the time you expect to keep the mortgage.",
    description: "Break even period, new payment",
    icon: Clock,
  },
  {
    title: "Principal",
    details:
      "Estimate the remaining principal balance on your mortgage after a selected number of payments. See how your balance changes over time as payments are applied to principal and interest. This can help with planning a future sale, refinance or additional principal payment.",
    description: "Balance after any # of payments",
    icon: PieChart,
  },
  {
    title: "Buydown Calculator",
    details:
      "Estimate how a temporary interest-rate buydown could reduce your initial monthly principal and interest payments. Compare the payment during each buydown period with the full payment and estimate the subsidy needed. Eligibility, funding arrangements and terms vary by loan program.",
    description: "Monthly payment, What the subsidy costs",
    icon: Percent,
  },
];

function CalculatorCardContent({ calc }: { calc: CalculatorCard }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#1D87A1]/10 flex items-center justify-center text-[#1D87A1] group-hover:bg-[#1D87A1] group-hover:text-white transition-colors duration-300">
        <calc.icon size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-[#1D87A1] group-hover:text-[#2D89A1] transition-colors">
          {calc.title}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
          {calc.description}
        </p>
        <p className="text-xs text-gray-600 mt-2 pt-2 border-t border-gray-100 leading-relaxed">
          {calc.details}
        </p>
      </div>
      {/* Arrow only on cards that open a calculator */}
      {calc.href && (
        <ArrowRight
          size={16}
          className="flex-shrink-0 text-gray-300 group-hover:text-[#1D87A1] group-hover:translate-x-1 transition-all"
        />
      )}
    </div>
  );
}

export default function MortgagePage() {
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
            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#1D87A1]">
                Mortgage Calculators
              </h2>
            </motion.div>

            {/* Grid of calculators */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
            >
              {calculators.map((calc, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="group"
                >
                  {calc.href ? (
                    <Link href={calc.href} className="block h-full p-5 rounded-2xl border border-gray-200 hover:border-[#1D87A1]/30 hover:shadow-lg transition-all duration-300 bg-white">
                      <CalculatorCardContent calc={calc} />
                    </Link>
                  ) : (
                    <div className="block h-full p-5 rounded-2xl border border-gray-200 hover:border-[#1D87A1]/30 hover:shadow-lg transition-all duration-300 bg-white">
                      <CalculatorCardContent calc={calc} />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 pt-6 border-t border-gray-200"
            >
              <h4 className="text-xs font-semibold text-[#1D87A1] uppercase tracking-wider mb-2">
                Disclaimer
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Information and interactive calculators are made available to
                you as self-help tools for your independent use and are not
                intended to provide investment advice. We cannot and do not
                guarantee their applicability or accuracy in regards to your
                individual circumstances. All examples are hypothetical and are
                for illustrative purposes. We encourage you to seek personalized
                advice from qualified professionals regarding all personal
                finance issues.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}