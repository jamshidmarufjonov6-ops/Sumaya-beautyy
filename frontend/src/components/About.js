import React from 'react';
import { useTranslation } from 'react-i18next';
import { Award, Shield, Heart } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Award,
      title: t('about.experience'),
      color: 'from-[#D4AF37] to-[#C4A032]'
    },
    {
      icon: Shield,
      title: t('about.quality'),
      color: 'from-[#C4A032] to-[#D4AF37]'
    },
    {
      icon: Heart,
      title: t('about.individual'),
      color: 'from-[#D4AF37] to-[#E5C050]'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#F5EFE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2C2C2C] mb-6">
            {t('about.title')}
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-12">
            {t('about.description')}
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex p-4 bg-gradient-to-br ${feature.color} rounded-xl shadow-md mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#2C2C2C]">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
