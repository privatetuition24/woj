import { GraduationCap, Briefcase, ArrowLeft } from 'lucide-react';

interface ExperienceProps {
  language: 'pl' | 'en';
  setCurrentPage: (page: 'home' | 'experience' | 'testimonials') => void;
}

export default function Experience({ language, setCurrentPage }: ExperienceProps) {
  const content = {
    pl: {
      title: 'Doświadczenie',
      subtitle: 'Przeszło 11 lat doświadczenia w nauczaniu',
      backButton: 'Wróć do strony głównej',
      education: {
        title: 'Wykształcenie',
        items: [
          {
            period: '10.2010 - 06.2013',
            institution: 'Uniwersytet Śląski',
            degree: 'Licencjat',
            field: 'Filologia Angielska Program Tłumaczeniowy z j. chińskim'
          }
        ]
      },
      experience: {
        title: 'Doświadczenie zawodowe',
        items: [
          {
            period: '09.2013 - aktualnie',
            position: 'Lektor/korepetytor języka angielskiego',
            company: 'Prywatny korepetytor',
            description: 'Prywatny korepetytor języka angielskiego +10 lat zajęć stacjonarnych i online, które prowadzę na wszystkich poziomach w zakresie współpracy z uczniami indywidualnymi w każdym wieku (9 do 63+) ze szczególnym naciskiem na ogólny angielski i mówienie.'
          },
          {
            period: '10.2023 - aktualnie',
            position: 'Lektor języka angielskiego',
            company: 'Szkoła Językowa Online ProTutor.pl',
            description: 'Teaching via Google Meets/Docs with the main focus on fluent and correct speaking (General English). Preparation of new modules and detailed notes from the lessons tailored to student\'s individual needs.'
          },
          {
            period: '02.2022 - 08.2023',
            position: 'Lektor języka angielskiego',
            company: 'Speaking House, Kraków',
            description: 'Teaching traditional and conversational classes. Preparation and implementation of the lesson plans and notes covering a wide variety of topics including the resources specially tailored to the individual needs of students at various levels of skill.'
          },
          {
            period: '02.2021 - 05.2021',
            position: 'Lektor języka angielskiego',
            company: 'Groy Learning, Katowice',
            description: 'Conducting a language course via the online teaching platform. General English conversations at advanced level (C1) including useful conversational language, expanding vocabulary, translation of texts.'
          },
          {
            period: '09.2017 - 08.2019',
            position: 'Lektor języka angielskiego',
            company: 'mStudy (Mobile Language School), Żory',
            description: 'Teaching online classes to adult students via Skype with special emphasis on general and conversational English. Preparation for international certification exams such as FCE, CAE, CPE, and IELTS (both general and academic).'
          },
          {
            period: '05.2017 - 08.2017',
            position: 'Lektor języka angielskiego',
            company: 'Lingopro (Educational company and translation office), Katowice',
            description: 'Teaching General English course to the adult student with the main focus on conversational language and a revision of grammar rules.'
          },
          {
            period: '11.2015 - 04.2017',
            position: 'Lektor języka angielskiego online',
            company: 'Advance Handel i Usługi (Say-it), Częstochowa',
            description: 'Teaching online lessons to students via Skype. The lessons included general English, conversational, and business language and were conducted at all levels of skill. Sharing new notes and remarks on grammatical and lexical mistakes in Google Docs.'
          }
        ]
      }
    },
    en: {
      title: 'Experience',
      subtitle: 'Over 11 years of teaching experience',
      backButton: 'Back to homepage',
      education: {
        title: 'Education',
        items: [
          {
            period: '10.2010 - 06.2013',
            institution: 'University of Silesia',
            degree: 'Bachelor\'s Degree',
            field: 'English Philology Translation Program with Chinese language'
          }
        ]
      },
      experience: {
        title: 'Professional Experience',
        items: [
          {
            period: '09.2013 - present',
            position: 'English Teacher/Tutor',
            company: 'Private Tutor',
            description: 'Private English tutor +10 years of in-person and online classes, which I conduct at all levels in cooperation with individual students of all ages (9 to 63+) with special emphasis on general English and speaking.'
          },
          {
            period: '10.2023 - present',
            position: 'English Teacher',
            company: 'Online Language School ProTutor.pl',
            description: 'Teaching via Google Meets/Docs with the main focus on fluent and correct speaking (General English). Preparation of new modules and detailed notes from the lessons tailored to student\'s individual needs.'
          },
          {
            period: '02.2022 - 08.2023',
            position: 'English Teacher',
            company: 'Speaking House, Cracow',
            description: 'Teaching traditional and conversational classes. Preparation and implementation of the lesson plans and notes covering a wide variety of topics including the resources specially tailored to the individual needs of students at various levels of skill.'
          },
          {
            period: '02.2021 - 05.2021',
            position: 'English Teacher',
            company: 'Groy Learning, Katowice',
            description: 'Conducting a language course via the online teaching platform. General English conversations at advanced level (C1) including useful conversational language, expanding vocabulary, translation of texts.'
          },
          {
            period: '09.2017 - 08.2019',
            position: 'English Teacher',
            company: 'mStudy (Mobile Language School), Żory',
            description: 'Teaching online classes to adult students via Skype with special emphasis on general and conversational English. Preparation for international certification exams such as FCE, CAE, CPE, and IELTS (both general and academic).'
          },
          {
            period: '05.2017 - 08.2017',
            position: 'English Teacher',
            company: 'Lingopro (Educational company and translation office), Katowice',
            description: 'Teaching General English course to the adult student with the main focus on conversational language and a revision of grammar rules.'
          },
          {
            period: '11.2015 - 04.2017',
            position: 'Online English Teacher',
            company: 'Advance Handel i Usługi (Say-it), Częstochowa',
            description: 'Teaching online lessons to students via Skype. The lessons included general English, conversational, and business language and were conducted at all levels of skill. Sharing new notes and remarks on grammatical and lexical mistakes in Google Docs.'
          }
        ]
      }
    }
  };

  const t = content[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">{t.backButton}</span>
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h1>
          <p className="text-xl text-blue-700 font-medium">{t.subtitle}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-blue-600 p-3 rounded-full">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-blue-900">{t.education.title}</h2>
          </div>

          {t.education.items.map((item, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-l-4 border-blue-600">
              <p className="text-blue-700 font-bold mb-2">{item.period}</p>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">{item.institution}</h3>
              <p className="text-lg font-semibold text-gray-800 mb-1">{item.degree}</p>
              <p className="text-gray-700">{item.field}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-cyan-600 p-3 rounded-full">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-blue-900">{t.experience.title}</h2>
          </div>

          <div className="space-y-6">
            {t.experience.items.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-cyan-50 to-white p-6 rounded-xl border-l-4 border-cyan-600 hover:shadow-lg transition"
              >
                <p className="text-cyan-700 font-bold mb-2">{item.period}</p>
                <h3 className="text-xl font-bold text-blue-900 mb-1">{item.position}</h3>
                <p className="text-lg font-semibold text-gray-800 mb-3">{item.company}</p>
                <p className="text-gray-700 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
