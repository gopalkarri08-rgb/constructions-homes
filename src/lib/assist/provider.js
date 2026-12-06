import "server-only";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/disclaimer";

/**
 * Single adapter for the stage assistant.
 *
 * Env:
 *   ASSIST_PROVIDER  "anthropic" | "openai" | "gemini"  (empty = placeholder reply)
 *   ASSIST_API_KEY   the key for that provider
 *   ASSIST_MODEL                optional override for chat answers
 *   ASSIST_MODEL_PHOTO          optional override for photo reviews
 *   ASSIST_MODEL_SECOND_OPINION optional override for detailed second opinions
 *
 * Each kind of request uses a model suited to it: a fast, cheap model for chat,
 * a stronger model for reading construction photos, and the strongest model for
 * the limited "second opinion".
 */
const DEFAULT_MODELS = {
  anthropic: { chat: "claude-haiku-5-5", photo: "claude-sonnet-5-5", second_opinion: "claude-opus-5-5" },
  openai: { chat: "gpt-5-mini", photo: "gpt-5-mini", second_opinion: "gpt-5-mini" },
  gemini: { chat: "gemini-2.5-flash", photo: "gemini-2.5-flash", second_opinion: "gemini-2.5-flash" },
};

const MODEL_ENV = {
  chat: "ASSIST_MODEL",
  photo: "ASSIST_MODEL_PHOTO",
  second_opinion: "ASSIST_MODEL_SECOND_OPINION",
};

export function modelFor(kind = "chat") {
  const provider = providerName();
  const override = (process.env[MODEL_ENV[kind]] || "").trim();
  return override || DEFAULT_MODELS[provider]?.[kind] || DEFAULT_MODELS[provider]?.chat || "";
}

const MAX_OUTPUT_TOKENS = { chat: 700, photo: 900, second_opinion: 1400 };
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
 * input: { context, message, kind?: "chat" | "photo" | "second_opinion", image?: { base64, mediaType, size } }
 * context is plain text built from the stage content.
 */
export async function assist(input) {
  if (!assistConfigured()) return placeholder();
  const provider = providerName();
  const kind = input.kind || "chat";
  const model = modelFor(kind);
  const maxTokens = MAX_OUTPUT_TOKENS[kind] || MAX_OUTPUT_TOKENS.chat;

  if (input.image && input.image.size > MAX_IMAGE_BYTES) {
    return { error: "That photo is too large. Use one under 5 MB." };
  }

  const system = systemPrompt(input.context, kind);
  const message = input.message || "Review this photo against the checklist for this step.";

  try {
    let reply;
    if (provider === "anthropic") reply = await callAnthropic(model, system, message, input.image, maxTokens);
    else if (provider === "openai") reply = await callOpenAI(model, system, message, input.image, maxTokens);
    else reply = await callGemini(model, system, message, input.image, maxTokens);
    return { reply: reply?.trim() || "No answer came back. Try again in a moment.", model };
  } catch (error) {
    console.error("assist failed", provider, error?.message);
    return { error: "The assistant is unavailable right now. Try again in a moment." };
  }
}

function systemPrompt(context, kind = "chat") {
  return [
    "You help a US homeowner who is not a builder check work on their own custom-home or renovation site.",
    "Use the reference below as your source. Plain language, short bullet points.",
    kind === "second_opinion"
      ? "This is a detailed second opinion: be thorough (up to 400 words), look closely at every visible detail, and say how confident you are in each point."
      : kind === "photo"
        ? "Be concrete: under 250 words."
        : "Be concrete and brief: under 200 words.",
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

async function callAnthropic(model, system, message, image, maxTokens) {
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
    { model, max_tokens: maxTokens, system, messages: [{ role: "user", content }] },
  );
  return (data.content || [])
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n");
}

async function callOpenAI(model, system, message, image, maxTokens) {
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
      max_completion_tokens: maxTokens,
      messages: [
        { role: "system", content: system },
        { role: "user", content },
      ],
    },
  );
  return data.choices?.[0]?.message?.content || "";
}

async function callGemini(model, system, message, image, maxTokens) {
  const parts = [];
  if (image) parts.push({ inline_data: { mime_type: image.mediaType, data: image.base64 } });
  parts.push({ text: message });
  const data = await post(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    { "x-goog-api-key": process.env.ASSIST_API_KEY },
    {
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts }],
      generationConfig: { maxOutputTokens: maxTokens },
    },
  );
  return (data.candidates?.[0]?.content?.parts || []).map((part) => part.text || "").join("\n");
}

function placeholder() {
  return { reply: `The assistant is not switched on yet. ${EDUCATIONAL_DISCLAIMER}` };
}
