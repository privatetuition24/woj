import { Phone, Mail, MessageSquare } from 'lucide-react';

interface FooterProps {
  language: 'pl' | 'en';
}

export default function Footer({ language }: FooterProps) {
  const content = {
    pl: {
      contact: 'Kontakt',
      phone: '530 324 882',
      email: 'privatetuition24@gmail.com',
      teams: 'live:ignatofficial',
      rights: '© 2025 Wojciech Ignatowski - Lektor j. angielskiego. Wszelkie prawa zastrzeżone.'
    },
    en: {
      contact: 'Contact',
      phone: '530 324 882',
      email: 'privatetuition24@gmail.com',
      teams: 'live:ignatofficial',
      rights: '© 2025 Wojciech Ignatowski - English Teacher. All rights reserved.'
    }
  };

  const t = content[language];

  return (
    <footer className="relative text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800"></div>
      <div className="absolute inset-0 opacity-[0.08]">
        <svg className="w-full h-full" viewBox="0 0 120 60" preserveAspectRatio="xMidYMid slice">
          <rect width="120" height="60" fill="#012169"/>
          <path d="M0,0 L120,60 M120,0 L0,60" stroke="#fff" strokeWidth="12"/>
          <path d="M0,0 L120,60 M120,0 L0,60" stroke="#C8102E" strokeWidth="8"/>
          <path d="M60,0 V60 M0,30 H120" stroke="#fff" strokeWidth="20"/>
          <path d="M60,0 V60 M0,30 H120" stroke="#C8102E" strokeWidth="12"/>
        </svg>
      </div>
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-[0.06]">
        <svg className="w-full h-full" viewBox="0 0 190 100" preserveAspectRatio="xMidYMid slice">
          <rect width="190" height="100" fill="#B22234"/>
          <g fill="#fff">
            <rect y="7.69" width="190" height="7.69"/>
            <rect y="23.08" width="190" height="7.69"/>
            <rect y="38.46" width="190" height="7.69"/>
            <rect y="53.85" width="190" height="7.69"/>
            <rect y="69.23" width="190" height="7.69"/>
            <rect y="84.62" width="190" height="7.69"/>
          </g>
          <rect width="76" height="53.85" fill="#3C3B6E"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-4 mb-6">
              <img src="/logo.png" alt="Logo" className="h-20 w-20 object-contain" />
              <div>
                <h3 className="font-display text-3xl font-bold text-white drop-shadow-lg">Wojciech Ignatowski</h3>
                <p className="text-sky-300 font-semibold text-lg">{language === 'pl' ? 'Lektor j. angielskiego' : 'English Teacher'}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-bold mb-6 text-white">{t.contact}</h4>
            <div className="space-y-4">
              <a href="tel:530324882" className="flex items-center space-x-3 hover:text-amber-300 transition group">
                <div className="bg-white/20 p-2.5 rounded-lg group-hover:bg-white/30 transition shadow-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="font-semibold text-lg text-white">{t.phone}</span>
              </a>
              <a href="mailto:privatetuition24@gmail.com" className="flex items-start space-x-3 hover:text-amber-300 transition group">
                <div className="bg-white/20 p-2.5 rounded-lg group-hover:bg-white/30 transition flex-shrink-0 shadow-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-semibold text-lg break-all text-white">{t.email}</span>
              </a>
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2.5 rounded-lg shadow-lg">
                  <MessageSquare className="w-5 h-5 flex-shrink-0" />
                </div>
                <span className="font-semibold text-lg text-white">{t.teams}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/30 pt-8 text-center">
          <p className="text-sm text-slate-300">{t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
