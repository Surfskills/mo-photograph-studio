"use client";
import Link from "next/link";
import { Camera, Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS, NAV_LINKS, SERVICES } from "@/lib/constants";

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-3 group mb-6">
            <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center group-hover:shadow-gold transition-all duration-300">
              <Camera className="w-6 h-6 text-navy-deep" />
            </div>
            <div>
              <div className="font-bebas text-gold text-xl leading-none tracking-widest">MO PHOTOGRAPHY</div>
              <div className="text-white/50 text-[10px] tracking-[0.15em] leading-none font-sans">STUDIOS & EVENTS</div>
            </div>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            Professional photography and events coverage in Nairobi. We capture life&apos;s finest moments with artistry and passion.
          </p>
          <p className="font-display italic text-gold text-sm">&quot;Memories Makes Our Lives&quot;</p>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-6">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-all duration-300 text-white/70">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-all duration-300 text-white/70">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-all duration-300 text-white/70">
              <XIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bebas text-gold tracking-widest text-sm uppercase mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}
                  className="text-white/60 text-sm hover:text-gold transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book"
                className="text-white/60 text-sm hover:text-gold transition-colors duration-200 flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                Book a Session
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-bebas text-gold tracking-widest text-sm uppercase mb-6">Services</h3>
          <ul className="space-y-3">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link href="/services"
                  className="text-white/60 text-sm hover:text-gold transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40 group-hover:bg-gold transition-colors" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bebas text-gold tracking-widest text-sm uppercase mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
              <span className="text-white/60 text-sm leading-relaxed">
                Mwihoko 160, Transformer<br />next to Muthaiga Gate<br />Nairobi, Kenya
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href={`tel:${SITE_CONFIG.phone}`} className="text-white/60 text-sm hover:text-gold transition-colors">
                {SITE_CONFIG.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-white/60 text-sm hover:text-gold transition-colors">
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>

          <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-white/40 text-xs uppercase tracking-widest font-bebas mb-2">Opening Hours</p>
            <p className="text-white/70 text-sm">Mon – Sat: 8:00 AM – 7:00 PM</p>
            <p className="text-white/70 text-sm">Sunday: 10:00 AM – 5:00 PM</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
  <p className="text-white/40 text-xs">
    &copy; {new Date().getFullYear()} MO Photography Studios & Events. All rights reserved.
  </p>

  <p className="text-white/30 text-xs">
    Crafted with ❤ in Nairobi, Kenya • Developed by{" "}
    <a
      href="https://fred-iota.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="underline hover:text-white"
    >
      RemoteCTIO
    </a>
  </p>
</div>
      </div>
    </footer>
  );
}
