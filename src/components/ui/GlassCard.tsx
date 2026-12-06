"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function GlassCard({ children, className = "", delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`group rounded-xl border border-border-light bg-white p-5 transition-all duration-300 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/[0.04] sm:rounded-2xl sm:p-7 md:p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}
