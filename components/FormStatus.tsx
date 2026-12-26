"use client";

import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, Info } from "lucide-react";
import Link from "next/link";
import type { SubmitResult } from "@/lib/forms";
import { company, phoneHref } from "@/lib/company";

/**
 * Result message shown under a form. Uses the same box style as the
 * original success message. Success is only shown when the configured
 * endpoint actually accepted the submission.
 */
export function FormStatus({
  result,
  successText,
  className = "",
  showContactLink = true,
}: {
  result: SubmitResult | null;
  successText: string;
  className?: string;
  showContactLink?: boolean;
}) {
  if (!result) return null;

  const base =
    "p-3 rounded-xl flex items-start gap-2 text-sm leading-relaxed " + className;

  if (result.status === "sent") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${base} bg-green-100 text-green-700`}
      >
        <CheckCircle size={18} className="flex-shrink-0 mt-0.5" />
        {successText}
      </motion.div>
    );
  }

  if (result.status === "not_configured") {
    return (
      <motion.div
        role="alert"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${base} bg-amber-50 text-amber-800 border border-amber-200`}
      >
        <Info size={18} className="flex-shrink-0 mt-0.5" />
        <span>
          Online submission is not available yet, so your information has not
          been sent. Please{" "}
          {company.phone ? (
            <>
              call{" "}
              <a href={phoneHref(company.phone)} className="underline font-medium">
                {company.phone}
              </a>
            </>
          ) : (
            "try again later"
          )}
          {showContactLink ? (
            <>
              {" "}or visit our{" "}
              <Link href="/about/contact" className="underline font-medium">
                Contact page
              </Link>
            </>
          ) : null}
          .
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${base} bg-red-50 text-red-700 border border-red-200`}
    >
      <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
      {result.message}
    </motion.div>
  );
}

export default FormStatus;
