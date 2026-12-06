import prisma from "./prisma";
import { mergeVisibility, type SectionVisibility } from "./sectionVisibility";

export async function getHero() {
  return prisma.hero.findFirst({ orderBy: { id: "desc" } });
}

export async function getCompanyProfile() {
  return prisma.companyProfile.findFirst({ orderBy: { id: "desc" } });
}

export async function getAbout() {
  return prisma.about.findFirst({ orderBy: { id: "desc" } });
}

export async function getValueProposition() {
  return prisma.valueProposition.findFirst({ orderBy: { id: "desc" } });
}

export async function getServices() {
  return prisma.services.findFirst({ orderBy: { id: "desc" } });
}

export async function getExpertise() {
  return prisma.expertise.findFirst({ orderBy: { id: "desc" } });
}

export async function getIndustries() {
  return prisma.industries.findFirst({ orderBy: { id: "desc" } });
}

export async function getWhyNBS() {
  return prisma.whyNBS.findFirst({ orderBy: { id: "desc" } });
}

export async function getContactSection() {
  return prisma.contactSection.findFirst({ orderBy: { id: "desc" } });
}

export async function getSectionVisibility(): Promise<SectionVisibility> {
  try {
    const settings = await prisma.siteSettings.findFirst({ orderBy: { id: "desc" } });
    return mergeVisibility(settings?.visibility);
  } catch {
    return mergeVisibility(null);
  }
}
