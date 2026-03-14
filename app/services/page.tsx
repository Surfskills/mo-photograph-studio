import type { Metadata } from "next";
import Link from "next/link";
import { Heart, User, Building2, GraduationCap, Briefcase, CreditCard, Check, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: "Explore MO Photography Studios services — weddings, portraits, events, graduation, commercial photography in Nairobi.",
};

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-8 h-8" />,
  User: <User className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
  GraduationCap: <GraduationCap className="w-8 h-8" />,
  Briefcase: <Briefcase className="w-8 h-8" />,
  CreditCard: <CreditCard className="w-8 h-8" />,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy-deep relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-gold/15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="section-label">What We Offer</span>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white mt-3 mb-4 leading-tight">
              Our Services &<span className="block text-gradient">Pricing</span>
            </h1>
            <div className="gold-divider mb-5" />
            <p className="text-white/65 text-lg leading-relaxed">
              Professional photography services for every occasion. Transparent pricing, exceptional results.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id}
                className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 group">
                {/* Top color bar */}
                <div className="h-2 bg-gradient-to-r from-gold to-gold-light" />

                <div className="p-8">
                  <div className="w-16 h-16 bg-navy-deep rounded-2xl flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                    {iconMap[service.icon]}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-navy mb-3">{service.title}</h3>
                  <p className="text-charcoal/65 text-sm leading-relaxed mb-6">{service.description}</p>

                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-charcoal/70">
                        <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-gold" />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-charcoal/50 uppercase tracking-widest font-bebas mb-1">Starting From</p>
                      <p className="font-display text-2xl font-bold text-gold">{service.price.replace("From ", "")}</p>
                    </div>
                    <Link href="/book"
                      className="btn-primary text-xs px-5 py-3">
                      Book Now
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">How It Works</span>
            <h2 className="font-display text-4xl font-bold text-navy mt-3">Simple Process</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Book Online", desc: "Fill out our booking form or call us to schedule your session." },
              { step: "02", title: "Consultation", desc: "We discuss your vision, style, and requirements in detail." },
              { step: "03", title: "The Shoot", desc: "Our professional team captures your moments beautifully." },
              { step: "04", title: "Delivery", desc: "Receive your edited, high-resolution photos digitally." },
            ].map((p, i) => (
              <div key={p.step} className="text-center relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-gradient-to-r from-gold/40 to-transparent" />
                )}
                <div className="w-16 h-16 rounded-full bg-gold text-navy-deep font-bebas text-2xl flex items-center justify-center mx-auto mb-5 relative z-10">
                  {p.step}
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-2">{p.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
