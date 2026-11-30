import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { sendEmail } from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
let BASE_URL = process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || 'https://portfolio-backend-917v.onrender.com';
let CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:5174';

// Normalize URLs by trimming trailing slashes
if (BASE_URL.endsWith('/')) BASE_URL = BASE_URL.slice(0, -1);

// Split allowed origins by comma, trim whitespace, and remove trailing slashes
const allowedOrigins = CORS_ORIGIN.split(',')
  .map(origin => origin.trim().replace(/\/$/, ''));

app.use(express.json());
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
      return callback(null, true);
    } else {
      console.log(`CORS Blocked for origin: ${origin}. Allowed origins:`, allowedOrigins);
      return callback(new Error('Not allowed by CORS'));
    }
  }
}));

// ─── HTML Sanitization Helper ───────────────────────────────────────
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ─── Reply Templates Configuration ──────────────────────────────────
const replyTemplates = {
  freelance: {
    subject: 'Freelance Availability — Muhammed Shahid P',
    body: "Yes! I'm currently open to freelance work. Share your project details — scope, timeline, and budget — and I'll get back to you within 24 hours with a clear plan."
  },
  pricing: {
    subject: 'Pricing & Custom Quote — Muhammed Shahid P',
    body: "Pricing depends on the scope and complexity of the project. Send me your detailed requirements and timeline, and I'll prepare a custom quote tailored to your needs."
  },
  collab: {
    subject: 'Regarding Your Collaboration Enquiry — Muhammed Shahid P',
    body: "I'm always open to collaborations! Tell me about your idea — what problem it solves, the tech stack you're considering, and your timeline — and let's see if it's a good fit."
  },
  tools: {
    subject: 'My Tech Stack & Workflow — Muhammed Shahid P',
    body: "I mainly use React, Node.js, Express, and modern web tooling. I also work with MongoDB, PostgreSQL, and various deployment platforms. Happy to share more details about my workflow!"
  },
  thankyou: {
    subject: 'Thank You for Reaching Out! — Muhammed Shahid P',
    body: "Thank you so much for reaching out through my portfolio. I really appreciate your message and will get back to you as soon as possible. Looking forward to staying connected."
  }
};

// ─── Shared Email Component Helpers ─────────────────────────────────

