import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';

const Portfolio = () => {
  const { language } = useLanguage();

  const portfolioImages = [
    {
      id: 1,
      image: '/images/service-bridal.webp',
      title: language === 'uz' ? 'Kelin Makiyaji' : 'Свадебный Макияж',
      category: language === 'uz' ? 'Kelin' : 'Свадебный'
    },
    {
      id: 2,
      image: '/images/service-evening.webp',
      title: language === 'uz' ? 'Kechki Makiyaj' : 'Вечерний Макияж',
      category: language === 'uz' ? 'Kechki' : 'Вечерний'
    },
    {
      id: 3,
      image: '/images/service-daily.webp',
      title: language === 'uz' ? 'Kundalik Makiyaj' : 'Ежедневный Макияж',
      category: language === 'uz' ? 'Kundalik' : 'Ежедневный'
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {language === 'uz' ? 'Bizning Ishlarimiz' : 'Наши Работы'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'uz' 
              ? 'Professional makiyaj san\'atining namunalari. Har bir obraz – alohida hikoya.'
              : 'Примеры профессионального искусства макияжа. Каждый образ – особая история.'}
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioImages.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                <picture>
                  <source srcSet={item.image} type="image/webp" />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    width="400"
                    height="500"
                  />
                </picture>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 bg-rose-500 rounded-full text-xs font-medium mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-semibold">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;