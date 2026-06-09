import type { Metadata, Viewport } from "next";
import "./globals.css";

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
  themeColor: "#fff9f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
