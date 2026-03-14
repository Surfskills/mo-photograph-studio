"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-navy-deep relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full border border-gold/10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border border-gold/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-label">Client Stories</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3">
            What Our Clients <span className="text-gradient">Say</span>
          </h2>
          <div className="gold-divider mx-auto mt-4" />
        </div>

        {/* Active Testimonial */}
        <div className="relative text-center px-8 md:px-16">
          <Quote className="w-12 h-12 text-gold/30 mx-auto mb-6" />

          <div className="min-h-[120px] flex items-center justify-center">
            {TESTIMONIALS.map((t, i) => (
              <p
                key={t.id}
                className={cn(
                  "font-display text-xl md:text-2xl text-white/85 leading-relaxed italic absolute transition-all duration-500",
                  i === active
                    ? "opacity-100 translate-y-0 static"
                    : "opacity-0 translate-y-4 pointer-events-none"
                )}
              >
                &ldquo;{t.text}&rdquo;
              </p>
            ))}
          </div>

          {/* Stars */}
          <div className="flex justify-center gap-1 mt-8 mb-4">
            {Array(5).fill(0).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
            ))}
          </div>

          {/* Author */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center font-bebas text-gold text-xl">
              {TESTIMONIALS[active].name.charAt(0)}
            </div>
            <p className="font-semibold text-white text-sm mt-2">{TESTIMONIALS[active].name}</p>
            <p className="text-gold/70 text-xs tracking-widest uppercase font-bebas">
              {TESTIMONIALS[active].role}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button onClick={prev}
            className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-all duration-200">
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-300",
                  i === active ? "bg-gold w-6" : "bg-white/30"
                )} />
            ))}
          </div>

          <button onClick={next}
            className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-all duration-200">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
