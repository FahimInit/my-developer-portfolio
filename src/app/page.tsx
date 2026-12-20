import { PortfolioShell } from '@/components/layout/PortfolioShell';
import { ContactSection } from '@/features/portfolio/ContactSection';
import { FreelanceStrip } from '@/features/portfolio/FreelanceStrip';
import { HeroSection } from '@/features/portfolio/HeroSection';
import { ProcessAboutSection } from '@/features/portfolio/ProcessAboutSection';
import { HowIWorkSection, ServicesSection } from '@/features/portfolio/ServicesSection';
import { WorkSection } from '@/features/portfolio/WorkSection';
import { env } from '@/lib/env';

export default function HomePage() {
  const classicView = (
    <>
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <HowIWorkSection />
      <ProcessAboutSection
        contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
        githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      />
      <FreelanceStrip agencyUrl={env.NEXT_PUBLIC_AGENCY_URL} />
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
