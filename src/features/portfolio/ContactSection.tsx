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
      setError('Could not reach the server. Please email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
              Contact
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Get a free 5-minute website check
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Send your current website or trade details. I reply within 1 business day with
              straightforward notes and a fixed quote — zero pushy sales calls.
            </p>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                'Free website check'
              )}`}
              className="inline-flex items-center gap-2.5 rounded-lg border border-line-subtle bg-elevated px-4 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-line-hover"
            >
              <Mail className="h-4 w-4 text-accent-primary" />
              <span className="break-all">{contactEmail}</span>
            </a>

            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <Clock className="h-4 w-4 text-accent-primary" />
              <span>Replies within 1 business day</span>
            </div>

            <div className="flex items-center gap-4 pt-2 text-xs text-ink-muted">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
              >
                <Linkedin className="h-4 w-4 text-accent-primary" />
                <span>LinkedIn</span>
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
              >
                <Github className="h-4 w-4 text-accent-primary" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-line-subtle bg-elevated p-6 sm:p-8 lg:col-span-7">
            {submittedSummary ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-accent-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  <h3 className="text-lg font-bold text-ink-primary">
                    Details formatted cleanly
                  </h3>
                </div>
                <p className="text-sm text-ink-muted">
                  Send your prepared message below in your email app (TODO: automated inbox
                  forwarding pending).
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-line-subtle bg-darker p-4 font-mono text-xs text-ink-primary">
                  {submittedSummary}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                      `Website check — ${business || name}`
                    )}&body=${encodeURIComponent(submittedSummary)}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-5 py-2.5 text-sm font-semibold text-darker transition-colors hover:bg-accent-secondary"
                  >
                    <Mail className="h-4 w-4" />
                    Send in Email App
                  </a>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSubmittedSummary(null);
                      setMessage('');
                    }}
                  >
                    Edit details
                  </Button>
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
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-accent-primary focus:outline-none"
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
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-accent-primary focus:outline-none"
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
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-accent-primary focus:outline-none"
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
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-accent-primary focus:outline-none"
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
                    className="w-full rounded-lg border border-line-subtle bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-white/35 focus:border-accent-primary focus:outline-none"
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
    </section>
  );
}
