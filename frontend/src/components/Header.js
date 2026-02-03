import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/98 backdrop-blur-lg shadow-lg' : 'bg-white/95 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl sm:text-3xl font-bold" style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #C4A032 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Sumaya
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-200 font-medium">
              {t('nav.home')}
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-200 font-medium">
              {t('nav.services')}
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-200 font-medium">
              {t('nav.about')}
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-200 font-medium">
              {t('nav.gallery')}
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-[#D4AF37] transition-colors duration-200 font-medium">
              {t('nav.contact')}
            </button>
          </nav>

          {/* Language Switcher & Phone */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+998942130017" className="flex items-center space-x-2 text-gray-700 hover:text-[#D4AF37] transition-colors duration-200">
              <Phone size={18} />
              <span className="font-medium">+998 94 213 00 17</span>
            </a>
            <div className="flex items-center space-x-2 bg-[#F5EFE7] rounded-full p-1">
              <button
                onClick={() => changeLanguage('uz')}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  i18n.language === 'uz' ? 'bg-gradient-to-r from-[#D4AF37] to-[#C4A032] text-white shadow-md' : 'text-gray-600 hover:text-[#D4AF37]'
                }`}
              >
                UZ
              </button>
              <button
                onClick={() => changeLanguage('ru')}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  i18n.language === 'ru' ? 'bg-gradient-to-r from-[#D4AF37] to-[#C4A032] text-white shadow-md' : 'text-gray-600 hover:text-[#D4AF37]'
                }`}
              >
                RU
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-[#F5EFE7] transition-colors duration-200"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-[#F5EFE7] hover:text-[#D4AF37] rounded-lg transition-colors duration-200">
              {t('nav.home')}
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-[#F5EFE7] hover:text-[#D4AF37] rounded-lg transition-colors duration-200">
              {t('nav.services')}
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-[#F5EFE7] hover:text-[#D4AF37] rounded-lg transition-colors duration-200">
              {t('nav.about')}
            </button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-[#F5EFE7] hover:text-[#D4AF37] rounded-lg transition-colors duration-200">
              {t('nav.gallery')}
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-[#F5EFE7] hover:text-[#D4AF37] rounded-lg transition-colors duration-200">
              {t('nav.contact')}
            </button>
            <div className="pt-3 border-t border-gray-100">
              <a href="tel:+998942130017" className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-[#D4AF37]">
                <Phone size={18} />
                <span>+998 94 213 00 17</span>
              </a>
            </div>
            <div className="flex items-center justify-center space-x-2 pt-2">
              <button
                onClick={() => changeLanguage('uz')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  i18n.language === 'uz' ? 'bg-gradient-to-r from-[#D4AF37] to-[#C4A032] text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                UZ
              </button>
              <button
                onClick={() => changeLanguage('ru')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  i18n.language === 'ru' ? 'bg-gradient-to-r from-[#D4AF37] to-[#C4A032] text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                RU
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;