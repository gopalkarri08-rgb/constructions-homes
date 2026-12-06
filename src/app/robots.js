const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://constructions.homes").replace(/\/$/, "");

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard", "/account", "/admin", "/r/", "/diary", "/payments", "/inspections", "/report", "/bids", "/changes", "/checkout", "/project"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
