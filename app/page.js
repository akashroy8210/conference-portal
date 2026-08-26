import HeroBento from "@/components/HeroBento";
import ConferenceMeta from "@/components/ConferenceMeta";
import AboutThematicRow from "@/components/AboutThematicRow";
import ProceedingsAwardsBento from "@/components/ProceedingsAwardsBento";
import IITGFeatureBento from "@/components/IITGFeatureBento";
import JsonLd from "@/components/JsonLd";
import { conference } from "@/content/conference";
import { thematicAreas } from "@/content/tracks";

export const metadata = {
  title: "CISCON 2027 | 2nd International Conference on Sustainable Electronics and Intelligent Sensing",
  description: "CISCON 2027 is the 2nd International Conference on Sustainable Electronics and Intelligent Sensing, organized by IIT Guwahati and held from 10–12 December 2027 in Guwahati, Assam, India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: conference.url,
    title: "CISCON 2027 | 2nd International Conference on Sustainable Electronics and Intelligent Sensing",
    description: "CISCON 2027 is the 2nd International Conference on Sustainable Electronics and Intelligent Sensing, organized by IIT Guwahati and held from 10–12 December 2027 in Guwahati, Assam, India.",
    siteName: "CISCON 2027",
    images: [
      {
        url: conference.ogImage,
        width: 1200,
        height: 630,
        alt: "CISCON 2027 at IIT Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CISCON 2027 | IIT Guwahati",
    description: "CISCON 2027 is the 2nd International Conference on Sustainable Electronics and Intelligent Sensing, organized by IIT Guwahati.",
    images: [conference.ogImage],
  },
};

export default function HomePage() {
  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": conference.name,
    "alternateName": "CISCON 2027",
    "description": conference.description,
    "startDate": conference.dates.startIso,
    "endDate": conference.dates.endIso,
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "eventStatus": "https://schema.org/EventScheduled",
    "location": {
      "@type": "Place",
      "name": conference.venue,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": conference.organizer.address.streetAddress,
        "addressLocality": conference.organizer.address.addressLocality,
        "addressRegion": conference.organizer.address.addressRegion,
        "postalCode": conference.organizer.address.postalCode,
        "addressCountry": "India"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 26.1878,
        "longitude": 91.6916
      }
    },
    "organizer": {
      "@type": "CollegeOrUniversity",
      "name": conference.organizer.name,
      "url": conference.organizer.url
    },
    "about": thematicAreas.map((t) => t.title)
  };

  return (
    <div className="w-full space-y-2 sm:space-y-4">
      <JsonLd data={eventJsonLd} />

      {/* Row 1: Hero — Bento Grid (Image 1: IITG Admin Building) */}
      <HeroBento />

      {/* Row 2: 4 Information Ribbon Metric Cards */}
      <ConferenceMeta />

      {/* Row 3: About CISCON 2027 & Thematic Areas */}
      <AboutThematicRow />

      {/* Row 4: Conference Proceedings & Awards */}
      <ProceedingsAwardsBento />

      {/* Row 5: Hosted by IIT Guwahati (Image 2: IIT-Guwahati-1) */}
      <IITGFeatureBento />
    </div>
  );
}
