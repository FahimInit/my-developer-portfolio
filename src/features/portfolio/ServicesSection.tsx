import { ArrowRight, LayoutDashboard, ShoppingBag, Wrench } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/portfolio-catalog';

const SERVICES = [
  {
    icon: Wrench,
    title: 'Business & trades websites',
    text: 'Fast, mobile-first sites with clear calls to action that turn local searches into enquiries.',
  },
  {
    icon: ShoppingBag,
    title: 'Product catalogues & e-commerce',
    text: 'Catalogue and store sites with bulk CSV product import, so large ranges stay easy to update.',
  },
  {
    icon: LayoutDashboard,
    title: 'SaaS dashboards & internal tools',
    text: 'Role-based dashboards and admin tools built on Next.js, TypeScript and a typed backend API.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[2.25rem]">
            Freelance Services
          </h2>
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Need something built? These are the projects I take on for clients.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="card-hover-lift flex flex-col rounded-2xl border border-white/[0.08] bg-[#0a0f1c] p-7"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#3b82f6]/30 bg-[#0e1b3d]"
                >
                  <Icon className="h-5 w-5 text-[#60a5fa]" />
                </span>
                <h3 className="text-lg font-semibold text-ink-primary">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {service.text}
                </p>
                <a
                  href="#contact"
                  className="group/link mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#60a5fa] transition-colors hover:text-white"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function HowIWorkSection() {
  return (
    <section id="process" className="scroll-mt-24 pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0a0f1c] p-7 sm:p-10">
          <h2 className="mb-8 text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-[1.75rem]">
            How I Work
          </h2>
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col">
                <span className="mb-3 font-mono text-xs font-semibold text-[#60a5fa]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-semibold text-ink-primary">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
