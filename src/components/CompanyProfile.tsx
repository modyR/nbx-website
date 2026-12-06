"use client";

import { motion } from "framer-motion";
import { Eye, Flag, Compass } from "lucide-react";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";
import { useAutoScroll } from "@/hooks/useAutoScroll";

interface CompanyProfileProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    pillar1Title?: string;
    pillar1Text?: string;
    pillar2Title?: string;
    pillar2Text?: string;
    pillar3Title?: string;
    pillar3Text?: string;
  } | null;
}

export function CompanyProfile({ data }: CompanyProfileProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>({ interval: 3500 });

  const sectionLabel = data?.sectionLabel ?? "Company Profile";
  const heading = data?.heading ?? "Who We Are & Where We're Going.";

  const pillars = [
    {
      icon: Eye,
      num: "01",
      title: data?.pillar1Title ?? "Our Vision",
      text: data?.pillar1Text ?? "To be the leading partner in building, rescuing and transforming distressed companies in the MENA region through integrated solutions that ensure sustainability and growth.",
    },
    {
      icon: Flag,
      num: "02",
      title: data?.pillar2Title ?? "Our Mission",
      text: data?.pillar2Text ?? "To rescue, build, and transform businesses by providing tailored strategies, expert guidance, and advanced systems that restore balance and unlock sustainable growth.",
    },
    {
      icon: Compass,
      num: "03",
      title: data?.pillar3Title ?? "Our Promise",
      text: data?.pillar3Text ?? "To serve as the ultimate partner for both active companies and new investors — covering every stage from concept to execution, and ensuring that every business reaches its true turning point.",
    },
  ];

  const headingParts = heading.split(/(\S+\.)$/);
  const hasAccentWord = headingParts.length > 1;

  return (
    <SectionWrapper id="profile" alt>
      <div className="mb-8 text-center sm:mb-14">
        <SectionLabel>{sectionLabel}</SectionLabel>
        <SectionHeading>
          {hasAccentWord ? (
            <>
              {headingParts[0]}
              <span className="text-accent">{headingParts[1]}</span>
            </>
          ) : (
            heading
          )}
        </SectionHeading>
      </div>

      {/* Mobile: horizontal scroll-snap carousel */}
      <div className="-mx-4 px-4 md:hidden">
        <div ref={scrollRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-none">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="relative min-w-[80vw] max-w-[85vw] flex-shrink-0 snap-center overflow-hidden rounded-2xl border border-border-light bg-white p-6 sm:min-w-[70vw]"
            >
              <span className="absolute right-4 top-3 font-heading text-5xl text-accent/10">
                {pillar.num}
              </span>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-white">
                <pillar.icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="font-heading text-lg text-text-heading">{pillar.title}</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-text-body">{pillar.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-1.5">
          {pillars.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full ${i === 0 ? "w-6 bg-accent" : "w-1.5 bg-accent/20"}`} />
          ))}
        </div>
      </div>

      {/* Desktop: 3-col grid */}
      <div className="hidden gap-8 md:grid md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
            className="group relative overflow-hidden rounded-2xl border border-border-light bg-white p-8 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/60"
          >
            <div className="absolute left-0 top-0 h-full w-1 bg-accent" aria-hidden />
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-light/80 text-accent">
              <pillar.icon className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h3 className="mt-5 font-heading text-[1.35rem] text-text-heading">{pillar.title}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-body">{pillar.text}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
