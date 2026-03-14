"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Camera, Phone } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled || !isHome
            ? "bg-navy-deep/95 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center group-hover:shadow-gold transition-all duration-300">
              <Camera className="w-5 h-5 text-navy-deep" />
            </div>
            <div>
              <div className="font-bebas text-gold text-lg leading-none tracking-widest">
                MO PHOTOGRAPHY
              </div>
              <div className="text-white/60 text-[10px] tracking-[0.15em] leading-none font-sans">
                STUDIOS & EVENTS
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link",
                  pathname === link.href ? "text-gold after:w-full" : "text-white/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.phone}
            </a>
            <Link href="/book" className="btn-primary">
              Book Session
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-navy-deep/98 backdrop-blur-lg flex flex-col justify-center items-center gap-8 transition-all duration-500",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Decorative gold circle */}
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full border-2 border-gold/20 pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full border border-gold/10 pointer-events-none" />

        {NAV_LINKS.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "font-display text-4xl font-bold transition-all duration-300 hover:text-gold",
              pathname === link.href ? "text-gold" : "text-white",
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href="/book"
          className={cn(
            "btn-primary mt-4 transition-all duration-300",
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
          style={{ transitionDelay: `${NAV_LINKS.length * 60}ms` }}
        >
          Book a Session
        </Link>

        <a
          href={`tel:${SITE_CONFIG.phone}`}
          className="flex items-center gap-2 text-white/60 text-sm"
        >
          <Phone className="w-4 h-4 text-gold" />
          {SITE_CONFIG.phone}
        </a>
      </div>
    </>
  );
}
