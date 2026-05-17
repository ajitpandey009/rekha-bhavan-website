import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FlatSection from './components/FlatSection';
import RoomSection from './components/RoomSection';
import HallSection from './components/HallSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import { translations } from './data/translations';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState('en'); // Default language 'en'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalUnit, setModalUnit] = useState('general');
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  // Get active translation dictionary
  const t = translations[lang];

  // Monitor scroll for back-to-top visibility
  useEffect(() => {
    const handleScrollButton = () => {
      if (window.scrollY > 500) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };
    window.addEventListener('scroll', handleScrollButton);
    return () => window.removeEventListener('scroll', handleScrollButton);
  }, []);

  const handleInquireClick = (unitType) => {
    setModalUnit(unitType);
    setIsModalOpen(true);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative antialiased selection:bg-blue-600 selection:text-white">
      {/* Header / Navbar */}
      <Navbar lang={lang} setLang={setLang} t={t} />

      {/* Main Section Content */}
      <main className="flex-grow">
        <Hero lang={lang} t={t} onInquireClick={handleInquireClick} />
        <FlatSection lang={lang} t={t} onInquireClick={handleInquireClick} />
        <RoomSection lang={lang} t={t} onInquireClick={handleInquireClick} />
        <HallSection lang={lang} t={t} onInquireClick={handleInquireClick} />
        <GallerySection lang={lang} t={t} />
        <ContactSection lang={lang} t={t} />
      </main>

      {/* Footer */}
      <Footer lang={lang} t={t} />

      {/* Centralized Inquiry Modal */}
      <InquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialUnit={modalUnit}
        lang={lang}
        t={t}
      />

      {/* Floating Action Button: Scroll to Top */}
      <button
        onClick={handleScrollToTop}
        className={`fixed bottom-6 right-6 p-3.5 bg-blue-600 text-white rounded-full shadow-xl shadow-blue-600/30 hover:bg-blue-700 transition-all hover:scale-110 z-40 ${
          showScrollBtn ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 font-bold" />
      </button>
    </div>
  );
}
