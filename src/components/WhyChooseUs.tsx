import * as Icons from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function WhyChooseUs() {
  const { whyChooseUs } = siteContent;

  return (
    <section id="about" className="py-16 md:py-24 bg-Surface border-y border-Border">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16" data-reveal>
          <p className="text-sm uppercase tracking-wide text-Primary font-semibold mb-2">
            {whyChooseUs.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-Text mb-4">
            {whyChooseUs.headline}
          </h2>
          <p className="text-lg text-Text-muted">
            {whyChooseUs.subtext}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {whyChooseUs.features.map((feature, index) => {
            const IconComponent = Icons[feature.icon as keyof typeof Icons] as React.FC<{ size?: number; className?: string }>;
            
            return (
              <div
                key={index}
                data-reveal
                style={{ animationDelay: `${index * 100}ms` }}
                className="bg-Background rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-Primary to-Accent flex items-center justify-center mb-4 shadow-md">
                  <IconComponent size={28} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-Text mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-Text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
