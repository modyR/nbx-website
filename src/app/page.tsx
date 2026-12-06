import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CompanyProfile } from "@/components/CompanyProfile";
import { About } from "@/components/About";
import { ValueProposition } from "@/components/ValueProposition";
import { Services } from "@/components/Services";
import { Expertise } from "@/components/Expertise";
import { Industries } from "@/components/Industries";
import { WhyNBS } from "@/components/WhyNBS";
import { Contact } from "@/components/Contact";
import {
  getHero,
  getCompanyProfile,
  getAbout,
  getValueProposition,
  getServices,
  getExpertise,
  getIndustries,
  getWhyNBS,
  getContactSection,
  getSectionVisibility,
} from "@/lib/data";
import { isSectionVisible } from "@/lib/sectionVisibility";
import { DEFAULT_NAVBAR_PHONE } from "@/lib/phone";

export const revalidate = 3600; // ISR; refreshed instantly by /api/revalidate when the dashboard saves

export default async function Home() {
  const [hero, profile, about, vp, services, expertise, industries, whynbs, contact, visibility] =
    await Promise.all([
      getHero(),
      getCompanyProfile(),
      getAbout(),
      getValueProposition(),
      getServices(),
      getExpertise(),
      getIndustries(),
      getWhyNBS(),
      getContactSection(),
      getSectionVisibility(),
    ]);

  const navbarPhone = contact?.navbarPhone?.trim() || DEFAULT_NAVBAR_PHONE;

  return (
    <>
      <Navbar visibility={visibility} phone={navbarPhone} />
      <main className="min-w-0 overflow-x-hidden">
        {/* eslint-disable @typescript-eslint/no-explicit-any */}
        {isSectionVisible(visibility, "hero") && <Hero data={hero as any} />}
        {isSectionVisible(visibility, "companyProfile") && (
          <CompanyProfile data={profile as any} />
        )}
        {isSectionVisible(visibility, "about") && <About data={about as any} />}
        {isSectionVisible(visibility, "valueProposition") && (
          <ValueProposition data={vp as any} />
        )}
        {isSectionVisible(visibility, "services") && <Services data={services as any} />}
        {isSectionVisible(visibility, "expertise") && <Expertise data={expertise as any} />}
        {isSectionVisible(visibility, "industries") && <Industries data={industries as any} />}
        {isSectionVisible(visibility, "whyNbs") && <WhyNBS data={whynbs as any} />}
        {isSectionVisible(visibility, "contact") && <Contact data={contact as any} />}
      </main>
    </>
  );
}
