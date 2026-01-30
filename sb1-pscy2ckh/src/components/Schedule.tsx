import { Clock, Phone, Video, MapPin, CreditCard, CheckCircle, Calendar } from 'lucide-react';

interface ScheduleProps {
  language: 'pl' | 'en';
}

export default function Schedule({ language }: ScheduleProps) {
  const content = {
    pl: {
      title: 'Dostępne terminy',
      subtitle: 'Sprawdź kiedy możemy się spotkać',
      platforms: 'Zajęcia online prowadzę przez Teams lub Google Meet',
      availability: [
        { day: 'Poniedziałek', hours: '10:00-15:50, 17:15-24:00' },
        { day: 'Wtorek', hours: '12:00-16:50' },
        { day: 'Środa', hours: '12:00-18:00, 20:10-23:00' },
        { day: 'Czwartek', hours: '12:00-15:00, 17:00-18:00, 19:00-23:00' },
        { day: 'Piątek', hours: '10:00-16:45, 18:00-19:00, 20:10-23:00' },
        { day: 'Sobota', hours: '11:00-23:00' },
        { day: 'Niedziela', hours: '13:00-19:30, 20:30-22:00' }
      ],
      details: {
        title: 'Najważniejsze informacje',
        items: [
          'Czas trwania: 45, 60, 90, 120 min lub dłużej',
          'Jestem dyspozycyjny przez cały tydzień',
          'Stałe terminy lub elastycznie z lekcji na lekcję',
          'Online, stacjonarnie (centrum Katowic) i z dojazdem w obrębie Katowic i pobliskich miast, na życzenie do odległych miast w Polsce, lub hybrydowo',
          'Możliwość ustalenia stałych terminów zarezerwowanych dla Ciebie'
        ]
      },
      pricing: {
        title: 'Cennik',
        items: [
          { duration: '60 min', price: '140 zł' },
          { duration: '45 min', price: '110 zł' }
        ],
        note: 'Wszystkie materiały wliczone w cenę'
      },
      payment: {
        title: 'Płatności',
        items: [
          'Płatność po lekcji lub za kilka lekcji z góry',
          'Lekcje opłacone są w puli do wykorzystania',
          'Przechodzą na kolejny miesiąc',
          'Możliwość przenoszenia zajęć',
          'Płatność BLIK-iem (lub tradycyjnym przelewem)'
        ]
      },
      included: {
        title: 'Co wliczone w cenę?',
        items: [
          'Wszystkie działy tematyczne w notatkach Google Docs',
          'Notatki z lekcji z korektami i wymową',
          'Zadania słuchowe i materiały autentyczne',
          'Szczegółowe wytyczne do zadań domowych',
          'Stały dostęp do bazy materiałów w Google Drive',
          'Wsparcie między zajęciami'
        ]
      },
      firstLesson: {
        title: 'Pierwsza lekcja organizacyjno-zapoznawcza',
        desc: 'Na pierwszych zajęciach przeprowadzam szczegółowy wywiad - określamy cel, oczekiwania, wcześniejsze doświadczenia i poziom. Pokazuję formułę lekcji, plik w Google Docs i pierwsze materiały. Część praktyczna - określamy poziom biegłości, mocne strony i obszary do poprawy.',
        benefits: [
          'Stały dostęp do bazy materiałów online w Google Drive',
          'Szczegółowe notatki z lekcji z korektami',
          'Rekomendacje najlepszych narzędzi online',
          'Pierwsze techniki nauki języków obcych',
          'Test poziomujący dla kontynuujących'
        ]
      },
      cta: {
        title: 'Umów się dziś',
        subtitle: 'Odpowiem tego samego dnia',
        note: 'Rozmowa do niczego nie zobowiązuje. Nie ma okresu wypowiedzenia. Możesz w każdej chwili sprawdzić i zrezygnować.'
      }
    },
    en: {
      title: 'Available times',
      subtitle: 'Check when we can meet',
      platforms: 'Online classes via Teams or Google Meet',
      availability: [
        { day: 'Monday', hours: '10:00-15:50, 17:15-24:00' },
        { day: 'Tuesday', hours: '12:00-16:50' },
        { day: 'Wednesday', hours: '12:00-18:00, 20:10-23:00' },
        { day: 'Thursday', hours: '12:00-15:00, 17:00-18:00, 19:00-23:00' },
        { day: 'Friday', hours: '10:00-16:45, 18:00-19:00, 20:10-23:00' },
        { day: 'Saturday', hours: '11:00-23:00' },
        { day: 'Sunday', hours: '13:00-19:30, 20:30-22:00' }
      ],
      details: {
        title: 'Key information',
        items: [
          'Duration: 45, 60, 90, 120 min or longer',
          'Available throughout the week',
          'Fixed schedule or flexible lesson-by-lesson',
          'Online, in-person (Katowice center) or hybrid',
          'You can set up fixed reserved times'
        ]
      },
      pricing: {
        title: 'Pricing',
        items: [
          { duration: '60 min', price: '140 PLN' },
          { duration: '45 min', price: '110 PLN' }
        ],
        note: 'All materials included'
      },
      payment: {
        title: 'Payment',
        items: [
          'Payment after lesson or several lessons in advance',
          'Paid lessons are in a pool to use',
          'Carry over to next month',
          'Possibility to reschedule lessons',
          'Payment via BLIK (or traditional bank transfer)'
        ]
      },
      included: {
        title: 'What is included?',
        items: [
          'All thematic sections in Google Docs notes',
          'Lesson notes with corrections and pronunciation',
          'Listening exercises and authentic materials',
          'Detailed homework guidelines',
          'Constant access to materials database in Google Drive',
          'Support between lessons'
        ]
      },
      firstLesson: {
        title: 'First introductory lesson',
        desc: 'During the first lesson I conduct a detailed interview - we determine goals, expectations, previous experience and level. I show the lesson formula, Google Docs file and first materials. Practical part - we determine proficiency level, strengths and areas for improvement.',
        benefits: [
          'Constant access to online materials database in Google Drive',
          'Detailed lesson notes with corrections',
          'Recommendations for best online tools',
          'First language learning techniques',
          'Level test for continuing students'
        ]
      },
      cta: {
        title: 'Book today',
        subtitle: 'I will respond the same day',
        note: 'The conversation is not binding. No notice period. You can check and resign at any time.'
      }
    }
  };

  const t = content[language];

  return (
    <section id="schedule" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="absolute -top-20 left-0 right-0 h-80 opacity-[0.06] pointer-events-none" style={{ maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 100%)' }}>
        <img src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute top-20 right-0 w-44 h-32 opacity-[0.04] pointer-events-none">
        <img src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg" alt="" className="w-full h-full object-cover" style={{ maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)', WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)' }} />
      </div>
      <div className="absolute bottom-32 left-0 w-40 h-48 opacity-[0.04] pointer-events-none" style={{ maskImage: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)' }}>
        <img src="/wizerunek_png.png" alt="" className="w-full h-full object-cover object-top" />
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{t.title}</h2>
          <p className="text-base text-slate-600">{t.subtitle}</p>
          <p className="text-sm text-emerald-700 font-medium bg-emerald-50 px-4 py-2 rounded-lg inline-block mt-3">
            {language === 'pl' ? 'Cena do uzgodnienia w zależności od celu i formatu zajęć' : 'Price to be agreed depending on goals and lesson format'}
          </p>
          <div className="flex items-center justify-center space-x-2 mt-3 text-sm text-slate-500">
            <Video className="w-4 h-4" />
            <span>{t.platforms}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-sky-500" />
              <span>{language === 'pl' ? 'Godziny dostępności' : 'Availability hours'}</span>
            </h3>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2 sm:gap-3">
              {t.availability.map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-2.5 sm:p-3 bg-slate-50 rounded-lg">
                  <span className="font-semibold text-slate-900 text-xs sm:text-sm mb-0.5 sm:mb-0">{item.day}</span>
                  <span className="text-slate-600 text-xs sm:text-sm whitespace-nowrap">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <h3 className="font-bold text-slate-900 text-sm mb-2">{t.pricing.title}</h3>
              {t.pricing.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-1.5 border-b border-slate-100 last:border-0">
                  <span className="text-slate-600 text-sm">{item.duration}</span>
                  <span className="font-bold text-sky-600">{item.price}</span>
                </div>
              ))}
              <p className="text-[10px] text-slate-500 mt-2">{t.pricing.note}</p>
            </div>

            <div className="bg-sky-500 text-white rounded-xl p-4">
              <h3 className="font-bold text-sm mb-1">{t.cta.title}</h3>
              <p className="text-sky-100 text-xs mb-3">{t.cta.subtitle}</p>
              <a href="tel:530324882" className="block w-full bg-white text-sky-600 px-3 py-2 rounded-lg font-bold text-sm text-center hover:bg-sky-50 transition">
                <Phone className="w-4 h-4 inline mr-1" />
                530 324 882
              </a>
              <p className="text-[10px] text-sky-200 mt-2 text-center">{t.cta.note}</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center space-x-2">
              <Clock className="w-4 h-4 text-emerald-500" />
              <span>{t.details.title}</span>
            </h3>
            <ul className="space-y-1.5">
              {t.details.items.map((item, index) => (
                <li key={index} className="flex items-start space-x-2 text-xs text-slate-700">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-sky-500" />
              <span>{t.payment.title}</span>
            </h3>
            <ul className="space-y-1.5">
              {t.payment.items.map((item, index) => (
                <li key={index} className="flex items-start space-x-2 text-xs text-slate-700">
                  <CheckCircle className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-50 to-slate-50 rounded-xl p-6 mb-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ maskImage: 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)' }}>
            <img src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-32 opacity-[0.045] pointer-events-none" style={{ maskImage: 'linear-gradient(to left, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)' }}>
            <img src="/wizerunek_png.png" alt="" className="w-full h-full object-cover object-top" />
          </div>
          <div className="relative z-10">
            <h3 className="font-bold text-slate-900 text-base mb-3">{t.firstLesson.title}</h3>
            <p className="text-sm text-slate-700 mb-4">{t.firstLesson.desc}</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
              {t.firstLesson.benefits.map((item, index) => (
                <div key={index} className="flex items-start space-x-2 text-xs">
                  <CheckCircle className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="font-bold text-slate-900 text-sm mb-3">{t.included.title}</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
            {t.included.items.map((item, index) => (
              <div key={index} className="flex items-start space-x-2 text-xs">
                <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
