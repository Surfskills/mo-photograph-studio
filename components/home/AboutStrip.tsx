import Link from "next/link";
import { ArrowRight, Camera, Award, Users } from "lucide-react";

export default function AboutStrip() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual block */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 rounded-2xl bg-gradient-to-br from-navy to-navy-mid flex items-center justify-center">
                  <Camera className="w-16 h-16 text-gold/40" />
                </div>
                <div className="h-32 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-bebas text-gold text-4xl">5+</div>
                    <div className="text-charcoal/60 text-xs tracking-widest uppercase">Years</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-32 rounded-2xl bg-gold flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-bebas text-navy-deep text-4xl">500+</div>
                    <div className="text-navy/60 text-xs tracking-widest uppercase">Clients</div>
                  </div>
                </div>
                <div className="h-48 rounded-2xl bg-gradient-to-br from-navy-deep to-navy flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="font-display text-white italic text-lg leading-snug">
                      &ldquo;Every frame tells a story worth keeping forever&rdquo;
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-navy-deep text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3">
              <Award className="w-5 h-5 text-gold" />
              <div>
                <div className="font-bebas text-gold tracking-wider text-sm">TRUSTED STUDIO</div>
                <div className="text-white/50 text-xs">Nairobi, Kenya</div>
              </div>
            </div>
          </div>

          {/* Right — Text */}
          <div>
            <span className="section-label">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-3 mb-5 leading-tight">
              Passion for
              <span className="block text-gradient">Every Shot</span>
            </h2>
            <div className="gold-divider mb-6" />
            <p className="text-charcoal/70 leading-relaxed mb-4">
              MO Photography Studios & Events was born from a deep love of capturing life&apos;s most precious moments. Based in Mwihoko, Nairobi, we blend artistic vision with technical excellence to deliver photographs that stand the test of time.
            </p>
            <p className="text-charcoal/70 leading-relaxed mb-8">
              From intimate family portraits to grand wedding celebrations and corporate events — we approach every project with the same dedication, creativity, and passion that has made us one of Nairobi&apos;s trusted photography studios.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-10 py-6 border-y border-gray-100">
              {[
                { icon: <Camera className="w-5 h-5" />, label: "Professional Gear" },
                { icon: <Award className="w-5 h-5" />, label: "Award-Worthy Results" },
                { icon: <Users className="w-5 h-5" />, label: "Client-First Approach" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center text-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-xs text-charcoal/60 leading-tight">{item.label}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn-outline-gold">
              Learn More About Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