// Verified common footer for all outgoing emails
function buildEmailFooter() {
  return `
    <tr>
      <td style="padding:20px 28px;border-top:1px solid #292A30;background-color:#18191D;text-align:center;">
        <p style="margin:0 0 4px 0;font-size:12px;font-weight:600;color:#F5F5F5;letter-spacing:0.3px;">
          MUHAMMED SHAHID P. · FULL-STACK DEVELOPER
        </p>
        <p style="margin:0 0 10px 0;font-size:11px;color:#A1A1AA;">
          Kerala, India · <a href="https://shahid-pf.netlify.app" style="color:#A72BC2;text-decoration:none;" target="_blank">shahid-pf.netlify.app</a>
        </p>
        <table cellpadding="0" cellspacing="0" border="0" align="center">
          <tr>
            <td style="padding:0 8px;">
              <a href="https://github.com/shahidsss8998-debug" style="color:#A1A1AA;text-decoration:none;font-size:11px;" target="_blank">GitHub</a>
            </td>
            <td style="color:#292A30;font-size:11px;">•</td>
            <td style="padding:0 8px;">
              <a href="https://www.linkedin.com/in/shahyid/" style="color:#A1A1AA;text-decoration:none;font-size:11px;" target="_blank">LinkedIn</a>
            </td>
            <td style="color:#292A30;font-size:11px;">•</td>
            <td style="padding:0 8px;">
              <a href="https://wa.me/+917592037434" style="color:#A1A1AA;text-decoration:none;font-size:11px;" target="_blank">WhatsApp</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

// ─── Template A: New Contact Notification Email (To Portfolio Owner) ─

function buildNotificationEmail({ name, email, message }) {
  const safeName = escapeHtml(name?.trim() || 'Visitor');
  const safeEmail = escapeHtml(email?.trim() || '');
  const safeMessage = escapeHtml(message?.trim() || '').replace(/\r\n|\r|\n/g, '<br>');

  const encodedEmail = encodeURIComponent(email?.trim() || '');
  const encodedName = encodeURIComponent(name?.trim() || '');

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="color-scheme" content="dark only" />
  <meta name="supported-color-schemes" content="dark only" />
  <title>New Message Received — Muhammed Shahid P</title>
</head>
<body style="margin:0;padding:0;background-color:#111214;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color:#F5F5F5;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#111214;padding:32px 16px;">
    <tr>
      <td align="center">
        <!-- Main Content Card Container (max 580px) -->
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;background-color:#18191D;border:1px solid #292A30;border-radius:12px;overflow:hidden;">
          
          <!-- Top Accent Bar (Solid Purple #A72BC2) -->
          <tr>
            <td style="height:3px;background-color:#A72BC2;line-height:3px;font-size:1px;">&nbsp;</td>
          </tr>

          <!-- Header Section -->
          <tr>
            <td style="padding:28px 28px 20px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <div style="margin-bottom:8px;">
                      <span style="display:inline-block;padding:3px 8px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A72BC2;background-color:rgba(167,43,194,0.12);border:1px solid rgba(167,43,194,0.3);border-radius:4px;">
                        ● SHAHID.
                      </span>
                    </div>
                    <h1 style="margin:0 0 6px 0;font-size:22px;font-weight:700;color:#F5F5F5;line-height:1.3;letter-spacing:-0.3px;">
                      New Message Received
                    </h1>
                    <p style="margin:0;font-size:12px;color:#A1A1AA;line-height:1.5;">
                      A new enquiry was submitted via your portfolio contact form.
                    </p>
                  </td>
                  <td align="right" valign="top" style="width:44px;">
                    <div style="width:38px;height:38px;border-radius:8px;background-color:#191A1F;border:1px solid #292A30;text-align:center;line-height:38px;font-weight:700;font-size:13px;color:#A72BC2;">
                      SP
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sender Details Cards (Side-by-Side) -->
          <tr>
            <td style="padding:0 28px 16px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="48%" valign="top" style="background-color:#191A1F;border:1px solid #292A30;border-radius:8px;padding:14px 16px;">
                    <div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A1A1AA;margin-bottom:6px;">FROM</div>
                    <div style="font-size:14px;font-weight:600;color:#F5F5F5;word-break:break-word;">${safeName}</div>
                  </td>
                  <td width="4%" style="font-size:1px;line-height:1px;">&nbsp;</td>
                  <td width="48%" valign="top" style="background-color:#191A1F;border:1px solid #292A30;border-radius:8px;padding:14px 16px;">
                    <div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A1A1AA;margin-bottom:6px;">EMAIL</div>
                    <a href="mailto:${safeEmail}" style="font-size:13px;font-weight:600;color:#A72BC2;text-decoration:none;word-break:break-all;">${safeEmail}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body Container -->
          <tr>
            <td style="padding:0 28px 24px 28px;">
              <div style="background-color:#191A1F;border:1px solid #292A30;border-left:3px solid #A72BC2;border-radius:6px;padding:16px 18px;">
                <div style="margin-bottom:8px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A72BC2;">
                  // MESSAGE
                </div>
                <div style="font-size:14px;line-height:1.75;color:#E4E4E7;word-break:break-word;">${safeMessage}</div>
              </div>
            </td>
          </tr>

          <!-- Primary & Secondary Actions Bar -->
          <tr>
            <td style="padding:0 28px 28px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <!-- Compulsory Primary Action Button -->
                <tr>
                  <td align="center" style="padding-bottom:14px;">
                    <a href="${BASE_URL}/api/reply/thankyou?to=${encodedEmail}&name=${encodedName}"
                       style="display:inline-block;padding:13px 32px;background-color:#A72BC2;color:#FFFFFF;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;letter-spacing:0.2px;text-align:center;"
                       target="_blank">🙏 Thank You for Your Response</a>
                  </td>
                </tr>
                <!-- Secondary Quick Action Shortcuts -->
                <tr>
                  <td align="center">
                    <table cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding:0 4px;">
                          <a href="mailto:${safeEmail}?subject=${encodeURIComponent('Re: Portfolio Inquiry from ' + safeName)}&body=${encodeURIComponent('Hi ' + safeName + ',\n\nThank you for reaching out through my developer portfolio!\n\nBest regards,\nMuhammed Shahid P')}"
                             style="display:inline-block;padding:8px 14px;background-color:#191A1F;border:1px solid #292A30;color:#F5F5F5;text-decoration:none;border-radius:6px;font-size:11px;font-weight:500;"
                             target="_blank">✉️ Direct Reply</a>
                        </td>
                        <td style="padding:0 4px;">
                          <a href="${BASE_URL}/api/reply/freelance?to=${encodedEmail}&name=${encodedName}"
                             style="display:inline-block;padding:8px 14px;background-color:#191A1F;border:1px solid #292A30;color:#A1A1AA;text-decoration:none;border-radius:6px;font-size:11px;font-weight:500;"
                             target="_blank">🚀 Freelance Info</a>
                        </td>
                        <td style="padding:0 4px;">
                          <a href="${BASE_URL}/api/reply/pricing?to=${encodedEmail}&name=${encodedName}"
                             style="display:inline-block;padding:8px 14px;background-color:#191A1F;border:1px solid #292A30;color:#A1A1AA;text-decoration:none;border-radius:6px;font-size:11px;font-weight:500;"
                             target="_blank">💰 Quote Info</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Standard Footer -->
          ${buildEmailFooter()}

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildNotificationText({ name, email, message }) {
  const safeName = name?.trim() || 'Visitor';
  const safeEmail = email?.trim() || '';
  const safeMessage = message?.trim() || '';
  return `NEW MESSAGE RECEIVED — MUHAMMED SHAHID P.
==============================================

From: ${safeName}
Email: ${safeEmail}

Message:
${safeMessage}

----------------------------------------------
Reply directly by replying to this email or visiting your admin endpoints.
Portfolio: https://shahid-pf.netlify.app
Muhammed Shahid P · Full-Stack Developer · Kerala, India`;
}

// ─── Template B: Automated Reply Email to Visitors ──────────────────

function buildAutoReplyEmail({ name }) {
  const safeName = escapeHtml(name?.trim() || 'there');

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="color-scheme" content="dark only" />
  <meta name="supported-color-schemes" content="dark only" />
  <title>Thank You for Reaching Out! — Muhammed Shahid P</title>
</head>
<body style="margin:0;padding:0;background-color:#111214;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color:#F5F5F5;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#111214;padding:32px 16px;">
    <tr>
      <td align="center">
        <!-- Main Content Card Container -->
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;background-color:#18191D;border:1px solid #292A30;border-radius:12px;overflow:hidden;">
          
          <!-- Top Accent Bar (Solid Purple #A72BC2) -->
          <tr>
            <td style="height:3px;background-color:#A72BC2;line-height:3px;font-size:1px;">&nbsp;</td>
          </tr>

          <!-- Header Section -->
          <tr>
            <td style="padding:28px 28px 18px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <div style="margin-bottom:8px;">
                      <span style="display:inline-block;padding:3px 8px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A72BC2;background-color:rgba(167,43,194,0.12);border:1px solid rgba(167,43,194,0.3);border-radius:4px;">
                        ● SHAHID.
                      </span>
                    </div>
                    <h1 style="margin:0 0 4px 0;font-size:22px;font-weight:700;color:#F5F5F5;line-height:1.3;letter-spacing:-0.3px;">
                      Thank You for Reaching Out!
                    </h1>
                    <p style="margin:0;font-size:12px;color:#A1A1AA;">
                      A quick note from Muhammed Shahid P
                    </p>
                  </td>
                  <td align="right" valign="top" style="width:44px;">
                    <div style="width:38px;height:38px;border-radius:8px;background-color:#191A1F;border:1px solid #292A30;text-align:center;line-height:38px;font-weight:700;font-size:13px;color:#A72BC2;">
                      SP
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Message Card -->
          <tr>
            <td style="padding:0 28px 24px 28px;">
              <div style="background-color:#191A1F;border:1px solid #292A30;border-left:3px solid #A72BC2;border-radius:6px;padding:20px;">
                <p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#F5F5F5;">
                  Hello ${safeName},
                </p>
                <p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#E4E4E7;">
                  Thank you for reaching out through my portfolio. I really appreciate your message.
                </p>
                <p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#E4E4E7;">
                  I've received your enquiry and will get back to you as soon as possible.
                </p>
                <p style="margin:0 0 20px 0;font-size:14px;line-height:1.7;color:#E4E4E7;">
                  Thank you for your time and interest!
                </p>
                <div style="border-top:1px solid #292A30;padding-top:14px;">
                  <p style="margin:0 0 2px 0;font-size:13px;font-weight:600;color:#F5F5F5;">
                    Regards,
                  </p>
                  <p style="margin:0 0 2px 0;font-size:14px;font-weight:700;color:#F5F5F5;">
                    Muhammed Shahid P
                  </p>
                  <p style="margin:0;font-size:12px;color:#A1A1AA;">
                    Full-Stack Developer
                  </p>
                </div>
              </div>
            </td>
          </tr>

          <!-- Action Button: Visit Portfolio -->
          <tr>
            <td style="padding:0 28px 26px 28px;" align="center">
              <a href="https://shahid-pf.netlify.app#projects"
                 style="display:inline-block;padding:12px 28px;background-color:#A72BC2;color:#FFFFFF;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;letter-spacing:0.2px;"
                 target="_blank">Explore Portfolio Projects</a>
            </td>
          </tr>

          <!-- Standard Footer -->
          ${buildEmailFooter()}

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildAutoReplyText({ name }) {
  const safeName = name?.trim() || 'there';
  return `Hello ${safeName},

Thank you for reaching out through my portfolio. I really appreciate your message.

I've received your enquiry and will get back to you as soon as possible.

Thank you for your time and interest!

Regards,
Muhammed Shahid P
Full-Stack Developer
Portfolio: https://shahid-pf.netlify.app
Kerala, India`;
}

// ─── Template C: Quick Reply Emails (Sent to Visitor on Trigger) ────

function buildQuickReplyEmail({ name, body }) {
  const safeName = escapeHtml(name?.trim() || 'there');
  const safeBody = escapeHtml(body?.trim() || '').replace(/\r\n|\r|\n/g, '<br>');
  const ownerEmail = process.env.EMAIL_USER;

  const quickReplyButtons = [
    { label: '🚀 Open to Freelance', subject: 'Freelance Inquiry', bodyText: `Hi Shahid,\n\nI'm interested in hiring you for a freelance project. Here are the details:\n\n- Project: [Describe your project]\n- Timeline: [Expected timeline]\n- Budget: [Your budget range]\n\nLooking forward to hearing from you!\n\nBest regards,\n${name || 'Visitor'}` },
    { label: '💰 Send Pricing', subject: 'Pricing Request', bodyText: `Hi Shahid,\n\nI'd like to know your pricing for the following:\n\n- Service needed: [Describe the service]\n- Scope: [Project scope details]\n- Timeline: [Desired timeline]\n\nPlease share a custom quote.\n\nThanks,\n${name || 'Visitor'}` },
    { label: '🤝 Open to Collab', subject: 'Collaboration Opportunity', bodyText: `Hi Shahid,\n\nI'd love to collaborate with you on a project!\n\n- Idea: [Describe your idea]\n- Tech Stack: [Technologies involved]\n- Timeline: [Expected timeline]\n\nLet's discuss further!\n\nCheers,\n${name || 'Visitor'}` },
    { label: '🛠️ Share My Tools', subject: 'Tools & Tech Stack Discussion', bodyText: `Hi Shahid,\n\nI'd love to learn more about the tools and technologies you use.\n\nAlso, here are some tools I've been using:\n\n- [Tool 1]\n- [Tool 2]\n\nWould love to exchange ideas!\n\nBest,\n${name || 'Visitor'}` },
  ];

  const quickReplyHtml = quickReplyButtons.map(btn => `
    <td style="padding:4px;" width="50%" valign="top">
      <a href="mailto:${ownerEmail}?subject=${encodeURIComponent(btn.subject)}&body=${encodeURIComponent(btn.bodyText)}"
         style="display:block;padding:11px 12px;background-color:#191A1F;border:1px solid #292A30;color:#F5F5F5;text-decoration:none;border-radius:6px;font-size:12px;font-weight:600;text-align:center;"
         target="_blank">${btn.label}</a>
    </td>
  `);

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <meta name="color-scheme" content="dark only" />
  <meta name="supported-color-schemes" content="dark only" />
  <title>Response from Muhammed Shahid P</title>
