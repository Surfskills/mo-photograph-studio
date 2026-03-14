import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Heart, Award, Users, MapPin, Phone, ArrowRight } from "lucide-react";
import { SITE_CONFIG, STATS } from "@/lib/constants";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about MO Photography Studios & Events — professional photography in Nairobi since 2019.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-navy-deep relative overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full border border-gold/15 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-gold/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="section-label">Our Story</span>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white mt-3 mb-6 leading-tight">
              About MO
              <span className="block text-gradient">Photography</span>
            </h1>
            <div className="gold-divider mb-6" />
            <p className="text-white/65 text-lg leading-relaxed">
              We are Nairobi&apos;s passionate photography studio, dedicated to preserving life&apos;s most beautiful moments with artistry, professionalism, and heart.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="section-label">Who We Are</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-3 mb-5">
              Memories Makes Our Lives
            </h2>
            <div className="gold-divider mb-6" />
            <div className="space-y-4 text-charcoal/70 leading-relaxed">
              <p>
                MO Photography Studios & Events was founded with a singular mission: to capture the raw, authentic beauty of life&apos;s most meaningful moments. Located in the heart of Mwihoko, Nairobi, we have grown from a small portrait studio into one of the area&apos;s most sought-after photography services.
              </p>
              <p>
                Our approach combines technical mastery with an artist&apos;s eye — we don&apos;t just take photos, we craft visual stories that transport you back to exactly how you felt in that moment.
              </p>
              <p>
                Over the years, we have had the privilege of documenting weddings, graduations, corporate milestones, and family moments for hundreds of clients across Nairobi and beyond.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-offwhite rounded-xl p-5 text-center">
                  <div className="font-bebas text-gold text-4xl">{stat.value}</div>
                  <div className="text-charcoal/60 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="h-64 rounded-2xl bg-gradient-to-br from-navy-deep to-navy flex items-center justify-center">
              <Camera className="w-24 h-24 text-gold/30" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-40 rounded-2xl bg-gold flex items-center justify-center">
                <div className="text-center">
                  <div className="font-bebas text-navy-deep text-5xl">MO</div>
                  <div className="font-display italic text-navy/60 text-sm">Photography</div>
                </div>
              </div>
              <div className="h-40 rounded-2xl bg-gradient-to-br from-charcoal to-navy flex items-center justify-center p-5">
                <p className="text-white/60 text-sm italic text-center font-display">
                  &ldquo;Every photo is a certificate of presence.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">What Drives Us</span>
            <h2 className="font-display text-4xl font-bold text-navy mt-3">Our Core Values</h2>
            <div className="gold-divider mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Camera className="w-7 h-7" />, title: "Excellence", desc: "We invest in the best equipment and skills to deliver images of outstanding quality." },
              { icon: <Heart className="w-7 h-7" />, title: "Passion", desc: "Photography is not just our job — it is our calling. That passion shows in every frame." },
              { icon: <Users className="w-7 h-7" />, title: "Client-Focused", desc: "Your vision guides our lens. We listen, understand, and deliver beyond expectations." },
              { icon: <Award className="w-7 h-7" />, title: "Integrity", desc: "Honest pricing, professional conduct, and results you can count on — every single time." },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-7 shadow-card text-center group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mx-auto mb-5 group-hover:bg-gold group-hover:text-navy-deep transition-all duration-300">
                  {v.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-3">{v.title}</h3>
                <p className="text-charcoal/65 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="section-label">Find Us</span>
          <h2 className="font-display text-4xl font-bold text-navy mt-3 mb-4">Visit Our Studio</h2>
          <div className="gold-divider mx-auto mb-8" />
          <div className="bg-offwhite rounded-2xl p-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-9 h-9 text-navy-deep" />
            </div>
            <div className="text-left">
              <p className="font-display text-2xl font-bold text-navy mb-2">{SITE_CONFIG.address}</p>
              <p className="text-charcoal/60 mb-4">{SITE_CONFIG.city}</p>
              <div className="flex flex-wrap gap-4">
                <a href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-2 text-gold font-semibold text-sm hover:underline">
                  <Phone className="w-4 h-4" /> {SITE_CONFIG.phone}
                </a>
                <Link href="/contact" className="btn-outline-gold text-sm px-5 py-2">
                  Get Directions <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
