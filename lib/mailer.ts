import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  sessionType: string;
  date: string;
  time: string;
  location: string;
  guests?: string;
  notes?: string;
}

function studioNotificationTemplate(data: ContactFormData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Contact — MO Photography</title></head>
<body style="margin:0;padding:0;background:#F8F6F1;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F1;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 30px rgba(13,24,38,0.1);">
        <!-- Header -->
        <tr>
          <td style="background:#1B2843;padding:32px 40px;text-align:center;">
            <h1 style="color:#E8B84B;font-size:24px;margin:0;letter-spacing:2px;font-weight:700;">MO PHOTOGRAPHY STUDIOS</h1>
            <p style="color:#ffffff80;font-size:12px;margin:8px 0 0;letter-spacing:1px;">NEW CONTACT FORM SUBMISSION</p>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:40px;">
            <h2 style="color:#1B2843;font-size:20px;margin:0 0 24px;">📬 You have a new message!</h2>
            <table width="100%" cellpadding="0" cellspacing="0">
              ${[
                ["Full Name", data.name],
                ["Email", data.email],
                ["Phone", data.phone || "Not provided"],
                ["Subject", data.subject],
              ]
                .map(
                  ([label, value]) => `
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;">
                  <span style="color:#9A9590;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">${label}</span>
                </td>
                <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;text-align:right;">
                  <span style="color:#1B2843;font-size:14px;">${value}</span>
                </td>
              </tr>`
                )
                .join("")}
            </table>
            <div style="background:#F8F6F1;border-radius:12px;padding:20px;margin-top:24px;">
              <p style="color:#9A9590;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:0 0 10px;">MESSAGE</p>
              <p style="color:#1B2843;font-size:14px;line-height:1.7;margin:0;">${data.message.replace(/\n/g, "<br>")}</p>
            </div>
            <div style="text-align:center;margin-top:32px;">
              <a href="mailto:${data.email}" style="display:inline-block;background:#E8B84B;color:#1B2843;padding:14px 32px;border-radius:50px;text-decoration:none;font-weight:700;font-size:14px;letter-spacing:1px;">REPLY TO ${data.name.toUpperCase()}</a>
            </div>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="background:#F8F6F1;padding:20px 40px;text-align:center;">
            <p style="color:#9A9590;font-size:12px;margin:0;">MO Photography Studios & Events · Mwihoko 160, Muthaiga Gate · 0740754356</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function clientAutoReplyTemplate(data: ContactFormData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Thank you — MO Photography</title></head>
<body style="margin:0;padding:0;background:#F8F6F1;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F1;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 30px rgba(13,24,38,0.1);">
        <tr>
          <td style="background:linear-gradient(135deg,#1B2843,#0D1826);padding:48px 40px;text-align:center;">
            <div style="width:70px;height:70px;background:#E8B84B;border-radius:50%;margin:0 auto 20px;display:table;"></div>
            <h1 style="color:#E8B84B;font-size:28px;margin:0 0 8px;letter-spacing:2px;">MO PHOTOGRAPHY STUDIOS</h1>
            <p style="color:#ffffff80;font-size:13px;margin:0;letter-spacing:1px;font-style:italic;">"Memories Makes Our Lives"</p>
          </td>
        </tr>
        <tr>
          <td style="padding:48px 40px;">
            <h2 style="color:#1B2843;font-size:22px;margin:0 0 16px;">Hello ${data.name}! 👋</h2>
            <p style="color:#4A5568;font-size:15px;line-height:1.8;margin:0 0 20px;">Thank you for reaching out to <strong>MO Photography Studios & Events</strong>. We've received your message and we're excited to connect with you!</p>
            <div style="background:#F8F6F1;border-left:4px solid #E8B84B;border-radius:0 12px 12px 0;padding:20px 24px;margin:28px 0;">
              <p style="color:#9A9590;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:0 0 8px;">YOUR INQUIRY</p>
              <p style="color:#1B2843;font-size:14px;font-weight:600;margin:0;">${data.subject}</p>
            </div>
            <p style="color:#4A5568;font-size:15px;line-height:1.8;margin:0 0 12px;">We typically respond within <strong style="color:#E8B84B;">24 hours</strong>. In the meantime, feel free to:</p>
            <ul style="color:#4A5568;font-size:14px;line-height:2;padding-left:20px;">
              <li>Browse our portfolio on Instagram <strong>@mophotographystudios</strong></li>
              <li>Call us directly on <strong style="color:#E8B84B;">0740754356</strong></li>
              <li>Visit us at <strong>Mwihoko 160, next to Muthaiga Gate</strong></li>
            </ul>
            <div style="text-align:center;margin-top:36px;">
              <a href="https://instagram.com/mophotographystudios" style="display:inline-block;background:#1B2843;color:#E8B84B;padding:14px 32px;border-radius:50px;text-decoration:none;font-weight:700;font-size:13px;letter-spacing:1.5px;margin:0 8px;">VIEW PORTFOLIO</a>
              <a href="tel:0740754356" style="display:inline-block;background:#E8B84B;color:#1B2843;padding:14px 32px;border-radius:50px;text-decoration:none;font-weight:700;font-size:13px;letter-spacing:1.5px;margin:0 8px;">CALL US NOW</a>
            </div>
          </td>
        </tr>
        <tr>
          <td style="background:#1B2843;padding:28px 40px;text-align:center;">
            <p style="color:#E8B84B;font-size:13px;font-weight:600;margin:0 0 8px;letter-spacing:1px;">MO PHOTOGRAPHY STUDIOS & EVENTS</p>
            <p style="color:#ffffff60;font-size:12px;margin:0;">Mwihoko 160, Transformer next to Muthaiga Gate · Nairobi, Kenya</p>
            <p style="color:#ffffff60;font-size:12px;margin:8px 0 0;">📞 0740754356 · ✉ ojjfred@gmail.com</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function bookingNotificationTemplate(data: BookingFormData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Booking — MO Photography</title></head>
<body style="margin:0;padding:0;background:#F8F6F1;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F1;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;">
        <tr>
          <td style="background:#1B2843;padding:32px 40px;text-align:center;">
            <h1 style="color:#E8B84B;font-size:22px;margin:0;letter-spacing:2px;">📅 NEW BOOKING REQUEST</h1>
            <p style="color:#ffffff80;font-size:12px;margin:8px 0 0;">MO Photography Studios & Events</p>
          </td>
        </tr>
        <tr>
          <td style="padding:40px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              ${[
                ["Client Name", data.name],
                ["Email", data.email],
                ["Phone", data.phone],
                ["Session Type", data.sessionType],
                ["Preferred Date", data.date],
                ["Preferred Time", data.time],
                ["Location / Venue", data.location],
                ["Number of Guests", data.guests || "Not specified"],
              ]
                .map(
                  ([l, v]) => `
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;color:#9A9590;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">${l}</td>
                <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;text-align:right;color:#1B2843;font-size:14px;">${v}</td>
              </tr>`
                )
                .join("")}
            </table>
            ${
              data.notes
                ? `<div style="background:#F8F6F1;border-radius:12px;padding:20px;margin-top:24px;">
              <p style="color:#9A9590;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:0 0 10px;">ADDITIONAL NOTES</p>
              <p style="color:#1B2843;font-size:14px;line-height:1.7;margin:0;">${data.notes}</p>
            </div>`
                : ""
            }
            <div style="text-align:center;margin-top:32px;">
              <a href="mailto:${data.email}" style="display:inline-block;background:#E8B84B;color:#1B2843;padding:14px 32px;border-radius:50px;text-decoration:none;font-weight:700;font-size:14px;letter-spacing:1px;">CONFIRM BOOKING</a>
            </div>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendContactEmail(data: ContactFormData) {
  await transporter.sendMail({
    from: `"MO Photography Website" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    subject: `New Contact: ${data.subject} — ${data.name}`,
    html: studioNotificationTemplate(data),
  });

  await transporter.sendMail({
    from: `"MO Photography Studios" <${process.env.GMAIL_USER}>`,
    to: data.email,
    subject: "Thank you for contacting MO Photography Studios",
    html: clientAutoReplyTemplate(data),
  });
}

export async function sendBookingEmail(data: BookingFormData) {
  await transporter.sendMail({
    from: `"MO Photography Website" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    subject: `📅 New Booking Request: ${data.sessionType} — ${data.name} (${data.date})`,
    html: bookingNotificationTemplate(data),
  });

  await transporter.sendMail({
    from: `"MO Photography Studios" <${process.env.GMAIL_USER}>`,
    to: data.email,
    subject: "Booking Request Received — MO Photography Studios",
    html: `<!DOCTYPE html>
<html><body style="font-family:Arial,sans-serif;background:#F8F6F1;padding:40px 20px;">
  <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;margin:0 auto;">
    <tr><td style="background:#1B2843;padding:32px;text-align:center;">
      <h1 style="color:#E8B84B;margin:0;font-size:22px;letter-spacing:2px;">BOOKING REQUEST RECEIVED</h1>
      <p style="color:#fff8;font-size:12px;margin:8px 0 0;">MO Photography Studios & Events</p>
    </td></tr>
    <tr><td style="padding:40px;">
      <p style="color:#1B2843;font-size:16px;">Hi <strong>${data.name}</strong>,</p>
      <p style="color:#4A5568;line-height:1.8;">Your booking request for a <strong style="color:#E8B84B;">${data.sessionType}</strong> on <strong>${data.date}</strong> has been received!</p>
      <p style="color:#4A5568;line-height:1.8;">We will review your request and confirm your session within <strong style="color:#E8B84B;">24 hours</strong>. If you need immediate assistance, please call us at <strong>0740754356</strong>.</p>
      <div style="text-align:center;margin-top:32px;">
        <a href="tel:0740754356" style="display:inline-block;background:#E8B84B;color:#1B2843;padding:14px 32px;border-radius:50px;text-decoration:none;font-weight:700;font-size:14px;">CALL 0740754356</a>
      </div>
    </td></tr>
    <tr><td style="background:#1B2843;padding:24px;text-align:center;">
      <p style="color:#E8B84B;font-size:13px;margin:0;">"Memories Makes Our Lives" · MO Photography Studios</p>
    </td></tr>
  </table>
</body></html>`,
  });
}
