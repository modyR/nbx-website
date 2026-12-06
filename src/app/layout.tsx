import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  twitter: { card: "summary_large_image" },
  title: "Nexus Business Solutions — Connecting Business To Success",
  description:
    "NBS is a business consultancy specializing in FMCG, beauty, cosmetics & agrochemical sectors. Official Odoo ERP partner with 15+ years of multi-domain expertise across the MENA region.",
  openGraph: {
    title: "Nexus Business Solutions",
    description: "Connecting Business To Success...",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${dmSerif.variable} max-w-full overflow-x-hidden`}>
      <body className="min-h-screen overflow-x-hidden"><JsonLd />{children}</body>
    </html>
  );
}
