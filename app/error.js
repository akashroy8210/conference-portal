"use client";

import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <div className="py-20 px-4 w-full flex items-center justify-center min-h-[60vh]">
      <div className="max-w-md w-full bg-white border border-line rounded-3xl p-8 text-center space-y-6 shadow-card">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-bentoSky rounded-full font-mono text-xs font-bold text-brand-navy">
          <span>Error</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl text-brand-navy uppercase">
          Something went wrong
        </h1>

        <p className="font-body text-xs text-navy/70">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 bg-brand-blue text-white rounded-full text-xs font-semibold hover:bg-brand-blueHover transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 bg-white border border-brand-blue text-brand-blue rounded-full text-xs font-semibold hover:bg-bentoSky/40 transition-colors"
          >
            Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
