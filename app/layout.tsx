import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bridge Race – Free Online Browser Game",
    template: "%s | Bridge Race",
  },
  description:
    "Play Bridge Race online free — Play Bridge Race free online — no download, no account needed. No download, no account needed.",
  keywords: [
    "Bridge Race",
    "Bridge Race online",
    "Bridge Race free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "Bridge Race Team" }],
  creator: "Bridge Race",
  publisher: "Bridge Race",
  metadataBase: new URL("https://bridgerace.online"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Bridge Race",
    title: "Bridge Race – Free Online Browser Game",
    description:
      "Play Bridge Race free in your browser — Play Bridge Race free online — no download, no account needed.",
    url: "https://bridgerace.online",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bridge Race – Free Online Browser Game",
    description:
      "Play Bridge Race free online — no download, no account needed. Play free online!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Bridge Race",
              url: "https://bridgerace.online",
              description:
                "Play Bridge Race free online — no download, no account needed.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://bridgerace.online/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Bridge Race",
              url: "https://bridgerace.online",
              logo: {
                "@type": "ImageObject",
                url: "https://bridgerace.online/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://bridgerace.online/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
