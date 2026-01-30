import { useState } from 'react';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import About from './components/About';
import Offer from './components/Offer';
import Pricing from './components/Pricing';
import Methodology from './components/Methodology';
import Testimonials from './components/Testimonials';
import TestimonialsLink from './components/TestimonialsLink';
import Contact from './components/Contact';
import Experience from './components/Experience';
import FreeResources from './components/FreeResources';
import Shop from './components/Shop';
import Schedule from './components/Schedule';
import Footer from './components/Footer';

function App() {
  const [language, setLanguage] = useState<'pl' | 'en'>('pl');
  const [currentPage, setCurrentPage] = useState<'home' | 'experience' | 'testimonials' | 'schedule'>('home');

  return (
    <div className="min-h-screen bg-white">
      <Navigation
        language={language}
        setLanguage={setLanguage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <div className="pt-24">

      {currentPage === 'home' && (
        <>
          <Hero language={language} />
          <Schedule language={language} />
          <About language={language} />
          <Offer language={language} />
          <Pricing language={language} />
          <Methodology language={language} />
          <TestimonialsLink language={language} />
          <FreeResources language={language} />
          <Shop language={language} />
          <Contact language={language} />
        </>
      )}

      {currentPage === 'experience' && (
        <Experience language={language} setCurrentPage={setCurrentPage} />
      )}

      {currentPage === 'testimonials' && (
        <Testimonials language={language} setCurrentPage={setCurrentPage} showForm={true} />
      )}

      {currentPage === 'schedule' && (
        <Schedule language={language} />
      )}

      <Footer language={language} />
      </div>
    </div>
  );
}

export default App;
