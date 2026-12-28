import nodemailer from "nodemailer";

const recipient = "jayminchahun6667@gmail.com";

export async function sendSiteMessage(subject: string, text: string, replyTo: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return false;
  const port = Number(SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  const result = await transport.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: recipient,
    replyTo,
    subject,
    text,
  });
  if (result.accepted.length === 0) throw new Error("SMTP rejected the recipient");
  return true;
}
