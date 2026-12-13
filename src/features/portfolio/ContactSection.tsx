'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [contact, setContact] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [delivered, setDelivered] = useState(false);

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
        delivered?: boolean;
        error?: string;
        summaryText?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error ?? 'Could not send right now. Please email directly.');
        return;
      }

      setDelivered(Boolean(data.delivered));
      setSubmittedSummary(
        data.summaryText ??
          `Name: ${name}\nBusiness: ${business}\nContact: ${contact}\n\n${message}`
      );
    } catch {
      setError('Could not reach the server. Please email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="cta-beams-box relative overflow-hidden rounded-[24px] border border-[#3b82f6]/35 p-7 sm:p-12 lg:p-14">
          {/* Translucent diagonal architectural beams matching template CTA backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-20 h-[440px] w-[190px] rotate-[24deg] bg-gradient-to-b from-[#3b82f6]/20 via-[#2563eb]/10 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-24 h-[440px] w-[150px] rotate-[24deg] bg-gradient-to-t from-[#60a5fa]/15 via-[#2563eb]/10 to-transparent"
          />

          <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="max-w-[520px] text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[1.18] tracking-tight text-white">
                Your website, built to <span className="text-[#60a5fa]">convert</span>.
              </h2>

              <p className="max-w-[440px] text-sm leading-relaxed text-ink-muted sm:text-base">
                Send your current site, trade, or app idea. I reply within 1 business day with
                clear feedback and a fixed AUD quote — zero pushy sales calls.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                    'Free website check'
                  )}`}
                  className="btn-blue-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Book a Free Website Check</span>
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <Clock className="h-4 w-4 text-[#60a5fa]" />
                <span>Replies within 1 business day ({contactEmail})</span>
              </div>

              <div className="flex items-center gap-5 pt-1 text-xs text-ink-muted">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-[#60a5fa]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 text-[#60a5fa]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.1] bg-[#04060b]/85 p-6 backdrop-blur-md sm:p-7 lg:col-span-7">
              {submittedSummary ? (
                <div className="space-y-4">
                  <div
                    className={`flex items-center gap-2.5 ${
                      delivered ? 'text-[#4ade80]' : 'text-[#60a5fa]'
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="text-lg font-bold text-ink-primary">
                      {delivered ? 'Message sent' : 'Details ready to send'}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-muted">
                    {delivered
                      ? "Thanks — your details were sent straight to my inbox. I'll reply within 1 business day."
                      : 'Click below to send your prepared message in your email app.'}
                  </p>
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-[#0a0f1c] p-4 font-mono text-xs text-ink-primary">
                    {submittedSummary}
                  </pre>
                  <div className="flex flex-wrap gap-3">
                    {delivered ? (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setName('');
                          setBusiness('');
                          setContact('');
                          setWebsiteUrl('');
                          setMessage('');
                          setSubmittedSummary(null);
                          setDelivered(false);
                        }}
                      >
                        Send another message
                      </Button>
                    ) : (
                      <>
                        <a
                          href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                            `Website check — ${business || name}`
                          )}&body=${encodeURIComponent(submittedSummary)}`}
                          className="btn-blue-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Send in Email App</span>
                        </a>
                        <Button
                          variant="secondary"
                          onClick={() => {
                            setSubmittedSummary(null);
                            setDelivered(false);
                            setMessage('');
                          }}
                        >
                          Edit details
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="c-name"
                        className="block text-xs font-medium text-ink-primary"
                      >
                        Your name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Mark Thompson"
                        className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1c] px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="c-business"
                        className="block text-xs font-medium text-ink-primary"
                      >
                        Business &amp; trade
                      </label>
                      <input
                        id="c-business"
                        type="text"
                        required
                        maxLength={120}
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="e.g. Thompson Plumbing, Brisbane"
                        className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1c] px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="c-reply"
                        className="block text-xs font-medium text-ink-primary"
                      >
                        Email or mobile
                      </label>
                      <input
                        id="c-reply"
                        type="text"
                        required
                        maxLength={120}
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="Best email or phone"
                        className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1c] px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="c-url"
                        className="block text-xs font-medium text-ink-primary"
                      >
                        Current website (optional)
                      </label>
                      <input
                        id="c-url"
                        type="text"
                        maxLength={200}
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="e.g. thompsonplumbing.com.au"
                        className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1c] px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-[#3b82f6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="c-message"
                      className="block text-xs font-medium text-ink-primary"
                    >
                      How can I help?
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      maxLength={800}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="New site, quote form upgrade, custom app, or speed fix..."
                      className="w-full rounded-xl border border-white/[0.08] bg-[#0a0f1c] px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-[#3b82f6] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-rose-400">
                      {error}
                    </p>
                  )}

                  <Button type="submit" size="lg" isLoading={isSubmitting}>
                    <Send className="h-4 w-4" />
                    Send message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
