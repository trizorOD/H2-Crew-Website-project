// Emails each new submission to the team when SMTP settings are present in .env.
// Without them, submissions are only saved to server/data/submissions.jsonl and logged.
import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, MAIL_FROM, NOTIFY_TO } = process.env;
const transport = SMTP_HOST
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: SMTP_SECURE === 'true',
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    })
  : null;

const LABELS = {
  name: 'Name', company: 'Company', email: 'Email', phone: 'Phone', industry: 'Industry',
  workers: 'Workers needed', message: 'Message', positions: 'Positions', headcount: 'Headcount',
  start: 'Start date', country: 'Preferred country', page: 'Sent from page',
};

export async function notify(entry) {
  const title = entry.kind === 'quote' ? 'New recruitment quote request' : 'New contact request';
  const lines = Object.entries(LABELS)
    .filter(([k]) => entry[k])
    .map(([k, label]) => `${label}: ${entry[k]}`);
  const text = `${title}\n\n${lines.join('\n')}\n\nReceived: ${entry.receivedAt}\nID: ${entry.id}`;

  if (!transport) {
    console.log(`[form] ${title} (email not configured)\n${lines.join('\n')}`);
    return;
  }
  await transport.sendMail({
    from: MAIL_FROM || 'H2 Crew website <hello@h2crewagency.com>',
    to: NOTIFY_TO || 'hello@h2crewagency.com',
    replyTo: entry.email || undefined,
    subject: `${title}${entry.company ? ' — ' + entry.company : ''}`,
    text,
  });
}
