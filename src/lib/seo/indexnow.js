import "server-only";

/** IndexNow key; the same value is served at /<key>.txt so search engines can verify ownership. */
export const INDEXNOW_KEY = "c5543b17a039b2c1229e87cadf1b511a";
const HOST = "constructions.homes";

/** Tell Bing (and other IndexNow engines) that these URLs changed. Never throws. */
export async function submitIndexNow(urls) {
  const list = [...new Set(urls)].filter(Boolean).slice(0, 10000);
  if (!list.length) return { submitted: 0 };
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList: list }),
    });
    return { submitted: list.length, status: res.status };
  } catch (error) {
    return { submitted: 0, error: String(error?.message || error) };
  }
}
