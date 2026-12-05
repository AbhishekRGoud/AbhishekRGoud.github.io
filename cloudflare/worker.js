const ALLOWED_ORIGIN = "https://abhishekrgoud.github.io";
const MAX_FILE_BYTES = 4 * 1024 * 1024 - 1;
const ALLOWED_EXTENSIONS = new Set(["pdf", "doc", "docx", "txt"]);

function json(data, status = 200, origin = ALLOWED_ORIGIN) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    },
  });
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function clean(value, max) {
  return String(value ?? "").trim().replace(/[\u0000-\u001f\u007f]/g, "").slice(0, max);
}

function toBase64(bytes) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function verifyTurnstile(token, ip, secret) {
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true && result.hostname === "abhishekrgoud.github.io" && result.action === "contact";
}

async function validFile(file) {
  if (!file || file.size > MAX_FILE_BYTES) return false;
  const extension = file.name.split(".").pop().toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(extension)) return false;
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (extension === "pdf") return String.fromCharCode(...bytes.slice(0, 4)) === "%PDF";
  if (extension === "docx") return bytes[0] === 0x50 && bytes[1] === 0x4b;
  if (extension === "doc") return bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0;
  if (extension === "txt") {
    const sample = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
    return !sample.includes(0);
  }
  return false;
}

async function sendEmail(env, payload) {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": env.BREVO_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || result.code || `Brevo returned HTTP ${response.status}`);
  return result;
}

