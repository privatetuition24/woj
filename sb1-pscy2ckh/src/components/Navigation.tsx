import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavigationProps {
  language: 'pl' | 'en';
  setLanguage: (lang: 'pl' | 'en') => void;
  currentPage: 'home' | 'experience' | 'testimonials' | 'schedule';
  setCurrentPage: (page: 'home' | 'experience' | 'testimonials' | 'schedule') => void;
}

export default function Navigation({ language, setLanguage, currentPage, setCurrentPage }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    pl: {
      home: 'Start',
      about: 'O mnie',
      offer: 'Oferta',
      pricing: 'Cennik',
      schedule: 'Terminy',
      experience: 'Doświadczenie',
      testimonials: 'Opinie',
      contact: 'Kontakt'
    },
    en: {
      home: 'Home',
      about: 'About',
      offer: 'Offer',
      pricing: 'Pricing',
      schedule: 'Schedule',
      experience: 'Experience',
      testimonials: 'Reviews',
      contact: 'Contact'
    }
  };

  const t = content[language];

  const scrollToSection = (id: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  const handlePageChange = (page: 'home' | 'experience' | 'testimonials' | 'schedule') => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center space-x-4 cursor-pointer group" onClick={() => handlePageChange('home')}>
            <img src="/logo.png" alt="Logo" className="h-16 w-16 object-contain transition-transform group-hover:scale-110" />
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900">Wojciech Ignatowski</h1>
              <p className="text-xs text-slate-600 font-medium">{language === 'pl' ? 'Lektor j. angielskiego' : 'English Teacher'}</p>
              <p className="text-[10px] text-slate-500 font-medium">{language === 'pl' ? 'Filologia Angielska (UŚ) • 11+ lat' : 'English Philology (University of Silesia) • 11+ years'}</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            <button onClick={() => handlePageChange('home')} className="px-4 py-2 text-slate-700 hover:text-blue-600 transition font-medium rounded-lg hover:bg-blue-50">
              {t.home}
            </button>
            <button onClick={() => scrollToSection('about')} className="px-4 py-2 text-slate-700 hover:text-blue-600 transition font-medium rounded-lg hover:bg-blue-50">
              {t.about}
            </button>
            <button onClick={() => scrollToSection('offer')} className="px-4 py-2 text-slate-700 hover:text-blue-600 transition font-medium rounded-lg hover:bg-blue-50">
              {t.offer}
            </button>
            <button onClick={() => scrollToSection('pricing')} className="px-5 py-2.5 text-slate-800 hover:text-blue-600 transition font-bold text-lg rounded-lg hover:bg-blue-50">
              {t.pricing}
            </button>
            <button onClick={() => scrollToSection('schedule')} className="px-4 py-2 text-slate-700 hover:text-blue-600 transition font-medium rounded-lg hover:bg-blue-50">
              {t.schedule}
            </button>
            <button onClick={() => handlePageChange('experience')} className="px-4 py-2 text-slate-700 hover:text-blue-600 transition font-medium rounded-lg hover:bg-blue-50">
              {t.experience}
            </button>
            <button onClick={() => scrollToSection('contact')} className="px-4 py-2 text-slate-700 hover:text-blue-600 transition font-medium rounded-lg hover:bg-blue-50">
              {t.contact}
            </button>

            <div className="flex items-center space-x-1 ml-4 pl-4 border-l border-slate-200">
              <button
                onClick={() => setLanguage('pl')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition ${
                  language === 'pl'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                PL
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition ${
                  language === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <button
            className="lg:hidden text-slate-900 p-2 rounded-lg hover:bg-slate-100 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-slate-200">
            <button onClick={() => handlePageChange('home')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.home}
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.about}
            </button>
            <button onClick={() => scrollToSection('offer')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.offer}
            </button>
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.pricing}
            </button>
            <button onClick={() => scrollToSection('schedule')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.schedule}
            </button>
            <button onClick={() => handlePageChange('experience')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.experience}
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium rounded-lg">
              {t.contact}
            </button>
            <div className="flex items-center space-x-2 pt-3 px-4">
              <button
                onClick={() => setLanguage('pl')}
                className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition ${
                  language === 'pl'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                Polski
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition ${
                  language === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                English
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
