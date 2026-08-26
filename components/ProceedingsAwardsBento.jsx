import Link from "next/link";

export default function ProceedingsAwardsBento() {
  return (
    <section id="proceedings" className="py-4 w-full">
      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto">
        
        {/* Bento Grid: Left Proceedings Card + Right Awards Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          {/* Left Card: Conference Proceedings */}
          <div className="bg-bentoSky border border-bentoSkyBorder rounded-3xl p-7 sm:p-8 shadow-card flex flex-col sm:flex-row items-center justify-between gap-6">
            
            <div className="space-y-3.5 flex-1">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy uppercase tracking-tight">
                CONFERENCE PROCEEDINGS
              </h2>

              <p className="font-body text-xl sm:text-[15px] text-navy/80 leading-relaxed">
                The accepted papers will be published in Springer conference proceedings, which will be indexed in reputed databases such as Scopus. Authors of accepted papers will have the opportunity to present their work at the conference and engage with a global audience of experts and practitioners in the field.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center font-body text-xs font-semibold px-5 py-2.5 bg-brand-blue text-white hover:bg-brand-blueHover rounded-full shadow-button transition-all duration-200"
                >
                  VIEW PROCEEDINGS DETAILS →
                </Link>
              </div>
            </div>

            {/* Stylized Blue Book Graphic */}
            <div className="w-32 sm:w-36 h-44 bg-brand-blue rounded-2xl p-3.5 text-white flex flex-col justify-between shadow-lg flex-shrink-0 border-l-4 border-brand-blueHover relative overflow-hidden">
              <div className="space-y-1">
                <div className="font-oswald font-bold text-lg leading-tight tracking-tight">
                  SEISCON<br />2027
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-sky-light">
                  CONFERENCE<br />PROCEEDINGS
                </div>
              </div>

              {/* Decorative Book Matrix */}
              <div className="grid grid-cols-6 gap-1 opacity-40">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-white block" />
                ))}
              </div>
            </div>

          </div>

          {/* Right Card: Awards & Recognition */}
          <div className="bg-white border border-line rounded-3xl p-7 sm:p-8 shadow-card flex flex-col sm:flex-row items-center justify-between gap-6">
            
            <div className="space-y-3.5 flex-1">
              <div className="space-y-1.5">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy uppercase tracking-tight">
                  AWARDS & RECOGNITION
                </h2>
                <div className="w-12 h-1 bg-amber-400 rounded-full" />
              </div>

              <p className="font-body text-xl sm:text-[15px] text-navy/80 leading-relaxed">
                A number of awards are awaiting! In each track, the best paper presentation award will be conferred on the selected author(s) of papers presented at the conference.
              </p>
            </div>

            {/* Golden Trophy & Laurel Graphic */}
            <div className="w-32 sm:w-36 h-36 flex items-center justify-center flex-shrink-0 relative">
              <div className="relative w-28 h-28 flex items-center justify-center">
                {/* Laurel Leaves SVG */}
                <svg className="w-full h-full text-amber-500/80" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 85c-19.3 0-35-15.7-35-35 0-9.7 3.9-18.4 10.3-24.7l2.8 2.8C22.3 33.9 19 41.6 19 50c0 17.1 13.9 31 31 31s31-13.9 31-31c0-8.4-3.3-16.1-9.1-21.9l2.8-2.8C91.1 31.6 95 40.3 95 50c0 19.3-15.7 35-35 35z" />
                  <path d="M22 30c-2-3-3-7-3-11 4 0 8 1 11 3-2 3-3 7-3 11-2-1-4-2-5-3zM78 30c-1-4-3-8-5-11 3-2 7-3 11-3 0 4-1 8-3 11-1 1-2 2-3 3z" />
                </svg>
                {/* Golden Trophy */}
                <div className="absolute inset-0 flex items-center justify-center text-4xl">
                  🏆
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
