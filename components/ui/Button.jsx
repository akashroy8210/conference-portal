import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary", // "primary" | "secondary" | "navy" | "outline" | "outline-white"
  size = "md", // "sm" | "md" | "lg"
  className = "",
  target,
  rel,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-body font-semibold tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-deepBlue active:scale-[0.98] rounded-xl";

  const variantStyles = {
    primary: "bg-deepBlue text-cream hover:bg-navy shadow-button hover:shadow-card-hover border border-deepBlue",
    secondary: "bg-blue text-white hover:bg-deepBlue shadow-button border border-blue",
    navy: "bg-navy text-cream hover:bg-black shadow-card border border-navy",
    outline: "bg-transparent text-navy border-2 border-navy/30 hover:border-navy hover:bg-navy/5",
    "outline-white": "bg-transparent text-white border-2 border-white/40 hover:border-white hover:bg-white/10",
  };

  const sizeStyles = {
    sm: "text-xs px-4 py-2 min-h-[38px]",
    md: "text-sm px-6 py-2.5 min-h-[44px]",
    lg: "text-base px-8 py-3.5 min-h-[52px]",
  };

  const combinedClass = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClass}
          target={target || (href.startsWith("http") ? "_blank" : undefined)}
          rel={rel || (href.startsWith("http") ? "noopener noreferrer" : undefined)}
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}
