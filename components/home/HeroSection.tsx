"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Facebook, Instagram } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

// Gradient placeholder "slides" using CSS gradients (no real images needed for dev)
const BG_SLIDES = [
  "from-navy-deep via-navy to-charcoal",
  "from-[#0D1826] via-[#1a2a1a] to-[#1B2843]",
  "from-[#1B2843] via-[#0D1826] to-[#2C1810]",
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => setSlide((s) => (s + 1) % BG_SLIDES.length), 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {BG_SLIDES.map((g, i) => (
          <div
            key={i}
            className={cn(
              `absolute inset-0 bg-gradient-to-br ${g} transition-opacity duration-1000`,
              i === slide ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E\")" }}
        />
      </div>

      {/* Decorative Gold Shapes */}
      <div className="absolute top-20 right-[15%] w-80 h-80 rounded-full border-2 border-gold/20 animate-float pointer-events-none" />
      <div className="absolute top-32 right-[12%] w-56 h-56 rounded-full border border-gold/10 animate-float pointer-events-none" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-32 left-[8%] w-40 h-40 rounded-full bg-gold/5 pointer-events-none" />
      <div className="absolute top-[40%] right-[8%] w-4 h-4 rounded-full bg-gold animate-float pointer-events-none" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[60%] left-[15%] w-2 h-2 rounded-full bg-gold/60 animate-float pointer-events-none" style={{ animationDelay: "3s" }} />

      {/* Gold diagonal accent */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-40" />

      {/* Left Social Icons */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-10">
        <div className="w-px h-16 bg-white/20" />
        <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer"
          className="text-white/50 hover:text-gold transition-colors">
          <Facebook className="w-4 h-4" />
        </a>
        <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"
          className="text-white/50 hover:text-gold transition-colors">
          <Instagram className="w-4 h-4" />
        </a>
        <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer"
          className="text-white/50 hover:text-gold transition-colors">
          <XIcon className="w-4 h-4" />
        </a>
        <div className="w-px h-16 bg-white/20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Section Label */}
          <div className={cn(
            "flex items-center gap-3 mb-6 transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}>
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Nairobi&apos;s Premier Photography Studio</span>
          </div>

          {/* Main Headline */}
          <h1 className={cn(
            "font-display text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] mb-6 transition-all duration-700 delay-100",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            Freeze the
            <span className="block text-gradient">Frame</span>
            <span className="block text-white/90 font-normal italic text-4xl md:text-5xl lg:text-6xl mt-2">
              Forever.
            </span>
          </h1>

          {/* Tagline */}
          <p className={cn(
            "font-bebas text-gold tracking-[0.25em] text-lg md:text-xl mb-4 transition-all duration-700 delay-200",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}>
            &quot;MEMORIES MAKES OUR LIVES&quot;
          </p>

          {/* Sub-text */}
          <p className={cn(
            "text-white/65 text-base md:text-lg leading-relaxed max-w-xl mb-10 transition-all duration-700 delay-300",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}>
            MO Photography Studios & Events — professional wedding, portrait, corporate, and event photography in Nairobi. Based at Mwihoko 160, next to Muthaiga Gate.
          </p>

          {/* CTAs */}
          <div className={cn(
            "flex flex-wrap items-center gap-4 transition-all duration-700 delay-400",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}>
            <Link href="/portfolio" className="btn-primary text-base px-8 py-4">
              View Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/book" className="btn-outline text-base px-8 py-4">
              Book a Session
            </Link>
          </div>

          {/* Stats Row */}
          <div className={cn(
            "flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/10 transition-all duration-700 delay-500",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}>
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "200+", label: "Weddings" },
              { value: "5+", label: "Years" },
              { value: "1000+", label: "Events" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-bebas text-gold text-3xl md:text-4xl tracking-wider">{stat.value}</div>
                <div className="text-white/50 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce text-white/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {BG_SLIDES.map((_, i) => (
          <button key={i} onClick={() => setSlide(i)}
            className={cn("w-2 h-2 rounded-full transition-all duration-300",
              i === slide ? "bg-gold w-6" : "bg-white/30")}
          />
        ))}
      </div>
    </section>
  );
}
