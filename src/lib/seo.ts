// Central SEO helpers: site URL + JSON-LD structured data (SEO / AEO / GEO)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://nexus-nbs.com").replace(/\/$/, "");
export const SITE_NAME = "Nexus Business Solutions";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "NBS",
  url: SITE_URL,
  logo: `${SITE_URL}/NBS%20Logo%20_Colored.png`,
  description:
    "Business consultancy specializing in FMCG, beauty, cosmetics and agrochemical sectors. Official Odoo ERP partner with 15+ years of multi-domain expertise across the MENA region.",
  email: "moh.siblani@nexus-nbs.com",
  areaServed: "MENA",
  knowsAbout: ["Odoo ERP", "Business consulting", "FMCG", "Beauty and cosmetics", "Agrochemicals"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};
