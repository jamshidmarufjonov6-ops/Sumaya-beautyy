import React from 'react';
import { useTranslation } from 'react-i18next';
import { Crown, Sparkles, Sun, Eye, Scissors } from 'lucide-react';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: Crown,
      title: t('services.bridal.title'),
      description: t('services.bridal.description'),
      image: '/images/bridal.webp',
      gradient: 'from-[#D4AF37] to-[#C4A032]'
    },
    {
      icon: Sparkles,
      title: t('services.evening.title'),
      description: t('services.evening.description'),
      image: '/images/evening.webp',
      gradient: 'from-[#C4A032] to-[#D4AF37]'
    },
    {
      icon: Sun,
      title: t('services.natural.title'),
      description: t('services.natural.description'),
      image: '/images/natural.webp',
      gradient: 'from-[#D4AF37] to-[#E5C050]'
    },
    {
      icon: Eye,
      title: t('services.eyelash.title'),
      description: t('services.eyelash.description'),
      image: '/images/eyelash.webp',
      gradient: 'from-[#E5C050] to-[#D4AF37]'
    },
    {
      icon: Scissors,
      title: t('services.eyebrow.title'),
      description: t('services.eyebrow.description'),
      image: '/images/eyebrow.webp',
      gradient: 'from-[#C4A032] to-[#E5C050]'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2C2C2C] mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 font-light">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid - 5 services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <picture>
                  <source srcSet={service.image} type="image/webp" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    width="400"
                    height="288"
                    loading="lazy"
                  />
                </picture>
                <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className={`inline-flex p-3 bg-gradient-to-br ${service.gradient} rounded-xl shadow-lg mb-4`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
