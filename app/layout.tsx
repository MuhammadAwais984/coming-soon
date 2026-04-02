import type { Metadata } from "next";

export const metadata: Metadata = {
  // ── Primary SEO ──────────────────────────────────────────────────────────
  title: "RHF Pakistan – Coming Soon | Empowering Pakistan's Future",
  description:
    "RHF Pakistan is launching soon. We are building something remarkable to serve Pakistan. Sign up to be the first to know when we go live.",
  keywords: [
    "RHF Pakistan",
    "rhfpakistan.com",
    "Pakistan",
    "coming soon",
    "launch",
  ],
  authors: [{ name: "RHF Pakistan", url: "https://rhfpakistan.com" }],
  creator: "RHF Pakistan",
  publisher: "RHF Pakistan",

  // ── Canonical & Robots ───────────────────────────────────────────────────
  alternates: {
    canonical: "https://rhfpakistan.com",
  },
  robots: {
    index: true,           // Allow Google to index so domain gets authority
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // ── Open Graph (Facebook / LinkedIn / WhatsApp previews) ─────────────────
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://rhfpakistan.com",
    siteName: "RHF Pakistan",
    title: "RHF Pakistan – Coming Soon",
    description:
      "Something big is coming to Pakistan. Stay tuned and be the first to experience it.",
    images: [
      {
        url: "https://rhfpakistan.com/og-image.png", // replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "RHF Pakistan – Coming Soon",
      },
    ],
  },

  // ── Twitter Card ─────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "RHF Pakistan – Coming Soon",
    description:
      "Something big is coming to Pakistan. Stay tuned and be the first to experience it.",
    images: ["https://rhfpakistan.com/og-image.png"],
    creator: "@rhfpakistan", // update if you have a Twitter handle
  },

  // ── Icons ────────────────────────────────────────────────────────────────
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  // ── Verification (add your actual codes when ready) ──────────────────────
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE",
  //   yandex: "YOUR_YANDEX_CODE",
  // },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Structured Data – Organization schema for Google Knowledge Panel */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "RHF Pakistan",
              url: "https://rhfpakistan.com",
              logo: "https://rhfpakistan.com/logo.png",
              description:
                "RHF Pakistan – launching soon with a mission to serve Pakistan.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "PK",
              },
              sameAs: [
                // Add your social profile URLs here
                // "https://www.facebook.com/rhfpakistan",
                // "https://twitter.com/rhfpakistan",
              ],
            }),
          }}
        />

        {/* Structured Data – WebSite schema for Google Sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "RHF Pakistan",
              url: "https://rhfpakistan.com",
            }),
          }}
        />

        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
