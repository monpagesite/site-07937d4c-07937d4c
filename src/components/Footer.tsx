import * as Icons from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const { footer } = siteContent;

  return (
    <footer className="bg-Text text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-Primary mb-3">
              {siteContent.header.logo}
            </h3>
            <p className="text-sm text-white/70 mb-4">
              {footer.tagline}
            </p>
            <p className="text-sm text-white/60 leading-relaxed">
              {footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">
              {footer.quickLinks.title}
            </h4>
            <ul className="space-y-2">
              {footer.quickLinks.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-Primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">
              {footer.services.title}
            </h4>
            <ul className="space-y-2">
              {footer.services.items.map((item, index) => (
                <li key={index} className="text-white/70 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">
              {footer.contact.title}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-white/70">
                <Icons.Phone size={16} className="mt-1 flex-shrink-0" />
                <a href={`tel:${footer.contact.phone}`} className="hover:text-Primary transition-colors">
                  {footer.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70">
                <Icons.Mail size={16} className="mt-1 flex-shrink-0" />
                <a href={`mailto:${footer.contact.email}`} className="hover:text-Primary transition-colors">
                  {footer.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70">
                <Icons.MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>{footer.contact.address}</span>
              </li>
              <li className="flex items-start gap-2 text-white/70">
                <Icons.Clock size={16} className="mt-1 flex-shrink-0" />
                <span>{footer.contact.hours}</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="font-semibold text-sm mb-3 text-white">
                {footer.social.title}
              </h5>
              <div className="flex gap-3">
                {footer.social.links.map((social, index) => {
                  const IconComponent = Icons[social.icon as keyof typeof Icons] as React.FC<{ size?: number }>;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-Primary flex items-center justify-center transition-colors"
                      aria-label={social.platform}
                    >
                      <IconComponent size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>{footer.copyright}</p>
            <div className="flex gap-6">
              {footer.legal.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="hover:text-Primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
