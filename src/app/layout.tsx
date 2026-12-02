import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OLED Screensaver Studio",
  description:
    "True-black OLED screensaver player with burn-in protection, fullscreen playback, and Screen Wake Lock.",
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
