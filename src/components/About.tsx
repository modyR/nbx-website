"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ArrowRight, X } from "lucide-react";
import { SectionWrapper, SectionLabel, SectionHeading } from "@/components/ui/SectionWrapper";

const DEFAULT_STATS = [
  { value: "100+", label: "Projects Delivered" },
  { value: "3", label: "Countries Active" },
  { value: "15+", label: "Years Experience" },
];

function toEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) {
      const vid = u.hostname.includes("youtu.be")
        ? u.pathname.slice(1)
        : u.searchParams.get("v");
      if (vid) return `https://www.youtube.com/embed/${vid}?autoplay=1`;
    }
    if (u.hostname.includes("vimeo.com")) {
      const match = u.pathname.match(/\/(\d+)/);
      if (match) return `https://player.vimeo.com/video/${match[1]}?autoplay=1`;
    }
  } catch {
    /* not a valid URL */
  }
  return url;
}

interface AboutProps {
  data: {
    sectionLabel?: string;
    heading?: string;
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
    ctaText?: string;
    ctaLink?: string;
    stats?: { value: string; label: string }[];
    image?: string;
    videoUrl?: string;
  } | null;
}

export function About({ data }: AboutProps) {
  const sectionLabel = data?.sectionLabel || "About Us";
  const heading = data?.heading || "NBS — Nexus Business Solutions.";
  const p1 = data?.paragraph1 || "NBS is a business consultancy firm specializing in FMCG, beauty, cosmetics & agrochemical and other fast-growing sectors. We empower active businesses to strengthen and expand, while also guiding investors who may not know how or where to start.";
  const p2 = data?.paragraph2 || 'What sets us apart is our GOAT Union — a diverse group of business experts with over 15 years of experience across management, finance, accounting, marketing, human resources, IT, and business analysis.';
  const p3 = data?.paragraph3 || "We don't just rescue businesses in crisis — we create, nurture, and transform them into market leaders.";
  const ctaText = data?.ctaText || "Explore Our Services";
  const ctaLink = data?.ctaLink || "#services";
  const aboutStats = (data?.stats as { value: string; label: string }[]) || DEFAULT_STATS;
  const image = data?.image || "/pic2.webp";
  const videoUrl = data?.videoUrl ?? "";

  const [videoOpen, setVideoOpen] = useState(false);
  const openVideo = useCallback(() => { if (videoUrl) setVideoOpen(true); }, [videoUrl]);
  const closeVideo = useCallback(() => setVideoOpen(false), []);

  return (
    <SectionWrapper id="about">
      {/* ── MOBILE layout ── */}
      <div className="lg:hidden">
        <div className="mb-6 text-center">
          <SectionLabel>{sectionLabel}</SectionLabel>
          <SectionHeading>
            {heading}
          </SectionHeading>
        </div>

        <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <Image src={image} alt="NBS team" fill className="object-cover" sizes="100vw" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          {videoUrl && (
            <button
              onClick={openVideo}
              className="absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full bg-white/95 py-2 pl-2.5 pr-4 shadow-lg backdrop-blur-sm"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              </span>
              <span className="text-xs font-semibold text-text-heading">Watch Intro</span>
            </button>
          )}
          <div className="absolute bottom-4 right-4 z-10 rounded-xl bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm">
            <p className="font-heading text-2xl leading-none text-accent">15+</p>
            <p className="mt-0.5 text-[0.6rem] font-medium text-text-muted">Years Experience</p>
          </div>
        </div>

        <p className="text-[0.9375rem] leading-relaxed text-text-body">{p1}</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-body">{p2}</p>
        <p className="mt-3 text-[0.9375rem] font-medium leading-relaxed text-text-heading">{p3}</p>

        <a
          href={ctaLink}
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[0.8125rem] font-semibold text-white"
        >
          {ctaText} <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-bg-secondary p-4">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-xl text-text-heading">{stat.value}</p>
              <p className="mt-0.5 text-[0.55rem] font-medium text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── DESKTOP layout ── */}
      <div className="hidden items-center gap-20 lg:grid lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image src={image} alt="NBS team" fill className="object-cover" sizes="50vw" />
          </div>

          {videoUrl && (
            <button
              onClick={openVideo}
              className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-white/95 py-2.5 pl-3 pr-5 shadow-xl backdrop-blur-sm transition hover:bg-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              <span className="text-sm font-semibold text-text-heading">Watch Intro</span>
            </button>
          )}

          <div className="absolute -bottom-5 -right-6 z-10 rounded-2xl border border-border-light bg-white p-6 shadow-xl">
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">Experience</p>
            <p className="mt-1 font-heading text-5xl leading-none text-accent">15+</p>
            <p className="mt-2 max-w-[8rem] text-xs leading-snug text-text-body">
              Years of multi-domain expertise
            </p>
          </div>

          <div className="absolute -left-4 bottom-6 z-10 flex items-center gap-2.5 rounded-full border border-border-light bg-white py-2 pl-2 pr-5 shadow-lg">
            <div className="flex -space-x-2.5">
              {["/pic9.jpg", "/pic6.jpg", "/pic7.jpg"].map((src, i) => (
                <div key={i} className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">
                  <Image src={src} alt="" width={36} height={36} className="h-full w-full object-cover" />
                </div>
              ))}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[0.6rem] font-bold text-white ring-2 ring-white">
                5K+
              </div>
            </div>
            <p className="text-xs font-semibold text-text-heading">Happy clients</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <SectionLabel>{sectionLabel}</SectionLabel>
          <SectionHeading>{heading}</SectionHeading>

          <p className="mt-6 text-lg leading-relaxed text-text-body">{p1}</p>
          <p className="mt-4 text-lg leading-relaxed text-text-body">{p2}</p>
          <p className="mt-4 text-lg font-medium leading-relaxed text-text-heading">{p3}</p>

          <div className="mt-8">
            <a
              href={ctaLink}
              className="inline-flex h-13 items-center gap-2 rounded-full bg-accent px-8 text-sm font-semibold text-white transition hover:bg-accent-deep hover:shadow-lg hover:shadow-accent/20"
            >
              {ctaText} <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border-light pt-8">
            {aboutStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-4xl text-text-heading">{stat.value}</p>
                <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Video Modal ── */}
      <AnimatePresence>
        {videoOpen && videoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={closeVideo}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-[90vw] max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeVideo}
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              <iframe
                src={toEmbedUrl(videoUrl)}
                className="h-full w-full rounded-2xl"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
