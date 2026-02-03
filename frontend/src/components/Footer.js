import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2C2C2C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-bold" style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5EFE7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Sumaya Beauty Salon
            </h3>
            <p className="text-[#F5EFE7]/80 leading-relaxed text-sm">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold mb-6 text-[#D4AF37]">{t('contact.title')}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <a href="tel:+998942130017" className="text-[#F5EFE7]/80 hover:text-[#D4AF37] transition-colors duration-200">
                  +998 94 213 00 17
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <span className="text-[#F5EFE7]/80">{t('contact.hoursDetail')}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <span className="text-[#F5EFE7]/80">
                  {t('contact.addressDetail')}
                </span>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold mb-6 text-[#D4AF37]">{t('contact.address')}</h4>
            <p className="text-[#F5EFE7]/80 leading-relaxed">
              Xo'jakent, Toshkent viloyati
            </p>
            <p className="text-sm text-[#F5EFE7]/60">
              {t('about.experience')} • {t('about.quality')}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="text-center">
            <p className="text-[#F5EFE7]/60 text-sm">
              © {currentYear} Sumaya Beauty Salon. {t('footer.copyright')}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
