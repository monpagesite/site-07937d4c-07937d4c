import { ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function PopularDestinations() {
  const { destinations } = siteContent;

  return (
    <section id="destinations" className="py-16 md:py-24 bg-Background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16" data-reveal>
          <p className="text-sm uppercase tracking-wide text-Primary font-semibold mb-2">
            {destinations.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-Text mb-4">
            {destinations.headline}
          </h2>
          <p className="text-lg text-Text-muted">
            {destinations.subtext}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {destinations.cards.map((card, index) => (
            <div
              key={card.id}
              data-reveal
              style={{ animationDelay: `${index * 100}ms` }}
              className={`group bg-Surface rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer ${
                card.featured ? 'lg:col-span-2 lg:row-span-1' : ''
              }`}
            >
              {/* Image Area */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm text-Text px-3 py-1 rounded-full text-xs font-medium shadow-md">
                    {card.category}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-Text mb-2">
                  {card.name}
                </h3>
                <p className="text-Text-muted text-sm mb-4 line-clamp-2">
                  {card.description}
                </p>
                
                {/* Price Row */}
                <div className="flex justify-between items-center">
                  <span className="text-Primary font-bold text-lg">
                    {card.price}
                  </span>
                  <ArrowRight className="text-Primary group-hover:translate-x-1 transition-transform" size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
