import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const { hero } = siteContent;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 md:pb-24 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #FFF8F0 0%, #FFEEDD 100%)',
      }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFA559 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left Column - 60% (3 cols) */}
          <div className="md:col-span-3 space-y-8" data-reveal>
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 bg-Secondary/10 text-Secondary px-4 py-1.5 rounded-full text-sm font-medium">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-Text leading-tight tracking-tight">
              আপনার{' '}
              <span className="bg-gradient-to-r from-Primary to-Accent bg-clip-text text-transparent">
                {hero.highlightText}
              </span>{' '}
              শুরু হোক এখানে
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-Text-muted leading-relaxed max-w-xl">
              {hero.subtext}
            </p>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#packages"
                className="inline-flex items-center justify-center bg-Primary text-white px-8 py-4 rounded-full font-semibold shadow-md hover:bg-Primary/90 hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                {hero.ctaPrimary}
              </a>
              <a
                href="#destinations"
                className="inline-flex items-center justify-center border-2 border-Secondary text-Secondary px-8 py-4 rounded-full font-semibold hover:bg-Secondary hover:text-white transition-all duration-300"
              >
                {hero.ctaSecondary}
              </a>
            </div>

            {/* Trust Indicator */}
            <div className="flex items-center gap-2 text-sm text-Text-muted pt-2">
              <div className="flex text-[#FFB800]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="font-medium">{hero.trustBadge}</span>
            </div>
          </div>

          {/* Right Column - 40% (2 cols) */}
          <div className="md:col-span-2" data-reveal>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-Surface">
              <img
                src={hero.heroImage}
                alt="সোনার বাংলা ট্রাভেল - ভ্রমণের দৃশ্য"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-Background/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
