"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Toddler Program",  href: "#toddler-program" },
  { label: "Kids Program",   href: "#create-think-move" },
  { label: "Why Us",         href: "#why-choose-us" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-cream border-b border-soft-sand">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between">

          {/* Logo lockup — image + wordmark */}
          <a href="#hero" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt=""
              width={1024}
              height={1536}
              className="h-12 w-auto sm:h-14"
              priority
            />
            <span className="font-display font-extrabold text-lg text-motley-teal tracking-tight">
              The Motley Otters
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex md:items-center md:gap-8">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-ui font-medium text-charcoal hover:text-motley-teal transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#location-contact"
              className="bg-motley-coral text-white font-sans text-ui font-semibold px-5 py-2 rounded-pill hover:opacity-90 transition-opacity duration-150"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-2 text-charcoal"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="block w-5 h-0.5 bg-charcoal rounded-full mb-1.5" />
            <span className="block w-5 h-0.5 bg-charcoal rounded-full mb-1.5" />
            <span className="block w-5 h-0.5 bg-charcoal rounded-full" />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="md:hidden bg-warm-cream pb-5">
            <ul className="flex flex-col divide-y divide-soft-sand">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block py-3 font-sans text-ui font-medium text-charcoal"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-5">
              <a
                href="#location-contact"
                className="block bg-motley-coral text-white font-sans text-ui font-semibold text-center px-6 py-3 rounded-pill"
                onClick={() => setMenuOpen(false)}
              >
                Enquire Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
