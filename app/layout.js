import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { conference } from "@/content/conference";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const serif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-serif", display: "swap" });

const fullTitle = `${conference.title} | ${conference.name}`;

export const metadata = {
  metadataBase: new URL(conference.url),
  title: { default: fullTitle, template: `%s | ${conference.title}` },
  description: conference.description,
  keywords: ["SEISCON 2027", "SEISCON", "Sustainable Electronics", "Intelligent Sensing", "IIT Guwahati conference", "NIT Warangal", "NIT Kurukshetra", "6G Technologies"],
  openGraph: { type: "website", locale: "en_IN", url: conference.url, title: fullTitle, description: conference.description, siteName: conference.title },
  robots: { index: true, follow: true },
};

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: conference.name,
  alternateName: conference.title,
  startDate: conference.dates.startIso,
  endDate: conference.dates.endIso,
  eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
  location: { "@type": "Place", name: conference.venue, address: conference.address.join(", ") },
  url: conference.url,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <JsonLd data={eventSchema} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
