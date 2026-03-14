import type { Metadata } from "next";
import Link from "next/link";
import { Camera, CheckCircle2, ArrowRight } from "lucide-react";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Events Photography",
  description: "Professional events photography in Nairobi — corporate events, social gatherings, product launches, and more.",
};

const EVENT_TYPES = [
  { title: "Corporate Events", items: ["Product Launches", "Conferences & Seminars", "Team Building Events", "Award Ceremonies", "Brand Activations"] },
  { title: "Social Events", items: ["Birthday Parties", "Baby Showers", "Anniversary Celebrations", "Religious Ceremonies", "Cultural Events"] },
  { title: "Institutional", items: ["School Events", "Graduation Ceremonies", "Sports Days", "Cultural Galas", "Charity Events"] },
];

const GALLERY_ITEMS = [
  { label: "Product Launch 2024", gradient: "from-[#0D1826] to-[#243555]", tall: true },
  { label: "Corporate Gala", gradient: "from-[#162110] to-[#2E4A1A]", tall: false },
  { label: "University Awards", gradient: "from-[#1B1040] to-[#2D1B6E]", tall: false },
  { label: "Birthday Celebration", gradient: "from-[#1A1500] to-[#5C4800]", tall: true },
  { label: "Brand Activation", gradient: "from-[#1A0A10] to-[#4A1A28]", tall: false },
  { label: "Nairobi Conference", gradient: "from-[#0A1A1A] to-[#0F3535]", tall: false },
];

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy-deep relative overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full border border-gold/15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="section-label">Events Photography</span>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white mt-3 mb-4 leading-tight">
              Every Event
              <span className="block text-gradient">Deserves to Be</span>
              <span className="block text-white/80 font-normal italic text-4xl md:text-5xl">
                Remembered.
              </span>
            </h1>
            <div className="gold-divider mb-5" />
            <p className="text-white/65 text-lg leading-relaxed">
              From intimate gatherings to large-scale corporate events, we deliver professional photography that captures the energy and emotion of your occasion.
            </p>
            <div className="flex gap-4 mt-8">
              <Link href="/book" className="btn-primary">Book Event Coverage</Link>
              <Link href="/contact" className="btn-outline">Get a Quote</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">What We Cover</span>
            <h2 className="font-display text-4xl font-bold text-navy mt-3">Event Photography Types</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {EVENT_TYPES.map((et) => (
              <div key={et.title} className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="w-2 h-10 bg-gold rounded-full mb-5" />
                <h3 className="font-display text-xl font-bold text-navy mb-5">{et.title}</h3>
                <ul className="space-y-3">
                  {et.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-charcoal/70">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="section-label">Recent Events</span>
            <h2 className="font-display text-4xl font-bold text-navy mt-3">Events Gallery</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {GALLERY_ITEMS.map((item, i) => (
              <div key={i}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer mb-4 inline-block w-full ${item.tall ? "h-72" : "h-48"}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Camera className="w-10 h-10 text-white/15" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white font-semibold text-sm">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/portfolio" className="btn-outline-gold">
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
