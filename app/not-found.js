import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 px-4 w-full flex items-center justify-center min-h-[60vh]">
      <div className="max-w-md w-full bg-white border border-line rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-card">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-bentoSky rounded-full font-mono text-xs font-bold text-brand-navy">
          <span>Error 404</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy uppercase tracking-tight">
          Page Not Found
        </h1>

        <p className="font-body text-xs sm:text-sm text-navy/70 leading-relaxed">
          The requested page or conference document does not exist or has been moved.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center font-body text-xs sm:text-sm font-semibold px-6 py-2.5 bg-brand-blue text-white hover:bg-brand-blueHover rounded-full shadow-button transition-all duration-200"
          >
            Return to Homepage
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center font-body text-xs sm:text-sm font-semibold px-6 py-2.5 bg-white text-brand-blue border-2 border-brand-blue hover:bg-bentoSky/40 rounded-full transition-all duration-200"
          >
            About SEISCON
          </Link>
        </div>

      </div>
    </div>
  );
}
