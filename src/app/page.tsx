import { PortfolioShell } from '@/components/layout/PortfolioShell';
import { Hero } from '@/features/hero/Hero';
import { AboutSection } from '@/features/tradies/AboutSection';
import { ContactSection } from '@/features/tradies/ContactSection';
import { DemoCaseStudy } from '@/features/tradies/DemoCaseStudy';
import { HowItWorks } from '@/features/tradies/HowItWorks';
import { ServicesPricing } from '@/features/tradies/ServicesPricing';
import { WhatYouGet } from '@/features/tradies/WhatYouGet';
import { env } from '@/lib/env';

export default function HomePage() {
  const classicView = (
    <>
      <Hero />
      <DemoCaseStudy />
      <WhatYouGet />
      <ServicesPricing />
      <HowItWorks />
      <AboutSection />
      <ContactSection contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL} />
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
