"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";
import { useAutoScroll } from "@/hooks/useAutoScroll";

const DESC_CLAMP_CHARS = 140;

function ExpandableDescription({ text, className }: { text: string; className?: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > DESC_CLAMP_CHARS;

  return (
    <div className="mb-4">
      <p className={`${className ?? ""} ${!expanded && isLong ? "line-clamp-4" : ""}`}>{text}</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-sm font-medium text-accent transition-colors hover:text-accent-deep"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}

const DEFAULT_SERVICES: { step: string; title: string; shortDesc: string; desc: string; image: string }[] = [
  {
    step: "01",
    title: "Business Assessment",
    shortDesc: "Financial & operational analysis, performance evaluation, and loss gap identification.",
    desc: "Financial and operational situation analysis. Performance evaluation & loss gap identification. Interviews with management & understanding organizational culture. Identifying sources of financial waste & managerial dysfunction. Cultivating a data-driven culture for intelligent decision-making.",
    image: "/pic8.jpg",
  },
  {
    step: "02",
    title: "Turnaround & Restructuring",
    shortDesc: "Building flexible structures, rescheduling debts, and boosting productivity.",
    desc: "Building a flexible organizational structure and brand identity. Rescheduling obligations and debts. Restructuring inefficient departments and roles. Enhancing productivity and operational efficiency. Boosting market competitiveness through optimizing sales performance.",
    image: "/pic4.webp",
  },
  {
    step: "03",
    title: "Quick Wins Plan",
    shortDesc: "Stabilizing operations, rapid cost reduction, and restoring cash flow.",
    desc: "Stabilizing operational conditions. Rapid cost reduction without compromising quality. Restoring cash flow to healthy levels.",
    image: "/pic3.webp",
  },
  {
    step: "04",
    title: "Execution & Monitoring",
    shortDesc: "Direct supervision, executive training, and continuous improvement cycles.",
    desc: "Direct supervision of change implementation. Executive and managerial training. Regular reports and continuous improvement cycles.",
    image: "/pic2.webp",
  },
  {
    step: "05",
    title: "Additional Services",
    shortDesc: "Bank negotiations, liquidation plans, and crisis communication.",
    desc: "Negotiations with banks and suppliers. Partial or full liquidation plans if necessary. Reputation management and crisis communication.",
    image: "/pic10.jpg",
  },
];

interface ServicesProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    items?: { step: string; title: string; shortDesc: string; desc: string; image: string }[];
  } | null;
}

export function Services({ data }: ServicesProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>({ interval: 3000 });

  const services = data?.items || DEFAULT_SERVICES;
  const sectionLabel = data?.sectionLabel || "Our Core Services";
  const rawHeading = data?.heading || "Solutions to Transform Your Business.";
  const headingWords = rawHeading.trim().split(/\s+/);
  const accentWord = headingWords.pop()!;
  const headingPrefix = headingWords.join(" ");

  return (
    <SectionWrapper id="services">
      <div className="mb-8 text-center sm:mb-14">
        <SectionLabel>{sectionLabel}</SectionLabel>
        <SectionHeading>
          {headingPrefix}{headingPrefix ? " " : ""}<span className="text-accent">{accentWord}</span>
        </SectionHeading>
      </div>

      {/* ── MOBILE: horizontal scroll carousel ── */}
      <div className="-mx-4 px-4 md:hidden">
        <div ref={scrollRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-none">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="min-w-[78vw] max-w-[82vw] flex-shrink-0 snap-center overflow-hidden rounded-2xl border border-border-light bg-white sm:min-w-[65vw]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="80vw"
                />
              </div>
              <div className="flex flex-col p-4">
                <h3 className="mb-1 text-[0.875rem] font-bold text-text-heading">{service.title}</h3>
                <ExpandableDescription text={service.desc} className="text-[0.75rem] leading-relaxed text-text-body" />
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-1.5">
          {services.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full ${i === 0 ? "w-5 bg-accent" : "w-1.5 bg-accent/20"}`} />
          ))}
        </div>
      </div>

      {/* ── DESKTOP: 3-col grid ── */}
      <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 * i }}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border-light bg-white transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="mb-2 text-lg font-bold text-text-heading">{service.title}</h3>
              <ExpandableDescription text={service.desc} className="text-sm leading-relaxed text-text-body" />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
