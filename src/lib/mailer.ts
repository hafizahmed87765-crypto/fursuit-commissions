import "server-only";
import nodemailer from "nodemailer";

export type Attachment = { filename: string; content: Buffer; contentType: string };

export function mailConfigured() {
  return Boolean(process.env.OWNER_EMAIL && (process.env.RESEND_API_KEY || (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)));
}

// Cloudflare Workers can't open SMTP connections to hosts on Cloudflare's network (Hostinger's
// SMTP is one), so when RESEND_API_KEY is set mail goes out over Resend's HTTPS API instead.
async function sendWithResend(mail: { from: string; to: string; replyTo: string; subject: string; text: string; html: string; attachments?: Attachment[] }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: mail.from,
      to: mail.to.split(",").map((a) => a.trim()).filter(Boolean),
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      attachments: mail.attachments?.map((a) => ({ filename: a.filename, content: a.content.toString("base64"), content_type: a.contentType })),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

let transport: nodemailer.Transporter | null = null;
function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Renders label/value pairs as a simple table so the studio can scan it. */
export function renderRows(rows: [string, string | undefined][]) {
  const filled = rows.filter(([, v]) => v && v.trim());
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${filled
    .map(([k, v]) => `<tr><th align="left" valign="top" style="background:#D1FADF;color:#21463F">${esc(k)}</th><td style="white-space:pre-wrap">${esc(v!)}</td></tr>`)
    .join("")}</table>`;
  const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { html, text };
}

export async function sendToStudio(opts: { subject: string; replyTo: string; rows: [string, string | undefined][]; attachments?: Attachment[]; to?: string }) {
  const { html, text } = renderRows(opts.rows);
  if (process.env.RESEND_API_KEY) {
    return sendWithResend({ from: (process.env.SMTP_FROM || process.env.SMTP_USER)!, to: (opts.to || process.env.OWNER_EMAIL)!, replyTo: opts.replyTo, subject: opts.subject, text, html, attachments: opts.attachments });
  }
  await getTransport().sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: opts.to || process.env.OWNER_EMAIL,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text,
    html,
    attachments: opts.attachments,
  });
}
