import Image from "next/image";
import Link from "next/link";
import { conference } from "@/content/conference";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  title: "About SEISCON 2027 | IIT Guwahati",
  description: "Learn more about the host institution IIT Guwahati, the Department of EEE, Guwahati City, and the academic ecosystem of SEISCON 2027.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": conference.url,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About SEISCON 2027",
        "item": `${conference.url}/about`,
      },
    ],
  };

  const rankings = [
    {
      icon: (
        <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      rank: "8th",
      title: "IN ENGINEERING",
      source: "NIRF 2026",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      rank: "11th",
      title: "OVERALL",
      source: "NIRF 2025",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      rank: "334th",
      title: "QS WORLD UNIVERSITY",
      source: "RANKINGS 2026",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      rank: "801–1000",
      title: "TIMES HIGHER EDUCATION",
      source: "WORLD UNIVERSITY RANKINGS 2025",
    },
  ];

  const eeeHighlights = [
    {
      icon: "👥",
      title: "World-class Faculty",
    },
    {
      icon: "🔬",
      title: "State-of-the-art Laboratories",
    },
    {
      icon: "💡",
      title: "Research & Innovation",
    },
    {
      icon: "🤝",
      title: "Industry Collaboration",
    },
  ];

  const cityHighlights = [
    {
      icon: (
        <div className="p-2 bg-iceBlue rounded-xl border border-borderBlue flex items-center justify-center">
          <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
      ),
      title: "Cultural Hub",
      desc: "Rich in heritage with landmarks like Kamakhya Temple, Umananda Island and Assam State Museum.",
    },
    {
      icon: (
        <div className="p-2 bg-iceBlue rounded-xl border border-borderBlue flex items-center justify-center">
          <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
      ),
      title: "Economic Center",
      desc: "A growing hub for industries, startups, and services with strong connectivity to Southeast Asia.",
    },
    {
      icon: (
        <div className="p-2 bg-iceBlue rounded-xl border border-borderBlue flex items-center justify-center">
          <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <rect x="4" y="3" width="16" height="15" rx="2.5" />
            <line x1="4" y1="10" x2="20" y2="10" />
            <circle cx="8" cy="14" r="1.5" />
            <circle cx="16" cy="14" r="1.5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 21l2-3m8 3l-2-3" />
          </svg>
        </div>
      ),
      title: "Well Connected",
      desc: "Excellent air, rail and road connectivity making it easily accessible from across India and abroad.",
    },
    {
      icon: (
        <div className="p-2 bg-iceBlue rounded-xl border border-borderBlue flex items-center justify-center">
          <svg className="w-5 h-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 01-9-9c0-4.97 4.03-9 9-9 4.14 0 7.64 2.8 8.67 6.64.12.44-.22.86-.67.86H12v10.5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 12l4.5 4.5" />
          </svg>
        </div>
      ),
      title: "Natural Beauty",
      desc: "Beautiful landscapes, riverfronts, hills and greenery offering a perfect blend of nature and modern living.",
    },
  ];

  return (
    <div className="py-4 sm:py-6 space-y-5 sm:space-y-6 w-full">
      <JsonLd data={jsonLdData} />

      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto space-y-5 sm:space-y-6">
        
        {/* ROW 1: ABOUT HERO BANNER CARD */}
        <section className="bg-white rounded-3xl border border-line shadow-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Left Column (5 cols): Typography on soft white/sky background */}
            <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 space-y-3 z-10">
              <div className="font-display font-bold text-xs uppercase tracking-wider text-brand-blue">
                ABOUT
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-navy tracking-tight leading-[1.04]">
                About<br />
                SEISCON 2027
              </h1>

              <p className="font-body text-xs sm:text-sm text-brand-blue font-medium leading-relaxed max-w-sm pt-1">
                Learn more about the host institution, the city and the academic ecosystem.
              </p>

              <div className="w-12 h-1 bg-brand-blue rounded-full mt-3" />
            </div>

            {/* Right Column (7 cols): Real IITG Admin Building Photograph */}
            <div className="lg:col-span-7 relative h-[280px] sm:h-[360px] lg:h-[420px] w-full">
              <Image
                src="/IITG_administrative_bldg.jpg"
                alt="IIT Guwahati Administrative Complex"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent lg:block hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent lg:hidden block" />
            </div>

          </div>
        </section>

        {/* ROW 2: ABOUT IIT GUWAHATI */}
        <section className="bg-white rounded-3xl border border-line shadow-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column (5 cols): Real IITG Scenic Campus & Lakes */}
            <div className="lg:col-span-5 relative h-full w-full min-h-[300px] sm:min-h-[360px]">
              <Image
                src="/IIT-Guwahati-1.jpg"
                alt="IIT Guwahati Scenic Campus with Lakes and Hills"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-white via-white/40 to-transparent lg:block hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent lg:hidden block" />
            </div>

            {/* Right Column (7 cols): Institutional Overview & 4 Metrics */}
            <div className="lg:col-span-7 space-y-5 p-7 sm:p-10 lg:p-12">
              <div className="space-y-1">
                <div className="font-display font-bold text-xs uppercase tracking-wider text-brand-blue">
                  ABOUT
                </div>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy uppercase tracking-tight">
                  IIT GUWAHATI
                </h2>
                <div className="w-12 h-1 bg-brand-blue rounded-full" />
              </div>

              <div className="space-y-3.5 font-body text-xs sm:text-[13px] text-navy/80 leading-relaxed">
                <p>
                  Established in 1994, the Indian Institute of Technology Guwahati is a premier technical institution situated on a sprawling 285-hectare riverside campus in Northeast India. It offers a comprehensive range of programs across engineering, science, healthcare, and management, supported by world-class infrastructure and state-of-the-art research facilities. By bridging academic excellence with regional development, the institute has become a vital hub for innovation and advanced learning.
                </p>
                <p>
                  As of early 2026, IIT Guwahati continues to maintain its elite status, ranking 7th in Engineering and 11th Overall in the NIRF 2025 rankings. Globally, it has climbed to 334th in the QS World University Rankings 2026 and holds a prestigious position in the 801–1000 band of the Times Higher Education World University Rankings 2025. The institute remains a global leader in sustainability, specifically recognized for its contributions to affordable energy and infrastructure innovation.
                </p>
              </div>

              {/* 4 Ranking Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {rankings.map((r, i) => (
                  <div
                    key={i}
                    className="p-4 bg-bentoSky/60 rounded-2xl border border-bentoSkyBorder space-y-1 text-center sm:text-left flex flex-col justify-between"
                  >
                    <div className="pb-1">{r.icon}</div>
                    <div className="font-display font-extrabold text-xl sm:text-2xl text-brand-blue leading-tight">
                      {r.rank}
                    </div>
                    <div className="font-display font-bold text-[10px] text-brand-navy leading-tight uppercase">
                      {r.title}
                    </div>
                    <div className="font-body text-[9px] text-navy/60 leading-tight">
                      {r.source}
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>

        {/* ROW 3: ABOUT THE DEPARTMENT OF EEE */}
        <section className="bg-bentoSky border border-bentoSkyBorder rounded-3xl p-7 sm:p-10 lg:p-12 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column (7 cols): EEE Department Details & 4 Feature Badges */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1">
                <div className="font-display font-bold text-xs uppercase tracking-wider text-brand-blue">
                  ABOUT THE
                </div>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy uppercase tracking-tight">
                  DEPARTMENT OF EEE
                </h2>
                <div className="w-12 h-1 bg-brand-blue rounded-full" />
              </div>

              <div className="space-y-3.5 font-body text-xs sm:text-[13px] text-navy/80 leading-relaxed">
                <p>
                  The Department of Electronics & Electrical Engineering (EEE) is one of the leading departments at IIT Guwahati, known for its academic excellence, cutting-edge research and innovation. The department offers a dynamic environment for learning and discovery with state-of-the-art laboratories and experienced faculty.
                </p>
                <p>
                  Our programs span undergraduate, postgraduate and doctoral levels, with specializations in areas such as Power Systems, Control & Automation, Signal Processing, VLSI, Embedded Systems, Communication and more. The department actively collaborates with industries and research organizations to address real-world challenges and drive technological advancements.
                </p>
              </div>

              {/* 4 Feature Badges (White Sub-cards) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {eeeHighlights.map((h, i) => (
                  <div
                    key={i}
                    className="p-3.5 bg-white rounded-2xl border border-white shadow-sm text-center flex flex-col items-center justify-center space-y-1.5"
                  >
                    <span className="text-xl">{h.icon}</span>
                    <span className="font-display font-bold text-[11px] text-brand-navy leading-tight">
                      {h.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (5 cols): Department of EEE Real Academic Complex Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] sm:aspect-[1/1] w-full rounded-3xl overflow-hidden shadow-md group bg-navy">
                <Image
                  src="/IITG_administrative_bldg.jpg"
                  alt="IIT Guwahati Department of Electronics and Electrical Engineering Complex"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 right-4 bg-brand-navy/95 text-white font-oswald font-bold text-sm px-3.5 py-1 rounded-xl border border-white/20">
                  EEE
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="font-display font-bold text-sm block">
                    Electronics & Electrical Engineering Complex
                  </span>
                  <span className="font-body text-xs text-sky-light/80">
                    Advanced Computing, Sensors & VLSI Laboratories
                  </span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ROW 4: ABOUT GUWAHATI CITY */}
        <section className="bg-white rounded-3xl border border-line p-7 sm:p-10 lg:p-12 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column (5 cols): Scenic Guwahati City & River Landscape */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] sm:aspect-[1/1] w-full rounded-3xl overflow-hidden border border-line shadow-sm group">
                <Image
                  src="/10-kamakhya-temple-guwahati-dispur-assam-city-hero-new.jpg"
                  alt="Guwahati City - Gateway to Northeast India and Kamakhya Temple"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="font-display font-bold text-sm block">
                    Kamakhya Heritage & Guwahati City
                  </span>
                  <span className="font-body text-xs text-sky-light/80">
                    Gateway to Northeast India
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): City Overview & 4 Highlights with Icon Badges */}
            <div className="lg:col-span-7 space-y-5 relative overflow-hidden">
              <div className="space-y-1">
                <div className="font-display font-bold text-xs uppercase tracking-wider text-brand-blue">
                  ABOUT
                </div>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy uppercase tracking-tight">
                  GUWAHATI CITY
                </h2>
                <div className="w-12 h-1 bg-brand-blue rounded-full" />
              </div>

              <p className="font-body text-xs sm:text-[13px] text-navy/80 leading-relaxed max-w-xl">
                Guwahati, the gateway to Northeast India, is a vibrant city on the banks of the Brahmaputra River. It is the largest city in Assam and a major center for education, commerce, culture and connectivity in the region.
              </p>

              {/* 4 City Highlights */}
              <div className="space-y-3.5 pt-1">
                {cityHighlights.map((c, i) => (
                  <div key={i} className="flex items-start gap-3.5 text-xs sm:text-[13px]">
                    <div className="flex-shrink-0 mt-0.5">{c.icon}</div>
                    <div className="space-y-0.5">
                      <div className="font-display font-bold text-brand-navy text-sm">
                        {c.title}
                      </div>
                      <div className="font-body text-navy/70 leading-relaxed text-xs sm:text-[13px]">
                        {c.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dot Grid Matrix Decoration */}
              <div className="absolute bottom-0 right-0 grid grid-cols-6 gap-1 opacity-25 pointer-events-none hidden sm:grid" aria-hidden="true">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-brand-blue block" />
                ))}
              </div>

            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
