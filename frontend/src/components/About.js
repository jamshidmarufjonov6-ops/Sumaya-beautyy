import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Award, Shield, Heart } from 'lucide-react';

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const features = [
    {
      icon: Award,
      title: t.about.feature1Title,
      description: t.about.feature1Desc,
      color: 'from-rose-500 to-pink-500'
    },
    {
      icon: Shield,
      title: t.about.feature2Title,
      description: t.about.feature2Desc,
      color: 'from-pink-500 to-rose-400'
    },
    {
      icon: Heart,
      title: t.about.feature3Title,
      description: t.about.feature3Desc,
      color: 'from-rose-400 to-pink-400'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-rose-200 to-pink-200 rounded-3xl blur-2xl opacity-30"></div>
            <picture>
              <source srcSet="/images/about-salon.webp" type="image/webp" />
              <img
                src="/images/about-salon.jpg"
                alt="Sumaya Beauty Salon Interior"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                width="1000"
                height="500"
                loading="lazy"
              />
            </picture>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                {t.about.title}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {t.about.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-start space-x-4 p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`flex-shrink-0 p-3 bg-gradient-to-br ${feature.color} rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
