"use client";

import { motion } from "framer-motion";
import {
  TrendingDown,
  Landmark,
  Settings,
  Target,
  Wallet,
  Database,
  Rocket,
  Map,
} from "lucide-react";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";

const ICONS = [TrendingDown, Landmark, Settings, Target, Wallet, Database, Rocket, Map];

const DEFAULT_PAIN_POINTS = [
  { title: "Declining Revenues", desc: "Unstable growth threatening long-term viability." },
  { title: "Debt Accumulation", desc: "Financial liabilities restricting operations." },
  { title: "Operational Issues", desc: "Declining sales & weak organizational structure." },
  { title: "Poor Planning", desc: "Lack of vision and weak market positioning." },
  { title: "Cash Flow Issues", desc: "Poor expense control crippling daily operations." },
  { title: "Lack of Systems", desc: "No integrated records, performance or decision systems." },
  { title: "Scaling Challenges", desc: "Difficulty launching brands in competitive sectors." },
  { title: "No Clear Roadmap", desc: "Capital without a clear path to build or grow." },
];

interface ValuePropositionProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    painPoints?: { title: string; desc: string }[];
  } | null;
}

export function ValueProposition({ data }: ValuePropositionProps) {
  const painPoints = (data?.painPoints || DEFAULT_PAIN_POINTS).map((t, i) => ({
    ...t,
    icon: ICONS[i % ICONS.length],
  }));

  const sectionLabel = data?.sectionLabel || "Our Value Proposition";
  const heading = data?.heading || "Empowering Businesses.";

  return (
    <SectionWrapper id="value" alt backgroundImage="/pic3.webp" backgroundOverlayClassName={null}>
      <div className="mx-auto mb-8 max-w-3xl rounded-2xl bg-black/30 px-5 py-5 text-center backdrop-blur-sm sm:mb-14 sm:px-8 sm:py-8">
        <SectionLabel className="border-white/30 bg-white/10 !text-white">
          {sectionLabel}
        </SectionLabel>
        <SectionHeading className="!text-white">{heading}</SectionHeading>
      </div>

      {/* 2-col on mobile, 4-col on desktop */}
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {painPoints.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: 0.04 * i }}
            className="group rounded-xl bg-white/95 p-3.5 backdrop-blur-sm transition-colors duration-300 hover:bg-white sm:rounded-2xl sm:p-6"
          >
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl">
              <item.icon className="h-4 w-4 text-accent transition-colors group-hover:text-white sm:h-6 sm:w-6" />
            </div>
            <h3 className="mb-1 text-[0.75rem] font-bold leading-tight text-text-heading sm:mb-2 sm:text-base">
              {item.title}
            </h3>
            <p className="text-[0.65rem] leading-relaxed text-text-body sm:text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
