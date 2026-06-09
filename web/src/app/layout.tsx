import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { hero } from "@/content/site";
import { plain } from "@/lib/emphasis";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});
const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
});

const title = "Wiser Societies — AI for epistemics & coordination";
const description = `${plain(hero.headline)}. A community of founders, researchers and builders creating AI for cognitive sovereignty, a shared reality we can trust, clear sight, and coordination.`;

// NOTE: update metadataBase to the real production domain before launch.
export const metadata: Metadata = {
  metadataBase: new URL("https://wisersocieties.org"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Wiser Societies",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fff9f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${hanken.variable} ${instrument.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
