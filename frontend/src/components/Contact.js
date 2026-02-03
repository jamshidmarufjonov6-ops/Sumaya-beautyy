import React from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Send } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();

  const phoneNumber = '+998942130017';
  const address = t('contact.addressDetail');
  const encodedAddress = encodeURIComponent(address);

  return (
    <section id="contact" className="py-24 bg-[#F5EFE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2C2C2C] mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-gray-600 font-light">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 bg-gradient-to-br from-[#D4AF37] to-[#C4A032] rounded-xl">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">{t('contact.phone')}</h3>
                  <a href={`tel:${phoneNumber}`} className="text-xl text-[#D4AF37] font-semibold hover:text-[#C4A032] transition-colors">
                    {phoneNumber}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 bg-gradient-to-br from-[#D4AF37] to-[#C4A032] rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">{t('contact.hours')}</h3>
                  <p className="text-xl text-gray-700 font-semibold">{t('contact.hoursDetail')}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 bg-gradient-to-br from-[#D4AF37] to-[#C4A032] rounded-xl">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">{t('contact.address')}</h3>
                  <p className="text-gray-700 leading-relaxed">{address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <a
              href={`tel:${phoneNumber}`}
              className="group relative block w-full px-8 py-5 text-lg font-semibold text-white text-center rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #C4A032 100%)' }}
            >
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-6 h-6" />
                <span>{t('contact.callButton')}</span>
              </div>
            </a>

            <a
              href={`https://t.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-full px-8 py-5 text-lg font-semibold text-[#2C2C2C] text-center rounded-2xl bg-white border-2 border-[#D4AF37] hover:bg-[#F5EFE7] transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-center space-x-3">
                <Send className="w-6 h-6" />
                <span>{t('contact.telegramButton')}</span>
              </div>
            </a>

            <a
              href={`https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-full px-8 py-5 text-lg font-semibold text-[#2C2C2C] text-center rounded-2xl bg-white border-2 border-[#D4AF37] hover:bg-[#F5EFE7] transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-center space-x-3">
                <MessageCircle className="w-6 h-6" />
                <span>{t('contact.whatsappButton')}</span>
              </div>
            </a>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-full px-8 py-5 text-lg font-semibold text-[#2C2C2C] text-center rounded-2xl bg-white border-2 border-[#D4AF37] hover:bg-[#F5EFE7] transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-6 h-6" />
                <span>{t('contact.directionsButton')}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
