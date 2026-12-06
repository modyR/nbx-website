"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Globe, ArrowRight } from "lucide-react";
import { LeadFormModal } from "@/components/LeadFormModal";

const LOGO_SRC = encodeURI("/NBS Logo _Colored.png");
const CONTACT_ICONS = [Mail, Phone, Phone, Globe];

function toWhatsAppUrl(phone: string, href?: string): string | null {
  if (/coming soon/i.test(phone)) return null;
  const raw = href?.startsWith("tel:") ? href.slice(4) : phone;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}`;
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const DEFAULT_CONTACTS = [
  { label: "Email", value: "moh.siblani@nexus-nbs.com", href: "mailto:moh.siblani@nexus-nbs.com" },
  { label: "Lebanon", value: "+961 03 522 664", href: "tel:+96103522664" },
  { label: "Qatar", value: "+974 6683 6848", href: "tel:+97466836848" },
  { label: "Website", value: "www.nexus-nbs.com", href: "https://www.nexus-nbs.com" },
];

const DEFAULT_LOCATIONS = [
  { name: "Lebanon", detail: "Beirut Office", phone: "+961 03 522 664" },
  { name: "Qatar", detail: "Doha Office", phone: "+974 6683 6848" },
  { name: "KSA", detail: "Regional Office", phone: "Coming soon" },
];

interface ContactProps {
  data: {
    ctaHeading?: string;
    ctaText?: string;
    ctaButton?: string;
    contacts?: { label: string; value: string; href: string }[];
    locations?: { name: string; detail: string; phone: string }[];
    footerText?: string;
  } | null;
}

export function Contact({ data }: ContactProps) {
  const [formOpen, setFormOpen] = useState(false);
  const ctaHeading = data?.ctaHeading || "Let's Build the Future Together.";
  const ctaText = data?.ctaText || "Ready to transform your business? Start a conversation and discover how NBS can help you achieve sustainable growth.";
  const ctaButton = data?.ctaButton || "Get Started Now";
  const rawContacts = (data?.contacts as { label: string; value: string; href: string }[]) || DEFAULT_CONTACTS;
  const contacts = rawContacts.map((c, i) => ({ ...c, icon: CONTACT_ICONS[i % CONTACT_ICONS.length] }));
  const locations = (data?.locations as { name: string; detail: string; phone: string }[]) || DEFAULT_LOCATIONS;
  const footerText = data?.footerText || "Business consultancy specializing in FMCG, beauty, cosmetics & agrochemical. Your trusted partner for sustainable growth.";

  return (
    <>
      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-bg-dark px-4 py-14 sm:px-6 sm:py-20 md:px-8 md:py-24">
        <Image src="/pic1.jpeg" alt="" fill className="object-cover opacity-10" sizes="100vw" aria-hidden />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-[1.5rem] leading-tight text-white sm:text-3xl md:text-4xl lg:text-[2.75rem]">
              {ctaHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[0.8125rem] text-white/70 sm:mt-4 sm:text-base">
              {ctaText}
            </p>
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[0.8125rem] font-semibold text-white transition hover:bg-accent-deep hover:shadow-lg hover:shadow-accent/20 sm:mt-8 sm:h-12 sm:px-8 sm:text-sm"
            >
              {ctaButton} <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </motion.div>
        </div>
      </section>

      <LeadFormModal open={formOpen} onClose={() => setFormOpen(false)} />

      <div className="h-8 w-full bg-white sm:h-12 md:h-16" aria-hidden />

      {/* Footer */}
      <footer id="contact" className="min-w-0 bg-bg-dark">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10">
          <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
            {/* Left */}
            <div className="min-w-0">
              <Image src={LOGO_SRC} alt="NBS" width={120} height={40} className="mb-5 h-7 w-auto brightness-0 invert sm:mb-8 sm:h-10" />
              <p className="mb-5 max-w-full break-words text-[0.8125rem] leading-relaxed text-white/60 sm:mb-8 sm:max-w-sm sm:text-sm">
                {footerText}
              </p>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0">
                {locations.map((loc) => {
                  const locWaUrl = toWhatsAppUrl(loc.phone);
                  return (
                  <div key={loc.name} className="min-w-[120px] flex-shrink-0 sm:min-w-0">
                    <h4 className="mb-0.5 text-xs font-bold text-white sm:mb-1 sm:text-sm">{loc.name}</h4>
                    <p className="text-[0.625rem] text-white/50 sm:text-xs">{loc.detail}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[0.625rem] text-white/50 sm:mt-1 sm:text-xs">
                      <span>{loc.phone}</span>
                      {locWaUrl && (
                        <a
                          href={locWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${loc.name}`}
                          className="inline-flex shrink-0 text-[#25D366] transition hover:text-[#20bd5a]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </a>
                      )}
                    </p>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Contact cards */}
            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {contacts.map((c, i) => {
                const waUrl = toWhatsAppUrl(c.value, c.href);
                const isPhone = c.href.startsWith("tel:");
                return (
                  <motion.div
                    key={c.value}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.08 * i }}
                    className="group flex min-w-0 flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 transition-all hover:border-accent/40 hover:bg-white/10 sm:gap-3 sm:rounded-2xl sm:p-5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 transition-colors group-hover:bg-accent sm:h-10 sm:w-10 sm:rounded-xl">
                      <c.icon className="h-3.5 w-3.5 text-accent transition-colors group-hover:text-white sm:h-4 sm:w-4" />
                    </div>
                    <p className="text-[0.5rem] font-semibold uppercase tracking-wider text-white/40 sm:text-[0.65rem]">{c.label}</p>
                    <div className="flex min-w-0 items-center gap-2">
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="break-all text-[0.65rem] font-medium text-white transition hover:text-accent sm:text-sm"
                      >
                        {c.value}
                      </a>
                      {isPhone && waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${c.label}`}
                          className="inline-flex shrink-0 rounded-full bg-[#25D366]/15 p-1.5 text-[#25D366] transition hover:bg-[#25D366]/25"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 sm:flex-row sm:px-6 sm:py-5 md:px-8 lg:px-10">
            <p className="max-w-full break-words text-center text-[0.6rem] text-white/40 sm:text-left sm:text-xs">
              &copy; {new Date().getFullYear()} Nexus Business Solutions. All rights reserved.
            </p>
            <div className="flex shrink-0 items-center gap-1.5 text-[0.6rem] text-white/40 sm:gap-2 sm:text-xs">
              <MapPin className="h-3 w-3 text-accent" />
              Lebanon &middot; Qatar &middot; KSA
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
