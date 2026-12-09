/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  async headers() {
    const security = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=()" },
    ];
    return [
      { source: "/:path*", headers: security },
      // Share links carry a private token: never send it on to other sites.
      { source: "/r/:token*", headers: [{ key: "Referrer-Policy", value: "no-referrer" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    return [
      // One address only: www and the Vercel preview host send visitors (and search engines) to the apex domain.
      { source: "/:path*", has: [{ type: "host", value: "www.constructions.homes" }], destination: "https://constructions.homes/:path*", permanent: true },
      { source: "/get-started", destination: "/signup", permanent: false },
      { source: "/stage/1", destination: "/stage/site-preparation-foundation", permanent: true },
      { source: "/stage/2", destination: "/stage/framing", permanent: true },
      { source: "/stage/3", destination: "/stage/dry-in", permanent: true },
      { source: "/stage/4", destination: "/stage/mep-rough-in", permanent: true },
      { source: "/stage/5", destination: "/stage/insulation-air-sealing", permanent: true },
      { source: "/stage/6", destination: "/stage/drywall", permanent: true },
      { source: "/stage/7", destination: "/stage/interior-finishes", permanent: true },
      { source: "/stage/8", destination: "/stage/exterior-handover", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
