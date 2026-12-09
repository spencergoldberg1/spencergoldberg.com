import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { Contact, DraftBanner, Header } from "@/components/chrome";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.title}`, template: `%s | ${site.name}` },
  description: site.intro,
  robots: site.draft ? { index: false, follow: false } : undefined,
  openGraph: { title: site.name, description: site.intro, url: site.url, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-surface focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <DraftBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Contact />
      </body>
    </html>
  );
}
