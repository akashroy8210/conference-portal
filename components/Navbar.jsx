"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { conference } from "@/content/conference";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [committeeDropdownOpen, setCommitteeDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
    setCommitteeDropdownOpen(false);
  }, [pathname]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Committee",
      href: "/committee",
      hasDropdown: true,
      dropdownItems: [
        { label: "Organizing Committee", href: "/committee" },
        { label: "Technical Program Committee", href: "/committee" },
        { label: "International Advisory Board", href: "/committee" },
      ],
    },
    { label: "Speakers", href: "/speakers" },
    { label: "Schedule", href: "/schedule" },
    { label: "Workshops", href: "/workshops" },
    { label: "Workshops & Tutorials", href: "/workshops-and-tutorials" },
    { label: "Registration", href: "/registration" },
    { label: "Accommodation", href: "/accommodation" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-3 z-50 w-[94%] sm:w-[90%] lg:w-[84%] max-w-[1440px] mx-auto">
      <div className="bg-white/95 backdrop-blur-md border border-line rounded-2xl shadow-nav px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between min-h-[68px] sm:min-h-[74px] transition-all">
        
        {/* Left Branding: Real Logo Image + SEISCON 2027 + IIT Guwahati */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none flex-shrink-0"
        >
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-white border border-borderBlue p-1 flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
            <Image
              src="/logo.png"
              alt="SEISCON 2027 Official Logo"
              fill
              priority
              className="object-contain"
            />
          </div>

          <div className="flex flex-col leading-none">
            <div className="flex items-baseline gap-1.5">
              <span className="font-oswald font-bold text-xl sm:text-2xl text-brand-navy tracking-tight group-hover:text-brand-blue transition-colors">
                SEISCON
              </span>
              <span className="font-oswald font-bold text-lg sm:text-xl text-brand-blue">
                2027
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate font-bold mt-0.5">
              IIT GUWAHATI
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-3.5 2xl:gap-5 font-body text-[13px] 2xl:text-[14px] font-medium text-ink/90">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setCommitteeDropdownOpen(true)}
                  onMouseLeave={() => setCommitteeDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setCommitteeDropdownOpen(!committeeDropdownOpen)}
                    className={`flex items-center gap-1 py-1 hover:text-brand-blue transition-colors duration-150 ${
                      isActive ? "text-brand-blue font-semibold border-b-2 border-brand-blue" : ""
                    }`}
                    aria-expanded={committeeDropdownOpen}
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        committeeDropdownOpen ? "rotate-180 text-brand-blue" : "text-slate/60"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {committeeDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-60 bg-white border border-borderBlue rounded-xl shadow-card-hover p-2 space-y-1 z-50">
                      {item.dropdownItems.map((drop) => (
                        <Link
                          key={drop.label}
                          href={drop.href}
                          className="block px-3 py-2 text-xs font-medium text-ink hover:text-brand-blue hover:bg-iceBlue rounded-lg transition-colors"
                        >
                          {drop.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`py-1 hover:text-brand-blue transition-colors duration-150 relative whitespace-nowrap ${
                  isActive ? "text-brand-blue font-semibold border-b-2 border-brand-blue" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right CTA Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-ink hover:bg-iceBlue rounded-xl transition-colors focus:outline-none"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden mt-2 bg-white border border-borderBlue rounded-2xl p-6 shadow-card-hover space-y-4">
          <nav className="flex flex-col space-y-2.5 font-body text-sm text-ink font-medium">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="py-2 hover:text-brand-blue border-b border-borderBlue/40 flex items-center justify-between"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <span className="text-xs text-slate">▾</span>}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </nav>
  );
}
