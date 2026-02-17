import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#000000",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "REMAKE FITNESS | Unleash Your Potential",
    template: "%s | REMAKE FITNESS",
  },
  description: "Join the elite at Remake Fitness. State-of-the-art equipment, expert coaching, and a community built for serious athletes. Start your transformation today.",
  applicationName: "Remake Fitness",
  authors: [{ name: "Remake Fitness Team" }],
  keywords: ["gym", "fitness", "bodybuilding", "crossfit", "personal training", "health club", "strength training"],
  metadataBase: new URL('https://remakefitness.com'),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://remakefitness.com",
    title: "REMAKE FITNESS | Unleash Your Potential",
    description: "High-end gym for serious athletes. Join Remake Fitness today.",
    siteName: "Remake Fitness",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Remake Fitness Gym Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "REMAKE FITNESS | Unleash Your Potential",
    description: "High-end gym for serious athletes. Join Remake Fitness today.",
    images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "name": "Remake Fitness",
    "image": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
    "description": "High-end gym for serious athletes. State-of-the-art equipment and elite coaching.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Fitness Blvd", // Update with real address if known
      "addressLocality": "Gym City",
      "addressRegion": "ST",
      "postalCode": "12345",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.7749, // Update with real coordinates
      "longitude": -122.4194
    },
    "url": "https://remakefitness.com",
    "telephone": "+11234567890",
    "priceRange": "$$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ]
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} antialiased bg-white text-black`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
