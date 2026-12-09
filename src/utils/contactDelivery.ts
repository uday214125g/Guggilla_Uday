export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ValidatedContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ValidatedContactSubmission }
  | { ok: false; error: string; status: number };

export type EmailDeliveryStatus = 'sent' | 'needs_config' | 'failed';

export interface EmailChannelResult {
  status: EmailDeliveryStatus;
  provider: string | null;
  detail: string;
}

export interface ContactApiResponse {
  ok: boolean;
  error?: string;
  email?: EmailChannelResult;
  recipientEmail?: string;
  gmailUrl?: string;
}

export const DEFAULT_OWNER_EMAIL = 'guggilla.uday143@gmail.com';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid request payload.', status: 400 };
  }

  const record = raw as Record<string, unknown>;
  const honeypot = typeof record.honeypot === 'string' ? record.honeypot.trim() : '';
  if (honeypot.length > 0) {
    return { ok: false, error: 'Spam submission blocked.', status: 400 };
  }

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const subject = typeof record.subject === 'string' ? record.subject.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (!name || !email || !subject || !message) {
    return { ok: false, error: 'Please fill in all required fields.', status: 400 };
  }

  if (name.length > 120) {
    return { ok: false, error: 'Full name must be 120 characters or fewer.', status: 400 };
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.', status: 400 };
  }

  if (subject.length > 200) {
    return { ok: false, error: 'Subject must be 200 characters or fewer.', status: 400 };
  }

  if (message.length > 4000) {
    return { ok: false, error: 'Message must be 4000 characters or fewer.', status: 400 };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

export function buildEmailPlainText(submission: ValidatedContactSubmission): string {
  return [
    'You received a new message from your portfolio contact form.',
    '',
    `From: ${submission.name} <${submission.email}>`,
    `Subject: ${submission.subject}`,
    '',
    'Message:',
    submission.message,
  ].join('\n');
}

export function buildEmailHtml(submission: ValidatedContactSubmission): string {
  const safeName = escapeHtml(submission.name);
  const safeEmail = escapeHtml(submission.email);
  const safeSubject = escapeHtml(submission.subject);
  const safeMessage = escapeHtml(submission.message).replace(/\r?\n/g, '<br />');

  return [
    '<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #151219; color: #E8E0EA; border-radius: 12px;">',
    '<h2 style="margin: 0 0 16px; color: #FFB2B7;">New Portfolio Contact Message</h2>',
    `<p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>`,
    `<p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>`,
    `<p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>`,
    '<div style="padding: 16px; background: #221E26; border-radius: 8px; line-height: 1.6;">',
    safeMessage,
    '</div>',
    '</div>',
  ].join('');
}

export function buildGmailComposeUrl(
  recipientEmail: string,
  submission?: ValidatedContactSubmission,
): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: recipientEmail,
  });
  if (submission) {
    params.set('su', `[Portfolio] ${submission.subject}`);
    params.set('body', buildEmailPlainText(submission));
  }
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildClientFallbackReceipt(
  recipientEmail: string,
  submission: ValidatedContactSubmission,
): {
  email: EmailChannelResult;
  recipientEmail: string;
  gmailUrl: string;
} {
  return {
    email: {
      status: 'needs_config',
      provider: null,
      detail: `Ready to email ${recipientEmail} — use Send via Email below.`,
    },
    recipientEmail,
    gmailUrl: buildGmailComposeUrl(recipientEmail, submission),
  };
}
