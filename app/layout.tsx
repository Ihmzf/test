import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lithio playground",
  description: "A small Next.js app for testing Lithio.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
