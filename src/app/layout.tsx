import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RegexSage — Explain & test regex patterns",
  description: "Explain & test regex patterns. Powered by MiMo v2.5 Pro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
