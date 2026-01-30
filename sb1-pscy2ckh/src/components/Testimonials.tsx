import { Star, ArrowLeft, Send } from 'lucide-react';
import { useState } from 'react';

interface TestimonialsProps {
  language: 'pl' | 'en';
  setCurrentPage?: (page: 'home' | 'experience' | 'testimonials') => void;
  showForm?: boolean;
}

export default function Testimonials({ language, setCurrentPage, showForm = false }: TestimonialsProps) {
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: ''
  });

  const content = {
    pl: {
      title: 'Opinie uczniów',
      subtitle: 'Co mówią o mnie moi uczniowie?',
      backButton: 'Wróć do strony głównej',
      addReview: 'Dodaj opinię',
      yourName: 'Twoje imię',
      yourReview: 'Twoja opinia',
      rating: 'Ocena',
      submit: 'Wyślij opinię',
      thankYou: 'Dziękuję za opinię!',
      testimonials: [
        {
          name: 'Przemek',
          rating: 5,
          date: '20 grudnia 2025',
          text: 'Pan Wojciech prowadzi zajęcia w bardzo ciekawy i jednocześnie profesjonalny sposób. Lekcje są dobrze zorganizowane, angażujące i dostosowane do poziomu ucznia. Ogromnym atutem są bogate materiały dydaktyczne, które są wliczone w cenę zajęć i znacznie ułatwiają naukę. Zdecydowanie polecam współpracę z tym nauczycielem.'
        },
        {
          name: 'Marcin',
          rating: 5,
          date: '10 września 2025',
          text: 'Pan Wojciech uczy mojego 11-letniego syna. Zajęcia prowadzone są online w bardzo profesjonalny, a jednocześnie przyjazny sposób. Syn chętnie uczestniczy w lekcjach i jest z nich bardzo zadowolony. Zauważyliśmy wyraźny postęp w jego umiejętnościach językowych w porównaniu do wcześniejszych kursów oraz większą pewność w posługiwaniu się angielskim.'
        },
        {
          name: 'Paweł',
          rating: 5,
          date: '12 sierpnia 2025',
          text: 'Z całego serca mogę polecić zajęcia z Wojtkiem. Ogromna wiedza i dobre podejście do przekazywania jej.'
        },
        {
          name: 'Ania',
          rating: 5,
          date: '30 lipca 2025',
          text: 'Uczestniczę w lekcjach prowadzonych online przez Pana Wojciecha już niemal 2 lata, i z pełnym przekonaniem mogę polecić. Zajęcia są bardzo dobrze zorganizowane, angażujące i dostosowane do indywidualnych potrzeb ucznia. Każda lekcja wzbogacona jest o różnorodne i bardzo pomocne materiały dydaktyczne.'
        },
        {
          name: 'Kamil',
          rating: 5,
          date: '1 lipca 2025',
          text: 'Z całego serca polecam zajęcia z p.Wojtkiem. Człowiek niezwykle cierpliwy i profesjonalny. Materiały do zajęć opracowane w sposób bardzo przejrzysty. Krótkie powtórki z poprzednich lekcji pozwalają poprawić ewentualne błędy i uczą systematyczności.'
        },
        {
          name: 'Patrycja',
          rating: 5,
          date: '16 grudnia 2024',
          text: 'Polecam z całego serca! Świetnie przygotowane zajęcia, ciekawe tematy, dużo mówienia i cała masa przydatnych materiałów do nauki. Atmosfera podczas lekcji jest bardzo przyjazna, a pochwały z ust Wojtka motywują do pracy :)'
        },
        {
          name: 'Natalia',
          rating: 5,
          date: '8 lipca 2024',
          text: 'Mam przyjemność uczęszczać na zajęcia u Wojciecha i muszę przyznać, że jego profesjonalizm oraz zaangażowanie w nauczanie są na najwyższym poziomie. Wojciech zawsze dostosowuje poziom materiałów do moich indywidualnych potrzeb i umiejętności.'
        },
        {
          name: 'Marzena',
          rating: 5,
          date: '13 czerwca 2024',
          text: 'Serdecznie polecam Pana Wojtka, od lat uczy mojego syna i jesteśmy bardzo zadowoleni, od dawna szukaliśmy odpowiedniej osoby i wreszcie trafiliśmy na Pana Wojtka.'
        },
        {
          name: 'Patrycja',
          rating: 5,
          date: '5 czerwca 2024',
          text: 'Miałam złe doświadczenia z nauką języka angielskiego, po pierwszych zajęciach z Panem Wojtkiem moje nastawienie się zmieniło. Narodził się promyk nadziei, że jeszcze mam szansę nauczyć się języka.'
        },
        {
          name: 'Dominik',
          rating: 5,
          date: '4 czerwca 2024',
          text: 'Mogę polecić zajęcia. Moim celem było zdanie egzaminu CAE, który udało się osiągnąć. Wiedziałem, że muszę poprawić głównie dwie grupy: pisanie i mówienie. Na zajęciach kładliśmy największy nacisk na te części i widzę w nich duży progres.'
        },
        {
          name: 'Marek',
          rating: 5,
          date: '3 czerwca 2024',
          text: 'Wojciech, Pan Wojciech to oaza spokoju. Zmierza, bez względu na trudności do celu, mojego celu. Naprawdę nauczyciel godny polecenia. W całej odpowiedzialności polecam tego nauczyciela.'
        },
        {
          name: 'Justyna',
          rating: 5,
          date: '29 stycznia 2022',
          text: 'Mam zajęcia z Panem Wojtkiem już prawie rok i jestem pod wrażeniem indywidualnego podejścia do ucznia. Motywuje, inspiruje i zachęca do działania. Dzięki niemu przełamałam barierę mówienia po angielsku. Bardzo polecam!'
        },
        {
          name: 'Laura',
          rating: 5,
          date: '23 stycznia 2022',
          text: 'Zajęcia prowadzone bardzo profesjonalnie, zawsze dopasowane pod kątem wiedzy i chęci ucznia. Ucząc się z Panem Wojtkiem w ogóle nie czuć sztywnej szkolnej atmosfery. Nawet najbardziej oporny zacznie mówić :)'
        },
        {
          name: 'Jakub',
          rating: 5,
          date: '5 listopada 2021',
          text: 'Polecam korepetycje u Pana Wojciecha. Przez ostatnie półtora roku mój poziom bardzo się poprawił. Podchodzi on do lekcji bardzo szczegółowo i zauważa nawet najmniejsze błędy, przez co wreszcie zacząłem pisać poprawnie.'
        },
        {
          name: 'Agnieszka',
          rating: 5,
          date: '9 listopada 2020',
          text: 'Bardzo polecam zajęcia on-line z Wojtkiem. Zajęcia są bardzo zróżnicowane, nie są monotonne i bardzo przyjemnie się pracuje na lekcji. Dzięki Wojtkowi poznałam dużo ciekawszą metodę przyswajania wiedzy.'
        },
        {
          name: 'Rafał',
          rating: 5,
          date: '25 sierpnia 2020',
          text: 'Korepetycje dały mi bardzo dużo. Podniosła się płynność mojego języka. A jestem osobą której język nie wchodzi łatwo. Pan Wojciech ma bardzo dużo pokładów cierpliwości.'
        }
      ]
    },
    en: {
      title: 'Student Testimonials',
      subtitle: 'What my students say about me?',
      backButton: 'Back to homepage',
      addReview: 'Add review',
      yourName: 'Your name',
      yourReview: 'Your review',
      rating: 'Rating',
      submit: 'Submit review',
      thankYou: 'Thank you for your review!',
      testimonials: [
        {
          name: 'Przemek',
          rating: 5,
          date: 'December 20, 2025',
          text: 'Mr. Wojciech conducts classes in a very interesting and professional way. Lessons are well organized, engaging and tailored to the student\'s level. A huge advantage is the rich teaching materials that are included in the price of classes.'
        },
        {
          name: 'Marcin',
          rating: 5,
          date: 'September 10, 2025',
          text: 'Mr. Wojciech teaches my 11-year-old son. Classes are conducted online in a very professional yet friendly manner. My son willingly participates in lessons and is very satisfied with them. We noticed clear progress in his language skills.'
        },
        {
          name: 'Paweł',
          rating: 5,
          date: 'August 12, 2025',
          text: 'I can wholeheartedly recommend classes with Wojtek. Enormous knowledge and good approach to conveying it.'
        },
        {
          name: 'Ania',
          rating: 5,
          date: 'July 30, 2025',
          text: 'I have been attending online lessons conducted by Mr. Wojciech for almost 2 years, and I can fully recommend them. Classes are very well organized, engaging and adapted to individual student needs.'
        },
        {
          name: 'Kamil',
          rating: 5,
          date: 'July 1, 2025',
          text: 'I wholeheartedly recommend classes with Mr. Wojtek. An extremely patient and professional person. Class materials prepared in a very clear way.'
        },
        {
          name: 'Patrycja',
          rating: 5,
          date: 'December 16, 2024',
          text: 'I recommend with all my heart! Excellently prepared classes, interesting topics, lots of speaking and a whole lot of useful learning materials. The atmosphere during lessons is very friendly.'
        },
        {
          name: 'Natalia',
          rating: 5,
          date: 'July 8, 2024',
          text: 'I have the pleasure of attending classes with Wojciech and I must admit that his professionalism and commitment to teaching are at the highest level. Wojciech always adapts the level of materials to my individual needs and skills.'
        },
        {
          name: 'Marzena',
          rating: 5,
          date: 'June 13, 2024',
          text: 'I warmly recommend Mr. Wojtek, he has been teaching my son for years and we are very satisfied. We searched for the right person for a long time and finally found Mr. Wojtek.'
        },
        {
          name: 'Patrycja',
          rating: 5,
          date: 'June 5, 2024',
          text: 'I had bad experiences with learning English, after the first classes with Mr. Wojtek my attitude changed. A glimmer of hope was born that I still have a chance to learn the language.'
        },
        {
          name: 'Dominik',
          rating: 5,
          date: 'June 4, 2024',
          text: 'I can recommend the classes. My goal was to pass the CAE exam, which I managed to achieve. I knew I had to improve mainly two groups: writing and speaking. In the classes we focused most on these parts.'
        },
        {
          name: 'Marek',
          rating: 5,
          date: 'June 3, 2024',
          text: 'Wojciech, Mr. Wojciech is an oasis of calm. He moves towards the goal, my goal, regardless of difficulties. Really a teacher worth recommending.'
        },
        {
          name: 'Justyna',
          rating: 5,
          date: 'January 29, 2022',
          text: 'I have been having classes with Mr. Wojtek for almost a year and I am impressed by the individual approach to the student. He motivates, inspires and encourages action. Thanks to him I broke through the barrier of speaking English.'
        },
        {
          name: 'Laura',
          rating: 5,
          date: 'January 23, 2022',
          text: 'Classes conducted very professionally, always adapted to the student\'s knowledge and willingness. Learning with Mr. Wojtek doesn\'t feel like the rigid school atmosphere at all. Even the most resistant will start talking :)'
        },
        {
          name: 'Jakub',
          rating: 5,
          date: 'November 5, 2021',
          text: 'I recommend tutoring with Mr. Wojciech. Over the past year and a half, my level has improved greatly. He approaches lessons very thoroughly and notices even the smallest mistakes.'
        },
        {
          name: 'Agnieszka',
          rating: 5,
          date: 'November 9, 2020',
          text: 'I highly recommend online classes with Wojtek. Classes are very varied, not monotonous and very pleasant to work on. Thanks to Wojtek I learned a much more interesting method of acquiring knowledge.'
        },
        {
          name: 'Rafał',
          rating: 5,
          date: 'August 25, 2020',
          text: 'The tutoring gave me a lot. My language fluency improved. And I am a person for whom language doesn\'t come easily. Mr. Wojciech has a lot of patience.'
        }
      ]
    }
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t.thankYou);
    setFormData({ name: '', rating: 5, comment: '' });
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        {setCurrentPage && (
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-8 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">{t.backButton}</span>
          </button>
        )}

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-blue-700 font-medium">{t.subtitle}</p>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center space-x-2">
              <Send className="w-6 h-6" />
              <span>{t.addReview}</span>
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">{t.yourName}</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none transition"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">{t.rating}</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">{t.yourReview}</label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none transition resize-none"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 shadow-lg"
              >
                {t.submit}
              </button>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-bold text-blue-900">{testimonial.name}</h4>
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-3">{testimonial.date}</p>
              <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
