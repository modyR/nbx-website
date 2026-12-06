"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  alt?: boolean;
  /** Full-bleed cover image behind content (e.g. `/pic3.webp`) */
  backgroundImage?: string;
  /** Tailwind classes for the overlay on top of `backgroundImage`. Pass `null` or `""` to show the photo with no wash. */
  backgroundOverlayClassName?: string | null;
}

export function SectionWrapper({
  id,
  children,
  className = "",
  alt = false,
  backgroundImage,
  backgroundOverlayClassName = "bg-bg-primary/85",
}: SectionWrapperProps) {
  const bgSrc = backgroundImage?.trim();
  const overlayRaw =
    backgroundOverlayClassName === undefined ? "bg-bg-primary/85" : backgroundOverlayClassName;
  const overlayClass = typeof overlayRaw === "string" ? overlayRaw.trim() : "";
  const showOverlay = Boolean(bgSrc && overlayClass.length > 0);

  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden px-4 py-16 sm:px-6 sm:py-24 md:px-8 lg:px-10 lg:py-32 ${
        bgSrc ? "" : alt ? "bg-bg-secondary" : "bg-bg-primary"
      } ${className}`}
    >
      {bgSrc ? (
        <>
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <Image
              src={bgSrc}
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          {showOverlay ? (
            <div
              className={`pointer-events-none absolute inset-0 z-[1] ${overlayClass}`}
              aria-hidden
            />
          ) : null}
        </>
      ) : null}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full min-w-0 max-w-7xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`mb-3 inline-block rounded-full border border-accent/20 bg-accent-light/50 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-accent sm:mb-4 sm:px-5 sm:text-xs ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-heading text-[1.65rem] leading-[1.2] text-text-heading sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.15] ${className}`}
    >
      {children}
    </h2>
  );
}
