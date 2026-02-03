import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Phone, MapPin, Clock, Heart } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-rose-400 to-pink-300 bg-clip-text text-transparent">
              Sumaya Beauty Salon
            </h3>
            <p className="text-gray-400 leading-relaxed">
              {language === 'uz' 
                ? 'Professional ayollar makiyaji va go\'zallik saloni. Sizning go\'zalligingiz bizning san\'atimiz.'
                : 'Профессиональный женский салон макияжа и красоты. Ваша красота - наше искусство.'}
            </p>
          </div>

          {/* Quick Contact */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold mb-6">{t.contact.title}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-rose-400 flex-shrink-0 mt-1" />
                <a href="tel:+998942130017" className="text-gray-400 hover:text-rose-400 transition-colors duration-200">
                  +998 94 213 00 17
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-rose-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400">09:00 - 17:00</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-rose-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400">
                  {t.contact.addressDetail}
                </span>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold mb-6">{t.contact.workingHours}</h4>
            <div className="space-y-2 text-gray-400">
              <p>{language === 'uz' ? 'Dushanba - Shanba' : 'Понедельник - Суббота'}</p>
              <p className="text-2xl font-bold text-rose-400">09:00 - 17:00</p>
              <p className="text-sm text-gray-500">
                {language === 'uz' ? 'Yakshanba: Dam olish kuni' : 'Воскресенье: Выходной'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Sumaya Beauty Salon. {t.footer.rights}.
            </p>
            <p className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>{language === 'uz' ? 'Muhabbat bilan yaratildi' : 'Сделано с любовью'}</span>
              <Heart className="w-4 h-4 text-rose-400 fill-current" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
