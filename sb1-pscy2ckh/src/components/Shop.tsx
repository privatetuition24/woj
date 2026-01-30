import { ShoppingBag, ExternalLink, BookMarked, FileText, Headphones } from 'lucide-react';

interface ShopProps {
  language: 'pl' | 'en';
}

export default function Shop({ language }: ShopProps) {
  const content = {
    pl: {
      title: 'Sklep z materiałami',
      subtitle: 'Materiały edukacyjne i zasoby do samodzielnej nauki',
      description: 'Kupuj wysokiej jakości materiały edukacyjne, kursy i zasoby do nauki angielskiego',
      comingSoon: 'Wkrótce!',
      comingSoonDesc: 'Trwają prace nad profesjonalnym sklepem z jakościowymi materiałami i opracowaniami edukacyjnymi dla uczniów i nauczycieli/lektorów',
      stanStore: {
        title: 'Odwiedź mój sklep Stan Store',
        description: 'Już teraz możesz kupić wybrane materiały i kursy',
        button: 'Przejdź do sklepu'
      },
      categories: [
        {
          icon: BookMarked,
          title: 'Kursy online',
          description: 'Kompletne kursy do samodzielnej nauki',
          price: 'od 97 zł'
        },
        {
          icon: FileText,
          title: 'E-booki i przewodniki',
          description: 'Kompleksowe materiały edukacyjne',
          price: 'od 47 zł'
        },
        {
          icon: Headphones,
          title: 'Materiały audio',
          description: 'Nagrania do ćwiczenia wymowy i słuchania',
          price: 'od 27 zł'
        }
      ],
      features: [
        'Bezpieczne płatności (Stripe, PayU)',
        'Natychmiastowy dostęp po zakupie',
        'Aktualizacje materiałów',
        'Wsparcie techniczne'
      ]
    },
    en: {
      title: 'Materials Shop',
      subtitle: 'Educational materials and resources for self-study',
      description: 'Buy high-quality educational materials, courses and resources for learning English',
      comingSoon: 'Coming Soon!',
      comingSoonDesc: 'I\'m working on a professional shop with educational materials',
      stanStore: {
        title: 'Visit my Stan Store',
        description: 'You can already buy selected materials and courses',
        button: 'Go to shop'
      },
      categories: [
        {
          icon: BookMarked,
          title: 'Online courses',
          description: 'Complete courses for self-study',
          price: 'from 97 PLN'
        },
        {
          icon: FileText,
          title: 'E-books and guides',
          description: 'Comprehensive educational materials',
          price: 'from 47 PLN'
        },
        {
          icon: Headphones,
          title: 'Audio materials',
          description: 'Recordings for pronunciation and listening practice',
          price: 'from 27 PLN'
        }
      ],
      features: [
        'Secure payments (Stripe, PayU)',
        'Instant access after purchase',
        'Material updates',
        'Technical support'
      ]
    }
  };

  const t = content[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-blue-700 font-medium mb-6">{t.subtitle}</p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">{t.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {t.categories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <category.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">{category.title}</h3>
              <p className="text-gray-700 mb-3">{category.description}</p>
              <p className="text-2xl font-bold text-cyan-600">{category.price}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl shadow-2xl p-8 md:p-12 mb-12">
          <div className="flex items-center justify-center mb-6">
            <ShoppingBag className="w-16 h-16 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-white text-center mb-4">{t.comingSoon}</h3>
          <p className="text-xl text-white text-center mb-8">{t.comingSoonDesc}</p>

          <div className="bg-white rounded-xl p-8 text-center">
            <h4 className="text-2xl font-bold text-blue-900 mb-3">{t.stanStore.title}</h4>
            <p className="text-gray-700 mb-6">{t.stanStore.description}</p>
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 shadow-lg"
            >
              <span>{t.stanStore.button}</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            {language === 'pl' ? 'Co oferuje sklep?' : 'What does the shop offer?'}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {t.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="bg-blue-600 w-2 h-2 rounded-full"></div>
                <span className="text-gray-800">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
