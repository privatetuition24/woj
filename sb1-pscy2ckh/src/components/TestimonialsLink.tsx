import { Star, ExternalLink } from 'lucide-react';

interface TestimonialsLinkProps {
  language: 'pl' | 'en';
}

export default function TestimonialsLink({ language }: TestimonialsLinkProps) {
  const content = {
    pl: {
      title: 'Opinie i polecenia',
      subtitle: 'Zobacz co mówią o mnie moi kursanci',
      description: 'Opinie są wynikiem przeszło 11 letniej współpracy z uczniami i kursantami online, stacjonarnie i prywatnie. Przeczytaj autentyczne opinie na platformie e-korepetycje.net',
      button: 'Zobacz wszystkie opinie',
      stats: {
        reviews: '50+ pozytywnych',
        rating: '5.0',
        students: 'Przeszło kilkuset zadowolonych kursantów'
      }
    },
    en: {
      title: 'Student Testimonials',
      subtitle: 'See what my students say about me',
      description: 'Reviews are the result of over 11 years of collaboration with students online, in-person, and privately. Read authentic reviews on e-korepetycje.net platform',
      button: 'View all reviews',
      stats: {
        reviews: '50+ reviews',
        rating: '5.0',
        students: 'Hundreds of satisfied students'
      }
    }
  };

  const t = content[language];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-blue-50 to-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-slate-600 font-medium">
            {t.subtitle}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-slate-100">
          <div className="flex flex-col items-center text-center">
            <div className="flex space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-10 h-10 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8 w-full max-w-2xl">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-blue-900 mb-1">{t.stats.rating}</div>
                <div className="text-xs text-slate-600 font-medium">{language === 'pl' ? 'Ocena' : 'Rating'}</div>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-blue-900 mb-1">{t.stats.reviews}</div>
                <div className="text-xs text-slate-600 font-medium">{language === 'pl' ? 'Opinie' : 'Reviews'}</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4">
                <div className="text-lg font-bold text-blue-900 mb-1 leading-tight">{t.stats.students}</div>
              </div>
            </div>

            <p className="text-lg text-slate-700 mb-8 max-w-2xl leading-relaxed">
              {t.description}
            </p>

            <a
              href="https://www.e-korepetycje.net/wojtek01/jezyk-angielski"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 hover:from-blue-700 hover:via-blue-800 hover:to-cyan-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>{t.button}</span>
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
