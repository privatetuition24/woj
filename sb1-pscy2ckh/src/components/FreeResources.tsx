import { BookOpen, Video, FileText, Download } from 'lucide-react';

interface FreeResourcesProps {
  language: 'pl' | 'en';
}

export default function FreeResources({ language }: FreeResourcesProps) {
  const content = {
    pl: {
      title: 'Darmowe zasoby',
      subtitle: 'Materiały które pomogą Ci w nauce',
      description: 'Część moich materiałów udostępniam bezpłatnie, aby każdy mógł zacząć swoją przygodę z angielskim',
      resources: [
        {
          icon: Video,
          title: 'Playlista YouTube',
          description: 'Starannie wyselekcjonowane kanały i filmy do nauki angielskiego na różnych poziomach, techniki shadowing, materiały pod egzaminy i wiele więcej'
        },
        {
          icon: FileText,
          title: 'Materiały metodyczne',
          description: 'Przewodniki po najskuteczniejszych metodach nauki języków obcych, techniki zapamiętywania, porady dotyczące efektywnej nauki'
        },
        {
          icon: BookOpen,
          title: 'Artykuły eksperckie',
          description: 'Artykuły na temat nauki języków, psychologii uczenia się, motywacji i przełamywania barier językowych'
        },
        {
          icon: Download,
          title: 'Materiały do pobrania',
          description: 'Darmowe ćwiczenia, listy słówek, tablice gramatyczne i inne pomocne materiały'
        }
      ],
      cta: 'Skontaktuj się, aby otrzymać dostęp',
      note: 'Po nawiązaniu współpracy otrzymasz dostęp do znacznie większej, profesjonalnej bazy materiałów'
    },
    en: {
      title: 'Free Resources',
      subtitle: 'Materials that will help you learn',
      description: 'I share some of my materials for free so everyone can start their English learning journey',
      resources: [
        {
          icon: Video,
          title: 'YouTube Playlist',
          description: 'Carefully selected channels and videos for learning English at various levels, shadowing techniques, exam materials and much more'
        },
        {
          icon: FileText,
          title: 'Methodological materials',
          description: 'Guides to the most effective foreign language learning methods, memorization techniques, effective learning tips'
        },
        {
          icon: BookOpen,
          title: 'Expert articles',
          description: 'Articles on language learning, learning psychology, motivation and breaking through language barriers'
        },
        {
          icon: Download,
          title: 'Downloadable materials',
          description: 'Free exercises, vocabulary lists, grammar tables and other helpful materials'
        }
      ],
      cta: 'Contact me to get access',
      note: 'After starting cooperation, you will receive access to a much larger, professional materials database'
    }
  };

  const t = content[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-sky-500 font-medium mb-6">{t.subtitle}</p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">{t.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {t.resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <resource.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{resource.title}</h3>
              <p className="text-gray-700 leading-relaxed">{resource.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-2xl p-8 md:p-12 text-white text-center">
          <p className="text-xl mb-6">{t.note}</p>
          <a
            href="#contact"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 shadow-lg"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
