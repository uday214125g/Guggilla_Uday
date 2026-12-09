import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClientFallbackReceipt,
  buildEmailHtml,
  buildEmailPlainText,
  buildGmailComposeUrl,
  escapeHtml,
  validateContactPayload,
} from './contactDelivery';

test('validateContactPayload rejects empty fields and invalid emails', () => {
  const missing = validateContactPayload({
    name: 'Jane',
    email: '',
    subject: 'Role',
    message: 'Hello',
  });
  assert.equal(missing.ok, false);

  const badEmail = validateContactPayload({
    name: 'Jane',
    email: 'not-an-email',
    subject: 'Role',
    message: 'Hello',
  });
  assert.equal(badEmail.ok, false);
});

test('validateContactPayload blocks honeypot submissions', () => {
  const blocked = validateContactPayload({
    name: 'Bot',
    email: 'bot@example.com',
    subject: 'Spam',
    message: 'Buy now',
    honeypot: 'http://spam.example',
  });
  assert.equal(blocked.ok, false);
});

test('validateContactPayload trims and accepts valid payloads', () => {
  const result = validateContactPayload({
    name: '  Jane Recruiter  ',
    email: '  jane@company.com ',
    subject: ' Python Role ',
    message: ' We would love to interview you. ',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, 'Jane Recruiter');
    assert.equal(result.data.email, 'jane@company.com');
    assert.equal(result.data.subject, 'Python Role');
    assert.equal(result.data.message, 'We would love to interview you.');
  }
});

test('buildEmailHtml escapes HTML injection payloads safely', () => {
  const html = buildEmailHtml({
    name: '<script>alert(1)</script>',
    email: 'jane@company.com',
    subject: 'Hello "World"',
    message: 'Line 1\n<b>Line 2</b>',
  });
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(html.includes('&lt;b&gt;Line 2&lt;/b&gt;'));
  assert.ok(html.includes('<br />'));
});

test('buildGmailComposeUrl and buildEmailPlainText format Gmail links cleanly', () => {
  const submission = {
    name: 'Jane Recruiter',
    email: 'jane@company.com',
    subject: 'Interview',
    message: 'Let us connect tomorrow.',
  };

  assert.ok(buildEmailPlainText(submission).includes('Subject: Interview'));
  const gmailUrl = buildGmailComposeUrl('guggilla.uday143@gmail.com', submission);
  const parsed = new URL(gmailUrl);
  assert.equal(parsed.origin, 'https://mail.google.com');
  assert.equal(parsed.searchParams.get('view'), 'cm');
  assert.equal(parsed.searchParams.get('fs'), '1');
  assert.equal(parsed.searchParams.get('to'), 'guggilla.uday143@gmail.com');
  assert.equal(parsed.searchParams.get('su'), '[Portfolio] Interview');
  assert.ok(parsed.searchParams.get('body')?.includes('Jane Recruiter'));
  assert.equal(escapeHtml('A & B'), 'A &amp; B');

  const fallback = buildClientFallbackReceipt('guggilla.uday143@gmail.com', submission);
  assert.equal(fallback.email.status, 'needs_config');
  assert.equal(fallback.recipientEmail, 'guggilla.uday143@gmail.com');
  assert.ok(fallback.gmailUrl.startsWith('https://mail.google.com/mail/?'));
});
