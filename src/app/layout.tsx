import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { personal } from "@/content/site";

// NOTE: next/font/google requires network access to fonts.googleapis.com at
// build time. If your environment has that access, you can swap this back to:
//   import { Geist, Geist_Mono } from "next/font/google";
// For environments without it, we fall back to local system font stacks
// defined directly in globals.css (--font-geist-sans / --font-geist-mono
// variables), which still gives a clean geometric sans + mono pairing.

const siteUrl = "https://example.com"; // TODO: replace with your real domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} — ${personal.tagline}`,
    template: `%s — ${personal.name}`,
  },
  description: personal.subheadline,
  keywords: [
    "enterprise software engineer",
    "operational intelligence",
    "distributed systems",
    "AI decision support",
    "supply chain platform",
    "emergency operations platform",
    "system architecture",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${personal.name} — ${personal.tagline}`,
    description: personal.subheadline,
    siteName: `${personal.name}`,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — ${personal.tagline}`,
    description: personal.subheadline,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    url: siteUrl,
    alumniOf: personal.education.school,
    sameAs: [personal.github, personal.linkedin],
    description: personal.subheadline,
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="noise-overlay" aria-hidden="true" />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
