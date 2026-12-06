"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const defaultStats = [
  { value: "15+", label: "Years Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "3", label: "Countries Active" },
];

const defaultHighlights = ["FMCG & Cosmetics", "Turnaround Strategy", "Odoo ERP Partner"];

const defaultHeadingLines = ["Driving Excellence", "Through Strategy", "and Trust."];
const defaultSubtitle =
  "Business consultancy with 15+ years of expertise across the MENA region — specializing in FMCG, beauty, cosmetics & agrochemical.";

interface HeroProps {
  data: {
    heading?: string;
    subtitle?: string;
    highlights?: string[];
    stats?: { value: string; label: string }[];
    image?: string;
    ctaText1?: string;
    ctaLink1?: string;
    ctaText2?: string;
    ctaLink2?: string;
  } | null;
}

function renderHeading(lines: string[]) {
  const last = lines[lines.length - 1];
  const words = last.split(" ");
  const accentWord = words.pop()!;
  const lastLinePrefix = words.join(" ");

  return { leadingLines: lines.slice(0, -1), lastLinePrefix, accentWord };
}

export function Hero({ data }: HeroProps) {
  const stats = data?.stats ?? defaultStats;
  const highlights = data?.highlights ?? defaultHighlights;
  const headingLines = data?.heading ? data.heading.split("\n") : defaultHeadingLines;
  const subtitle = data?.subtitle ?? defaultSubtitle;
  const image = data?.image ?? "/pic1.jpeg";
  const ctaText1 = data?.ctaText1 ?? "Our Services";
  const ctaLink1 = data?.ctaLink1 ?? "#services";
  const ctaText2 = data?.ctaText2 ?? "Contact Us";
  const ctaLink2 = data?.ctaLink2 ?? "#contact";

  const { leadingLines, lastLinePrefix, accentWord } = renderHeading(headingLines);

  return (
    <section id="hero" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* ── MOBILE: full-bleed image hero ── */}
      <div className="relative flex min-h-[100svh] flex-col justify-end lg:hidden">
        <Image
          src={image}
          alt="NBS corporate"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-5 pb-8 pt-24 sm:px-8 sm:pb-12"
        >
          <div className="mb-4 flex flex-wrap gap-1.5 sm:gap-2">
            {highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[0.6rem] font-medium text-white/90 backdrop-blur-sm sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[0.7rem]"
              >
                <CheckCircle2 className="h-2.5 w-2.5 text-accent sm:h-3 sm:w-3" />
                {h}
              </span>
            ))}
          </div>

          <h1 className="font-heading text-[2rem] leading-[1.1] text-white sm:text-[2.75rem]">
            {leadingLines.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
            {lastLinePrefix && <>{lastLinePrefix} </>}
            <span className="text-accent">{accentWord}</span>
          </h1>

          <p className="mt-3 max-w-md text-[0.8125rem] leading-relaxed text-white/70 sm:mt-4 sm:text-base">
            {subtitle}
          </p>

          <div className="mt-6 flex gap-3 sm:mt-8">
            <a
              href={ctaLink1}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[0.8125rem] font-semibold text-white transition hover:bg-accent-deep sm:h-12 sm:px-7 sm:text-sm"
            >
              {ctaText1} <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={ctaLink2}
              className="inline-flex h-11 items-center rounded-full border border-white/30 px-5 text-[0.8125rem] font-semibold text-white backdrop-blur-sm transition hover:bg-white/10 sm:h-12 sm:px-7 sm:text-sm"
            >
              {ctaText2}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-0">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex-1 ${i > 0 ? "border-l border-white/15 pl-4 sm:pl-5" : ""}`}
              >
                <p className="font-heading text-xl text-white sm:text-2xl">{s.value}</p>
                <p className="mt-0.5 text-[0.55rem] font-medium text-white/50 sm:text-[0.65rem]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── DESKTOP: split layout ── */}
      <div className="relative hidden min-h-[100svh] items-center bg-bg-secondary lg:flex lg:pb-20 lg:pt-32 xl:pb-24 xl:pt-40">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-40 -top-40 h-[700px] w-[700px] rounded-full bg-accent/[0.04] blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-accent/[0.03] blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex flex-wrap gap-2.5">
              {highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-2 rounded-full bg-accent/[0.07] px-3.5 py-1.5 text-xs font-medium text-accent"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {h}
                </span>
              ))}
            </div>

            <h1 className="font-heading text-[3.25rem] leading-[1.1] text-text-heading xl:text-[3.75rem]">
              {leadingLines.map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
              {lastLinePrefix && <>{lastLinePrefix}{" "}</>}
              <span className="relative text-accent">
                {accentWord}
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M2 8 C50 2, 150 2, 198 8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.3"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-text-body">
              {subtitle}
            </p>

            <div className="mt-10 flex items-center gap-4">
              <a
                href={ctaLink1}
                className="inline-flex h-13 items-center gap-2 rounded-full bg-accent px-8 text-sm font-semibold text-white transition hover:bg-accent-deep hover:shadow-lg hover:shadow-accent/20"
              >
                {ctaText1} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ctaLink2}
                className="inline-flex h-13 items-center rounded-full border-2 border-text-heading px-8 text-sm font-semibold text-text-heading transition hover:bg-text-heading hover:text-white"
              >
                {ctaText2}
              </a>
            </div>

            <div className="mt-12 flex items-center gap-10 border-t border-border-light pt-10">
              {stats.map((s, i) => (
                <div key={s.label} className="flex items-center gap-10">
                  {i > 0 && <div className="h-12 w-px bg-border-light" />}
                  <div>
                    <p className="font-heading text-4xl text-text-heading">{s.value}</p>
                    <p className="mt-0.5 text-xs font-medium text-text-muted">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div
              className="absolute -right-8 -top-8 h-full w-full rounded-[2.5rem] border-2 border-dashed border-accent/15"
              aria-hidden
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src={image}
                alt="Corporate glass building"
                fill
                priority
                className="object-cover"
                sizes="45vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            <div
              className="absolute -left-6 top-1/3 h-5 w-5 rounded-full bg-accent shadow-lg shadow-accent/30"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
