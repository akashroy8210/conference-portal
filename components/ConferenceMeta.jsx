export default function ConferenceMeta() {
  const blocks = [
    {
      icon: (
        <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      primary: "10–12",
      label: "DECEMBER 2027",
      sub: "Three Days of Knowledge Sharing & Collaboration",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      primary: "IIT GUWAHATI",
      label: "GUWAHATI, ASSAM",
      sub: "A Premier Institute for Education & Research",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      primary: "2ND",
      label: "INTERNATIONAL CONFERENCE",
      sub: "Global Collaboration for a Sustainable Future",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      primary: "2027",
      label: "RESEARCH • INNOVATION • COLLABORATION",
      sub: "Empowering Next-generation Intelligent Systems",
    },
  ];

  return (
    <section className="py-4 w-full">
      <div className="w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto">
        
        {/* Light Sky Blue Bento Strip Container */}
        <div className="bg-bentoSky border border-bentoSkyBorder rounded-3xl p-6 sm:p-8 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-brand-blue/15 items-start">
            {blocks.map((block, idx) => (
              <div
                key={idx}
                className="space-y-2 lg:px-6 first:lg:pl-2 last:lg:pr-2"
              >
                <div className="pb-1">{block.icon}</div>
                
                <div className="font-display font-extrabold text-2xl sm:text-[26px] text-brand-blue tracking-tight leading-tight">
                  {block.primary}
                </div>

                <div className="font-display font-bold text-xs sm:text-[13px] text-brand-navy uppercase tracking-tight">
                  {block.label}
                </div>

                <p className="font-body text-xs text-navy/70 leading-relaxed">
                  {block.sub}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
