import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

const title = "Wiser Societies — AI for epistemics & coordination";
const description =
  "Build the tools for a wiser civilisation. A community of founders, researchers and builders creating AI for cognitive sovereignty, a shared reality we can trust, clear sight, and coordination.";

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ef" },
    { media: "(prefers-color-scheme: dark)", color: "#15110b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
