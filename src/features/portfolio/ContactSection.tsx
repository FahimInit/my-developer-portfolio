'use client';

import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';

interface ContactSectionProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export function ContactSection({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="cta-beams-box relative overflow-hidden rounded-[24px] border border-[#3b82f6]/35 p-7 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-20 h-[440px] w-[190px] rotate-[24deg] bg-gradient-to-b from-[#3b82f6]/20 via-[#2563eb]/10 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-24 h-[440px] w-[150px] rotate-[24deg] bg-gradient-to-t from-[#60a5fa]/15 via-[#2563eb]/10 to-transparent"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-4">
              <h2 className="text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[1.18] tracking-tight text-white">
                Let&apos;s build something <span className="text-[#60a5fa]">solid</span>.
              </h2>

              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Hiring a full-stack developer, or need a website, store or dashboard built? Email me
                with a short brief or role details and I&apos;ll get back to you.
              </p>

              <p className="inline-flex items-center gap-2 text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" />
                <span>Based in Dhaka, Bangladesh · Available for remote roles and client projects</span>
              </p>
            </div>

            {/* TODO(fahim): add a WhatsApp link or short contact form here once a number or a
                live form backend (e.g. FORMSPREE_ENDPOINT) is provided. No dead form until then. */}
            <div className="flex w-full flex-col gap-3 sm:w-auto">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                    'Hello from your portfolio'
                  )}`}
                  className="btn-blue-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email {contactEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-glass-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink-primary"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ade80]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#60a5fa]" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink-muted hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#60a5fa]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink-muted hover:text-white"
                >
                  <Github className="h-3.5 w-3.5 text-[#60a5fa]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
