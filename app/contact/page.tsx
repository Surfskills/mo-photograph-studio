import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import ContactForm from "@/components/contact/ContactForm";

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact MO Photography Studios & Events in Nairobi. Call 0740754356 or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy-deep relative overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-gold/15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="section-label">Get In Touch</span>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white mt-3 mb-4 leading-tight">
              Let&apos;s Work
              <span className="block text-gradient">Together</span>
            </h1>
            <div className="gold-divider mb-5" />
            <p className="text-white/65 text-lg">
              Have a project in mind? We&apos;d love to hear from you. Reach out via the form below or contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Info Cards */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h3 className="font-display text-xl font-bold text-navy mb-5">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: <MapPin className="w-5 h-5" />, label: "Location", value: `${SITE_CONFIG.address}, ${SITE_CONFIG.city}` },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}` },
                  { icon: <Mail className="w-5 h-5" />, label: "Email", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                  { icon: <Clock className="w-5 h-5" />, label: "Hours", value: "Mon–Sat: 8AM–7PM · Sun: 10AM–5PM" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bebas text-gold tracking-widest">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-charcoal/80 hover:text-gold transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-charcoal/80">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="bg-navy-deep rounded-2xl p-6">
              <h3 className="font-bebas text-gold tracking-widest text-sm uppercase mb-4">Follow Us</h3>
              <div className="space-y-3">
                {[
                  { icon: <Facebook className="w-4 h-4" />, label: "Facebook", handle: "@mophotographystudios", url: SOCIAL_LINKS.facebook },
                  { icon: <Instagram className="w-4 h-4" />, label: "Instagram", handle: "@mophotographystudios", url: SOCIAL_LINKS.instagram },
                  { icon: <XIcon className="w-4 h-4" />, label: "X (Twitter)", handle: "@mophotostudios", url: SOCIAL_LINKS.x },
                ].map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white/60 group-hover:bg-gold group-hover:text-navy-deep transition-all duration-200">
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-white/80 text-xs font-semibold">{s.label}</p>
                      <p className="text-white/40 text-xs">{s.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-gold rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-navy-deep mb-2">Quick Response</h3>
              <p className="text-navy/70 text-sm mb-4 leading-relaxed">
                We respond to all inquiries within <strong>24 hours</strong>. For urgent bookings, call us directly.
              </p>
              <a href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-2 bg-navy-deep text-white text-sm font-semibold px-5 py-3 rounded-full hover:bg-navy transition-colors">
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
