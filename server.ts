import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import {
  buildEmailHtml,
  buildEmailPlainText,
  buildGmailComposeUrl,
  DEFAULT_OWNER_EMAIL,
  validateContactPayload,
  type ContactApiResponse,
  type EmailChannelResult,
  type ValidatedContactSubmission,
} from './src/utils/contactDelivery.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

const requestLogByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLogByIp.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLogByIp.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLogByIp.set(ip, timestamps);
  return false;
}

async function deliverEmail(
  submission: ValidatedContactSubmission,
  recipientEmail: string,
): Promise<EmailChannelResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipientEmail],
          reply_to: submission.email,
          subject: `[Portfolio] ${submission.subject}`,
          text: buildEmailPlainText(submission),
          html: buildEmailHtml(submission),
        }),
      });
      if (!res.ok) {
        return {
          status: 'failed',
          provider: 'resend',
          detail: 'Email provider rejected the request. Use the direct email link below.',
        };
      }
      return {
        status: 'sent',
        provider: 'resend',
        detail: `Automatically emailed to ${recipientEmail}.`,
      };
    } catch {
      return {
        status: 'failed',
        provider: 'resend',
        detail: 'Could not reach email service. Use the direct email link below.',
      };
    }
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    try {
      const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
      const smtpPort = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || smtpUser,
        to: recipientEmail,
        replyTo: `${submission.name} <${submission.email}>`,
        subject: `[Portfolio] ${submission.subject}`,
        text: buildEmailPlainText(submission),
        html: buildEmailHtml(submission),
      });

      return {
        status: 'sent',
        provider: 'smtp',
        detail: `Automatically emailed to ${recipientEmail}.`,
      };
    } catch {
      return {
        status: 'failed',
        provider: 'smtp',
        detail: 'SMTP delivery failed. Check SMTP credentials or use the direct email link below.',
      };
    }
  }

  return {
    status: 'needs_config',
    provider: null,
    detail: `Ready to email ${recipientEmail} — use Send via Email below.`,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      const payload: ContactApiResponse = {
        ok: false,
        error: 'Too many messages sent recently. Please try again in a few minutes.',
      };
      res.status(429).json(payload);
      return;
    }

    const validation = validateContactPayload(req.body);
    if (!validation.ok) {
      const payload: ContactApiResponse = {
        ok: false,
        error: validation.error,
      };
      res.status(validation.status).json(payload);
      return;
    }

    const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_OWNER_EMAIL;
    const emailResult = await deliverEmail(validation.data, recipientEmail);

    const responsePayload: ContactApiResponse = {
      ok: true,
      email: emailResult,
      recipientEmail,
      gmailUrl: buildGmailComposeUrl(recipientEmail, validation.data),
    };

    res.status(200).json(responsePayload);
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
