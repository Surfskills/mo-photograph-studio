"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Weddings", "Portraits", "Events", "Graduation", "Commercial"];

// Placeholder blocks using gradients to simulate a portfolio grid
const PORTFOLIO_ITEMS = [
  { id: 1, label: "Wedding Day", category: "Weddings", gradient: "from-[#2C1B0E] to-[#5C3820]", span: "row-span-2" },
  { id: 2, label: "Portrait Session", category: "Portraits", gradient: "from-[#0D1826] to-[#1B3455]", span: "" },
  { id: 3, label: "Corporate Event", category: "Events", gradient: "from-[#1A2610] to-[#2E4A1A]", span: "" },
  { id: 4, label: "Graduation Shoot", category: "Graduation", gradient: "from-[#1B1040] to-[#2D1B6E]", span: "row-span-2" },
  { id: 5, label: "Product Photography", category: "Commercial", gradient: "from-[#0D1826] to-[#243555]", span: "" },
  { id: 6, label: "Family Portraits", category: "Portraits", gradient: "from-[#261010] to-[#5C1A1A]", span: "" },
  { id: 7, label: "Wedding Reception", category: "Weddings", gradient: "from-[#1A1A10] to-[#4A4A10]", span: "" },
  { id: 8, label: "Birthday Event", category: "Events", gradient: "from-[#0A1A1A] to-[#0F3535]", span: "" },
];

export default function PortfolioPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="section-label">Our Work</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-3">
              Portfolio <span className="text-gradient">Gallery</span>
            </h2>
            <div className="gold-divider mt-4" />
          </div>
          <p className="text-charcoal/65 max-w-sm text-sm leading-relaxed">
            A curated selection of our finest work — from wedding days to corporate events and everything in between.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat, i) => (
            <button key={cat}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200",
                i === 0
                  ? "bg-gold text-navy-deep"
                  : "bg-offwhite text-charcoal hover:bg-gold/20 hover:text-navy"
              )}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-rows-3 gap-3 h-[600px]">
          {PORTFOLIO_ITEMS.map((item) => (
            <div
              key={item.id}
              className={cn(
                "group relative overflow-hidden rounded-2xl cursor-pointer",
                item.span
              )}
            >
              {/* Gradient bg */}
              <div className={cn("absolute inset-0 bg-gradient-to-br", item.gradient)} />

              {/* Camera icon placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-12 h-12 text-white/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </div>

              {/* Gold shimmer on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Overlay content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-gold text-xs font-bebas tracking-widest">{item.category}</span>
                <span className="text-white font-semibold text-sm">{item.label}</span>
              </div>

              {/* Gold border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-gold/0 group-hover:border-gold/40 transition-all duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/portfolio" className="btn-primary">
            View Full Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
