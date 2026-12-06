"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import {
  DEFAULT_SECTION_VISIBILITY,
  NAV_HREF_TO_SECTION,
  type SectionVisibility,
} from "@/lib/sectionVisibility";
import { DEFAULT_NAVBAR_PHONE, phoneToTelHref } from "@/lib/phone";

const LOGO_SRC = encodeURI("/NBS Logo _Colored.png");

/** Light backdrop on mobile over dark hero so the colored logo stays readable */
function logoLinkClass(scrolled: boolean) {
  return [
    "relative z-[60] shrink-0 rounded-xl transition-all duration-300",
    !scrolled &&
      "max-lg:bg-white/95 max-lg:px-2.5 max-lg:py-1.5 max-lg:shadow-md max-lg:ring-1 max-lg:ring-white/80 max-lg:backdrop-blur-sm",
  ]
    .filter(Boolean)
    .join(" ");
}

function menuButtonClass(scrolled: boolean, mobileOpen: boolean) {
  return [
    "relative z-[60] flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 lg:hidden",
    scrolled || mobileOpen
      ? "bg-bg-secondary text-text-heading"
      : "max-lg:bg-white/95 max-lg:text-text-heading max-lg:shadow-md max-lg:ring-1 max-lg:ring-white/80",
  ].join(" ");
}

const NAV_LINKS = [
  { label: "Profile", href: "#profile" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Expertise", href: "#expertise" },
  { label: "Industries", href: "#industries" },
  { label: "Why NBS", href: "#whynbs" },
  { label: "Contact", href: "#contact" },
] as const;

interface NavbarProps {
  visibility?: SectionVisibility;
  phone?: string;
}

export function Navbar({
  visibility = DEFAULT_SECTION_VISIBILITY,
  phone = DEFAULT_NAVBAR_PHONE,
}: NavbarProps) {
  const phoneHref = phoneToTelHref(phone);
  const showContact = visibility.contact !== false;

  const visibleNavLinks = NAV_LINKS.filter((link) => {
    const key = NAV_HREF_TO_SECTION[link.href];
    return key ? visibility[key] !== false : true;
  });
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const scrollYRef = useRef(0);
  const active = useActiveSection();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    scrollYRef.current = window.scrollY;
    const y = scrollYRef.current;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${y}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      window.scrollTo(0, y);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const navigateTo = (href: string) => {
    closeMobile();
    const id = href.slice(1);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    });
  };

  const mobileMenu =
    mounted &&
    mobileOpen &&
    createPortal(
      <div
        className="fixed inset-0 z-[200] flex flex-col bg-white lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        id="mobile-nav-drawer"
      >
        {/* Header */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-border-light px-5 sm:h-24">
          <Link href="/" onClick={closeMobile} className="shrink-0">
            <Image src={LOGO_SRC} alt="NBS" width={200} height={68} className="h-10 w-auto sm:h-12" />
          </Link>
          <button
            type="button"
            onClick={closeMobile}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-secondary text-text-heading"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav links with numbers */}
        <nav className="flex flex-1 flex-col overflow-y-auto overscroll-contain px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-1">
            {visibleNavLinks.map((link, i) => {
              const sectionId = link.href.slice(1);
              const isActive = active === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 transition ${
                    isActive
                      ? "bg-accent/[0.07] text-accent"
                      : "text-text-heading hover:bg-bg-secondary"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(link.href);
                  }}
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-[0.65rem] font-bold ${
                    isActive ? "bg-accent text-white" : "bg-bg-secondary text-text-muted"
                  }`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.9375rem] font-semibold">{link.label}</span>
                  {isActive && <ArrowRight className="ml-auto h-4 w-4 text-accent" />}
                </a>
              );
            })}
          </div>

          {showContact && (
            <div className="mt-auto pt-6">
              <div className="mb-4 rounded-2xl bg-bg-secondary p-4">
                <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-wider text-text-muted">Get in touch</p>
                <a
                  href={phoneHref}
                  className="flex items-center gap-2 text-sm font-medium text-text-heading"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  {phone}
                </a>
              </div>
              <a
                href="#contact"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-white"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("#contact");
                }}
              >
                Let&apos;s Talk <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </nav>
      </div>,
      document.body
    );

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "border-b border-border-light bg-white/95 shadow-sm backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:h-24 sm:px-6 md:px-8 lg:px-10">
        <Link href="/" className={logoLinkClass(scrolled)}>
          <Image src={LOGO_SRC} alt="NBS" width={200} height={68} priority className="h-10 w-auto sm:h-12 md:h-14" />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {visibleNavLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = active === sectionId;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[0.8125rem] font-medium transition-colors duration-200 ${
                  isActive ? "text-accent" : "text-text-heading hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {showContact && (
          <div className="hidden items-center gap-4 lg:flex">
            <a href={phoneHref} className="flex items-center gap-2 text-sm font-medium text-text-heading">
              <Phone className="h-4 w-4 text-accent" />
              {phone}
            </a>
            <Link
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-deep hover:shadow-lg hover:shadow-accent/20"
            >
              Let&apos;s Talk
            </Link>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className={menuButtonClass(scrolled, mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileMenu}
    </nav>
  );
}
