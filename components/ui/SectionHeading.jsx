export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  className = "",
}) {
  return (
    <div className={`space-y-3 mb-10 md:mb-14 ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-2.5">
          <span className={`w-2 h-2 rounded-full ${dark ? "bg-sky" : "bg-deepBlue"}`} />
          <span
            className={`font-mono text-xs uppercase tracking-wider font-bold ${
              dark ? "text-sky" : "text-deepBlue"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={`font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.95] uppercase ${
          dark ? "text-cream" : "text-navy"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`font-body text-base sm:text-lg max-w-2xl leading-relaxed ${
            dark ? "text-sky-light/80" : "text-navy/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
