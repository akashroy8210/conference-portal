"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { asset, conference, nav } from "@/content/conference";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

  useEffect(() => { setOpen(false); setDropdown(false); }, [pathname]);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="brand" href="/">
          <span className="brand-mark"><img src={asset("/conf-logo.png")} alt="" /></span>
          {conference.title}
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          <ul>
            {nav.map((item) =>
              item.children ? (
                <li
                  key={item.label}
                  className={`dropdown${item.children.some((c) => c.href === pathname) ? " has-current" : ""}`}
                  onMouseLeave={() => setDropdown(false)}
                >
                  <button aria-expanded={dropdown} onClick={() => setDropdown(!dropdown)} onMouseEnter={() => setDropdown(true)}>
                    {item.label} ▾
                  </button>
                  {dropdown && (
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
                </li>
              )
            )}
          </ul>
        </nav>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
