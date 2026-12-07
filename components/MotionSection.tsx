"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MotionSectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  reveal?: boolean;
};

export default function MotionSection({
  id,
  children,
  className = "",
  reveal = true,
}: MotionSectionProps) {
  return (
    <motion.section
      id={id}
      className={`scroll-mt-20 border-t border-[var(--border)] px-4 py-24 sm:px-6 ${className}`}
      initial={reveal ? { opacity: 0 } : false}
      whileInView={reveal ? { opacity: 1 } : undefined}
      transition={{ duration: 0.35, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="mx-auto max-w-[1040px]">{children}</div>
    </motion.section>
  );
}
