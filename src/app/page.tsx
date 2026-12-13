import { PortfolioShell } from '@/components/layout/PortfolioShell';
import { BenefitsSection } from '@/features/portfolio/BenefitsSection';
import { ContactSection } from '@/features/portfolio/ContactSection';
import { FaqSection } from '@/features/portfolio/FaqSection';
import { HeroSection } from '@/features/portfolio/HeroSection';
import { PricingSection } from '@/features/portfolio/PricingSection';
import { ProcessAboutSection } from '@/features/portfolio/ProcessAboutSection';
import { WorkSection } from '@/features/portfolio/WorkSection';
import { env } from '@/lib/env';

export default function HomePage() {
  const classicView = (
    <>
      <HeroSection />
      <WorkSection />
      <PricingSection />
      <ProcessAboutSection
        contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
        githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      />
      <BenefitsSection />
      <FaqSection />
      <ContactSection
        contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
        githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      />
    </>
  );

  return (
    <PortfolioShell
      contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
      linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
      githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      classicView={classicView}
    />
  );
}
