import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';
import {
  buildClientFallbackReceipt,
  buildGmailComposeUrl,
  validateContactPayload,
  type ContactApiResponse,
  type EmailChannelResult,
} from '../utils/contactDelivery';

interface ContactSectionProps {
  profile: PortfolioProfile;
}

interface EmailReceipt {
  email: EmailChannelResult;
  recipientEmail: string;
  gmailUrl: string;
}

function createChallenge() {
  return {
    a: Math.floor(Math.random() * 6) + 2,
    b: Math.floor(Math.random() * 6) + 2,
  };
}

function StatusBadge({ status }: { status: EmailChannelResult['status'] }) {
  if (status === 'sent') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-tertiary whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Sent automatically</span>
      </span>
    );
  }
  if (status === 'needs_config') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-secondary whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Ready to send</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-error whitespace-nowrap">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Use direct link</span>
    </span>
  );
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [spamAnswer, setSpamAnswer] = useState('');
  const [challenge, setChallenge] = useState(() => createChallenge());
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<EmailReceipt | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setReceipt(null);

    const validation = validateContactPayload({
      name,
      email,
      subject,
      message,
      honeypot,
    });

    if (!validation.ok) {
      setErrorMessage(validation.error);
      return;
    }

    const parsedAns = Number.parseInt(spamAnswer, 10);
    if (parsedAns !== challenge.a + challenge.b) {
      setErrorMessage('Incorrect spam check answer. Please try again.');
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);

    const finalizeWithReceipt = (nextReceipt: EmailReceipt) => {
      setReceipt(nextReceipt);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSpamAnswer('');
      setChallenge(createChallenge());
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: validation.data.name,
          email: validation.data.email,
          subject: validation.data.subject,
          message: validation.data.message,
          honeypot,
        }),
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        finalizeWithReceipt(buildClientFallbackReceipt(profile.email, validation.data));
        return;
      }

      const payload = (await res.json()) as ContactApiResponse;
      if (!res.ok || !payload.ok || !payload.email) {
        setErrorMessage(
          payload.error || 'Could not submit your message right now. Please try again.',
        );
        return;
      }

      const recipientEmail = payload.recipientEmail || profile.email;
      finalizeWithReceipt({
        email: payload.email,
        recipientEmail,
        gmailUrl: payload.gmailUrl || buildGmailComposeUrl(recipientEmail, validation.data),
      });
    } catch {
      finalizeWithReceipt(buildClientFallbackReceipt(profile.email, validation.data));
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-[1200px] mx-auto px-gutter-lg py-14 border-t border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <p className="font-mono text-label-sm text-secondary">08 // GET IN TOUCH</p>
          <h2 className="font-headline text-headline-lg text-on-surface">Contact Me</h2>
          <p className="text-body-md text-on-surface-variant text-pretty">
            Recruiters and hiring managers can reach me directly using this form. Messages are
            validated, spam-checked, and sent directly to my personal email inbox.
          </p>

          <div className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md mt-2">
            <div className="flex items-center gap-gutter-sm">
              <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="font-mono text-body-sm text-on-surface break-all">
                {profile.email}
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span className="font-mono text-body-sm text-on-surface">{profile.phone}</span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <MapPin className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-sm text-on-surface-variant hover:text-tertiary transition-colors underline-offset-4 hover:underline"
              >
                {profile.location}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg bg-surface-container p-gutter-xl border border-outline-variant flex flex-col gap-gutter-md"
          >
            {/* Honeypot spam trap */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="text-label-md text-on-surface">Full Name *</span>
                <input
                  type="text"
                  required
                  placeholder="Jane Recruiter"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md bg-surface-container-lowest border border-outline-variant px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="text-label-md text-on-surface">Email Address *</span>
                <input
                  type="email"
                  required
                  placeholder="jane@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md bg-surface-container-lowest border border-outline-variant px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="text-label-md text-on-surface">Subject *</span>
              <input
                type="text"
                required
                placeholder="Python Full Stack Developer Opportunity"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-md bg-surface-container-lowest border border-outline-variant px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="text-label-md text-on-surface">Message *</span>
              <textarea
                rows={4}
                required
                placeholder="Share role details, interview timeline, or project inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-md bg-surface-container-lowest border border-outline-variant px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="text-label-md text-on-surface">
                Spam Check: What is{' '}
                <span className="font-mono text-secondary">
                  {challenge.a} + {challenge.b}
                </span>
                ? *
              </span>
              <input
                type="number"
                required
                placeholder="Enter sum"
                value={spamAnswer}
                onChange={(e) => setSpamAnswer(e.target.value)}
                className="w-40 rounded-md bg-surface-container-lowest border border-outline-variant px-gutter-md py-2 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-md px-gutter-md py-3 text-body-sm bg-error-container text-on-error-container flex items-center gap-gutter-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            {receipt && (
              <div
                role="status"
                className="rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-on-surface text-body-sm">
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span className="font-headline text-title-md">
                      Email ({receipt.recipientEmail})
                    </span>
                  </div>
                  <StatusBadge status={receipt.email.status} />
                </div>

                <p className="text-on-surface-variant text-body-sm">{receipt.email.detail}</p>

                {receipt.email.status !== 'sent' && (
                  <div className="flex flex-wrap items-center gap-gutter-sm pt-2 border-t border-outline-variant">
                    <a
                      href={receipt.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-pill inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-surface-container-highest text-on-surface border border-outline-variant font-label text-label-md hover:border-primary hover:text-primary whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="interactive-pill inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Submit Message'}</span>
              </button>
              <span className="font-mono text-label-sm text-outline">
                Protected • No keys exposed
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
