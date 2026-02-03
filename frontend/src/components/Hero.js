import React from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  const { t } = useTranslation();

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Luxury Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source srcSet="/images/hero.webp" type="image/webp" />
          <img
            src="/images/hero.webp"
            alt="Sumaya Beauty Salon"
            className="w-full h-full object-cover"
            width="1920"
            height="1080"
            loading="eager"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-br from-[#2C2C2C]/85 via-[#2C2C2C]/70 to-[#2C2C2C]/85"></div>
      </div>

      {/* Subtle Gold Accent Circles */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-8">
          {/* Luxury Icon */}
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
              <Sparkles className="w-12 h-12 text-[#D4AF37]" strokeWidth={2} />
            </div>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
              {t('hero.title')}
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light" style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5EFE7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {t('hero.subtitle')}
            </h2>
          </div>

          {/* Tagline */}
          <p className="max-w-3xl mx-auto text-lg sm:text-xl lg:text-2xl text-[#F5EFE7] leading-relaxed font-light">
            {t('hero.tagline')}
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={scrollToContact}
              className="group relative inline-flex items-center justify-center px-12 py-4 text-lg font-semibold text-white overflow-hidden rounded-full transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #D4AF37 0%, #C4A032 100%)',
                boxShadow: '0 10px 40px rgba(212, 175, 55, 0.3)'
              }}
            >
              <span className="relative z-10">{t('hero.cta')}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#E5C050] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Trust Badge */}
          <div className="pt-8">
            <p className="text-sm text-[#F5EFE7]/80 font-light tracking-widest uppercase">
              Xo'jakent | Premium Beauty Services
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
