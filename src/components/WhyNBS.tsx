"use client";
//@ts-nocheck
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Layers, BarChart3, Globe, Lock } from "lucide-react";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";

const ICONS = [ShieldCheck, Award, Layers, BarChart3, Globe, Lock];

const DEFAULT_DIFFERENTIATORS = [
  { title: "Official Odoo Partner", desc: "Certified team implementing Odoo ERP across all business operations." },
  { title: "Proven Experience", desc: "Real-world track record rescuing and transforming distressed companies." },
  { title: "Consulting + Digital", desc: "Management consulting and digital transformation under one roof." },
  { title: "Advanced Analysis", desc: "Cutting-edge planning, reporting, and analysis tools for data-driven decisions." },
  { title: "Market Knowledge", desc: "Deep understanding of local and regional MENA markets." },
  { title: "Confidentiality", desc: "Full commitment to transparency and tangible measurable results." },
];

const DEFAULT_COUNTERS = [
  { value: "100", suffix: "%", label: "Projects Completed" },
  { value: "3", suffix: "M", label: "Reach Worldwide" },
  { value: "5", suffix: "X", label: "Faster Growth" },
  { value: "15", suffix: "+", label: "Awards Achieved" },
];

interface WhyNBSProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    differentiators?: any;
    counters?: any;
    bgImage?: string;
  } | null;
}

export function WhyNBS({ data }: WhyNBSProps) {
  const rawDifferentiators = data?.differentiators || DEFAULT_DIFFERENTIATORS;
  const differentiators = rawDifferentiators.map((item: any, i: number) => ({
    ...item,
    icon: ICONS[i % ICONS.length],
  }));
  const counters = data?.counters || DEFAULT_COUNTERS;
  const sectionLabel = data?.sectionLabel || "Our Difference";
  const rawHeading = data?.heading || "Why Choose NBS?";
  const headingWords = rawHeading.trim().split(/\s+/);
  const accentWord = headingWords.pop()!;
  const headingPrefix = headingWords.join(" ");
  const bgImage = data?.bgImage || "/pic10.jpg";

  return (
    <SectionWrapper id="whynbs" alt>
      <div className="mb-8 text-center sm:mb-14">
        <SectionLabel>{sectionLabel}</SectionLabel>
        <SectionHeading>
          {headingPrefix}{headingPrefix ? " " : ""}<span className="text-accent">{accentWord}</span>
        </SectionHeading>
      </div>

      {/* 2-col on mobile, 3-col on desktop */}
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {differentiators.map((item: any, i: number) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 * i }}
            className="group rounded-xl border border-border-light bg-white p-3.5 transition-all duration-300 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/[0.04] sm:rounded-2xl sm:p-7"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-light/70 transition-colors group-hover:bg-accent sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl">
              <item.icon className="h-4 w-4 text-accent transition-colors group-hover:text-white sm:h-6 sm:w-6" />
            </div>
            <h3 className="mb-1 text-[0.75rem] font-bold leading-tight text-text-heading sm:mb-2 sm:text-base">{item.title}</h3>
            <p className="text-[0.65rem] leading-relaxed text-text-body sm:text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Counter strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mt-10 overflow-hidden rounded-2xl sm:mt-20 sm:rounded-3xl"
      >
        <Image src={bgImage} alt="" fill className="object-cover" sizes="100vw" aria-hidden />
        <div className="absolute inset-0 bg-bg-dark/90" />
        <div className="relative grid min-w-0 grid-cols-4 gap-2 px-4 py-6 sm:gap-8 sm:p-12 lg:p-14">
          {counters.map((c: any, i: number) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="min-w-0 text-center"
            >
              <p className="font-heading text-xl text-white sm:text-4xl md:text-5xl">
                {c.value}
                <span className="text-accent">{c.suffix}</span>
              </p>
              <p className="mt-0.5 break-words text-[0.5rem] text-white/70 sm:mt-2 sm:text-sm">{c.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
