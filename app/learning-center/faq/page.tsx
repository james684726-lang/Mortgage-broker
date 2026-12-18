"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Search,
  HelpCircle,
  DollarSign,
  Percent,
  Calendar,
  FileText,
  CreditCard,
  Home,
  Shield,
  Building2,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

const faqs = [
  {
    id: "refinance",
    question: "When should I refinance?",
    icon: TrendingUp,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        Refinancing may be worth exploring if you can reduce your rate, change your loan term or access equity. Compare closing costs, total interest and how long you plan to keep the loan.
      </p>
    ),
  },
  {
    id: "points",
    question: "What are points?",
    icon: DollarSign,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        Discount points are upfront charges paid to obtain a lower interest rate. One point generally equals 1% of the loan amount; the rate reduction varies.
      </p>
    ),
  },
  {
    id: "pay-points",
    question: "Should I pay points to lower my interest rate?",
    icon: Percent,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        Compare the upfront cost with expected monthly savings and your anticipated time in the loan. Points may not pay off if you sell or refinance before the break-even date.
      </p>
    ),
  },
  {
    id: "apr",
    question: "What is an APR?",
    icon: Percent,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        The annual percentage rate expresses the cost of borrowing as an annual rate, including interest and certain fees. Compare APR alongside the interest rate, closing costs and loan terms.
      </p>
    ),
  },
  {
    id: "lock-rate",
    question: "What does it mean to lock the interest rate?",
    icon: Calendar,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        A rate lock holds a specified rate for a defined period, subject to the lock agreement and unchanged loan details. Ask about expiration, extension fees and available float-down options.
      </p>
    ),
  },
  {
    id: "documents",
    question: "What documents do I need to prepare for my loan application?",
    icon: FileText,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        Common items include identification, income records, bank statements and information about debts and the property. Your lender may request additional documents depending on the loan program.
      </p>
    ),
  },
  {
    id: "credit-judged",
    question: "How is my credit judged by lenders?",
    icon: CreditCard,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        Lenders consider your credit score, payment history, debts and other credit information alongside income and assets. Requirements vary by loan program.
      </p>
    ),
  },
  {
    id: "improve-credit",
    question: "What can I do to improve my credit score?",
    icon: TrendingUp,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        Pay bills on time, reduce revolving balances where possible and check credit reports for errors. Avoid unnecessary new credit applications while preparing for a mortgage.
      </p>
    ),
  },
  {
    id: "appraisal",
    question: "What is an appraisal?",
    icon: Home,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        An appraisal is a professional opinion of a property’s market value. It helps the lender evaluate collateral and is not a substitute for a home inspection.
      </p>
    ),
  },
  {
    id: "pmi",
    question: "What is PMI (Private Mortgage Insurance)?",
    icon: Shield,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        PMI protects the lender against certain losses if a borrower defaults on a conventional loan. It is generally required when the down payment is below 20%, and cancellation may be available when applicable requirements are met.
      </p>
    ),
  },
  {
    id: "80-10-10",
    question: "What is 80-10-10 financing?",
    icon: Building2,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        This arrangement typically combines an 80% first mortgage, a 10% second mortgage and a 10% down payment. It may avoid PMI on the first loan, but the second loan adds its own costs and risks.
      </p>
    ),
  },
  {
    id: "closing",
    question: "What happens at closing?",
    icon: AlertCircle,
    answer: (
      <p className="text-gray-600 text-sm leading-relaxed">
        You review and sign the final documents, provide required funds and satisfy remaining conditions. The loan then funds and, for a purchase, ownership transfers according to the settlement process.
      </p>
    ),
  },
];

export default function FrequentlyAskedQuestionsPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-6 sm:p-8 md:p-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D87A1]/10 text-[#1D87A1] text-xs font-semibold uppercase tracking-wider mb-3">
                <HelpCircle size={14} />
                FAQ
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1D87A1]">
                Frequently Asked Questions
              </h2>
            </motion.div>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="relative mb-8"
            >
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition text-gray-700"
              />
            </motion.div>

            {/* FAQ List */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05,
                  },
                },
              }}
              className="space-y-3"
            >
              {filteredFAQs.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  No questions found matching your search.
                </p>
              ) : (
                filteredFAQs.map((faq) => {
                  const isOpen = openId === faq.id;
                  const Icon = faq.icon;

                  return (
                    <motion.div
                      key={faq.id}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{ duration: 0.3 }}
                      className={`rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#1D87A1] shadow-lg bg-[#F8FAFB]"
                          : "border-gray-200 hover:border-[#1D87A1]/30 hover:shadow-md"
                      }`}
                    >
                      {/* Question Button */}
                      <button
                        onClick={() => toggleFAQ(faq.id)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                              isOpen
                                ? "bg-[#1D87A1] text-white"
                                : "bg-[#1D87A1]/10 text-[#1D87A1]"
                            }`}
                          >
                            <Icon size={16} />
                          </div>
                          <span
                            className={`text-sm font-medium transition-colors ${
                              isOpen ? "text-[#1D87A1]" : "text-gray-700"
                            }`}
                          >
                            {faq.question}
                          </span>
                        </div>
                        <div className="flex-shrink-0 text-[#1D87A1]">
                          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </div>
                      </button>

                      {/* Answer */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 pt-1 border-t border-gray-100">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </motion.div>

            {/* Footer count */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="text-xs text-gray-400 text-center mt-6"
            >
              Showing {filteredFAQs.length} of {faqs.length} questions
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}