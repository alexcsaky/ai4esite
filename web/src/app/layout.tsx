import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wiser Societies — AI for epistemics & coordination",
  description:
    "Build the tools for a wiser civilisation. A community of founders, researchers and builders creating AI for cognitive sovereignty, a shared reality we can trust, clear sight, and coordination.",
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
