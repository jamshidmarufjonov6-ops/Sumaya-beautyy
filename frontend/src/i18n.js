import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  uz: {
    translation: {
      nav: {
        home: "Bosh sahifa",
        services: "Xizmatlar",
        about: "Biz haqimizda",
        gallery: "Galereya",
        contact: "Bog'lanish"
      },
      hero: {
        title: "Sumaya Beauty Salon",
        subtitle: "Professional Makiyaj Xizmatlari",
        tagline: "Sizning tabiiy go'zalligingizni professional san'atga aylantiramiz",
        cta: "Uchrashuv belgilash"
      },
      services: {
        title: "Bizning Xizmatlarimiz",
        subtitle: "Har bir lahza uchun mukammal ko'rinish",
        bridal: {
          title: "Kelin Makiyaji",
          description: "Hayotingizdagi eng muhim kun uchun noyob va uzoq davom etadigan professional makiyaj. Individual yondashuv va har bir detalga e'tibor."
        },
        evening: {
          title: "Kechki Makiyaj",
          description: "Maxsus tadbirlar va to'ylar uchun ajoyib makiyaj. Ranglar uyg'unligi va professional texnika bilan diqqat markazida bo'ling."
        },
        natural: {
          title: "Tabiiy Makiyaj",
          description: "Kundalik elegant ko'rinish uchun yengil va tabiiy makiyaj. Sizning go'zalligingizni ta'kidlaydigan professional yondashuv."
        },
        eyelash: {
          title: "Kirpik Extensiyasi",
          description: "Tabiiy va hajmli kirpiklar uchun professional extensiya xizmati. Uzoq davom etadigan chiroyli ko'rinish."
        },
        eyebrow: {
          title: "Qosh Laminatsiyasi",
          description: "Qoshlaringizni mukammal shaklga soladigan zamonaviy laminatsiya xizmati. Professional va uzoq muddatli natija."
        }
      },
      about: {
        title: "Professional Mutaxassislar",
        description: "Sumaya Beauty Salon - Xo'jakentdagi yetakchi ayollar go'zallik markazi. Biz yillar davomida to'plangan tajriba va zamonaviy texnologiyalar yordamida har bir mijozga individual yondashamiz.",
        experience: "Ko'p yillik tajriba",
        quality: "Premium sifat",
        individual: "Individual yondashuv"
      },
      gallery: {
        title: "Bizning Ishlarimiz",
        subtitle: "Professional makiyaj namunalari",
        beforeAfter: "Oldin va Keyin"
      },
      testimonials: {
        title: "Mijozlar Fikrlari",
        subtitle: "Bizning ishimizdan mamnun bo'lgan mijozlar"
      },
      contact: {
        title: "Biz Bilan Bog'laning",
        subtitle: "Uchrashuv belgilash yoki savollaringiz uchun",
        phone: "Telefon",
        address: "Manzil",
        addressDetail: "Toshkent viloyati, Bo'stonliq tumani, Xo'jakent shaharchasi, Nurchilar mahallasi",
        hours: "Ish vaqti",
        hoursDetail: "Har kuni: 09:00 - 17:00",
        callButton: "Qo'ng'iroq qilish",
        telegramButton: "Telegram orqali",
        whatsappButton: "WhatsApp orqali",
        directionsButton: "Yo'nalish olish"
      },
      footer: {
        copyright: "Barcha huquqlar himoyalangan",
        tagline: "Professional go'zallik xizmatlari"
      }
    }
  },
  ru: {
    translation: {
      nav: {
        home: "Главная",
        services: "Услуги",
        about: "О нас",
        gallery: "Галерея",
        contact: "Контакты"
      },
      hero: {
        title: "Sumaya Beauty Salon",
        subtitle: "Профессиональные Услуги Макияжа",
        tagline: "Превращаем вашу естественную красоту в профессиональное искусство",
        cta: "Записаться на прием"
      },
      services: {
        title: "Наши Услуги",
        subtitle: "Идеальный образ для каждого момента",
        bridal: {
          title: "Свадебный Макияж",
          description: "Уникальный и стойкий профессиональный макияж для самого важного дня в вашей жизни. Индивидуальный подход и внимание к каждой детали."
        },
        evening: {
          title: "Вечерний Макияж",
          description: "Великолепный макияж для особых мероприятий и торжеств. Будьте в центре внимания с гармонией цветов и профессиональной техникой."
        },
        natural: {
          title: "Натуральный Макияж",
          description: "Легкий и естественный макияж для элегантного повседневного образа. Профессиональный подход, подчеркивающий вашу красоту."
        },
        eyelash: {
          title: "Наращивание Ресниц",
          description: "Профессиональное наращивание ресниц для естественного и объемного взгляда. Долговременный красивый результат."
        },
        eyebrow: {
          title: "Ламинирование Бровей",
          description: "Современная услуга ламинирования, придающая бровям идеальную форму. Профессиональный и долговременный результат."
        }
      },
      about: {
        title: "Профессиональные Специалисты",
        description: "Sumaya Beauty Salon - ведущий центр красоты для женщин в Ходжакенте. Мы используем многолетний опыт и современные технологии для индивидуального подхода к каждому клиенту.",
        experience: "Многолетний опыт",
        quality: "Премиальное качество",
        individual: "Индивидуальный подход"
      },
      gallery: {
        title: "Наши Работы",
        subtitle: "Примеры профессионального макияжа",
        beforeAfter: "До и После"
      },
      testimonials: {
        title: "Отзывы Клиентов",
        subtitle: "Довольные клиенты о нашей работе"
      },
      contact: {
        title: "Свяжитесь с Нами",
        subtitle: "Для записи или вопросов",
        phone: "Телефон",
        address: "Адрес",
        addressDetail: "Ташкентская область, Бостанлыкский район, городок Ходжакент, махалля Нурчилар",
        hours: "Часы работы",
        hoursDetail: "Каждый день: 09:00 - 17:00",
        callButton: "Позвонить",
        telegramButton: "Через Telegram",
        whatsappButton: "Через WhatsApp",
        directionsButton: "Как добраться"
      },
      footer: {
        copyright: "Все права защищены",
        tagline: "Профессиональные услуги красоты"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'uz',
    supportedLngs: ['uz', 'ru'],
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
