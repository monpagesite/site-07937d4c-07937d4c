import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Testimonials() {
  const { testimonials } = siteContent;

  return (
    <section className="py-16 md:py-24 bg-Surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16" data-reveal>
          <p className="text-sm uppercase tracking-wide text-Primary font-semibold mb-2">
            {testimonials.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-Text mb-4">
            {testimonials.headline}
          </h2>
        </div>

        {/* Testimonials Grid (no marquee - simpler approach) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.reviews.map((review, index) => (
            <div
              key={review.id}
              data-reveal
              style={{ animationDelay: `${index * 100}ms` }}
              className="bg-Background rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex text-[#FFB800] mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-Text-muted leading-relaxed mb-6 italic">
                "{review.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-4 border-t border-Border">
                <div>
                  <p className="font-semibold text-Text">{review.name}</p>
                  <p className="text-sm text-Text-muted">{review.location}</p>
                </div>
                <span className="text-xs text-Text-muted">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
