import { Users, User, Clock, MapPin, Calendar, Percent } from 'lucide-react';

interface PricingProps {
  language: 'pl' | 'en';
}

export default function Pricing({ language }: PricingProps) {
  const content = {
    pl: {
      title: 'Cennik',
      subtitle: 'Transparentne ceny i korzyści',
      question: 'Ile to naprawdę kosztuje? Za co płacisz?',
      bundleOffer: 'Pakiety lekcji z rabatem!',
      bundleDesc: 'Kup 10 lekcji i otrzymaj 15% zniżki',
      individual: {
        title: 'Zajęcia indywidualne 1:1',
        icon: User,
        options: [
          { duration: '30 min', price: '65 zł' },
          { duration: '45 min', price: '110 zł' },
          { duration: '60 min', price: '140 zł' }
        ]
      },
      group: {
        title: 'Zajęcia grupowe',
        icon: Users,
        options: [
          { people: '2 osoby', price: '100 zł / os. / 60 min' },
          { people: '3 osoby', price: '80 zł / os. / 60 min' },
          { people: '4 osoby', price: '60 zł / os. / 60 min' }
        ]
      },
      schedule: {
        title: 'Terminy i miejsce',
        icon: MapPin,
        details: [
          'Czas trwania: 60, 90, 120 min lub dłużej',
          'Jestem dyspozycyjny przez cały tydzień',
          'Stałe terminy lub elastycznie z lekcji na lekcję',
          'Online, stacjonarnie (centrum Katowic) i z dojazdem w obrębie Katowic i pobliskich miast, na życzenie do odległych miast w Polsce, lub hybrydowo',
          'Nie prowadzę lekcji "odtąd --> dotąd" - poznajemy angielski jako logiczny system, nie trzeba kupować podręcznika ani żadnych dodatkowych materiałów'
        ]
      },
      flexibility: {
        title: 'Elastyczność',
        icon: Calendar,
        details: [
          'Bez okresów wypowiedzenia',
          'Możliwość negocjacji przy większej ilości zajęć',
          'Pierwsza lekcja bez zobowiązań',
          'Cena specjalistyczna do uzgodnienia indywidualnego'
        ]
      },
      whatsIncluded: {
        title: 'Co otrzymujesz w cenie?',
        highlight: 'To doświadczenie, skuteczność i to, co działa!',
        items: [
          'Dostęp do potężnej bazy materiałów (11+ lat doświadczenia)',
          'Notatki w czasie rzeczywistym w Google Docs',
          'Transkrypt wypowiedzi ze szczegółową korektą',
          'Prywatny Nauczyciel AI (za free)',
          'Playlista YouTube z polecanymi materiałami',
          'Skuteczne metody nauki słownictwa i czasów',
          'Diagnostyka językowa i test poziomujący',
          'Autorska metodyka - to nie są wszystkie metody, ale jedne z tych, które wdrażam i są bardzo skuteczne',
          'Materiały do powtórek oparte o Twoje zainteresowania',
          'Wsparcie między zajęciami',
          'Szczegółowe wytyczne do zadań domowych',
          'Dostęp do folderu ucznia w Google Drive'
        ]
      }
    },
    en: {
      title: 'Pricing',
      subtitle: 'Transparent prices and benefits',
      question: 'How much does it really cost? What are you paying for?',
      bundleOffer: 'Lesson packages with discount!',
      bundleDesc: 'Buy 10 lessons and get 15% off',
      individual: {
        title: 'Individual classes 1:1',
        icon: User,
        options: [
          { duration: '30 min', price: '65 PLN' },
          { duration: '45 min', price: '110 PLN' },
          { duration: '60 min', price: '140 PLN' }
        ]
      },
      group: {
        title: 'Group classes',
        icon: Users,
        options: [
          { people: '2 people', price: '100 PLN / person / 60 min' },
          { people: '3 people', price: '80 PLN / person / 60 min' },
          { people: '4 people', price: '60 PLN / person / 60 min' }
        ]
      },
      schedule: {
        title: 'Schedule and location',
        icon: MapPin,
        details: [
          'Duration: 60, 90, 120 min or longer',
          'I am available throughout the week',
          'Fixed schedule or flexible lesson-by-lesson',
          'Online, in-person (Katowice center) or hybrid',
          'No "from here to there" lessons - we learn English as a logical system, no textbook required, all materials included'
        ]
      },
      flexibility: {
        title: 'Flexibility',
        icon: Calendar,
        details: [
          'No notice periods',
          'Price negotiation possible for more lessons',
          'First lesson with no commitment',
          'Specialist language price to be agreed individually'
        ]
      },
      whatsIncluded: {
        title: 'What do you get for the price?',
        highlight: "Experience, effectiveness, and what actually works!",
        items: [
          'Access to powerful materials database (11+ years of experience)',
          'Real-time notes in Google Docs',
          'Transcript of statements with detailed corrections',
          'Private AI Teacher (for free)',
          'YouTube playlist with recommended materials',
          'Effective methods for learning vocabulary and tenses',
          'Language diagnostics and level test',
          'Author methodology - these are not all methods, but some of those I implement that are very effective',
          'Review materials based on your interests',
          'Support between classes',
          'Detailed homework guidelines',
          'Access to student folder in Google Drive'
        ]
      }
    }
  };

  const t = content[language];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      <div className="absolute top-16 right-0 w-52 h-40 opacity-[0.03] pointer-events-none">
        <img src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute bottom-24 left-0 w-40 h-32 opacity-[0.035] pointer-events-none">
        <img src="/wizerunek_png.png" alt="" className="w-full h-full object-cover object-top" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-blue-700 font-medium mb-4">{t.subtitle}</p>
          <p className="text-lg text-cyan-600 italic">{t.question}</p>
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl shadow-lg p-4 mb-8 text-center">
          <div className="flex items-center justify-center space-x-3">
            <Percent className="w-6 h-6 text-white" />
            <h3 className="text-lg font-bold text-white">{t.bundleOffer}</h3>
            <span className="text-white font-medium">-</span>
            <p className="text-white font-medium">{t.bundleDesc}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-blue-600">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-3 rounded-full">
                <t.individual.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">{t.individual.title}</h3>
            </div>
            <div className="space-y-4">
              {t.individual.options.map((option, index) => (
                <div key={index} className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-800">{option.duration}</span>
                  </div>
                  <span className="text-2xl font-bold text-blue-900">{option.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-cyan-600">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-cyan-600 p-3 rounded-full">
                <t.group.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">{t.group.title}</h3>
            </div>
            <div className="space-y-4">
              {t.group.options.map((option, index) => (
                <div key={index} className="p-4 bg-cyan-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="w-5 h-5 text-cyan-600" />
                    <span className="font-semibold text-gray-800">{option.people}</span>
                  </div>
                  <span className="text-xl font-bold text-cyan-900">{option.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <t.schedule.icon className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-blue-900">{t.schedule.title}</h3>
            </div>
            <ul className="space-y-3">
              {t.schedule.details.map((detail, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="bg-blue-600 w-2 h-2 rounded-full mt-2"></div>
                  <span className="text-gray-700">{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <t.flexibility.icon className="w-8 h-8 text-cyan-600" />
              <h3 className="text-2xl font-bold text-blue-900">{t.flexibility.title}</h3>
            </div>
            <ul className="space-y-3">
              {t.flexibility.details.map((detail, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="bg-cyan-600 w-2 h-2 rounded-full mt-2"></div>
                  <span className="text-gray-700">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-bold mb-4 text-center">{t.whatsIncluded.title}</h3>
          <p className="text-xl text-center mb-8 text-yellow-300 font-bold">{t.whatsIncluded.highlight}</p>
          <div className="grid md:grid-cols-2 gap-4">
            {t.whatsIncluded.items.map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="bg-white w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-blue-50">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
