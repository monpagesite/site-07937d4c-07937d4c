import { Clock, Users, CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TourPackages() {
  const { packages } = siteContent;

  return (
    <section id="packages" className="py-16 md:py-24 bg-Background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16" data-reveal>
          <p className="text-sm uppercase tracking-wide text-Primary font-semibold mb-2">
            {packages.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-Text mb-4">
            {packages.headline}
          </h2>
          <p className="text-lg text-Text-muted">
            {packages.subtext}
          </p>
        </div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {packages.tours.map((tour, index) => (
            <div
              key={tour.id}
              data-reveal
              style={{ animationDelay: `${index * 100}ms` }}
              className="bg-Surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Type Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-md ${
                    tour.type === 'domestic'
                      ? 'bg-Success/90 text-white'
                      : 'bg-Accent/90 text-white'
                  }`}>
                    {tour.type === 'domestic' ? 'দেশীয়' : 'আন্তর্জাতিক'}
                  </span>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-3 left-3">
                  <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-Primary font-bold text-lg">৳{tour.price}</span>
                    <span className="text-Text-muted text-xs ml-1">/জন</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-Text mb-2">
                  {tour.name}
                </h3>
                <p className="text-sm text-Text-muted mb-4">
                  {tour.location}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 mb-4 text-sm text-Text-muted">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{tour.groupSize}</span>
                  </div>
                </div>

                {/* Includes */}
                <div className="space-y-2 mb-6 flex-1">
                  <p className="text-xs font-semibold text-Text uppercase tracking-wide mb-2">
                    অন্তর্ভুক্ত:
                  </p>
                  {tour.includes.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-Text-muted">
                      <CheckCircle size={16} className="text-Success mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                  {tour.includes.length > 3 && (
                    <p className="text-xs text-Primary font-medium">
                      +{tour.includes.length - 3} আরও...
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <button className="w-full bg-Primary text-white py-3 rounded-full font-semibold hover:bg-Primary/90 hover:shadow-md transition-all duration-300">
                  বিস্তারিত দেখুন
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
