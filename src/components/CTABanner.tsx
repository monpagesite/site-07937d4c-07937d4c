import { MessageCircle, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function CTABanner() {
  const { ctaBanner } = siteContent;

  return (
    <section id="contact" className="py-16 md:py-24 bg-Background">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div
          className="relative rounded-3xl overflow-hidden shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, #0D7377 0%, #14FFEC 100%)',
          }}
          data-reveal
        >
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>

          <div className="relative z-10 px-6 md:px-12 py-12 md:py-16 text-center">
            {/* Headline */}
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {ctaBanner.headline}
            </h2>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {ctaBanner.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={`https://wa.me/${ctaBanner.phoneNumber.replace(/\s/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-Secondary px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <MessageCircle size={20} />
                {ctaBanner.ctaButton}
              </a>

              <a
                href={`tel:${ctaBanner.phoneNumber}`}
                className="inline-flex items-center gap-2 bg-Primary text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Phone size={20} />
                কল করুন
              </a>
            </div>

            {/* Phone Number Display */}
            <p className="text-white/80 text-sm mt-6">
              {ctaBanner.secondaryCta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
