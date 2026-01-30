import { Brain, Target, Lightbulb, Zap, BookMarked, Headphones } from 'lucide-react';

interface MethodologyProps {
  language: 'pl' | 'en';
}

export default function Methodology({ language }: MethodologyProps) {
  const content = {
    pl: {
      title: 'Metodyka i materiały',
      subtitle: 'Jak wygląda nauka ze mną?',
      question: 'Jak to możliwe, że moi uczniowie osiągają tak szybki progres?',
      realTime: {
        title: 'Notatki w czasie rzeczywistym',
        description: 'W trakcie lekcji na bieżąco wynotowuję treść wypowiedzi, zdania wypowiadane przez ucznia. Widzisz od razu zdanie które wypowiadasz oraz podpowiedzi, brakujące słowa i elementy konstrukcji zdań do uzupełnienia, schematy błędów, korektę wymowy ORAZ podpowiedzi słownictwa z jego spolszczoną wymową.',
        advantage: 'Stanowi to ogromną przewagę i rzadkość na rynku lekcji i korepetycji językowych, a w szczególności lekcjach płynnego i poprawnego mówienia w j. angielskim!',
        progress: 'Przekłada się to na widoczny progres bo transkrypt i opracowania wypowiedzi dają szczegółowy wgląd w budowę zdań, nawyki językowe ucznia (w j. polskim i angielskim), schematy błędów gramatycznych, leksykalnych, oraz w wymowie, jak również wszelkie kalki językowe - w atmosferze wsparcia, bez presji i ciągłego poprawiania czy oceniania i krytyki.'
      },
      methods: [
        {
          icon: Brain,
          title: 'Back Translation',
          description: 'Tłumaczenie w obie strony - sprawdzona metoda poliglotów'
        },
        {
          icon: Headphones,
          title: 'Shadowing',
          description: 'Technika cieniowania dla perfekcyjnej wymowy'
        },
        {
          icon: Target,
          title: 'SVO: Szyk zdania',
          description: 'Przepis na zdanie - zrozum logikę angielskiego'
        },
        {
          icon: Zap,
          title: 'Kotwice językowe',
          description: 'Nadpisywanie przekonań i nawyków językowych'
        },
        {
          icon: BookMarked,
          title: 'Pałace Pamięci',
          description: 'Skuteczne techniki zapamiętywania'
        },
        {
          icon: Lightbulb,
          title: 'Metoda 5S',
          description: 'Skojarzenia zmysłowe i emocjonalne'
        }
      ],
      features: [
        'Autorska metodyka dostępna tylko tutaj',
        'Potężna baza materiałów (11+ lat doświadczenia)',
        'Materiały audiowizualne i autentyczne',
        'Działy tematyczne w Google Docs',
        'Szczegółowe opracowania wypowiedzi',
        'Spersonalizowane zadania domowe',
        'Wsparcie między zajęciami',
        'Testy okresowe i ankiety',
        'Materiały pod egzaminy',
        'Techniki psychologiczne i NLP',
        'Coaching językowy',
        'Narzędzia AI w nauce'
      ],
      approach: {
        title: 'Moje podejście',
        points: [
          'Przekazuję wiedzę łopatologicznie, a z drugiej strony zmuszam do myślenia',
          'Staram się dotrzeć do sedna problemu',
          'Dostosowuję zajęcia do osobowości ucznia',
          'Tworzę bezstresową atmosferę',
          'Cierpliwość i wyrozumiałość',
          'Poczucie humoru na zajęciach'
        ]
      }
    },
    en: {
      title: 'Methodology and materials',
      subtitle: 'What does learning with me look like?',
      question: 'How is it possible that my students achieve such rapid progress?',
      realTime: {
        title: 'Real-time notes',
        description: 'During the lesson, I continuously note down the content of statements and sentences spoken by the student. You immediately see the sentence you speak along with hints, missing words and elements of sentence construction to complete, error patterns, pronunciation corrections AND vocabulary hints with their Polonized pronunciation.',
        advantage: 'This is a huge advantage and rarity in the language lessons and tutoring market, especially in lessons focused on fluent and correct speaking in English!',
        progress: 'This translates into visible progress because transcripts and speech analyses provide detailed insight into sentence structure, language habits (in Polish and English), error patterns - grammatical, lexical, and pronunciation, as well as all language calques - in a supportive atmosphere, without pressure and constant correcting, judging or criticism.'
      },
      methods: [
        {
          icon: Brain,
          title: 'Back Translation',
          description: 'Two-way translation - proven polyglot method'
        },
        {
          icon: Headphones,
          title: 'Shadowing',
          description: 'Shadowing technique for perfect pronunciation'
        },
        {
          icon: Target,
          title: 'SVO: Sentence structure',
          description: 'Recipe for a sentence - understand English logic'
        },
        {
          icon: Zap,
          title: 'Language anchors',
          description: 'Overwriting language beliefs and habits'
        },
        {
          icon: BookMarked,
          title: 'Memory Palaces',
          description: 'Effective memorization techniques'
        },
        {
          icon: Lightbulb,
          title: '5S Method',
          description: 'Sensory and emotional associations'
        }
      ],
      features: [
        'Proprietary methodology available only here',
        'Powerful materials database (11+ years of experience)',
        'Audiovisual and authentic materials',
        'Thematic sections in Google Docs',
        'Detailed statement elaborations',
        'Personalized homework',
        'Support between classes',
        'Periodic tests and surveys',
        'Exam materials',
        'Psychological techniques and NLP',
        'Language coaching',
        'AI tools in learning'
      ],
      approach: {
        title: 'My approach',
        points: [
          'I convey knowledge clearly, yet make you think',
          'I try to get to the heart of the problem',
          'I adapt classes to student personality',
          'I create a stress-free atmosphere',
          'Patience and understanding',
          'Sense of humor in classes'
        ]
      }
    }
  };

  const t = content[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      <div className="absolute top-20 left-0 w-56 h-40 opacity-[0.035] pointer-events-none">
        <img src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute bottom-32 right-0 w-44 h-32 opacity-[0.04] pointer-events-none">
        <img src="/wizerunek_png.png" alt="" className="w-full h-full object-cover object-top" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-blue-700 font-medium mb-4">{t.subtitle}</p>
          <p className="text-lg text-cyan-600 italic">{t.question}</p>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-12">
          <h3 className="text-3xl font-bold mb-6">{t.realTime.title}</h3>
          <p className="text-lg leading-relaxed text-blue-50 mb-6">{t.realTime.description}</p>
          <div className="bg-white/15 rounded-xl p-5 mb-4">
            <p className="text-lg font-semibold text-yellow-200">{t.realTime.advantage}</p>
          </div>
          <p className="text-base leading-relaxed text-blue-100">{t.realTime.progress}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {t.methods.map((method, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <method.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-2">{method.title}</h4>
              <p className="text-gray-700">{method.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">{t.approach.title}</h3>
            <ul className="space-y-3">
              {t.approach.points.map((point, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="bg-blue-600 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-800">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">
              {language === 'pl' ? 'Co otrzymujesz?' : 'What do you get?'}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {t.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="bg-cyan-600 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-800 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
