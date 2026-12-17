import Link from "next/link";
import type { Content } from "@/lib/types";

export function safeHref(href: string): string {
  return /^(\/|#|https?:\/\/|mailto:|tel:)/i.test(href.trim()) ? href.trim() : "#";
}

export function Nav({ settings }: { settings: Content["settings"] }) {
  return (
    <header className="nav">
      <div className="container">
        <Link href="/" className="brand">{settings.siteName}</Link>
        <nav>
          <Link href="/#about">About</Link>
          <Link href="/#services">Services</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer({ settings }: { settings: Content["settings"] }) {
  return (
    <footer className="footer">
      <div className="container">{settings.footerText}</div>
    </footer>
  );
}
