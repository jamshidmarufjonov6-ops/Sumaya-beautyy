import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const contactInfo = [
    {
      icon: Clock,
      title: t.contact.workingHours,
      detail: t.contact.hours,
      link: null
    },
    {
      icon: Phone,
      title: t.contact.phone,
      detail: '+998 94 213 00 17',
      link: 'tel:+998942130017'
    },
    {
      icon: MapPin,
      title: t.contact.address,
      detail: t.contact.addressDetail,
      link: null
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-white via-rose-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.contact.callToAction}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              {/* Icon */}
              <div className="inline-flex p-4 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                <info.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {info.title}
              </h3>

              {/* Detail */}
              {info.link ? (
                <a
                  href={info.link}
                  className="text-lg text-gray-700 hover:text-rose-500 transition-colors duration-200 break-words font-medium"
                >
                  {info.detail}
                </a>
              ) : (
                <p className="text-base text-gray-700 break-words leading-relaxed">
                  {info.detail}
                </p>
              )}

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-100/30 to-transparent rounded-bl-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
