import { Resend } from "resend";
import { brand } from "@/lib/brand";
import { emailIsConfigured } from "@/lib/email-config";
import { inquiryTypeLabels, type InquiryInput } from "@/lib/inquiry";

export { emailIsConfigured };

type StoredInquiry = InquiryInput & {
  id: string;
  createdAt: Date;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function resendApiKey() {
  const value = process.env.RESEND_API_KEY?.trim() ?? "";
  if (!emailIsConfigured(value)) {
    throw new Error("RESEND_API_KEY is not set");
  }
  return value;
}

function senderAddress() {
  const from = process.env.RESEND_FROM_EMAIL?.trim() ?? "";
  const address = from.match(/<([^>]+)>/)?.[1] ?? from;
  const domain = address.split("@")[1]?.toLowerCase() ?? "";
  const needsTestSender =
    domain.length === 0 ||
    domain === "your-domain.com" ||
    domain === "gmail.com" ||
    domain === "googlemail.com";
  if (needsTestSender) return `${brand.name} <onboarding@resend.dev>`;
  return from;
}

function studioInbox(visitorEmail: string) {
  const owner = process.env.OWNER_EMAIL?.trim() ?? "";
  if (!owner || owner.includes("your-domain.com")) return visitorEmail;
  return owner;
}

function formatWhen(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date);
}

function ownerHtml(inquiry: StoredInquiry) {
  const name = escapeHtml(inquiry.name);
  const email = escapeHtml(inquiry.email);
  const message = escapeHtml(inquiry.message).replaceAll("\n", "<br />");
  const type = escapeHtml(inquiryTypeLabels[inquiry.type]);
  const when = escapeHtml(`${formatWhen(inquiry.createdAt)} UTC`);

  return `<!doctype html>
<html>
  <body style="margin:0;background:#f6f4f0;color:#1c1b19;font-family:Georgia,serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e4e0d8;">
            <tr>
              <td style="padding:28px 32px 8px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">
                ${escapeHtml(brand.name)} · New inquiry
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 24px;font-size:28px;line-height:1.2;">
                ${name}
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 24px;font-family:Arial,sans-serif;font-size:14px;line-height:1.7;color:#55524c;">
                <strong style="color:#1c1b19;">Type</strong> · ${type}<br />
                <strong style="color:#1c1b19;">Email</strong> · <a href="mailto:${email}" style="color:#1c1b19;">${email}</a><br />
                <strong style="color:#1c1b19;">Received</strong> · ${when}<br />
                <strong style="color:#1c1b19;">Reference</strong> · ${escapeHtml(inquiry.id)}
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 32px;font-size:16px;line-height:1.7;">
                ${message}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function confirmationHtml(inquiry: StoredInquiry) {
  const name = escapeHtml(inquiry.name);
  return `<!doctype html>
<html>
  <body style="margin:0;background:#f6f4f0;color:#1c1b19;font-family:Georgia,serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e4e0d8;">
            <tr>
              <td style="padding:28px 32px 8px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;">
                ${escapeHtml(brand.name)}
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 16px;font-size:28px;line-height:1.2;">
                Message received
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px 32px;font-family:Arial,sans-serif;font-size:15px;line-height:1.7;color:#55524c;">
                Dear ${name},<br /><br />
                Thank you. We read every inquiry and reply within a few days when a work or space is available to discuss.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendEmail(input: {
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const resend = new Resend(resendApiKey());
  const result = await resend.emails.send({
    from: input.from,
    to: input.to,
    subject: input.subject,
    html: input.html,
    replyTo: input.replyTo,
  });

  if (result.error) {
    throw new Error(result.error.message);
  }
}

export async function notifyInquiry(inquiry: StoredInquiry) {
  const from = senderAddress();
  const owner = studioInbox(inquiry.email);
  const type = inquiryTypeLabels[inquiry.type];

  await sendEmail({
    from,
    to: owner,
    replyTo: inquiry.email,
    subject: `${brand.name} inquiry · ${type} · ${inquiry.name}`,
    html: ownerHtml(inquiry),
  });

  try {
    await sendEmail({
      from,
      to: inquiry.email,
      replyTo: owner,
      subject: `${brand.name} received your inquiry`,
      html: confirmationHtml(inquiry),
    });
  } catch (error) {
    console.error("Inquiry confirmation email failed", error);
  }

  const slackUrl = process.env.SLACK_WEBHOOK_URL?.trim();
  if (!slackUrl) return;

  try {
    const response = await fetch(slackUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: [
          `*${brand.name} inquiry* · ${type}`,
          `*From:* ${inquiry.name} <${inquiry.email}>`,
          `*When:* ${formatWhen(inquiry.createdAt)} UTC`,
          `*Reference:* ${inquiry.id}`,
          inquiry.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      console.error("Slack inquiry webhook failed", response.status);
    }
  } catch (error) {
    console.error("Slack inquiry webhook failed", error);
  }
}
