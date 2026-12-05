import type { Metadata } from "next";
import { ReactQueryProvider } from "../lib/react-query";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    template: "%s — protos-os",
    default: "protos-os",
  },
  description:
    "Twój osobisty system operacyjny. Zarządzaj celami, nawykami, planem dnia i finansami w jednym miejscu.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "protos-os",
    title: "protos-os",
    description:
      "Twój osobisty system operacyjny. Zarządzaj celami, nawykami, planem dnia i finansami w jednym miejscu.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "protos-os",
    description:
      "Twój osobisty system operacyjny. Zarządzaj celami, nawykami, planem dnia i finansami w jednym miejscu.",
  },
};

// Inline script runs before first paint to prevent flash of wrong theme.
// Reads localStorage "theme" → falls back to system preference.
const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch (_) {}
})();
`.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
