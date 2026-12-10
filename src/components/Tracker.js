"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const VID = "ch_vid";
const SRC = "ch_src";
const REF = "ch_ref";
const YEAR = 60 * 60 * 24 * 365;

function privacyOptOut() {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
}

function readCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

function writeCookie(name, value, maxAge) {
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax; Secure`;
}

/** First visit sets where the visitor came from; later visits keep it (first touch). */
function attribution() {
  const params = new URLSearchParams(window.location.search);
  const ref = (params.get("ref") || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
  if (ref) writeCookie(REF, ref, 60 * 60 * 24 * 60);
  // A discount code in a shared link is kept for the checkout page.
  const code = (params.get("code") || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
  if (code) writeCookie("ch_code", code, 60 * 60 * 24 * 30);
  let src = readCookie(SRC);
  if (!src) {
    let host = "";
    try {
      host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
    } catch {}
    if (host === window.location.hostname.replace(/^www\./, "")) host = "";
    const value = {
      s: (params.get("utm_source") || (ref ? "partner" : host) || "direct").slice(0, 60),
      m: (params.get("utm_medium") || "").slice(0, 60),
      c: (params.get("utm_campaign") || "").slice(0, 80),
      h: host.slice(0, 80),
    };
    src = JSON.stringify(value);
    if (!privacyOptOut()) writeCookie(SRC, src, 60 * 60 * 24 * 90);
  }
  return src;
}

function visitorId() {
  if (privacyOptOut()) return "";
  let id = readCookie(VID);
  if (!id) {
    id = (crypto.randomUUID?.() || String(Math.random()).slice(2)).replace(/-/g, "").slice(0, 24);
    writeCookie(VID, id, YEAR);
  }
  return id;
}

/** Send one event. Safe to call from anywhere in the browser. */
export function track(name, extra = {}) {
  try {
    const body = JSON.stringify({ name, path: window.location.pathname, ...extra });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true });
  } catch {}
}

/**
 * Counts page views with a first-party ID (no third-party scripts, no ad cookies).
 * Browsers that send Global Privacy Control or Do Not Track are counted without an ID.
 */
export default function Tracker() {
  const pathname = usePathname();
  useEffect(() => {
    visitorId();
    attribution();
    track("pageview");
  }, [pathname]);
  return null;
}
