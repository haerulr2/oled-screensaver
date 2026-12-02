import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://oled-screensaver.vercel.app";
const SITE_TITLE = "OLED Screensaver Studio";
const SITE_DESCRIPTION =
  "True-black (#000000) OLED screensaver web app with burn-in protection, fullscreen playback, custom accent colors, and Screen Wake Lock.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_TITLE,
  keywords: [
    "OLED Screensaver",
    "True Black",
    "Burn-in Protection",
    "Pixel Shift Clock",
    "Fullscreen Screensaver",
    "Screen Wake Lock",
    "AMOLED",
    "Next.js",
  ],
  authors: [{ name: "Haerul Fajar", url: "https://haerulr2.dev" }],
  creator: "Haerul Fajar",
  publisher: "Haerul Fajar",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_TITLE,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "OLED Screensaver Studio — True-black #000000 OLED screensaver",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@haerulr2",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full dark antialiased">
      <body className="min-h-full flex flex-col bg-black text-neutral-100 selection:bg-white/20">
        {children}
      </body>
    </html>
  );
}
