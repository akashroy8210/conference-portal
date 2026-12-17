"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1 style={{ fontFamily: "var(--serif)", color: "var(--primary)" }}>This page failed to load</h1>
        <p>Try loading it again. If it keeps failing, go back to the home page.</p>
        <div className="btn-row">
          <button className="btn" onClick={() => reset()}>Try again</button>
          <Link className="btn ghost" href="/">Go to the home page</Link>
        </div>
      </div>
    </section>
  );
}