</head>
<body style="margin:0;padding:0;background-color:#111214;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;color:#F5F5F5;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#111214;padding:32px 16px;">
    <tr>
      <td align="center">
        <!-- Main Content Card Container -->
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;background-color:#18191D;border:1px solid #292A30;border-radius:12px;overflow:hidden;">
          
          <!-- Top Accent Bar (Solid Purple #A72BC2) -->
          <tr>
            <td style="height:3px;background-color:#A72BC2;line-height:3px;font-size:1px;">&nbsp;</td>
          </tr>

          <!-- Header Section -->
          <tr>
            <td style="padding:28px 28px 18px 28px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <div style="margin-bottom:8px;">
                      <span style="display:inline-block;padding:3px 8px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A72BC2;background-color:rgba(167,43,194,0.12);border:1px solid rgba(167,43,194,0.3);border-radius:4px;">
                        ● SHAHID.
                      </span>
                    </div>
                    <h1 style="margin:0 0 4px 0;font-size:22px;font-weight:700;color:#F5F5F5;line-height:1.3;letter-spacing:-0.3px;">
                      Hey ${safeName}!
                    </h1>
                    <p style="margin:0;font-size:12px;color:#A1A1AA;">
                      A personal reply from Shahid
                    </p>
                  </td>
                  <td align="right" valign="top" style="width:44px;">
                    <div style="width:38px;height:38px;border-radius:8px;background-color:#191A1F;border:1px solid #292A30;text-align:center;line-height:38px;font-weight:700;font-size:13px;color:#A72BC2;">
                      SP
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body Card -->
          <tr>
            <td style="padding:0 28px 22px 28px;">
              <div style="background-color:#191A1F;border:1px solid #292A30;border-left:3px solid #A72BC2;border-radius:6px;padding:18px 20px;">
                <p style="margin:0 0 14px 0;font-size:14px;line-height:1.75;color:#E4E4E7;word-break:break-word;">${safeBody}</p>
                <div style="border-top:1px solid #292A30;padding-top:12px;">
                  <p style="margin:0 0 2px 0;font-size:13px;font-weight:600;color:#F5F5F5;">Muhammed Shahid P</p>
                  <p style="margin:0;font-size:11px;color:#A1A1AA;">Full-Stack Developer · Kerala, India</p>
                </div>
              </div>
            </td>
          </tr>

          <!-- Quick Reply Options -->
          <tr>
            <td style="padding:0 28px 20px 28px;">
              <div style="text-align:center;margin-bottom:10px;">
                <span style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#A1A1AA;">
                  QUICK REPLY
                </span>
              </div>
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  ${quickReplyHtml[0]}
                  ${quickReplyHtml[1]}
                </tr>
                <tr>
                  ${quickReplyHtml[2]}
                  ${quickReplyHtml[3]}
                </tr>
              </table>
            </td>
          </tr>

          <!-- Custom Reply Section -->
          <tr>
            <td style="padding:0 28px 24px 28px;">
              <div style="background-color:#191A1F;border:1px solid #292A30;border-radius:8px;padding:18px;text-align:center;">
                <p style="margin:0 0 4px 0;font-size:13px;font-weight:600;color:#F5F5F5;">Write a Custom Reply</p>
                <p style="margin:0 0 14px 0;font-size:12px;color:#A1A1AA;line-height:1.5;">
                  Open your email client with a pre-filled message.
                </p>
                <a href="mailto:${ownerEmail}?subject=${encodeURIComponent('Re: Portfolio Contact')}&body=${encodeURIComponent('Hi Shahid,\n\n[Write your message here]\n\nBest regards,\n' + (name || 'Visitor'))}"
                   style="display:inline-block;padding:11px 24px;background-color:#A72BC2;color:#FFFFFF;text-decoration:none;border-radius:8px;font-size:12px;font-weight:600;letter-spacing:0.2px;"
                   target="_blank">📧 Open in Email Client</a>
              </div>
            </td>
          </tr>

          <!-- Standard Footer -->
          ${buildEmailFooter()}

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildQuickReplyText({ name, body }) {
  const safeName = name?.trim() || 'there';
  const safeBody = body?.trim() || '';
  return `Hey ${safeName}!

${safeBody}

--
Muhammed Shahid P
Full-Stack Developer
Portfolio: https://shahid-pf.netlify.app
Kerala, India`;
}

// ─── Template D: Reply Dispatched Confirmation Page ─────────────────

function buildSuccessPage(name) {
  const safeName = escapeHtml(name?.trim() || 'Visitor');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reply Sent Successfully — Muhammed Shahid P</title>
</head>
<body style="margin:0;padding:0;background-color:#111214;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;-webkit-font-smoothing:antialiased;color:#F5F5F5;">
  <div style="text-align:center;padding:44px 32px;background-color:#18191D;border:1px solid #292A30;border-radius:14px;max-width:420px;margin:20px;position:relative;overflow:hidden;">
    <div style="position:absolute;top:0;left:0;right:0;height:3px;background-color:#A72BC2;"></div>
    
    <!-- Status Icon (Simple purple circle, no artificial glow) -->
    <div style="width:48px;height:48px;background-color:rgba(167,43,194,0.12);border:1px solid #A72BC2;border-radius:50%;margin:0 auto 16px auto;line-height:48px;font-size:20px;color:#A72BC2;font-weight:bold;">
      ✓
    </div>

    <h1 style="color:#F5F5F5;font-size:20px;font-weight:700;margin:0 0 10px 0;letter-spacing:-0.3px;">
      Reply Sent Successfully
    </h1>
    
    <p style="color:#A1A1AA;font-size:13px;margin:0 0 8px 0;line-height:1.6;">
      Your automated reply has been sent successfully to <strong style="color:#F5F5F5;">${safeName}</strong>.
    </p>

    <p style="color:#71717A;font-size:12px;margin:0 0 24px 0;">
      You can close this tab now.
    </p>

    <a href="https://shahid-pf.netlify.app" 
       style="display:inline-block;padding:11px 26px;background-color:#A72BC2;color:#FFFFFF;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;letter-spacing:0.2px;">
      Back to Portfolio
    </a>
  </div>
</body>
</html>`;
}

// ─── API Routes ─────────────────────────────────────────────────────

// POST /api/contact — Receive contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required'
      });
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    // 1. Build and send notification email to Shahid (Portfolio Owner)
    const notificationHtml = buildNotificationEmail({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage
    });
    const notificationText = buildNotificationText({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage
    });

    await sendEmail({
      to: process.env.EMAIL_USER,
      subject: `New Contact Message — Muhammed Shahid P`,
      html: notificationHtml,
      text: notificationText,
      senderName: 'Portfolio Inquiry'
    });

    // 2. Build and send automated acknowledgment reply to visitor
    const autoReplyHtml = buildAutoReplyEmail({ name: trimmedName });
    const autoReplyText = buildAutoReplyText({ name: trimmedName });

    try {
      await sendEmail({
        to: trimmedEmail,
        subject: 'Thank You for Contacting Me — Muhammed Shahid P',
        html: autoReplyHtml,
        text: autoReplyText,
        senderName: 'Muhammed Shahid P'
      });
    } catch (autoReplyErr) {
      console.warn('⚠️ Auto-reply to visitor could not be delivered:', autoReplyErr.message);
    }

    res.status(200).json({
      success: true,
      message: 'Email sent successfully'
    });

  } catch (error) {
    console.error('❌ Contact Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message
    });
  }
});

// GET /api/reply/:type — Send pre-written reply to visitor
app.get('/api/reply/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const { to, name } = req.query;

    if (!to) {
      return res.status(400).send('<h1>Missing required parameter: to</h1>');
    }

    const template = replyTemplates[type];

    if (!template) {
      return res.status(404).send(`<h1>Template "${type}" not found</h1>`);
    }

    const decodedName = name ? decodeURIComponent(name) : 'there';
    const decodedEmail = decodeURIComponent(to);

    const html = buildQuickReplyEmail({
      name: decodedName,
      type,
      body: template.body
    });
    const text = buildQuickReplyText({
      name: decodedName,
      body: template.body
    });

    await sendEmail({
      to: decodedEmail,
      subject: template.subject,
      html,
      text,
      senderName: 'Muhammed Shahid P'
    });

    res.status(200).send(buildSuccessPage(decodedName));

  } catch (error) {
    console.error('❌ Reply Error:', error);
    res.status(500).send(`
      <div style="background-color:#111214;color:#F5F5F5;font-family:sans-serif;text-align:center;padding:40px;min-height:100vh;">
        <h1 style="color:#ef4444;">Failed to send reply</h1>
        <p style="color:#A1A1AA;">${escapeHtml(error.message)}</p>
      </div>
    `);
  }
});

// GET /api/test-email — Test email delivery with stylized template
app.get('/api/test-email', async (req, res) => {
  try {
    const previewHtml = buildNotificationEmail({
      name: 'Design Preview (Test)',
      email: 'visitor@example.com',
      message: 'This is a live preview of your developer portfolio email message. It uses the exact theme of your portfolio: matte dark background (#111214), container (#18191D), card (#191A1F), subtle border (#292A30), and purple accent (#A72BC2), with the compulsory Thank You for Your Response button!'
    });
    const previewText = buildNotificationText({
      name: 'Design Preview (Test)',
      email: 'visitor@example.com',
      message: 'This is a live preview of your developer portfolio email message.'
    });

    await sendEmail({
      to: process.env.EMAIL_USER,
      subject: 'New Contact Message — Muhammed Shahid P (Design Preview)',
      html: previewHtml,
      text: previewText,
      senderName: 'Portfolio System'
    });
    res.json({ success: true, message: 'Test email sent successfully with updated template' });
  } catch (error) {
    console.error('Test email failed:', error);
    res.status(500).json({ success: false, message: 'Failed to send test email', error: error.message });
  }
});

// GET /api/health — Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', uptime: process.uptime() });
});

export {
  buildNotificationEmail,
  buildNotificationText,
  buildAutoReplyEmail,
  buildAutoReplyText,
  buildQuickReplyEmail,
  buildQuickReplyText,
  buildSuccessPage,
  escapeHtml
};

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