function buildAcknowledgementHtml(name) {
  const safeName = escapeHtml(name);
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#f3f6fb;font-family:Arial,Helvetica,sans-serif;color:#17243b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f3f6fb;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#ffffff;border-radius:14px;overflow:hidden;">
        <tr><td style="background-color:#101d38;padding:25px 30px;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td valign="middle" style="padding-right:13px;">
                <div style="width:48px;height:48px;line-height:48px;text-align:center;border-radius:12px;background-color:#1678d3;color:#ffffff;font-size:20px;font-weight:bold;">AG</div>
              </td>
              <td valign="middle">
                <div style="font-size:24px;line-height:1.25;font-weight:bold;color:#ffffff;">Abhishek Goud</div>
                <div style="margin-top:6px;color:#c5d5ec;font-size:11px;letter-spacing:2px;">BACKEND DEVELOPER</div>
                <div style="margin-top:7px;color:#e0eafa;font-size:13px;">Laravel &nbsp;•&nbsp; PHP &nbsp;•&nbsp; System Design</div>
              </td>
            </tr>
          </table>
        </td></tr>

        <tr><td style="padding:34px 30px 18px;">
          <p style="margin:0 0 20px;font-size:16px;line-height:1.6;">Hello ${safeName},</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#effaf4;border:1px solid #c9eed8;border-radius:10px;">
            <tr><td style="padding:19px 20px;">
              <div style="font-size:20px;line-height:1.4;font-weight:bold;color:#176b43;">&#10003; Enquiry received successfully</div>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.7;color:#365b49;">Thank you for reaching out. Your message has been received.</p>
            </td></tr>
          </table>

          <p style="margin:24px 0 12px;font-size:15px;line-height:1.85;color:#46536a;">
            I truly appreciate your interest in connecting with me. I'll personally review the details you've shared and aim to respond within <strong style="color:#1769c2;">24 hours.</strong>
          </p>
          <p style="margin:0;font-size:15px;line-height:1.85;color:#46536a;">
            Whether you're reaching out about a project, technical opportunity, collaboration, or a professional conversation, I look forward to learning more.
          </p>
          <p style="margin:24px 0 5px;font-size:15px;line-height:1.7;color:#46536a;">Thank you again for connecting.</p>
          <p style="margin:20px 0 0;font-size:15px;color:#46536a;">Best regards,</p>
        </td></tr>

        <tr><td style="padding:5px 30px 30px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:2px solid #e7edf6;">
            <tr><td style="padding-top:21px;">
              <div style="font-size:22px;line-height:1.4;font-weight:bold;color:#142b50;">Abhishek Goud</div>
              <div style="margin-top:4px;font-size:15px;font-weight:bold;color:#1876d2;">Backend Developer</div>
              <div style="margin-top:7px;font-size:13px;line-height:1.7;color:#66758d;">Building scalable, reliable and user-focused applications.</div>
              <div style="margin-top:11px;font-size:13px;line-height:1.9;color:#34445c;"><strong>Expertise:</strong> Laravel · PHP · Node.js · Python · MySQL · System Design</div>
              <div style="margin-top:12px;font-size:13px;line-height:2.1;color:#34445c;">
                <strong>Email:</strong> <a href="mailto:abhishek.goud1143@gmail.com" style="color:#1769c2;text-decoration:none;">abhishek.goud1143@gmail.com</a><br>
                <strong>Phone:</strong> <a href="tel:+917506225051" style="color:#1769c2;text-decoration:none;">+91 7506225051</a><br>
                <strong>LinkedIn:</strong> <a href="https://linkedin.com/in/abhishek-goud-636404135" style="color:#1769c2;text-decoration:none;">Connect with me</a><br>
                <strong>GitHub:</strong> <a href="https://github.com/AbhishekRGoud" style="color:#1769c2;text-decoration:none;">View my projects</a><br>
                <strong>Portfolio:</strong> <a href="https://abhishekrgoud.github.io/" style="color:#1769c2;text-decoration:none;">Visit my portfolio</a>
              </div>
            </td></tr>
          </table>
        </td></tr>

        <tr><td style="background-color:#101d38;padding:17px 24px;text-align:center;">
          <p style="margin:0;color:#c5d2e5;font-size:12px;line-height:1.7;">Thank you for connecting with Abhishek Goud.<br>This is an automated acknowledgement of your enquiry.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

async function handleContact(request, env) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > 5 * 1024 * 1024) return json({ ok: false, message: "The submitted form is too large." }, 413);

  const form = await request.formData();
  if (clean(form.get("_honey"), 200)) return json({ ok: true, message: "Thank you. Your enquiry has been received." });
  const startedAt = Number(form.get("form_started_at") || 0);
  if (!startedAt || Date.now() - startedAt < 2500 || Date.now() - startedAt > 2 * 60 * 60 * 1000) {
    return json({ ok: false, message: "Please refresh the page and try again." }, 400);
  }

  const name = clean(form.get("name"), 100);
  const company = clean(form.get("company"), 120);
  const email = clean(form.get("email"), 254).toLowerCase();
  const phone = clean(form.get("phone"), 24);
  const subject = clean(form.get("subject"), 160);
  const message = clean(form.get("message"), 5000);
  const consent = form.get("consent") === "I agree";
  const turnstileToken = clean(form.get("cf-turnstile-response"), 4096);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 7 || subject.length < 4 || message.length < 20 || !consent) {
    return json({ ok: false, message: "Please check the required fields and try again." }, 422);
  }

  const verified = await verifyTurnstile(turnstileToken, request.headers.get("CF-Connecting-IP"), env.TURNSTILE_SECRET_KEY);
  if (!verified) return json({ ok: false, message: "Bot verification failed. Please try again." }, 403);

  const attachment = form.get("attachment");
  let attachmentPayload = null;
  let attachmentInfo = null;
  if (attachment instanceof File && attachment.size > 0) {
    if (!(await validFile(attachment))) {
      return json({ ok: false, message: "Attach a valid PDF, DOC, DOCX or TXT file smaller than 4 MB." }, 422);
    }
    const safeName = attachment.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "enquiry-attachment";
    const bytes = new Uint8Array(await attachment.arrayBuffer());
    attachmentPayload = { name: safeName, content: toBase64(bytes) };
    attachmentInfo = { name: safeName, size: attachment.size };
  }
  const details = [
    ["Name", name], ["Company", company || "Not provided"], ["Email", email],
    ["Phone", phone], ["Subject", subject], ["Message", message],
  ].map(([label, value]) => `<p><strong>${label}:</strong><br>${escapeHtml(value).replace(/\n/g, "<br>")}</p>`).join("");

  try {
    await sendEmail(env, {
      sender: { name: env.FROM_NAME || "Abhishek Goud", email: env.FROM_EMAIL },
      to: [{ email: env.OWNER_EMAIL, name: "Abhishek Goud" }],
      replyTo: { email, name },
      subject: `Portfolio enquiry: ${subject}`,
      htmlContent: `<h2>New portfolio enquiry</h2>${details}${attachmentInfo ? `<p><strong>Attachment:</strong> ${escapeHtml(attachmentInfo.name)} (${Math.ceil(attachmentInfo.size / 1024)} KB) is attached to this email.</p>` : "<p>No attachment provided.</p>"}`,
      ...(attachmentPayload ? { attachment: [attachmentPayload] } : {}),
    });
  } catch (error) {
    console.error("OWNER_EMAIL_DELIVERY_FAILED:", error.message);
    return json({
      ok: false,
      message: "We couldn't deliver your enquiry right now. Please try again in a few minutes."
    }, 502);
  }

  try {
    await sendEmail(env, {
      sender: { name: env.FROM_NAME || "Abhishek Goud", email: env.FROM_EMAIL },
      to: [{ email, name }],
      subject: "Thank you for contacting Abhishek Goud",
      htmlContent: buildAcknowledgementHtml(name),
    });
  } catch (error) {
    console.error("Acknowledgement email failed:", error.message);
  }

  return json({ ok: true, message: "Your enquiry has been received. A confirmation email will be sent if the address can receive mail." });
}


export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (origin && origin !== ALLOWED_ORIGIN) return json({ ok: false, message: "Origin not allowed." }, 403, ALLOWED_ORIGIN);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin",
      }});
    }
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/api/contact") {
      try { return await handleContact(request, env); }
      catch (error) {
        console.error("Contact worker error:", error.message);
        return json({ ok: false, message: "An unexpected error occurred. Please try again." }, 500);
      }
    }
    return json({ ok: false, message: "Not found." }, 404);
  },
};
