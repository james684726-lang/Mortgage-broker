"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Printer,
  BadgeCheck,
} from "lucide-react";
import Social from "@/components/social";
import { company, phoneHref, hasContactDetails } from "@/lib/company";
import { submitForm, type SubmitResult } from "@/lib/forms";
import { FormStatus } from "@/components/FormStatus";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    comments: "",
  });
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    // Sends only to the configured endpoint (see lib/forms.ts). A success
    // message is shown only if the endpoint accepts the submission.
    const res = await submitForm("contact", formData);
    setLoading(false);
    setResult(res);
    if (res.status === "sent") {
      setFormData({ firstName: "", lastName: "", email: "", phone: "", comments: "" });
    }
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
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-4 bg-[#1D81A8] p-6 sm:p-8 md:p-10 text-white flex flex-col justify-center"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">Contact Us</h2>

              {/* Details come from lib/company.ts; unapproved values stay hidden. */}
              <div className="space-y-5">
                {company.loanOfficer && (
                  <div className="flex items-start gap-3">
                    <BadgeCheck size={20} className="mt-0.5 flex-shrink-0 text-white/70" />
                    <p className="text-sm leading-relaxed text-white/90">
                      {company.loanOfficer.name}
                      <br />
                      NMLS# {company.loanOfficer.nmls}
                    </p>
                  </div>
                )}

                {company.address && (
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="mt-1 flex-shrink-0 text-white/70" />
                    <div>
                      <a
                        href={company.address.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm leading-relaxed text-white/90 hover:underline"
                      >
                        {company.address.line1}
                        {company.address.line2 && (
                          <>
                            <br />
                            {company.address.line2}
                          </>
                        )}
                      </a>
                    </div>
                  </div>
                )}

                {company.phone && (
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="flex-shrink-0 text-white/70" />
                    <a href={phoneHref(company.phone)} className="text-sm text-white/90 hover:underline">
                      Phone: {company.phone}
                    </a>
                  </div>
                )}

                {company.fax && (
                  <div className="flex items-center gap-3">
                    <Printer size={20} className="flex-shrink-0 text-white/70" />
                    <p className="text-sm text-white/90">Fax: {company.fax}</p>
                  </div>
                )}

                {company.email && (
                  <div className="flex items-center gap-3">
                    <Mail size={20} className="flex-shrink-0 text-white/70" />
                    <a href={`mailto:${company.email}`} className="text-sm text-white/90 break-all hover:underline">
                      {company.email}
                    </a>
                  </div>
                )}

                {!hasContactDetails && (
                  <div className="flex items-start gap-3">
                    <Send size={20} className="mt-0.5 flex-shrink-0 text-white/70" />
                    <p className="text-sm leading-relaxed text-white/90">
                      Use the form to send us a message.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-5">
                <Social />
              </div>

              {/* Decorative line */}
              <div className="mt-6 w-12 h-1 bg-white/30 rounded-full" />
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-8 p-6 sm:p-8 md:p-10"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-[#1D87A1]">
                      First Name <span className="text-red-500">*</span>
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
                    <label className="text-sm font-medium text-[#1D87A1]">
                      Last Name <span className="text-red-500">*</span>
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

                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#1D87A1]">
                    Email <span className="text-red-500">*</span>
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
                  <label className="text-sm font-medium text-[#1D87A1]">
                    Phone Number <span className="text-red-500">*</span>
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

                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#1D87A1]">
                    Comments <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="comments"
                    value={formData.comments}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Your message..."
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition resize-none"
                    required
                  />
                </div>

                {/* Disclaimer */}
                <div className="text-xs text-gray-400 leading-relaxed border-t border-gray-100 pt-4 mt-2">
                  By providing your phone number and/or email and clicking
                  "Submit" you agree to our terms of Service and Privacy Policy
                  and consent to receive marketing communications from {company.name} via text, call, or email, including automated messages.
                  To opt out, reply 'STOP' to any text. Message and data rates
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
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit
                      <Send size={18} />
                    </>
                  )}
                </motion.button>

                {/* Result message (success only when actually sent) */}
                <FormStatus
                  result={result}
                  successText="Thank you! Your message has been sent successfully."
                  showContactLink={false}
                />
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}