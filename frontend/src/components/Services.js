import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Sparkles, Star, Sun } from 'lucide-react';

const Services = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const services = [
    {
      icon: Sparkles,
      title: t.services.bridal.title,
      description: t.services.bridal.description,
      image: '/images/service-bridal',
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      icon: Star,
      title: t.services.evening.title,
      description: t.services.evening.description,
      image: '/images/service-evening',
      gradient: 'from-pink-500 to-rose-400'
    },
    {
      icon: Sun,
      title: t.services.daily.title,
      description: t.services.daily.description,
      image: '/images/service-daily',
      gradient: 'from-rose-400 to-pink-400'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.services.title}
          </h2>
          <p className="text-xl text-gray-600">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <picture>
                  <source srcSet={`${service.image}.webp`} type="image/webp" />
                  <img
                    src={`${service.image}.jpg`}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    width="800"
                    height="600"
                    loading="lazy"
                  />
                </picture>
                <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className={`inline-flex p-3 bg-gradient-to-br ${service.gradient} rounded-xl shadow-md mb-4`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
