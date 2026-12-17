import type { Metadata } from "next";
import "./globals.css";
import { readContent } from "@/lib/store";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await readContent();
  return { title: settings.siteName, description: settings.tagline };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await readContent();
  return (
    <html lang="en" style={{ ["--accent" as string]: settings.accentColor }}>
      <body>{children}</body>
    </html>
  );
}
