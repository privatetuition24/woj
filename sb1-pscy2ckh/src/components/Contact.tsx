import { Phone, Mail, MessageSquare, MapPin } from 'lucide-react';

interface ContactProps {
  language: 'pl' | 'en';
}

export default function Contact({ language }: ContactProps) {
  const content = {
    pl: {
      title: 'Kontakt',
      subtitle: 'Skontaktuj się ze mną',
      cta: 'Gotowy na pierwszą lekcję?',
      description: 'Jeżeli tylko nie jesteś pewien czy umówić się na lekcję, zastanawiasz się czy to jest to, i czy naprawdę warto, proszę zadzwonić lub wysłać SMS, e-mail lub wiadomość na WhatsApp/Teams. Skontaktuję się jak najszybciej. Wstępnie i niezobowiązująco omówimy pytania, cel zajęć, terminy i jak zajęcia mogłyby wyglądać.',
      phone: 'Telefon',
      email: 'E-mail',
      teams: 'Microsoft Teams',
      location: 'Lokalizacja',
      locationDetails: 'Online, stacjonarnie (centrum Katowic) i z dojazdem w obrębie Katowic i pobliskich miast, na życzenie do odległych miast w Polsce, lub hybrydowo',
      formTitle: 'Lub wyślij wiadomość',
      namePlaceholder: 'Twoje imię',
      emailPlaceholder: 'Twój e-mail',
      messagePlaceholder: 'Twoja wiadomość...',
      sendButton: 'Wyślij wiadomość',
      availableTitle: 'Dostępne terminy',
      availableDesc: 'Jestem dyspozycyjny przez cały tydzień - skontaktuj się, aby omówić szczegóły'
    },
    en: {
      title: 'Contact',
      subtitle: 'Get in touch',
      cta: 'Ready for your first lesson?',
      description: "If you're not sure whether to schedule a lesson, wondering if this is right for you, and whether it's really worth it, please call or send an SMS, email or message on WhatsApp/Teams. I will get back to you as soon as possible. We will preliminarily and without obligation discuss questions, lesson goals, dates and what the lessons could look like.",
      phone: 'Phone',
      email: 'E-mail',
      teams: 'Microsoft Teams',
      location: 'Location',
      locationDetails: 'Online, in-person (Katowice center) or hybrid',
      formTitle: 'Or send a message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your e-mail',
      messagePlaceholder: 'Your message...',
      sendButton: 'Send message',
      availableTitle: 'Available times',
      availableDesc: 'Available throughout the week - contact me to discuss details'
    }
  };

  const t = content[language];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">{t.title}</h2>
          <p className="text-xl text-blue-700 font-medium mb-6">{t.subtitle}</p>
          <p className="text-2xl text-cyan-600 font-bold">{t.cta}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl shadow-2xl p-8 text-white mb-8">
              <p className="text-lg leading-relaxed mb-6">{t.description}</p>

              <div className="space-y-4">
                <a
                  href="tel:530324882"
                  className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition"
                >
                  <Phone className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">{t.phone}</p>
                    <p className="text-blue-100">530 324 882</p>
                  </div>
                </a>

                <a
                  href="mailto:privatetuition24@gmail.com"
                  className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition"
                >
                  <Mail className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">{t.email}</p>
                    <p className="text-blue-100 break-all">privatetuition24@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <MessageSquare className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">{t.teams}</p>
                    <p className="text-blue-100">live:ignatofficial</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <MapPin className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">{t.location}</p>
                    <p className="text-blue-100">{t.locationDetails}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-400 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-2">{t.availableTitle}</h3>
              <p className="text-blue-800">{t.availableDesc}</p>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">{t.formTitle}</h3>
              <form className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none transition"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none transition"
                  />
                </div>
                <div>
                  <textarea
                    rows={6}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500 focus:outline-none transition resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-4 rounded-lg font-bold text-lg transition transform hover:scale-105 shadow-lg"
                >
                  {t.sendButton}
                </button>
              </form>
            </div>

            <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-6">
              <div className="flex items-center space-x-3">
                <Phone className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-bold text-blue-900 text-xl">530 324 882</p>
                  <p className="text-gray-700">privatetuition24@gmail.com</p>
                  <p className="text-gray-700">Teams: live:ignatofficial</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
