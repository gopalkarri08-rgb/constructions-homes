import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RegisterSW from "@/components/RegisterSW";
import { Suspense } from "react";
import NavProgress from "@/components/NavProgress";
import Tracker from "@/components/Tracker";
import { getViewer } from "@/lib/session";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-face",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body-face",
});

export const metadata = {
  metadataBase: new URL("https://constructions.homes"),
  title: {
    default: "Constructions.homes",
    template: "%s · Constructions.homes",
  },
  description:
    "An independent stage-by-stage guide for US homeowners building a custom home, renovating, adding on or buying new from a builder. We don't build houses. We help you check the work.",
  applicationName: "Constructions.homes",
  twitter: { card: "summary_large_image" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Constructions.homes",
    title: "Constructions.homes",
    description:
      "An independent stage-by-stage guide that helps US homeowners understand what should be done, why, and how to verify it.",
  },
};

export const viewport = {
  themeColor: "#f7f5f0",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  const viewer = await getViewer();

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-cream">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Suspense fallback={null}>
          <NavProgress />
        </Suspense>
        <Header user={viewer.user} />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer user={viewer.user} />
        <RegisterSW />
        <Tracker />
      </body>
    </html>
  );
}
