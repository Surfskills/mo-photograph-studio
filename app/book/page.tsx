import type { Metadata } from "next";
import { Camera, Clock, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book a Session",
  description: "Book a professional photography session with MO Photography Studios in Nairobi. Weddings, portraits, events, and more.",
};

export default function BookPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy-deep relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-gold/15 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-gold/5 rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="section-label">Reserve Your Date</span>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white mt-3 mb-4 leading-tight">
              Book Your
              <span className="block text-gradient">Session</span>
            </h1>
            <div className="gold-divider mb-5" />
            <p className="text-white/65 text-lg">
              Fill in the form below and we&apos;ll confirm your booking within 24 hours. Alternatively, call us directly for immediate assistance.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12">
          {/* Info Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {/* What's included */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h3 className="font-display text-xl font-bold text-navy mb-5">What to Expect</h3>
              <ul className="space-y-4">
                {[
                  { icon: <CheckCircle2 className="w-4 h-4 text-gold" />, text: "Confirmation within 24 hours" },
                  { icon: <CheckCircle2 className="w-4 h-4 text-gold" />, text: "Pre-shoot consultation call" },
                  { icon: <CheckCircle2 className="w-4 h-4 text-gold" />, text: "Professional, experienced photographer" },
                  { icon: <CheckCircle2 className="w-4 h-4 text-gold" />, text: "High-resolution edited photos" },
                  { icon: <CheckCircle2 className="w-4 h-4 text-gold" />, text: "Digital delivery within 5–7 days" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-charcoal/70">
                    {item.icon}
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Studio info */}
            <div className="bg-navy-deep rounded-2xl p-6 space-y-4">
              <h3 className="font-bebas text-gold tracking-widest text-sm uppercase">Studio Info</h3>
              {[
                { icon: <MapPin className="w-4 h-4" />, text: SITE_CONFIG.address },
                { icon: <Phone className="w-4 h-4" />, text: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}` },
                { icon: <Clock className="w-4 h-4" />, text: "Mon–Sat 8AM–7PM · Sun 10AM–5PM" },
                { icon: <Camera className="w-4 h-4" />, text: "Studio & outdoor locations available" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="text-gold mt-0.5 shrink-0">{item.icon}</div>
                  {item.href ? (
                    <a href={item.href} className="text-white/70 text-sm hover:text-gold transition-colors">{item.text}</a>
                  ) : (
                    <p className="text-white/70 text-sm">{item.text}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Call to action */}
            <div className="bg-gold rounded-2xl p-6 text-center">
              <Camera className="w-10 h-10 text-navy-deep/40 mx-auto mb-3" />
              <p className="font-display text-lg font-bold text-navy-deep mb-2">Prefer to call?</p>
              <p className="text-navy/65 text-sm mb-4">Speak directly with our team for instant booking.</p>
              <a href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-2 bg-navy-deep text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-navy transition-colors">
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-3">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
