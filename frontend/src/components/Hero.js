import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Background Image with Subtle Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source srcSet="/images/hero-salon.webp" type="image/webp" />
          <img
            src="/images/hero-salon.webp"
            alt="Sumaya Beauty Salon - Premium Interior"
            className="w-full h-full object-cover opacity-15"
            width="1920"
            height="1080"
            loading="eager"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50/70 via-white/85 to-pink-50/70"></div>
      </div>

      {/* Subtle Decorative Elements */}
      <div className="absolute top-32 left-16 w-64 h-64 bg-rose-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-16 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-10">
          {/* Premium Icon */}
          <div className="flex justify-center">
            <div className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl">
              <Sparkles className="w-10 h-10 text-rose-500" strokeWidth={2} />
            </div>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
              {t.hero.title}
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent leading-tight">
              {t.hero.subtitle}
            </h2>
          </div>

          {/* Description - Premium Spacing */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed font-light px-4">
            {t.hero.description}
          </p>

          {/* CTA Button - Premium Design */}
          <div className="pt-6">
            <button
              onClick={scrollToContact}
              className="group relative inline-flex items-center justify-center px-10 py-4 text-base sm:text-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-500 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-out"
            >
              <span className="relative z-10">{t.hero.cta}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Trust Badge */}
          <div className="pt-8">
            <p className="text-sm text-gray-500 font-light tracking-wide">
              {language === 'uz' ? '🌟 Eng Yaxshi Ayollar Saloni - Toshkent' : '🌟 Ведущий Женский Салон - Ташкент'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
