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
  anthropic: { chat: "claude-haiku-5-5", photo: "claude-sonnet-5-5", second_opinion: "claude-opus-5-5", bid_compare: "claude-sonnet-5-5", contract_review: "claude-sonnet-5-5" },
  openai: { chat: "gpt-5-mini", photo: "gpt-5-mini", second_opinion: "gpt-5-mini", bid_compare: "gpt-5-mini", contract_review: "gpt-5-mini" },
  gemini: { chat: "gemini-2.5-flash", photo: "gemini-2.5-flash", second_opinion: "gemini-2.5-flash", bid_compare: "gemini-2.5-flash", contract_review: "gemini-2.5-flash" },
};

const MODEL_ENV = {
  chat: "ASSIST_MODEL",
  photo: "ASSIST_MODEL_PHOTO",
  second_opinion: "ASSIST_MODEL_SECOND_OPINION",
  bid_compare: "ASSIST_MODEL_BIDS",
  contract_review: "ASSIST_MODEL_BIDS",
};

export function modelFor(kind = "chat") {
  const provider = providerName();
  const override = (process.env[MODEL_ENV[kind]] || "").trim();
  return override || DEFAULT_MODELS[provider]?.[kind] || DEFAULT_MODELS[provider]?.chat || "";
}

// Generous ceilings: newer models can spend part of the budget reasoning before the
// visible answer, and the prompts already ask for short replies. Billing is per token
// actually used, so a higher ceiling does not raise the cost of a normal answer.
const MAX_OUTPUT_TOKENS = { chat: 2500, photo: 3000, second_opinion: 5000, bid_compare: 10000, contract_review: 10000 };
const TIMEOUTS = { bid_compare: 150_000, contract_review: 150_000, second_opinion: 80_000 };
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
  const files = input.files ?? (input.image ? [input.image] : []);
  const timeout = TIMEOUTS[kind] || TIMEOUT_MS;

  const system = systemPrompt(input.context, kind, input.language);
  const message = input.message || "Review this photo against the checklist for this step.";

  try {
    let reply;
    if (provider === "anthropic") reply = await callAnthropic(model, system, message, files, maxTokens, timeout);
    else if (provider === "openai") reply = await callOpenAI(model, system, message, files, maxTokens, timeout);
    else reply = await callGemini(model, system, message, files, maxTokens, timeout);
    return { reply: reply?.trim() || "No answer came back. Try again in a moment.", model };
  } catch (error) {
    console.error("assist failed", provider, error?.message);
    return { error: "The assistant is unavailable right now. Try again in a moment." };
  }
}

function systemPrompt(context, kind = "chat", language = "en") {
  return [
    language === "es"
      ? "Write your whole answer in Spanish (neutral Latin American Spanish, plain words). Keep code section numbers, product names and form names as written. The reference below is in English; translate what you use."
      : "If the homeowner writes in Spanish, answer in Spanish; otherwise answer in English.",
    "You help a US homeowner who is not a builder check work on their own custom-home or renovation site.",
    "Use the reference below as your source. Plain language, short bullet points.",
    kind === "contract_review"
      ? "You are reviewing a homeowner's construction contract. Be thorough and structured. You are not a lawyer: explain what the terms mean and what is missing so the homeowner can ask questions and take it to a construction attorney."
      : kind === "bid_compare"
      ? "You are comparing builder bids. Be thorough and structured; use tables where helpful. Never tell the homeowner which builder to hire; explain the differences so they can decide."
      : kind === "second_opinion"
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

async function post(url, headers, body, timeout = TIMEOUT_MS) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeout),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${data?.error?.message || "request failed"}`);
  }
  return data;
}

async function callAnthropic(model, system, message, files, maxTokens, timeout) {
  const content = [];
  for (const file of files) {
    if (file.mediaType === "application/pdf") {
      content.push({ type: "document", source: { type: "base64", media_type: "application/pdf", data: file.base64 } });
    } else {
      content.push({ type: "image", source: { type: "base64", media_type: file.mediaType, data: file.base64 } });
    }
  }
  content.push({ type: "text", text: message });
  const data = await post(
    "https://api.anthropic.com/v1/messages",
    { "x-api-key": process.env.ASSIST_API_KEY, "anthropic-version": "2023-06-01" },
    { model, max_tokens: maxTokens, system, messages: [{ role: "user", content }] },
    timeout,
  );
  const text = (data.content || [])
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n");
  if (data.stop_reason === "max_tokens") {
    console.warn("assist reply hit max_tokens", model, maxTokens);
    return `${text.trim()}\n\n_(Answer cut short. Ask a narrower question for the rest.)_`;
  }
  return text;
}

async function callOpenAI(model, system, message, files, maxTokens, timeout) {
  const content = [{ type: "text", text: message }];
  for (const file of files) {
    if (file.mediaType === "application/pdf") {
      content.push({ type: "file", file: { filename: file.name || "quote.pdf", file_data: `data:application/pdf;base64,${file.base64}` } });
    } else {
      content.push({ type: "image_url", image_url: { url: `data:${file.mediaType};base64,${file.base64}` } });
    }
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
    timeout,
  );
  return data.choices?.[0]?.message?.content || "";
}

async function callGemini(model, system, message, files, maxTokens, timeout) {
  const parts = files.map((file) => ({ inline_data: { mime_type: file.mediaType, data: file.base64 } }));
  parts.push({ text: message });
  const data = await post(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    { "x-goog-api-key": process.env.ASSIST_API_KEY },
    {
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts }],
      generationConfig: { maxOutputTokens: maxTokens },
    },
    timeout,
  );
  return (data.candidates?.[0]?.content?.parts || []).map((part) => part.text || "").join("\n");
}

function placeholder() {
  return { reply: `The assistant is not switched on yet. ${EDUCATIONAL_DISCLAIMER}` };
}
