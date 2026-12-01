
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Courses", "/courses"],
  ["Careers", "/careers"],
  ["Student Reviews", "/reviews"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu after navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-[#efedf5]/80 bg-white/95 shadow-[0_5px_24px_rgba(31,25,75,.035)]">
      <div className="container flex h-[78px] items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <nav
          className="desktop-nav hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop Enquiry Button */}
        <div className="hidden lg:block">
          <Link href="/enquiry" className="btn btn-primary">
            Enquire Now <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-button rounded-xl border border-slate-200 bg-white p-2 transition hover:border-purple-300 hover:bg-purple-50 lg:hidden"
          onClick={() => setOpen((previous) => !previous)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`mobile-nav-panel lg:hidden ${
          open ? "mobile-nav-open" : ""
        }`}
        aria-hidden={!open}
      >
        <nav
          className="mobile-nav container"
          aria-label="Mobile navigation"
          inert={!open}
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/enquiry"
            className="btn btn-primary mobile-enquiry-button"
            onClick={() => setOpen(false)}
          >
            Enquire Now <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
