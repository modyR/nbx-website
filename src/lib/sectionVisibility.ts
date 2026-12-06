/** Keys for homepage sections — keep in sync with dashboard `sectionVisibility.js` */
export const DEFAULT_SECTION_VISIBILITY = {
  hero: true,
  companyProfile: true,
  about: true,
  valueProposition: true,
  services: true,
  expertise: true,
  industries: true,
  whyNbs: true,
  contact: true,
} as const;

export type SectionKey = keyof typeof DEFAULT_SECTION_VISIBILITY;
export type SectionVisibility = Record<SectionKey, boolean>;

export const SECTION_LABELS: Record<SectionKey, string> = {
  hero: "Hero",
  companyProfile: "Company Profile",
  about: "About Us",
  valueProposition: "Value Proposition",
  services: "Our Core Services",
  expertise: "Expertise & Tools",
  industries: "Industries",
  whyNbs: "Why NBS",
  contact: "Contact & Footer (CTA + footer)",
};

/** Map navbar hash links to visibility keys */
export const NAV_HREF_TO_SECTION: Record<string, SectionKey> = {
  "#profile": "companyProfile",
  "#about": "about",
  "#services": "services",
  "#expertise": "expertise",
  "#industries": "industries",
  "#whynbs": "whyNbs",
  "#contact": "contact",
};

export function mergeVisibility(raw: unknown): SectionVisibility {
  const merged: SectionVisibility = { ...DEFAULT_SECTION_VISIBILITY };
  if (!raw || typeof raw !== "object") return merged;

  for (const key of Object.keys(DEFAULT_SECTION_VISIBILITY) as SectionKey[]) {
    const value = (raw as Record<string, unknown>)[key];
    if (typeof value === "boolean") merged[key] = value;
  }
  return merged;
}

export function isSectionVisible(
  visibility: SectionVisibility,
  key: SectionKey
): boolean {
  return visibility[key] !== false;
}
