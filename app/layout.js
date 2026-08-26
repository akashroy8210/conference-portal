import { Oswald, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { conference } from "@/content/conference";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(conference.url),
  title: {
    default: "SEISCON 2027 | 2nd International Conference on Sustainable Electronics and Intelligent Sensing",
    template: `%s | SEISCON 2027`,
  },
  description: conference.description,
  keywords: [
    "SEISCON 2027",
    "Sustainable Electronics",
    "Intelligent Sensing",
    "IIT Guwahati Conference",
    "Cyber-Physical Systems",
    "6G Technologies",
    "TinyML",
    "Low-Power Sensing"
  ],
  authors: [{ name: conference.organizer.name, url: conference.organizer.url }],
  creator: conference.organizer.name,
  publisher: conference.organizer.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: conference.url,
    title: "SEISCON 2027 | 2nd International Conference on Sustainable Electronics and Intelligent Sensing",
    description: conference.description,
    siteName: "SEISCON 2027",
    images: [
      {
        url: conference.ogImage,
        width: 1200,
        height: 630,
        alt: "SEISCON 2027 at IIT Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEISCON 2027 | IIT Guwahati",
    description: conference.description,
    images: [conference.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    "name": conference.organizer.name,
    "alternateName": conference.organizer.shortName,
    "url": conference.organizer.url,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": conference.organizer.address.streetAddress,
      "addressLocality": conference.organizer.address.addressLocality,
      "addressRegion": conference.organizer.address.addressRegion,
      "postalCode": conference.organizer.address.postalCode,
      "addressCountry": "India"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "SEISCON 2027",
    "url": conference.url
  };

  return (
    <html lang="en" className={`${oswald.variable} ${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="font-body bg-cream text-ink flex flex-col min-h-screen">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="pt-4 sm:pt-6">
          <Navbar />
        </div>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
