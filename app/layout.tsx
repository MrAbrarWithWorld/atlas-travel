import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://getatlas.ca"),
  title: {
    default: "Atlas AI Technologies | Lead follow-up automation for small and growing businesses",
    template: "%s | Atlas",
  },
  description:
    "Atlas AI Technologies builds lead follow-up and workflow automation for small businesses in Toronto and the GTA. Free missed-lead audit. Plans from $29/month.",
  authors: [{ name: "Atlas AI Technologies" }],
  creator: "Atlas AI Technologies",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://getatlas.ca",
    siteName: "Atlas AI Technologies",
    title: "Atlas AI Technologies | Every lead answered in seconds",
    description:
      "Missed-call text-back, instant replies and follow-ups you approve. Free missed-lead audit. Plans from $29/month.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Atlas AI Technologies: every lead answered in seconds" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas AI Technologies | Every lead answered in seconds",
    description:
      "Missed-call text-back, instant replies and follow-ups you approve. Free audit. Founding prices from $29/month.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://getatlas.ca/#organization",
                "name": "Atlas AI Technologies",
                "legalName": "ATLAS AI TECHNOLOGIES",
                "url": "https://getatlas.ca",
                "logo": "https://getatlas.ca/icon-512.png",
                "email": "support@getatlas.ca",
                "sameAs": [
                  "https://play.google.com/store/apps/details?id=ca.getatlas.app"
                ],
                "description": "Lead follow-up and workflow automation for small and growing businesses in Toronto, across Canada and internationally. Also the maker of the Atlas AI Travel Planner app."
              },
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": "https://getatlas.ca/#business",
                "name": "Atlas AI Technologies",
                "legalName": "ATLAS AI TECHNOLOGIES",
                "url": "https://getatlas.ca/",
                "logo": "https://getatlas.ca/icon-512.png",
                "image": "https://getatlas.ca/og-image.png",
                "email": "support@getatlas.ca",
                "priceRange": "Automation plans $0\u2013$500 CAD setup; digital base & custom projects quoted separately.",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Toronto",
                  "addressRegion": "ON",
                  "addressCountry": "CA"
                },
                "areaServed": [
                  { "@type": "City", "name": "Toronto" },
                  { "@type": "City", "name": "Mississauga" },
                  { "@type": "City", "name": "Brampton" },
                  { "@type": "City", "name": "Vaughan" },
                  { "@type": "City", "name": "Markham" },
                  { "@type": "City", "name": "Richmond Hill" },
                  { "@type": "AdministrativeArea", "name": "Greater Toronto Area" },
                  { "@type": "Country", "name": "Canada" }
                ],
                "knowsAbout": [
                  "Lead follow-up automation",
                  "Missed-call text-back",
                  "Client intake portals",
                  "Reports and dashboards",
                  "Business process automation",
                  "AI assistant setup",
                  "Small business websites"
                ],
                "makesOffer": [
                  { "@type": "Offer", "name": "Free Missed-Lead Audit", "price": "0", "priceCurrency": "CAD" },
                  { "@type": "Offer", "name": "Lead Rescue", "price": "99", "priceCurrency": "CAD", "description": "$99 setup + $29/month, first month free" },
                  { "@type": "Offer", "name": "Follow-Up System", "price": "299", "priceCurrency": "CAD", "description": "$299 setup + $59/month" },
                  { "@type": "Offer", "name": "Your own AI assistant", "price": "249", "priceCurrency": "CAD", "description": "From CAD 249, fixed written quote first" }
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "Atlas AI Technologies",
                "url": "https://getatlas.ca"
              }
            ])
          }}
        />
        <script defer src="https://stats.getatlas.ca/script.js" data-website-id="9e86252e-6fd8-415e-88b9-86cd6402d7d9"></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300;1,9..40,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-atlas-bg text-atlas-text antialiased">
        {children}
      </body>
    </html>
  );
}
