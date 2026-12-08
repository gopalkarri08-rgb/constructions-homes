import "server-only";
import crypto from "crypto";

/**
 * Dodo Payments (merchant of record). Keys live only in environment variables:
 * DODO_PAYMENTS_API_KEY, DODO_PAYMENTS_WEBHOOK_KEY, DODO_PAYMENTS_ENVIRONMENT (test_mode | live_mode),
 * and one product id per plan (see PRODUCT_ENV). Upgrades use a pay-what-you-want product whose
 * price the server sets to the difference between passes.
 */
const PRODUCT_ENV = {
  buyer: "DODO_PRODUCT_BUYER",
  renovation: "DODO_PRODUCT_RENOVATION",
  addition: "DODO_PRODUCT_ADDITION",
  full_pass: "DODO_PRODUCT_NEW_HOME",
  extension: "DODO_PRODUCT_EXTENSION",
  upgrade: "DODO_PRODUCT_UPGRADE",
};

export function dodoConfigured() {
  return Boolean(process.env.DODO_PAYMENTS_API_KEY && process.env.DODO_PAYMENTS_WEBHOOK_KEY && productId("full_pass"));
}

export function productId(kind) {
  return (process.env[PRODUCT_ENV[kind]] || "").trim() || null;
}

function baseUrl() {
  const key = process.env.DODO_PAYMENTS_API_KEY || "";
  const env = process.env.DODO_PAYMENTS_ENVIRONMENT || (key.startsWith("dodo_test_") ? "test_mode" : "live_mode");
  return env === "test_mode" ? "https://test.dodopayments.com" : "https://live.dodopayments.com";
}

/** Creates a hosted checkout. Returns { checkoutUrl, sessionId } or throws. */
export async function createCheckout({ productKind, amountMinor, email, name, returnUrl, metadata }) {
  const product = productId(productKind);
  if (!product) throw new Error(`No Dodo product set for ${productKind}`);
  const item = { product_id: product, quantity: 1 };
  if (productKind === "upgrade") item.amount = amountMinor;
  const response = await fetch(`${baseUrl()}/checkouts`, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      product_cart: [item],
      customer: { email, ...(name ? { name } : {}) },
      return_url: returnUrl,
      metadata,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.checkout_url) {
    throw new Error(`Dodo checkout ${response.status}: ${data?.message || data?.error || "failed"}`);
  }
  return { checkoutUrl: data.checkout_url, sessionId: data.session_id || null };
}

/**
 * Standard Webhooks verification: HMAC-SHA256 over "id.timestamp.body" with the base64 key after
 * "whsec_", compared against every "v1,<sig>" in the header, and the timestamp within 5 minutes.
 */
export function verifyWebhook(headers, rawBody) {
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  const header = headers.get("webhook-signature") || "";
  const secret = process.env.DODO_PAYMENTS_WEBHOOK_KEY || "";
  if (!id || !timestamp || !header || !secret) return false;
  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!Number.isFinite(age) || age > 300) return false;
  const key = secret.startsWith("whsec_") ? Buffer.from(secret.slice(6), "base64") : Buffer.from(secret, "utf8");
  const expected = crypto.createHmac("sha256", key).update(`${id}.${timestamp}.${rawBody}`).digest("base64");
  const wanted = Buffer.from(expected);
  return header.split(" ").some((part) => {
    const [version, signature] = part.split(",");
    if (version !== "v1" || !signature) return false;
    const given = Buffer.from(signature);
    return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
  });
}
