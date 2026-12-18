"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Animated expand/collapse panel.
 * Uses the same height + opacity transition as the existing FAQ accordion
 * so all "Learn more" / "Read more" expansions feel consistent site-wide.
 */
export function ExpandPanel({
  open,
  id,
  children,
}: {
  open: boolean;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          key="panel"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ExpandPanel;
