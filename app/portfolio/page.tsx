"use client";
import { useState } from "react";
import Link from "next/link";
import { Camera, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Weddings", "Portraits", "Events", "Graduation", "Commercial"];

const PORTFOLIO_ITEMS = [
  { id: 1, label: "Golden Hour Wedding", category: "Weddings", gradient: "from-[#3D2000] to-[#7A4A10]", tall: true },
  { id: 2, label: "Executive Portrait", category: "Portraits", gradient: "from-[#0D1826] to-[#1B3455]", tall: false },
  { id: 3, label: "Product Launch Event", category: "Events", gradient: "from-[#162110] to-[#2E4A1A]", tall: false },
  { id: 4, label: "University Graduation", category: "Graduation", gradient: "from-[#1B1040] to-[#2D1B6E]", tall: true },
  { id: 5, label: "Family Portrait", category: "Portraits", gradient: "from-[#1A0505] to-[#5C1A1A]", tall: false },
  { id: 6, label: "Brand Photography", category: "Commercial", gradient: "from-[#0D1826] to-[#243555]", tall: true },
  { id: 7, label: "Wedding Reception", category: "Weddings", gradient: "from-[#1A1500] to-[#5C4800]", tall: false },
  { id: 8, label: "Birthday Celebration", category: "Events", gradient: "from-[#0A1A1A] to-[#0F3535]", tall: false },
  { id: 9, label: "Couple Portrait", category: "Portraits", gradient: "from-[#1A0A10] to-[#4A1A28]", tall: true },
  { id: 10, label: "High School Graduation", category: "Graduation", gradient: "from-[#0A1226] to-[#1B2B55]", tall: false },
  { id: 11, label: "Corporate Event", category: "Events", gradient: "from-[#0F1A0F] to-[#1A3A1A]", tall: false },
  { id: 12, label: "E-commerce Product", category: "Commercial", gradient: "from-[#1A1A1A] to-[#3A3A3A]", tall: false },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy-deep relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-gold/15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="section-label">Our Work</span>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white mt-3 mb-4 leading-tight">
              Portfolio <span className="block text-gradient">Gallery</span>
            </h1>
            <div className="gold-divider mb-5" />
            <p className="text-white/65 text-lg">
              A curated collection of our finest photography work across all categories.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200",
                  activeCategory === cat
                    ? "bg-gold text-navy-deep shadow-gold-sm"
                    : "bg-white text-charcoal hover:bg-gold/15 hover:text-navy shadow-sm"
                )}>
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {filtered.map((item) => (
              <div key={item.id}
                className={cn(
                  "group relative overflow-hidden rounded-2xl cursor-pointer mb-4 inline-block w-full",
                  item.tall ? "h-72" : "h-48"
                )}>
                <div className={cn("absolute inset-0 bg-gradient-to-br", item.gradient)} />

                {/* Camera icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera className="w-10 h-10 text-white/15" />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-gold text-xs font-bebas tracking-widest mb-1">{item.category}</span>
                  <span className="text-white font-semibold text-sm">{item.label}</span>
                </div>

                {/* Gold border on hover */}
                <div className="absolute inset-0 rounded-2xl border-2 border-gold/0 group-hover:border-gold/50 transition-all duration-300" />
              </div>
            ))}
          </div>

          {/* No results */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Camera className="w-16 h-16 text-gold/30 mx-auto mb-4" />
              <p className="text-charcoal/60">No photos in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-navy mb-4">
            Love What You See?
          </h2>
          <p className="text-charcoal/65 mb-8">
            Let us create stunning photographs for your special occasion. Book your session today.
          </p>
          <Link href="/book" className="btn-primary">
            Book Your Session
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
