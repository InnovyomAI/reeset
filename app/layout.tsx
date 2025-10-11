// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "REESET Truck & Trailer Ltd.",
  description:
    "Semi Truck Repair Garage – serving Manitoba with trusted repairs and maintenance for all commercial trucks and trailers.",
  metadataBase: new URL("https://www.reeset.ca"),

  keywords: [
    "truck repair",
    "semi trailer service",
    "Winnipeg truck garage",
    "fleet maintenance",
    "heavy truck repair",
    "Reeset Truck & Trailer"
  ],
  authors: [{ name: "REESET Truck & Trailer Ltd.", url: "https://www.reeset.ca" }],
  publisher: "REESET Truck & Trailer Ltd.",
  alternates: {
    canonical: "https://www.reeset.ca"
  },
  category: "Automotive Services",

  // ✅ Favicon + App Icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" }
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    other: [
      { rel: "android-chrome", url: "/android-chrome-192x192.png" },
      { rel: "android-chrome", url: "/android-chrome-512x512.png" }
    ]
  },

  manifest: "/manifest.json",

  // ✅ Open Graph (for social preview banner)
  openGraph: {
    title: "REESET Truck & Trailer Ltd.",
    description: "Semi Truck Repair Garage – reeset.ca",
    url: "https://www.reeset.ca",
    siteName: "REESET Truck & Trailer Ltd.",
    images: [
      {
        url: "https://www.reeset.ca/og-image.jpg", // 👈 absolute URL is mandatory for WhatsApp/LinkedIn
        width: 1200,
        height: 630,
        alt: "REESET Truck & Trailer Ltd. – Semi Truck Repair Garage"
      }
    ],
    locale: "en_CA",
    type: "website"
  },

  // ✅ Twitter + WhatsApp + LinkedIn preview
  twitter: {
    card: "summary_large_image",
    title: "REESET Truck & Trailer Ltd.",
    description: "Semi Truck Repair Garage – reeset.ca",
    images: ["https://www.reeset.ca/og-image.jpg"]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#ffffff" />
        <link rel="manifest" href="/manifest.json" />

        {/* ✅ Structured Data (JSON-LD for business info) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "REESET Truck & Trailer Ltd.",
              image: "https://www.reeset.ca/og-image.jpg",
              "@id": "https://www.reeset.ca/#business",
              url: "https://www.reeset.ca",
              telephone: "+1-204-952-4696",
              email: "info@reeset.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1787 Hekla Ave",
                addressLocality: "Winnipeg",
                addressRegion: "MB",
                postalCode: "R2R 0K3",
                addressCountry: "CA"
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 49.9288961,
                longitude: -97.1973056
              },
              openingHours: "Mo-Fr 08:00-18:00",
              description:
                "REESET Truck & Trailer Ltd. offers reliable semi-truck and trailer repair services in Winnipeg, Manitoba.",
              hasMap:
                "https://www.google.com/maps/place/Reeset+truck+%26+trailer+service+ltd/@49.9288961,-97.1973056,15z",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-204-952-4696",
                contactType: "customer service",
                areaServed: "CA",
                availableLanguage: ["English"]
              },
              areaServed: {
                "@type": "Place",
                name: "Manitoba, Canada"
              },
              paymentAccepted: ["Cash", "Debit Card", "Credit Card"]
            })
          }}
        />
      </head>

      <body className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
        <Header />
        <main className="flex-1">
          <div className="pt-6 md:pt-16">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
