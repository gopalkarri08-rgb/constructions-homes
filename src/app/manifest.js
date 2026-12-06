export default function manifest() {
  return {
    name: "Constructions.homes",
    short_name: "Constructions",
    description: "Stage-by-stage checklists for building a custom home.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: "#f7f5f0",
    theme_color: "#0f2233",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
