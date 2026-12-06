import "server-only";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";

/**
 * Single adapter for the stage assistant.
 *
 * Env:
 *   ASSIST_PROVIDER  "anthropic" | "openai" | "gemini"  (empty = placeholder reply)
 *   ASSIST_API_KEY   the key for that provider
 *   ASSIST_MODEL     optional model override (defaults below are small, low-cost models)
 *
 * Keep replies short: each call is billed by the provider.
 */
const DEFAULT_MODELS = {
  anthropic: "claude-haiku-5-5",
  openai: "gpt-5-mini",
  gemini: "gemini-2.5-flash",
};

const MAX_OUTPUT_TOKENS = 700;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const TIMEOUT_MS = 45_000;

export function assistConfigured() {
  const provider = providerName();
  return Boolean(provider && DEFAULT_MODELS[provider] && process.env.ASSIST_API_KEY);
}

function providerName() {
  return (process.env.ASSIST_PROVIDER || "").trim().toLowerCase();
}

/**
 * input: { context, message, image?: { base64, mediaType, size } }
 * context is plain text built from the stage content.
 */
export async function assist(input) {
  if (!assistConfigured()) return placeholder();
  const provider = providerName();
  const model = (process.env.ASSIST_MODEL || "").trim() || DEFAULT_MODELS[provider];

  if (input.image && input.image.size > MAX_IMAGE_BYTES) {
    return { error: "That photo is too large. Use one under 5 MB." };
  }

  const system = systemPrompt(input.context);
  const message = input.message || "Review this photo against the checklist for this step.";

  try {
    let reply;
    if (provider === "anthropic") reply = await callAnthropic(model, system, message, input.image);
    else if (provider === "openai") reply = await callOpenAI(model, system, message, input.image);
    else reply = await callGemini(model, system, message, input.image);
    return { reply: reply?.trim() || "No answer came back. Try again in a moment." };
  } catch (error) {
    console.error("assist failed", provider, error?.message);
    return { error: "The assistant is unavailable right now. Try again in a moment." };
  }
}

function systemPrompt(context) {
  return [
    "You help a US homeowner who is not a builder check work on their own custom-home or renovation site.",
    "Use the stage guidance below as your reference. Be concrete and brief: under 200 words, plain language, short bullet points.",
    "If a photo is attached, say what you can and cannot see in it. Never claim work passes or fails code from a photo; say what to check or ask, and who should confirm (the building inspector, engineer, or a licensed trade).",
    "End with one or two specific questions the homeowner can ask the builder.",
    "If something could be a safety hazard (gas, live electrical, structural), say to stop and get a licensed professional.",
    "",
    "Reference for this answer:",
    context,
  ].join("\n");
}

async function post(url, headers, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${data?.error?.message || "request failed"}`);
  }
  return data;
}

async function callAnthropic(model, system, message, image) {
  const content = [];
  if (image) {
    content.push({
      type: "image",
      source: { type: "base64", media_type: image.mediaType, data: image.base64 },
    });
  }
  content.push({ type: "text", text: message });
  const data = await post(
    "https://api.anthropic.com/v1/messages",
    { "x-api-key": process.env.ASSIST_API_KEY, "anthropic-version": "2023-06-01" },
    { model, max_tokens: MAX_OUTPUT_TOKENS, system, messages: [{ role: "user", content }] },
  );
  return (data.content || [])
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n");
}

async function callOpenAI(model, system, message, image) {
  const content = [{ type: "text", text: message }];
  if (image) {
    content.push({
      type: "image_url",
      image_url: { url: `data:${image.mediaType};base64,${image.base64}` },
    });
  }
  const data = await post(
    "https://api.openai.com/v1/chat/completions",
    { authorization: `Bearer ${process.env.ASSIST_API_KEY}` },
    {
      model,
      max_completion_tokens: MAX_OUTPUT_TOKENS,
      messages: [
        { role: "system", content: system },
        { role: "user", content },
      ],
    },
  );
  return data.choices?.[0]?.message?.content || "";
}

async function callGemini(model, system, message, image) {
  const parts = [];
  if (image) parts.push({ inline_data: { mime_type: image.mediaType, data: image.base64 } });
  parts.push({ text: message });
  const data = await post(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    { "x-goog-api-key": process.env.ASSIST_API_KEY },
    {
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts }],
      generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS },
    },
  );
  return (data.candidates?.[0]?.content?.parts || []).map((part) => part.text || "").join("\n");
}

function placeholder() {
  return { reply: `The assistant is not switched on yet. ${EDUCATIONAL_DISCLAIMER}` };
}
