import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function CTASection() {
  return (
    <section className="py-20 bg-gold relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-navy/5 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-navy/5 translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 right-[15%] w-32 h-32 rounded-full border-2 border-navy/10 pointer-events-none -translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="font-bebas text-navy/60 tracking-[0.25em] text-sm uppercase">
          Ready to Create?
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-black text-navy-deep mt-3 mb-4 leading-tight">
          Let&apos;s Capture Your
          <span className="block italic font-normal">Perfect Moment</span>
        </h2>
        <p className="text-navy/70 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Whether it&apos;s your wedding day, graduation, or a special event — we&apos;re here to preserve every memory beautifully.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/book"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy-deep text-white font-semibold rounded-full hover:bg-navy transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-sm tracking-wide">
            Book a Session Today
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a href={`tel:${SITE_CONFIG.phone}`}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-navy-deep text-navy-deep font-semibold rounded-full hover:bg-navy-deep hover:text-white transition-all duration-300 text-sm tracking-wide">
            <Phone className="w-4 h-4" />
            Call {SITE_CONFIG.phone}
          </a>
        </div>

        <p className="text-navy/50 text-xs mt-8 tracking-wide">
          📍 Mwihoko 160, Transformer next to Muthaiga Gate · Open Mon–Sun
        </p>
      </div>
    </section>
  );
}
