import { NextResponse } from "next/server";
import { CLIENT_EVENTS, recordEvent } from "@/lib/track";

// Simple per-instance limit so one browser cannot flood the table.
const hits = new Map();
function allowed(key) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length <= 60;
}

export async function POST(request) {
  let body = {};
  try {
    body = JSON.parse((await request.text()).slice(0, 2000));
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  const name = String(body.name || "");
  // Share links carry private tokens: never store them.
  const path = String(body.path || "").slice(0, 200).replace(/^\/(r|p)\/.+$/, "/$1/[link]");
  if (!CLIENT_EVENTS.has(name) || !path.startsWith("/")) return new NextResponse(null, { status: 204 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowed(ip)) return new NextResponse(null, { status: 204 });
  await recordEvent(name, { path });
  return new NextResponse(null, { status: 204 });
}
