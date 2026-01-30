import { GraduationCap, Heart, Target, Lightbulb, CheckCircle } from 'lucide-react';

interface AboutProps {
  language: 'pl' | 'en';
}

export default function About({ language }: AboutProps) {
  const content = {
    pl: {
      title: 'O mnie',
      subtitle: 'Lektor z pasją i doświadczeniem',
      intro: 'Ukończyłem filologię angielską o specjalizacji tłumaczeniowej z językiem chińskim na Uniwersytecie Śląskim.',
      sections: [
        {
          icon: GraduationCap,
          title: 'Wykształcenie i doświadczenie',
          content: 'Posiadam wieloletnie doświadczenie w nauczaniu online i w formie stacjonarnej, motywuję uczniów w każdym wieku i na każdym poziomie zaawansowania. Studiowałem też język chiński i uczyłem się we własnym zakresie j. niemieckiego.'
        },
        {
          icon: Heart,
          title: 'Indywidualne podejście',
          content: 'Doskonale oceniam indywidualność uczniów i potrafię postawić się w ich sytuacji, spojrzeć na sprawy z ich punktu widzenia. Potrafię dokładnie określić ich potrzeby i trudności językowe, elastycznie dostosować lekcje do potrzeb i osobowości ucznia oraz stworzyć bezstresową i przyjemną atmosferę.'
        },
        {
          icon: Target,
          title: 'Specjalizacja',
          content: 'Specjalizuję się w nauczaniu płynnej mowy oraz skutecznej nauki i przyswajania języka obcego. Czerpię ogromną satysfakcję i entuzjazm z motywowania swoich uczniów, obserwowania ich postępów i rozwijania skrzydeł.'
        },
        {
          icon: Lightbulb,
          title: 'Skuteczne metody',
          content: 'Nieskrępowany klasyczną metodologią, wykorzystuję skuteczne metody i techniki, by prowadzić uczniów do sukcesu i przełamywać bariery językowe. Wykorzystywane są zarówno autorskie, jak i sprawdzone na świecie metody, tworząc unikalne podejście do nauczania.'
        }
      ],
      characteristics: [
        'Cierpliwość i zaangażowanie',
        'Otwartość na sugestie',
        'Zmobilizowany i wymagający',
        'Dostosowanie do tempa ucznia'
      ],
      closing: 'Chętnie łączę innowacyjne podejście do nauki języków obcych z elementami psychologii i rozwoju osobistego. Posiadam dogłębną wiedzę na temat zakulisowych aspektów nauki języków obcych oraz innych dziedzin i zagadnień psychologicznych, rozwojowych oraz związanych z efektywnym zapamiętywaniem przydatnych w nauce języków obcych.'
    },
    en: {
      title: 'About Me',
      subtitle: 'Teacher with passion and experience',
      intro: 'I graduated in English Philology with a specialization in translation and Chinese language at the University of Silesia.',
      sections: [
        {
          icon: GraduationCap,
          title: 'Education and experience',
          content: 'I have many years of experience in teaching online and in-person, motivating students of all ages and levels. I also studied Chinese and learned German on my own.'
        },
        {
          icon: Heart,
          title: 'Individual approach',
          content: 'I excellently assess the individuality of students and can put myself in their shoes, look at things from their perspective. I can accurately identify their needs and language difficulties, flexibly adapt lessons to the needs and personality of the student and create a stress-free and pleasant atmosphere.'
        },
        {
          icon: Target,
          title: 'Specialization',
          content: 'I specialize in teaching fluent speech and effective learning and acquisition of foreign languages. I derive great satisfaction and enthusiasm from motivating my students, observing their progress and helping them spread their wings.'
        },
        {
          icon: Lightbulb,
          title: 'Effective methods',
          content: 'Unbound by classical methodology, I use effective methods and techniques to lead students to success and break through language barriers. Both proprietary and globally proven methods are used, creating a unique teaching approach.'
        }
      ],
      characteristics: [
        'Patience and commitment',
        'Openness to suggestions',
        'Motivated and demanding',
        'Adaptation to student pace'
      ],
      closing: 'I eagerly combine innovative approaches to learning foreign languages with elements of psychology and personal development. I have in-depth knowledge about the behind-the-scenes aspects of learning foreign languages and other psychological, developmental issues related to effective memorization useful in learning foreign languages.'
    }
  };

  const t = content[language];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-56 h-72 opacity-[0.05] pointer-events-none" style={{ maskImage: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)' }}>
        <img src="/wizerunek_png.png" alt="" className="w-full h-full object-cover object-top" />
      </div>
      <div className="absolute bottom-10 right-0 w-44 h-32 opacity-[0.04] pointer-events-none" style={{ maskImage: 'linear-gradient(to left, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 100%)' }}>
        <img src="/2dead9d81d3d2ed7855efa8cd99f1ed7.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-4">{t.title}</h2>
          <p className="text-xl text-slate-600 font-medium">{t.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-8 rounded-2xl shadow-xl">
              <p className="text-lg leading-relaxed font-medium">{t.intro}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <h3 className="font-display font-bold text-slate-900 mb-4 text-lg">{language === 'pl' ? 'Moi uczniowie doceniają:' : 'My students appreciate:'}</h3>
              <ul className="space-y-3">
                {t.characteristics.map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {t.sections.map((section, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition hover:border-blue-300">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-3 rounded-xl">
                      <section.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">{section.title}</h3>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50 rounded-2xl shadow-lg p-8 border border-blue-100">
              <p className="text-slate-800 leading-relaxed font-medium">{t.closing}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
