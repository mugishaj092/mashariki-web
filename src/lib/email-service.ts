import {
  cmsClient,
  type NewsItem,
  type JobItem,
  type EmailLogItem,
  type SubscriberItem,
} from "./cms-db";
import { getAdminAccessToken } from "./auth";

export interface EmailDispatchResult {
  success: boolean;
  recipientCount: number;
  status: "sent" | "logged" | "failed";
  log: EmailLogItem;
  error?: string;
}

// Sends through the site's own server (/api/admin/send-email), which holds the
// Resend key and checks that the caller is a signed-in admin.
async function sendViaServer(options: {
  to: string[];
  subject: string;
  html: string;
}): Promise<{ error?: string }> {
  try {
    const token = await getAdminAccessToken();
    if (!token) return { error: "You are not signed in as an admin." };
    const res = await fetch("/api/admin/send-email", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        recipients: options.to,
        subject: options.subject,
        html: options.html,
      }),
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      return { error: errJson.error || `Email server HTTP ${res.status}` };
    }
    return {};
  } catch (err: any) {
    return { error: err.message || "Network error sending email" };
  }
}

export function buildNewsEmailHtml(item: NewsItem): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #09090b; color: #f4f4f5; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #18181b; border: 1px solid #27272a; border-radius: 20px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #059669 0%, #10b981 50%, #d97706 100%); padding: 32px 24px; text-align: center; }
    .header h1 { margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: -0.5px; }
    .header p { margin: 8px 0 0 0; color: rgba(255,255,255,0.85); font-size: 13px; text-transform: uppercase; letter-spacing: 2px; }
    .content { padding: 32px 28px; }
    .badge { display: inline-block; background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4); color: #34d399; font-size: 11px; font-weight: 600; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; margin-bottom: 16px; }
    .title { font-size: 22px; font-weight: 700; color: #ffffff; line-height: 1.3; margin: 0 0 16px 0; }
    .meta { font-size: 12px; color: #a1a1aa; margin-bottom: 20px; }
    .excerpt { font-size: 14px; line-height: 1.6; color: #d4d4d8; margin-bottom: 24px; background: #27272a; padding: 16px; border-radius: 12px; border-left: 3px solid #10b981; }
    .button { display: inline-block; background: #10b981; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 28px; border-radius: 999px; }
    .footer { padding: 24px; border-top: 1px solid #27272a; text-align: center; font-size: 12px; color: #71717a; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <p>Mashariki Life Announcement</p>
      <h1>New Article Published</h1>
    </div>
    <div class="content">
      <div class="badge">${item.category}</div>
      <h2 class="title">${item.title}</h2>
      <div class="meta">Published on ${new Date(item.date).toLocaleDateString()} • By ${item.author}</div>
      <div class="excerpt">${item.excerpt}</div>
      <p style="text-align: center; margin-top: 28px;">
        <a href="https://masharikilife.com/news" class="button">Read Full Story on Mashariki Life →</a>
      </p>
    </div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} Mashariki Life. Powering East Africa from Kigali, Rwanda.</p>
      <p>You received this because you are an active subscriber to Mashariki Life dispatches.</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export function buildJobEmailHtml(job: JobItem): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #09090b; color: #f4f4f5; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #18181b; border: 1px solid #27272a; border-radius: 20px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #10b981 0%, #059669 50%, #b45309 100%); padding: 32px 24px; text-align: center; }
    .header h1 { margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: -0.5px; }
    .header p { margin: 8px 0 0 0; color: rgba(255,255,255,0.85); font-size: 13px; text-transform: uppercase; letter-spacing: 2px; }
    .content { padding: 32px 28px; }
    .badge { display: inline-block; background: rgba(217, 119, 6, 0.15); border: 1px solid rgba(217, 119, 6, 0.4); color: #fbbf24; font-size: 11px; font-weight: 600; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; margin-bottom: 16px; }
    .title { font-size: 22px; font-weight: 700; color: #ffffff; line-height: 1.3; margin: 0 0 16px 0; }
    .pills { margin-bottom: 20px; }
    .pill { display: inline-block; font-size: 12px; color: #a1a1aa; background: #27272a; padding: 4px 12px; border-radius: 8px; margin-right: 8px; }
    .description { font-size: 14px; line-height: 1.6; color: #d4d4d8; margin-bottom: 24px; }
    .button { display: inline-block; background: #10b981; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 28px; border-radius: 999px; }
    .footer { padding: 24px; border-top: 1px solid #27272a; text-align: center; font-size: 12px; color: #71717a; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <p>Mashariki Life Careers</p>
      <h1>New Career Opportunity</h1>
    </div>
    <div class="content">
      <div class="badge">${job.department}</div>
      <h2 class="title">${job.title}</h2>
      <div class="pills">
        <span class="pill">📍 ${job.location}</span>
        <span class="pill">💼 ${job.type}</span>
      </div>
      <p class="description">${job.description}</p>
      <p style="text-align: center; margin-top: 28px;">
        <a href="https://masharikilife.com/careers" class="button">View Position & Apply Now →</a>
      </p>
    </div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} Mashariki Life. Powering East Africa from Kigali, Rwanda.</p>
      <p>You received this because you are an active subscriber to Mashariki Life updates.</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export function buildBroadcastEmailHtml(subject: string, message: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #09090b; color: #f4f4f5; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #18181b; border: 1px solid #27272a; border-radius: 20px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #059669 0%, #10b981 100%); padding: 32px 24px; text-align: center; }
    .header h1 { margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; }
    .content { padding: 32px 28px; font-size: 15px; line-height: 1.6; color: #d4d4d8; }
    .footer { padding: 24px; border-top: 1px solid #27272a; text-align: center; font-size: 12px; color: #71717a; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${subject}</h1>
    </div>
    <div class="content">
      ${message.replace(/\n/g, "<br>")}
    </div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} Mashariki Life. Kigali, Rwanda.</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export async function dispatchAutomatedNotification(params: {
  triggerType: "news" | "career" | "broadcast" | "test";
  newsItem?: NewsItem;
  jobItem?: JobItem;
  customSubject?: string;
  customMessage?: string;
  subscribers: SubscriberItem[];
}): Promise<EmailDispatchResult> {
  const activeSubscribers = params.subscribers.filter((s) => s.status === "active");
  const recipients = activeSubscribers.map((s) => s.email);

  let subject = "";
  let html = "";
  let preview = "";

  if (params.triggerType === "news" && params.newsItem) {
    subject = `📰 New Story: ${params.newsItem.title}`;
    html = buildNewsEmailHtml(params.newsItem);
    preview = params.newsItem.excerpt;
  } else if (params.triggerType === "career" && params.jobItem) {
    subject = `💼 We are hiring: ${params.jobItem.title} in ${params.jobItem.location}`;
    html = buildJobEmailHtml(params.jobItem);
    preview = params.jobItem.description;
  } else {
    subject = params.customSubject || "📢 Update from Mashariki Life";
    html = buildBroadcastEmailHtml(
      subject,
      params.customMessage || "Welcome to the latest update from Mashariki Life.",
    );
    preview = (params.customMessage || subject).slice(0, 120);
  }

  const logId = `log-${Date.now()}`;

  if (recipients.length > 0) {
    const resendResult = await sendViaServer({ to: recipients, subject, html });

    const status: "sent" | "failed" = resendResult.error ? "failed" : "sent";

    const log: EmailLogItem = {
      id: logId,
      subject,
      preview,
      triggerType: params.triggerType,
      recipientCount: recipients.length,
      recipients,
      status,
      error: resendResult.error,
      sentAt: new Date().toISOString(),
    };

    await cmsClient.addEmailLog(log);

    return {
      success: !resendResult.error,
      recipientCount: recipients.length,
      status,
      log,
      error: resendResult.error,
    };
  }

  // Nobody to send to: record a "logged" dispatch
  const log: EmailLogItem = {
    id: logId,
    subject,
    preview,
    triggerType: params.triggerType,
    recipientCount: recipients.length,
    recipients,
    status: "logged",
    sentAt: new Date().toISOString(),
  };

  await cmsClient.addEmailLog(log);

  return {
    success: true,
    recipientCount: recipients.length,
    status: "logged",
    log,
  };
}
