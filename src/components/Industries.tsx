"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";
import { useAutoScroll } from "@/hooks/useAutoScroll";

const DEFAULT_FMCG = [
  "Sales data analysis by categories, channels, and regions",
  "Inventory, distribution, and stock turnover analysis",
  "Commercial contract reviews and supplier cooperation improvement",
  "Supporting private label creation & building brand identity",
  "Financial profitability and margin analysis by product or group",
  "Leveraging a trusted supplier network for quality products at competitive prices",
];

const DEFAULT_INDUSTRIES = [
  { label: "FMCG & Cosmetics", tag: "Connect", image: "/pic9.jpg" },
  { label: "Agrochemical", tag: "Grow", image: "/pic4.webp" },
  { label: "Retail & Distribution", tag: "Scale", image: "/pic6.jpg" },
  { label: "Logistics", tag: "Support", image: "/pic7.jpg" },
  { label: "Manufacturing", tag: "Empower", image: "/pic8.jpg" },
  { label: "Beauty & Healthcare", tag: "Nurture", image: "/pic11.jpg" },
  { label: "Technology & Digital", tag: "Innovate", image: "/pic3.webp" },
  { label: "Family Businesses", tag: "Sustain", image: "/pic2.webp" },
];

interface IndustriesProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    subtitle?: string;
    spotlightTitle?: string;
    spotlightDesc?: string;
    spotlightImage?: string;
    fmcgServices?: string[];
    items?: any;
  } | null;
}

export function Industries({ data }: IndustriesProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>({ interval: 2500 });

  const fmcgServices = data?.fmcgServices || DEFAULT_FMCG;
  const industries = data?.items || DEFAULT_INDUSTRIES;
  const sectionLabel = data?.sectionLabel || "Proud Projects";
  const rawHeading = data?.heading || "Breaking Boundaries, Building Dreams.";
  const headingWords = rawHeading.trim().split(/\s+/);
  const accentWord = headingWords.pop()!;
  const headingPrefix = headingWords.join(" ");
  const subtitle = data?.subtitle || "We craft tailored solutions that address challenges across vital sectors.";
  const spotlightTitle = data?.spotlightTitle || "FMCG, Beauty &\nCosmetics.";
  const spotlightDesc = data?.spotlightDesc || "Comprehensive analysis and operations with extensive practical experience and a strong supplier network locally and internationally.";
  const spotlightImage = data?.spotlightImage || "/pic5.webp";

  return (
    <SectionWrapper id="industries">
      <div className="mb-8 text-center sm:mb-14">
        <SectionLabel>{sectionLabel}</SectionLabel>
        <SectionHeading>
          {headingPrefix}{headingPrefix ? " " : ""}<span className="text-accent">{accentWord}</span>
        </SectionHeading>
        <p className="mx-auto mt-2 max-w-xl text-[0.8125rem] text-text-body sm:mt-4 sm:text-base">
          {subtitle}
        </p>
      </div>

      {/* FMCG Spotlight */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 overflow-hidden rounded-2xl border border-border-light bg-white shadow-lg shadow-slate-200/40 sm:mb-12 sm:rounded-3xl"
      >
        <div className="grid lg:grid-cols-[0.45fr_0.55fr]">
          <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
            <Image src={spotlightImage} alt="FMCG beauty sector" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>
          <div className="p-5 sm:p-8 lg:flex lg:flex-col lg:justify-center lg:p-12">
            <span className="mb-2 inline-block w-fit rounded-full bg-accent-light/60 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-accent sm:mb-3 sm:px-4 sm:text-xs">
              Sector Expertise
            </span>
            <h3 className="font-heading text-xl text-text-heading whitespace-pre-line sm:text-2xl md:text-3xl">
              {spotlightTitle}
            </h3>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-text-body sm:mt-4 sm:text-sm">
              {spotlightDesc}
            </p>
            <ul className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-2.5">
              {fmcgServices.map((s) => (
                <li key={s} className="flex items-start gap-2 text-[0.75rem] text-text-body sm:gap-3 sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* ── MOBILE: horizontal scroll carousel for industries ── */}
      <div className="-mx-4 px-4 md:hidden">
        <div ref={scrollRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 scrollbar-none">
          {industries.map((item: any, i: number) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              className="group relative aspect-[3/4] min-w-[44vw] max-w-[48vw] flex-shrink-0 snap-center overflow-hidden rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                sizes="45vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="font-heading text-sm text-white">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── DESKTOP: 4-col grid ── */}
      <div className="hidden gap-5 md:grid md:grid-cols-4">
        {industries.map((item: any, i: number) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 * i }}
            className="group relative aspect-[3/4] overflow-hidden rounded-3xl"
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="25vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="font-heading text-xl text-white">{item.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
