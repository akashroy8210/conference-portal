import Link from "next/link";
import { conference } from "@/content/conference";
import { thematicAreas } from "@/content/tracks";

export default function AboutThematicRow() {
  const trackIcons = [
    (
      <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    (
      <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    (
      <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    (
      <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
    (
      <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    (
      <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
      </svg>
    ),
  ];

  return (
    <section id="overview" className="py-4 w-full">
      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto">
        
        {/* Bento Grid: Left About Card + Right Thematic Areas Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Bento Card (5 cols): About SEISCON 2027 */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-line p-7 sm:p-9 shadow-card flex flex-col justify-between space-y-6 relative overflow-hidden">
            
            <div className="space-y-4">
              <div className="font-display font-bold text-xl uppercase tracking-wider text-brand-blue">
                ABOUT
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy uppercase tracking-tight">
                SEISCON 2027
              </h2>

              <div className="space-y-3.5 font-body text-xl sm:text-[15px] text-navy/80 leading-relaxed">
                <p>
                  <strong>SEISCON 2027</strong> brings together leading academicians, researchers, scientists, industry professionals, and practitioners from across the globe to discuss emerging innovations, trends, and challenges in sustainable electronics, intelligent sensing, artificial intelligence, advanced communication technologies, and connected systems.
                </p>

                <p>
                  Organized by the <strong>Indian Institute of Technology Guwahati</strong>, this conference fosters interdisciplinary collaboration, knowledge exchange, and transformative technological solutions for a sustainable and intelligent future.
                </p>

                <p>
                  The conference will feature <strong> keynote addresses, technical paper sessions, tutorials, panel discussions, and industry exhibitions</strong> designed to facilitate dialogue and knowledge exchange between academia and industry.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <Link
                href="/about"
                className="font-body text-xs sm:text-sm font-semibold text-brand-blue hover:text-brand-blueHover hover:underline flex items-center gap-1"
              >
                <span>Learn more about SEISCON</span>
                <span>→</span>
              </Link>

              {/* Dot Grid Matrix Decoration */}
              <div className="grid grid-cols-6 gap-1 opacity-25" aria-hidden="true">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-brand-blue block" />
                ))}
              </div>
            </div>

          </div>

          {/* Right Bento Card (7 cols): Thematic Areas */}
          <div className="lg:col-span-6 bg-bentoSky border border-bentoSkyBorder rounded-3xl p-7 sm:p-9 shadow-card flex flex-col justify-between space-y-6">
            
            {/* Header with blue accent bar */}
            <div className="flex items-center gap-3">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy uppercase tracking-tight">
                THEMATIC AREAS
              </h2>
              <div className="w-12 h-1 bg-brand-blue rounded-full" />
            </div>

            {/* 6 Sub-Cards in a 3x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {thematicAreas.map((track, idx) => (
                <div
                  key={track.id}
                  className="bg-white rounded-2xl border border-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-extrabold text-2xl text-brand-blue">
                      {track.number}
                    </span>
                    <div>{trackIcons[idx]}</div>
                  </div>

                  <h3 className="font-display font-bold text-xs sm:text-[13px] text-brand-navy leading-snug">
                    {track.shortTitle}
                  </h3>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
