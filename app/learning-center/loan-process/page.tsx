"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronRight,
  Home,
  DollarSign,
  CreditCard,
  Building2,
  FileText,
  User,
  Mail,
  Phone,
  Calculator,
  CheckCircle,
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  Briefcase,
  MapPin,
  Clock,
  AlertCircle,
} from "lucide-react";
import { company } from "@/lib/company";
import { submitForm, type SubmitResult } from "@/lib/forms";
import { FormStatus } from "@/components/FormStatus";

export default function LoanProcessPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    loanAmount: "",
    propertyValue: "",
    loanType: "",
    creditScore: "",
  });
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    // Sends only to the configured endpoint (see lib/forms.ts). A success
    // message is shown only if the endpoint accepts the submission.
    const res = await submitForm("quote", formData);
    setLoading(false);
    setResult(res);
    if (res.status === "sent") {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        loanAmount: "",
        propertyValue: "",
        loanType: "",
        creditScore: "",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
            {/* ===== Header ===== */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D87A1]/10 text-[#1D87A1] text-xs font-semibold uppercase tracking-wider mb-3">
                <Home size={14} />
                Loan Process
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1D87A1]">
                Loan Process
              </h2>
            </motion.div>

            {/* ===== Step 1: Find Out How Much You Can Borrow ===== */}
            <motion.div
              id="how-much-can-i-borrow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-10 scroll-mt-24"
            >
              <h3 className="text-xl font-bold text-[#1D87A1] mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#1D87A1] text-white flex items-center justify-center text-sm font-bold">
                  1
                </span>
                Find Out How Much You Can Borrow
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Start by understanding your borrowing power before you begin
                looking for a home. We can help estimate a comfortable price
                range using your income, debts, available funds and applicable
                lending guidelines. Prequalification is an initial estimate;
                preapproval involves a more detailed review of your financial
                information and may strengthen your offer. Neither guarantees
                final loan approval.
              </p>

              <Link
                href="/buy-a-home"
                className="inline-flex items-center gap-2 text-[#1D87A1] font-semibold hover:underline"
              >
                Get Prequalified
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* ===== More on Pre-Qualification ===== */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mb-10"
            >
              <h3 className="text-xl font-bold text-[#1D87A1] mb-4">
                More on Prequalification
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  { icon: TrendingUp, label: "LTV and Debt-to-Income Ratios", href: "#ltv-dti" },
                  { icon: CreditCard, label: "FICO™ Credit Score", href: "#fico-credit-score" },
                  { icon: Briefcase, label: "Self-Employed Borrowers", href: "#self-employed" },
                  { icon: DollarSign, label: "Source of Down Payment", href: "#down-payment" },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFB] border border-gray-100 hover:border-[#1D87A1]/30 transition-colors"
                  >
                    <item.icon size={18} className="text-[#1D87A1]" />
                    <span className="text-sm text-gray-700 font-medium">
                      {item.label}
                    </span>
                  </a>
                ))}
              </div>

              {/* LTV and Debt-to-Income Ratios */}
              <div id="ltv-dti" className="bg-[#F8FAFB] rounded-2xl p-5 mb-4 scroll-mt-24">
                <h4 className="text-base font-bold text-[#1D87A1] mb-2 flex items-center gap-2">
                  <TrendingUp size={18} />
                  LTV and Debt-to-Income Ratios
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Loan-to-value (LTV) compares your mortgage amount with the
                  value of the property. Debt-to-income (DTI) compares your
                  monthly debt obligations, including the proposed housing
                  payment, with your gross monthly income. Both help lenders
                  evaluate eligibility and risk. Requirements vary by program,
                  so we will help you understand which guidelines apply.
                </p>
                <button
                  onClick={scrollToTop}
                  className="text-xs text-[#1D87A1] font-medium hover:underline mt-2"
                >
                  return to top ↑
                </button>
              </div>

              {/* FICO Credit Score */}
              <div id="fico-credit-score" className="bg-[#F8FAFB] rounded-2xl p-5 mb-4 scroll-mt-24">
                <h4 className="text-base font-bold text-[#1D87A1] mb-2 flex items-center gap-2">
                  <CreditCard size={18} />
                  FICO™ Credit Score
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Your credit score helps lenders assess how you have managed
                  borrowing and repayment. Payment history, balances, credit
                  history and recent applications can influence your score.
                  Mortgage rate-shopping inquiries made within certain
                  scoring-model windows may be treated as a single inquiry.
                  Review your credit reports and discuss any concerns before
                  applying.
                </p>
                <button
                  onClick={scrollToTop}
                  className="text-xs text-[#1D87A1] font-medium hover:underline mt-2"
                >
                  return to top ↑
                </button>
              </div>

              {/* Self Employed Borrowers */}
              <div id="self-employed" className="bg-[#F8FAFB] rounded-2xl p-5 mb-4 scroll-mt-24">
                <h4 className="text-base font-bold text-[#1D87A1] mb-2 flex items-center gap-2">
                  <Briefcase size={18} />
                  Self-Employed Borrowers
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  If you work for yourself, lenders may request additional
                  records to establish stable, qualifying income. These can
                  include personal or business tax returns, profit and loss
                  statements and bank statements, depending on the program. We
                  can help identify the documents needed for your
                  circumstances.
                </p>
                <button
                  onClick={scrollToTop}
                  className="text-xs text-[#1D87A1] font-medium hover:underline mt-2"
                >
                  return to top ↑
                </button>
              </div>

              {/* Source of Down Payment */}
              <div id="down-payment" className="bg-[#F8FAFB] rounded-2xl p-5 scroll-mt-24">
                <h4 className="text-base font-bold text-[#1D87A1] mb-2 flex items-center gap-2">
                  <DollarSign size={18} />
                  Source of Down Payment
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Your down payment and closing funds may come from savings or
                  other eligible sources. Some programs permit documented gifts
                  or assistance from approved sources. Keep records of
                  transfers and deposits, and check with your loan officer
                  before moving funds.
                </p>
                <button
                  onClick={scrollToTop}
                  className="text-xs text-[#1D87A1] font-medium hover:underline mt-2"
                >
                  return to top ↑
                </button>
              </div>
            </motion.div>

            {/* ===== Step 2: Choose the Right Home Loan ===== */}
            <motion.div
              id="choose-the-right-loan"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mb-10 scroll-mt-24"
            >
              <h3 className="text-xl font-bold text-[#1D87A1] mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#1D87A1] text-white flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Choose the Right Home Loan
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Every borrower has different goals, whether purchasing a first
                home, moving to a new property or refinancing. Compare loan
                terms, upfront expenses, monthly payments and long-term costs to
                find an option that fits your financial situation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Fixed Rate */}
                <div className="bg-[#F8FAFB] rounded-2xl p-5 border-l-4 border-[#1D87A1]">
                  <h4 className="text-base font-bold text-[#1D87A1] mb-2">
                    Fixed-Rate Mortgage
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    A fixed-rate loan offers a consistent interest rate and
                    predictable principal and interest payments. It can be a
                    good fit if you prefer stability and want protection from
                    future rate increases. Your total housing payment may still
                    change if taxes or insurance change.
                  </p>
                </div>

                {/* Adjustable Rate */}
                <div className="bg-[#F8FAFB] rounded-2xl p-5 border-l-4 border-[#30ACBF]">
                  <h4 className="text-base font-bold text-[#30ACBF] mb-2">
                    Adjustable-Rate Mortgage
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    An ARM generally offers an initial fixed-rate period
                    followed by scheduled adjustments. It may suit borrowers who
                    understand the potential for payment changes and have a plan
                    for future costs. Compare the initial rate, adjustment caps
                    and maximum payment before deciding.
                  </p>
                </div>
              </div>

              <Link
                href="/buy-a-home"
                className="inline-flex items-center gap-2 mt-5 px-6 py-3 bg-[#1D87A1] text-white rounded-xl font-semibold hover:bg-[#2D89A1] transition-colors shadow-lg hover:shadow-xl"
              >
                Apply for a Loan
                <ChevronRight size={18} />
              </Link>
            </motion.div>

            {/* ===== Step 3: The Loan Approval Process ===== */}
            <motion.div
              id="loan-approval-process"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mb-10 scroll-mt-24"
            >
              <h3 className="text-xl font-bold text-[#1D87A1] mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#1D87A1] text-white flex items-center justify-center text-sm font-bold">
                  3
                </span>
                The Loan Approval Process
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                After you submit your application, the loan team reviews your
                information and gathers supporting documentation. Underwriting
                evaluates your ability to repay and whether the property meets
                the loan requirements. Your loan officer or processor will help
                resolve questions and communicate any additional conditions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {[
                  { icon: Briefcase, label: "Income and Employment Verification", desc: "The lender reviews your income, employment history and debts to determine whether you meet the program’s repayment requirements." },
                  { icon: CreditCard, label: "Credit Review", desc: "Your credit report is reviewed to evaluate payment history, existing obligations and other relevant credit factors." },
                  { icon: DollarSign, label: "Asset Verification", desc: "The lender confirms that you have eligible funds for the down payment, closing costs and any required reserves." },
                  { icon: Home, label: "Property Appraisal", desc: "An appraisal or other permitted valuation method helps establish the property value and assess whether it meets applicable requirements." },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F8FAFB] rounded-xl p-4 border border-gray-100"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <item.icon size={16} className="text-[#1D87A1]" />
                      <h5 className="text-sm font-semibold text-[#1D87A1]">
                        {item.label}
                      </h5>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#F8FAFB] rounded-2xl p-5 mb-4">
                <h4 className="text-sm font-bold text-[#1D87A1] mb-2">
                  Additional Documentation
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Depending on your circumstances, the lender may request
                  further records or explanations before issuing final
                  approval.
                </p>
              </div>

              <h4 className="text-sm font-bold text-[#1D87A1] mb-2">
                Tips for Keeping Your Application on Track
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                <li>Complete your application accurately and provide requested documents as early as possible.</li>
                <li>Respond promptly to requests from your loan team, especially when a rate lock or closing deadline is approaching.</li>
                <li>Keep a clear record of large deposits, transfers and gifts; discuss changes with your loan officer.</li>
                <li>Avoid taking on new debt or making major purchases without checking how they could affect your approval.</li>
                <li>Tell your loan team about planned travel or scheduling conflicts so signing arrangements can be coordinated.</li>
              </ul>
            </motion.div>

            {/* ===== Step 4: Review and Close Your Loan ===== */}
            <motion.div
              id="review-and-close"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="mb-10 scroll-mt-24"
            >
              <h3 className="text-xl font-bold text-[#1D87A1] mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#1D87A1] text-white flex items-center justify-center text-sm font-bold">
                  4
                </span>
                Review and Close Your Loan
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Once your loan is ready for closing, review your final
                disclosures and loan documents carefully. Confirm the interest
                rate, loan terms, closing costs and personal information before
                signing. For most covered mortgages, the Closing Disclosure must
                be received at least three business days before consummation.
                Your closing team will explain how to sign and provide any
                required funds.
              </p>

              <div className="bg-[#F8FAFB] rounded-2xl p-5 mt-4">
                <h4 className="text-base font-bold text-[#1D87A1] mb-2">
                  Prepare for Closing Day
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Arrange homeowners insurance and any other required coverage,
                  and confirm the amount and accepted method of payment with
                  your settlement agent. Independently verify any wire
                  instructions using a trusted phone number to protect against
                  fraud. After signing and satisfying remaining conditions, the
                  loan can fund and the transaction can be completed. Certain
                  refinances of a principal residence may have a separate
                  three-business-day right of rescission.
                </p>
              </div>
            </motion.div>

            {/* ===== Get a Quick Quote Form ===== */}
            <motion.div
              id="quick-quote"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="bg-[#F8FAFB] rounded-2xl p-6 sm:p-8 scroll-mt-24"
            >
              <h3 className="text-xl font-bold text-[#1D87A1] mb-2 text-center">
                Get a Quick Quote
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed text-center mb-4">
                Ready to explore your mortgage options? Share a few details
                about your financing needs and a mortgage professional can help
                you understand the next steps.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <User size={16} /> First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <User size={16} /> Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <Mail size={16} /> Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <Phone size={16} /> Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <DollarSign size={16} /> Loan Amount
                    </label>
                    <select
                      name="loanAmount"
                      value={formData.loanAmount}
                      onChange={handleChange}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition text-gray-600"
                      required
                    >
                      <option value="">- Select an option -</option>
                      <option value="100000">$100,000</option>
                      <option value="200000">$200,000</option>
                      <option value="300000">$300,000</option>
                      <option value="400000">$400,000</option>
                      <option value="500000">$500,000+</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <Home size={16} /> Property Value
                    </label>
                    <select
                      name="propertyValue"
                      value={formData.propertyValue}
                      onChange={handleChange}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition text-gray-600"
                      required
                    >
                      <option value="">- Select an option -</option>
                      <option value="150000">$150,000</option>
                      <option value="250000">$250,000</option>
                      <option value="350000">$350,000</option>
                      <option value="450000">$450,000</option>
                      <option value="550000">$550,000+</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <FileText size={16} /> Loan Type
                    </label>
                    <select
                      name="loanType"
                      value={formData.loanType}
                      onChange={handleChange}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition text-gray-600"
                      required
                    >
                      <option value="">- Select an option -</option>
                      <option value="conv">Conventional</option>
                      <option value="fha">FHA</option>
                      <option value="va">VA</option>
                      <option value="usda">USDA</option>
                      <option value="jumbo">Jumbo</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                      <CreditCard size={16} /> Credit Score
                    </label>
                    <select
                      name="creditScore"
                      value={formData.creditScore}
                      onChange={handleChange}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition text-gray-600"
                      required
                    >
                      <option value="">- Select an option -</option>
                      <option value="excellent">Excellent (780+)</option>
                      <option value="very-good">Very Good (720-779)</option>
                      <option value="good">Good (680-719)</option>
                      <option value="fair">Fair (620-679)</option>
                      <option value="poor">Poor (620-) </option>
                    </select>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="text-xs text-gray-400 leading-relaxed border-t border-gray-200 pt-4 mt-2">
                  By providing your phone number and/or email and clicking
                  "Submit" you agree to our Terms of Service and Privacy Policy
                  and consent to receive marketing communications from {company.name} via text, call, or email, including automated messages.
                  To opt out, reply "STOP" to any text. Message and data rates
                  may apply.
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="w-full py-3 bg-[#1D87A1] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit"
                  )}
                </motion.button>

                {/* Result message (success only when actually sent) */}
                <FormStatus
                  result={result}
                  successText="Thank you! Your request has been submitted successfully."
                />
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}