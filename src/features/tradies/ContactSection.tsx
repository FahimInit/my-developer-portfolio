'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ContactSectionProps {
  contactEmail: string;
}

export function ContactSection({ contactEmail }: ContactSectionProps) {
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
        setError(data.error ?? 'Could not send right now. Please email me directly.');
        return;
      }

      setSubmittedSummary(
        data.summaryText ??
          `Name: ${name}\nBusiness: ${business}\nContact: ${contact}\n\n${message}`
      );
    } catch {
      setError('Could not reach the server. Please use the email button on the left.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get a free 5-minute website check"
          description="Send through your current site or tell me what trade and suburbs you cover. I’ll reply with practical notes and a fixed quote."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="flex flex-col justify-between bg-elevated p-6 lg:col-span-5">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-ink-primary">
                Prefer to email directly?
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                No pushy sales calls. Send your website link or trade details by email and I’ll
                get back to you cleanly.
              </p>

              <a
                href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                  'Free website check'
                )}`}
                className="inline-flex items-center gap-2 rounded-xl border border-line-subtle bg-canvas px-4 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-line-hover"
              >
                <Mail className="h-4 w-4 text-accent-primary" />
                <span className="break-all">{contactEmail}</span>
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 border-t border-line-subtle pt-4 text-xs font-medium text-ink-muted">
              <Clock className="h-4 w-4 shrink-0 text-accent-primary" />
              Replies within 1 business day
            </div>
          </Card>

          <Card className="p-6 lg:col-span-7">
            {submittedSummary ? (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-2.5 text-accent-primary">
                  <CheckCircle2 className="h-6 w-6" />
                  <h3 className="text-lg font-bold text-ink-primary">
                    Details prepared — one quick step
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted">
                  Your details have been formatted below. Click the button to open this
                  straight in your email app (TODO: automated inbox delivery pending).
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-line-subtle bg-elevated p-4 font-mono text-xs text-ink-primary">
                  {submittedSummary}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                      `Website check — ${business || name}`
                    )}&body=${encodeURIComponent(submittedSummary)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-secondary"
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
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-ink-primary"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mark Thompson"
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3 py-2 text-sm text-ink-primary placeholder:text-slate-400 focus:border-accent-primary focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-business"
                      className="block text-sm font-medium text-ink-primary"
                    >
                      Business &amp; trade
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      required
                      maxLength={120}
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="e.g. Thompson Plumbing, Brisbane"
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3 py-2 text-sm text-ink-primary placeholder:text-slate-400 focus:border-accent-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-reply"
                      className="block text-sm font-medium text-ink-primary"
                    >
                      Email or mobile
                    </label>
                    <input
                      id="contact-reply"
                      type="text"
                      required
                      maxLength={120}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Best email or phone number"
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3 py-2 text-sm text-ink-primary placeholder:text-slate-400 focus:border-accent-primary focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-website"
                      className="block text-sm font-medium text-ink-primary"
                    >
                      Current website (optional)
                    </label>
                    <input
                      id="contact-website"
                      type="text"
                      maxLength={200}
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="e.g. thompsonplumbing.com.au"
                      className="w-full rounded-lg border border-line-subtle bg-canvas px-3 py-2 text-sm text-ink-primary placeholder:text-slate-400 focus:border-accent-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-ink-primary"
                  >
                    How can I help?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    maxLength={800}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="New site, quote form upgrade, mobile speed fix, or free check..."
                    className="w-full rounded-lg border border-line-subtle bg-canvas px-3 py-2 text-sm text-ink-primary placeholder:text-slate-400 focus:border-accent-primary focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-rose-600">
                    {error}
                  </p>
                )}

                <Button type="submit" size="lg" isLoading={isSubmitting}>
                  <Send className="h-4 w-4" />
                  Send message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
