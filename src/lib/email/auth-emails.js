import "server-only";
import { escapeHtml, SITE_URL } from "@/lib/email/send";

/**
 * Account emails (confirm sign-up, reset password, login link, email change, codes), sent by
 * our Supabase "Send Email" hook through Resend so they come from our domain and look like us.
 */
function layout({ preheader, title, intro, button, link, after, code }) {
  const html = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;background:#f7f5f0;font-family:Arial,Helvetica,sans-serif;color:#0f2233">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</span>
<div style="max-width:520px;margin:0 auto;padding:32px 20px">
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 22px"><tr>
    <td style="background:#0f2233;border-radius:8px;width:34px;height:34px;text-align:center;vertical-align:middle;color:#fb923c;font-weight:bold;font-size:16px">&#8962;</td>
    <td style="padding-left:10px;font-size:18px;font-weight:bold;color:#0f2233">Constructions<span style="color:#c2410c">.homes</span></td>
  </tr></table>
  <div style="background:#ffffff;border:1px solid #e3e0d8;border-radius:14px;padding:28px 24px">
    <h1 style="font-size:22px;line-height:1.3;margin:0 0 12px">${escapeHtml(title)}</h1>
    <p style="font-size:15px;line-height:1.6;color:#33475b;margin:0 0 22px">${intro}</p>
    ${code ? `<p style="font-size:30px;letter-spacing:8px;font-weight:bold;margin:0 0 22px;color:#0f2233">${escapeHtml(code)}</p>` : ""}
    ${link ? `<a href="${link}" style="display:inline-block;background:#c2410c;color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;padding:13px 22px;border-radius:8px">${escapeHtml(button)}</a>
    <p style="font-size:12px;line-height:1.6;color:#6b7a89;margin:22px 0 0">Button not working? Copy this link into your browser:<br><a href="${link}" style="color:#6b7a89;word-break:break-all">${link}</a></p>` : ""}
  </div>
  <p style="font-size:13px;line-height:1.6;color:#6b7a89;margin:18px 4px 0">${after}</p>
  <p style="font-size:12px;line-height:1.6;color:#8a96a3;margin:18px 4px 0">Constructions.homes · An independent guide for US homeowners. <a href="${SITE_URL}" style="color:#8a96a3">constructions.homes</a></p>
</div></body></html>`;
  const text = [title, "", intro.replace(/<[^>]+>/g, ""), code ? `\nCode: ${code}` : "", link ? `\n${button}: ${link}` : "", "", after.replace(/<[^>]+>/g, ""), "", "Constructions.homes"].join("\n");
  return { html, text };
}

const NOT_YOU = "If you did not ask for this, you can ignore this email. Nothing changes until the link is used.";

/** Builds the email for one hook call. Returns [{ to, subject, html, text }]. */
export function authEmails({ user, email_data: data }) {
  const type = data.email_action_type;
  const name = String(user?.user_metadata?.name || "").split(" ")[0];
  const hello = name ? `Hi ${escapeHtml(name)}, ` : "";
  const next = nextFrom(data.redirect_to, type);
  const link = (hash, kind = type) =>
    `${SITE_URL}/auth/callback?token_hash=${encodeURIComponent(hash)}&type=${encodeURIComponent(kind)}&next=${encodeURIComponent(next)}`;

  switch (type) {
    case "signup":
      return [{
        to: user.email,
        subject: "Confirm your email for Constructions.homes",
        ...layout({
          preheader: "One click and your account is ready.",
          title: "Confirm your email",
          intro: `${hello}thanks for signing up. Confirm this is your email and you will go straight to your project, where the free Framing stage is open.`,
          button: "Confirm my email",
          link: link(data.token_hash),
          after: `The link works for 24 hours. ${NOT_YOU}`,
        }),
      }];
    case "recovery":
      return [{
        to: user.email,
        subject: "Reset your Constructions.homes password",
        ...layout({
          preheader: "Choose a new password.",
          title: "Reset your password",
          intro: `${hello}someone asked to reset the password for this account. Use the button to choose a new one.`,
          button: "Choose a new password",
          link: link(data.token_hash),
          after: `The link works for 1 hour and only once. If you did not ask for this, ignore this email; your password stays the same.`,
        }),
      }];
    case "magiclink":
      return [{
        to: user.email,
        subject: "Your Constructions.homes login link",
        ...layout({ preheader: "Log in with one click.", title: "Log in", intro: `${hello}use the button to log in.`, button: "Log in", link: link(data.token_hash), after: `The link works once. ${NOT_YOU}` }),
      }];
    case "invite":
      return [{
        to: user.email,
        subject: "You are invited to Constructions.homes",
        ...layout({ preheader: "Set up your account.", title: "You are invited", intro: "You have been invited to Constructions.homes. Accept to set up your account.", button: "Accept the invite", link: link(data.token_hash), after: NOT_YOU }),
      }];
    case "email_change": {
      // With secure email change Supabase sends a confirmation to both addresses.
      const out = [];
      const newEmail = user.new_email;
      if (newEmail && data.token_hash) {
        out.push({ to: newEmail, subject: "Confirm your new email for Constructions.homes", ...layout({ preheader: "Confirm the change.", title: "Confirm your new email", intro: `Confirm that <strong>${escapeHtml(newEmail)}</strong> should be the email on your Constructions.homes account.`, button: "Confirm new email", link: link(data.token_hash, "email_change"), after: NOT_YOU }) });
      }
      if (data.token_hash_new) {
        out.push({ to: user.email, subject: "Confirm your email change on Constructions.homes", ...layout({ preheader: "Confirm the change.", title: "Confirm your email change", intro: `Someone asked to change this account's email to <strong>${escapeHtml(newEmail || "a new address")}</strong>. Confirm if that was you.`, button: "Confirm the change", link: link(data.token_hash_new, "email_change"), after: "If this was not you, do not click the link, and change your password." }) });
      }
      return out;
    }
    case "reauthentication":
      return [{
        to: user.email,
        subject: "Your Constructions.homes security code",
        ...layout({ preheader: "Your code is inside.", title: "Your security code", intro: "Enter this code to confirm it is you.", code: data.token, after: "The code expires soon. If you did not ask for it, change your password." }),
      }];
    default:
      return [{
        to: user.email,
        subject: "Constructions.homes account notice",
        ...layout({ preheader: "Account notice.", title: "Account notice", intro: "There was a change to your Constructions.homes account. If this was you, nothing else is needed.", after: "If this was not you, reset your password from the login page." }),
      }];
  }
}

/** Keeps the page the person was heading to, from the redirect our app gave Supabase. */
function nextFrom(redirectTo, type) {
  const fallback = type === "recovery" ? "/reset-password" : "/dashboard";
  try {
    const url = new URL(redirectTo || "", SITE_URL);
    const next = url.searchParams.get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  } catch {}
  return fallback;
}
