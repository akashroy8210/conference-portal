import Link from "next/link";

export default function ComingSoon({ pageTitle = "Coming Soon" }) {
  return (
    <div className="py-16 sm:py-28 w-full min-h-[60vh] flex items-center justify-center">
      <div className="w-[94%] sm:w-[88%] max-w-[640px] mx-auto">
        
        {/* Minimal Bento Coming Soon Card */}
        <div className="bg-white rounded-3xl border border-line p-8 sm:p-12 shadow-card text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-bentoSky rounded-full font-mono text-xs uppercase tracking-wider text-brand-navy font-bold">
            <span className="w-2 h-2 rounded-full bg-brand-blue" />
            <span>SEISCON 2027</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-brand-navy tracking-tight">
              {pageTitle}
            </h1>
            <p className="font-display font-bold text-xl sm:text-2xl text-brand-blue uppercase tracking-wide">
              Coming Soon
            </p>
          </div>

          <p className="font-body text-xs sm:text-sm text-navy/70 max-w-md mx-auto leading-relaxed">
            This page is currently under preparation. Please check back soon for official updates.
          </p>

          {/* Action Button */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center font-body text-xs sm:text-sm font-semibold px-6 py-3 bg-brand-blue text-white hover:bg-brand-blueHover rounded-full shadow-button transition-all duration-200"
            >
              ← Return to Homepage
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center font-body text-xs sm:text-sm font-semibold px-6 py-3 bg-white text-brand-blue border-2 border-brand-blue hover:bg-bentoSky/40 rounded-full transition-all duration-200"
            >
              About SEISCON →
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
