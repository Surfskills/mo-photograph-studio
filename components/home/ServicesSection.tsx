"use client";
import Link from "next/link";
import { Heart, User, Building2, GraduationCap, Briefcase, CreditCard, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6" />,
  User: <User className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
};

export default function ServicesSection() {
  return (
    <section className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">What We Offer</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-3 mb-4">
            Our Photography <span className="text-gradient">Services</span>
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-charcoal/70 max-w-xl mx-auto leading-relaxed">
            From intimate portraits to grand weddings and corporate events — we bring professional artistry to every shoot.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-400 hover:-translate-y-1.5 border border-transparent hover:border-gold/20 relative overflow-hidden"
            >
              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gold/5 rounded-bl-[60px] transition-all duration-300 group-hover:bg-gold/10" />

              {/* Icon */}
              <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-5 transition-all duration-300 group-hover:bg-gold group-hover:text-navy-deep group-hover:scale-110">
                {iconMap[service.icon]}
              </div>

              <h3 className="font-display text-xl font-bold text-navy mb-2 group-hover:text-navy transition-colors">
                {service.title}
              </h3>
              <p className="text-charcoal/65 text-sm leading-relaxed mb-5 line-clamp-2">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-1.5 mb-6">
                {service.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-charcoal/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between">
                <span className="font-bold text-gold text-sm">{service.price}</span>
                <Link href="/book"
                  className="flex items-center gap-1 text-xs text-navy/60 group-hover:text-gold font-semibold transition-colors">
                  Book Now <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Number accent */}
              <div className="absolute bottom-4 right-6 font-bebas text-6xl text-navy/5 select-none pointer-events-none">
                {String(idx + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services" className="btn-outline-gold">
            View All Services & Pricing
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
