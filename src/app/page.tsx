import { PortfolioShell } from '@/components/layout/PortfolioShell';
import { WeblanceAbout } from '@/features/weblance/WeblanceAbout';
import { WeblanceContact } from '@/features/weblance/WeblanceContact';
import { WeblanceFaq } from '@/features/weblance/WeblanceFaq';
import { WeblanceHero } from '@/features/weblance/WeblanceHero';
import { WeblancePricing } from '@/features/weblance/WeblancePricing';
import { WeblanceProcessTabs } from '@/features/weblance/WeblanceProcessTabs';
import { WeblanceToolkit } from '@/features/weblance/WeblanceToolkit';
import { WeblanceWork } from '@/features/weblance/WeblanceWork';
import { env } from '@/lib/env';

export default function HomePage() {
  const classicView = (
    <>
      <WeblanceHero
        contactEmail={env.NEXT_PUBLIC_CONTACT_EMAIL}
        linkedinUrl={env.NEXT_PUBLIC_LINKEDIN_URL}
        githubUrl={env.NEXT_PUBLIC_GITHUB_URL}
      />
      <WeblanceAbout />
      <WeblanceWork />
      <WeblanceToolkit />
      <WeblancePricing />
      <WeblanceProcessTabs />
      <WeblanceFaq />
      <WeblanceContact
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
