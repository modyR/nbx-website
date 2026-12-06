"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Monitor, Table2, BarChart3, Factory, Megaphone, UsersRound, Repeat2, Scale } from "lucide-react";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";
import { useAutoScroll } from "@/hooks/useAutoScroll";

const ICONS = [Monitor, Table2, BarChart3, Factory, Megaphone, UsersRound, Repeat2, Scale];

const DEFAULT_TOOLS = [
  { label: "Odoo ERP", desc: "Certified expertise & implementation" },
  { label: "Excel & Power BI", desc: "Data analysis & visualization" },
  { label: "Financial Analysis", desc: "Budgeting & cash flow management" },
  { label: "Operations", desc: "Production & operations management" },
  { label: "Marketing & Sales", desc: "Strategies that drive growth" },
  { label: "Human Resources", desc: "People management & development" },
  { label: "Transformation", desc: "Business restructuring models" },
  { label: "Commercial Law", desc: "Bankruptcy & targeted market law" },
];

const DEFAULT_ODOO_SERVICES = [
  "System needs analysis based on your business requirements",
  "Implementation of various Odoo modules (Inventory, Sales, Purchase, Accounting, HR)",
  "Integration of Odoo with daily operations to ensure success",
  "Comprehensive team training for full system adoption (UAT)",
  "Linking Odoo with the turnaround plan to accurately measure results",
];

interface ExpertiseProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    tools?: { label: string; desc: string }[];
    odooHeading?: string;
    odooDescription?: string;
    odooServices?: string[];
  } | null;
}

export function Expertise({ data }: ExpertiseProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>({ interval: 2500 });

  const tools = (data?.tools || DEFAULT_TOOLS).map((t, i) => ({
    ...t,
    icon: ICONS[i % ICONS.length],
  }));

  const sectionLabel = data?.sectionLabel || "What We Bring";
  const rawHeading = data?.heading || "Additional Expertise & Tools.";
  const headingWords = rawHeading.trim().split(/\s+/);
  const accentWord = headingWords.pop()!;
  const headingPrefix = headingWords.join(" ");
  const rawOdooHeading = data?.odooHeading || "Digital Transformation Powered by Odoo.";
  const odooDescription = data?.odooDescription || "We are official partners of Odoo, providing professional implementation services to help companies automate operations, reduce costs, and achieve operational fluidity.";
  const odooServices = data?.odooServices || DEFAULT_ODOO_SERVICES;

  return (
    <SectionWrapper id="expertise" alt>
      <div className="mb-8 text-center sm:mb-14">
        <SectionLabel>{sectionLabel}</SectionLabel>
        <SectionHeading>
          {headingPrefix}{headingPrefix ? " " : ""}<span className="text-accent">{accentWord}</span>
        </SectionHeading>
      </div>

      {/* Mobile: horizontal scroll for tools, Desktop: 4-col grid */}
      <div className="-mx-4 px-4 md:hidden">
        <div ref={scrollRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 scrollbar-none">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.03 * i }}
              className="group min-w-[38vw] max-w-[42vw] flex-shrink-0 snap-center rounded-xl border border-border-light bg-white p-3.5 text-center"
            >
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light/70">
                <tool.icon className="h-4.5 w-4.5 text-accent" />
              </div>
              <h3 className="text-[0.7rem] font-bold text-text-heading">{tool.label}</h3>
              <p className="mt-0.5 text-[0.6rem] leading-snug text-text-body">{tool.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="hidden gap-4 md:grid md:grid-cols-4">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.04 * i }}
            className="group rounded-2xl border border-border-light bg-white p-7 text-center transition-all duration-300 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/[0.04]"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-light/70 transition-colors group-hover:bg-accent group-hover:text-white">
              <tool.icon className="h-6 w-6 text-accent transition-colors group-hover:text-white" />
            </div>
            <h3 className="mb-1 text-sm font-bold text-text-heading">{tool.label}</h3>
            <p className="text-xs leading-relaxed text-text-body">{tool.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Odoo spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative mt-10 overflow-hidden rounded-2xl border border-border-light bg-gradient-to-br from-[#714B67] via-[#8B6580] to-[#714B67] shadow-xl sm:mt-16 sm:rounded-3xl"
      >
        {/* Decorative background elements */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/[0.06] blur-2xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/[0.04] blur-2xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative grid lg:grid-cols-[0.45fr_0.55fr]">
          {/* Left — branded visual */}
          <div className="flex flex-col items-center justify-center px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/95 p-4 shadow-lg shadow-black/10 backdrop-blur sm:mb-8 sm:h-32 sm:w-32 sm:rounded-[2rem] sm:p-5">
              <Image
                src="/odoo_logo.png"
                alt="Odoo"
                width={100}
                height={40}
                className="h-auto w-full"
              />
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
              <span className="text-[0.7rem] font-semibold tracking-wide text-white sm:text-xs">
                Official Certified Partner
              </span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center sm:mt-8 sm:gap-6">
              {[
                { val: "50+", label: "Modules" },
                { val: "100%", label: "Integrated" },
                { val: "24/7", label: "Support" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-heading text-xl text-white sm:text-2xl">{s.val}</p>
                  <p className="mt-0.5 text-[0.55rem] text-white/60 sm:text-[0.65rem]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — content */}
          <div className="bg-white p-6 sm:p-8 lg:flex lg:flex-col lg:justify-center lg:rounded-l-[2rem] lg:p-12">
            <span className="mb-2 inline-block w-fit rounded-full bg-[#714B67]/10 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-[#714B67] sm:mb-3 sm:px-4 sm:text-xs">
              Partnership
            </span>
            <h3 className="font-heading text-xl text-text-heading sm:text-2xl md:text-3xl">
              {(() => {
                const words = rawOdooHeading.trim().split(/\s+/);
                const lastTwo = words.slice(-2).join(" ");
                const prefix = words.slice(0, -2).join(" ");
                return (
                  <>
                    {prefix}<br />
                    <span className="text-[#714B67]">{lastTwo}</span>
                  </>
                );
              })()}
            </h3>
            <p className="mt-3 text-[0.8125rem] leading-relaxed text-text-body sm:mt-4 sm:text-sm">
              {odooDescription}
            </p>
            <ul className="mt-4 space-y-2 sm:mt-5 sm:space-y-2.5">
              {odooServices.map((service) => (
                <li key={service} className="flex items-start gap-2 text-[0.75rem] text-text-body sm:gap-3 sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#714B67]" />
                  {service}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#714B67] px-6 text-[0.8125rem] font-semibold text-white transition hover:bg-[#5D3D55] hover:shadow-lg hover:shadow-[#714B67]/20 sm:mt-8 sm:h-12 sm:px-8 sm:text-sm"
            >
              Get Started with Odoo
            </a>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
