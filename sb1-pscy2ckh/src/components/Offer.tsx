import { Brain, MessageCircle, FileText, BookOpen, Award, Briefcase } from 'lucide-react';

interface OfferProps {
  language: 'pl' | 'en';
}

export default function Offer({ language }: OfferProps) {
  const content = {
    pl: {
      title: 'Oferta',
      subtitle: 'Co oferuję?',
      question: 'Czy wiesz, że możesz nauczyć się angielskiego skutecznie i przyjemnie?',
      mainServices: [
        {
          icon: MessageCircle,
          title: 'Język angielski ogólny (General English)',
          description: 'Od poziomu A0 do C2, czyli od podstaw do biegłości językowej'
        },
        {
          icon: Brain,
          title: 'Przełamywanie blokad językowych',
          description: 'Skuteczne techniki pokonywania barier w mówieniu i komunikacji'
        },
        {
          icon: Award,
          title: 'Płynne mówienie i poprawna wymowa',
          description: 'Angielski lub amerykański angielski - wybierz swoją ścieżkę'
        },
        {
          icon: Briefcase,
          title: 'Język specjalistyczny',
          description: 'Dopasowany do Twojej branży i potrzeb zawodowych'
        }
      ],
      exams: {
        title: 'Egzaminy',
        icon: FileText,
        list: [
          'Egzamin ósmoklasisty',
          'Matura - poziom podstawowy i rozszerzony',
          'FCE, CAE, CPE',
          'IELTS: academic i general',
          'STANAG',
          'Egzaminy poprawkowe, wstępne'
        ]
      },
      additional: {
        title: 'Nauka bieżąca i wsparcie',
        icon: BookOpen,
        list: [
          'Pomoc w bieżącej nauce w szkole i na studiach',
          'Nauka języka w podróży oraz przed i po wyjeździe za granicę',
          'Przygotowanie do rozmowy kwalifikacyjnej',
          'Prezentacje i wystąpienia publiczne',
          'Techniki radzenia sobie ze stresem i zarządzania czasem',
          'Indywidualny program/tok nauczania',
          'Tłumaczenia pisemne (angielski-polski, polski-angielski)',
          'Lekcje j. chińskiego (więcej informacji na życzenie)'
        ]
      },
      specialOffers: {
        title: 'Oferty specjalne',
        items: [
          {
            title: 'Lekcje skutecznej nauki',
            description: 'Naucz się JAK się uczyć - poznaj najskuteczniejsze techniki nauki języków obcych'
          },
          {
            title: 'Trening językowy i diagnostyka',
            description: 'Szczegółowa analiza Twoich umiejętności i spersonalizowany plan rozwoju'
          },
          {
            title: 'Zajęcia Premium',
            description: 'Dla najbardziej wymagających - maksymalna intensywność i efektywność (inwestycja do uzgodnienia)'
          }
        ]
      }
    },
    en: {
      title: 'Offer',
      subtitle: 'What do I offer?',
      question: 'Did you know you can learn English effectively and enjoyably?',
      mainServices: [
        {
          icon: MessageCircle,
          title: 'General English',
          description: 'From A0 to C2 level, from basics to fluency'
        },
        {
          icon: Brain,
          title: 'Breaking language barriers',
          description: 'Effective techniques for overcoming speaking and communication barriers'
        },
        {
          icon: Award,
          title: 'Fluent speaking and correct pronunciation',
          description: 'British or American English - choose your path'
        },
        {
          icon: Briefcase,
          title: 'Specialist language',
          description: 'Tailored to your industry and professional needs'
        }
      ],
      exams: {
        title: 'Exams',
        icon: FileText,
        list: [
          'Primary school final exam',
          'High school graduation exam - basic and advanced',
          'FCE, CAE, CPE',
          'IELTS: academic and general',
          'STANAG',
          'Retake and entrance exams'
        ]
      },
      additional: {
        title: 'Current learning and support',
        icon: BookOpen,
        list: [
          'Help with current learning at school and university',
          'Language learning for travel and before/after going abroad',
          'Job interview preparation',
          'Presentations and public speaking',
          'Stress management and time management techniques',
          'Individual curriculum',
          'Written translations (English-Polish, Polish-English)',
          'Chinese lessons (more information on request)'
        ]
      },
      specialOffers: {
        title: 'Special offers',
        items: [
          {
            title: 'Effective learning lessons',
            description: 'Learn HOW to learn - discover the most effective language learning techniques'
          },
          {
            title: 'Language training and diagnostics',
            description: 'Detailed analysis of your skills and personalized development plan'
          },
          {
            title: 'Premium classes',
            description: 'For the most demanding - maximum intensity and effectiveness (investment to be agreed)'
          }
        ]
      }
    }
  };

  const t = content[language];

  return (
    <section id="offer" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-blue-700 font-medium mb-6">{t.subtitle}</p>
          <p className="text-lg text-cyan-600 italic">{t.question}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {t.mainServices.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{service.title}</h3>
              <p className="text-gray-700 text-lg leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-3 rounded-lg">
                <t.exams.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">{t.exams.title}</h3>
            </div>
            <ul className="space-y-3">
              {t.exams.list.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="bg-blue-600 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-800 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-cyan-600 p-3 rounded-lg">
                <t.additional.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">{t.additional.title}</h3>
            </div>
            <ul className="space-y-3">
              {t.additional.list.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="bg-cyan-600 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl font-bold mb-8 text-center">{t.specialOffers.title}</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {t.specialOffers.items.map((offer, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h4 className="text-xl font-bold mb-3">{offer.title}</h4>
                <p className="text-blue-50 leading-relaxed">{offer.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
