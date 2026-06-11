import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { hero } from "@/content/site";
import { plain } from "@/lib/emphasis";
import DemoNotice from "@/components/DemoNotice";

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

const title = "Wiser Societies";
const description = `${plain(hero.headline)}. A community of founders, researchers and builders creating AI for wiser decisions, a shared reality we can trust, clear sight, and coordination.`;

// metadataBase is intentionally unset: Next falls back to the Vercel
// production URL, so OG images resolve on the live deployment. Set it to the
// real domain once one exists.
export const metadata: Metadata = {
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
      <body className="min-h-full">
        {children}
        <DemoNotice />
      </body>
    </html>
  );
}
