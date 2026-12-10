'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Github, Linkedin, Mail } from 'lucide-react';
import {
  CircularSeal,
  EyebrowPill,
  WeblanceButton,
} from '@/features/weblance/WeblancePrimitives';

interface WeblanceContactProps {
  contactEmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export function WeblanceContact({
  contactEmail,
  linkedinUrl,
  githubUrl,
}: WeblanceContactProps) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [contact, setContact] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (business.trim().length < 2) {
      setError('Please enter your business name or trade.');
      return;
    }
    if (contact.trim().length < 5) {
      setError('Please enter an email address or phone number.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please add a brief note (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          business: business.trim(),
          contact: contact.trim(),
          websiteUrl: websiteUrl.trim() || undefined,
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        summaryText?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error ?? 'Could not send right now. Please email directly.');
        return;
      }

      setSubmittedSummary(
        data.summaryText ??
          `Name: ${name}\nBusiness: ${business}\nContact: ${contact}\n\n${message}`
      );
    } catch {
      setError('Network error reaching server. Please email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-3 py-6 sm:px-5"
    >
      <div className="bg-section-dark rounded-[28px] border border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Headline, Direct Email & Seal */}
          <div className="space-y-6 lg:col-span-5">
            <EyebrowPill label="Contact Us Today!" />

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Let&apos;s turn local searches into booked jobs
            </h2>

            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Ask for a free 5-minute website check or fixed quote. Direct email replies
              within 1 business day — zero pushy sales calls.
            </p>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                'Free website check'
              )}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#161616] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#FB3602]"
            >
              <Mail className="h-4 w-4 text-[#FB3602]" />
              <span className="break-all">{contactEmail}</span>
            </a>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                  <Clock className="h-4 w-4 text-[#FB3602]" />
                  <span>Support response within 1 business day</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#1d1d1d] text-white transition-colors hover:border-[#FB3602] hover:bg-[#FB3602]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#1d1d1d] text-white transition-colors hover:border-[#FB3602] hover:bg-[#FB3602]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <CircularSeal className="h-24 w-24" />
            </div>
          </div>

          {/* Right: Weblance #161616 Elevated Form Card */}
          <div className="rounded-2xl border border-white/10 bg-[#161616] p-6 sm:p-8 lg:col-span-7">
            {submittedSummary ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#FB3602]">
                  <CheckCircle2 className="h-6 w-6" />
                  <h3 className="text-xl font-bold text-white">
                    Enquiry formatted cleanly
                  </h3>
                </div>
                <p className="text-sm text-ink-muted">
                  Review your notes below and send directly in your email app (TODO:
                  automated inbox webhook pending).
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#0F0F0F] p-4 font-mono text-xs text-white/90">
                  {submittedSummary}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                      `Website check — ${business || name}`
                    )}&body=${encodeURIComponent(submittedSummary)}`}
                    className="inline-flex items-center gap-2 rounded-[14px] bg-[#FB3602] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e02f00]"
                  >
                    <Mail className="h-4 w-4" />
                    Send in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedSummary(null);
                      setMessage('');
                    }}
                    className="rounded-[14px] border border-white/15 bg-[#1d1d1d] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-white/30"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="border-b border-white/10 pb-4">
                  <h3 className="text-xl font-bold text-white">Get a Free Website Check</h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    Tell me your trade and current URL — I’ll send back practical notes and a
                    fixed quote.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="w-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="w-name"
                        type="text"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name *"
                        className="w-full rounded-xl border border-transparent bg-[#242424] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#FB3602] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="w-business" className="sr-only">
                        Business and Trade
                      </label>
                      <input
                        id="w-business"
                        type="text"
                        required
                        maxLength={120}
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="Business & Trade *"
                        className="w-full rounded-xl border border-transparent bg-[#242424] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#FB3602] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="w-reply" className="sr-only">
                        Email or Mobile Number
                      </label>
                      <input
                        id="w-reply"
                        type="text"
                        required
                        maxLength={120}
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="Email or Mobile *"
                        className="w-full rounded-xl border border-transparent bg-[#242424] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#FB3602] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="w-url" className="sr-only">
                        Current Website URL
                      </label>
                      <input
                        id="w-url"
                        type="text"
                        maxLength={200}
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="Current Website (Optional)"
                        className="w-full rounded-xl border border-transparent bg-[#242424] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#FB3602] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="w-msg" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="w-msg"
                      rows={4}
                      required
                      maxLength={800}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="New tradie website, quote form upgrade, custom app, or speed fix..."
                      className="w-full rounded-xl border border-transparent bg-[#242424] px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-[#FB3602] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-[#ff6b6b]">
                      {error}
                    </p>
                  )}

                  <WeblanceButton type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Submit Message'}
                  </WeblanceButton>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
