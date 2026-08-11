/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { PageId } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import { MessageCircle, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    // Fallback to dark theme for maximum voltage contrast, or light mode as default requested
    return 'light';
  });

  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isFlickering, setIsFlickering] = useState(false);

  // Sync dark class on html tag
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleThemeToggle = () => {
    setIsFlickering(true);
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);

    // End flickering class after animation cycle finishes
    setTimeout(() => {
      setIsFlickering(false);
    }, 450);
  };

  const handlePageChange = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      className={`min-h-screen flex flex-col justify-between ${
        theme === 'light' ? 'bg-white text-[#1A1A2E]' : 'bg-[#0B0C1A] text-[#F5F5F7]'
      } ${isFlickering ? 'flicker-active' : ''}`}
    >
      {/* HEADER SECTION */}
      <Header 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        theme={theme} 
        onThemeToggle={handleThemeToggle} 
      />

      {/* DYNAMIC CONTENT ROUTER FRAME */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {currentPage === 'home' && (
              <>
                <Hero onPageChange={handlePageChange} theme={theme} />
                <HomeSection onPageChange={handlePageChange} theme={theme} />
              </>
            )}

            {currentPage === 'about' && (
              <AboutSection theme={theme} />
            )}

            {currentPage === 'services' && (
              <ServicesSection theme={theme} />
            )}

            {currentPage === 'projects' && (
              <ProjectsSection theme={theme} />
            )}

            {currentPage === 'contact' && (
              <ContactSection theme={theme} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER SECTION */}
      <Footer onPageChange={handlePageChange} theme={theme} />

      {/* FLOATING WHATSAPP CHAT BUTTON (Alt köşe sabit buton) */}
      <a
        id="floating-whatsapp-widget"
        href="https://wa.me/902125554554?text=Merhaba,%20Voltek%20Elektrik%20firmas%C4%B1ndan%20bilgi%20ve%20fiyat%20listesi%20talep%20ediyorum."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-[0_4px_16px_rgba(16,185,129,0.5)] hover:shadow-[0_0_25px_#10b981] hover:scale-115 transition-all duration-300 group cursor-pointer"
        aria-label="WhatsApp Destek Hattı"
      >
        <MessageCircle size={28} className="group-hover:animate-vibrate" />
        
        {/* Pulsating glowing ring representing electrical current pulse */}
        <span className="absolute inset-0 rounded-full border border-emerald-400 animate-ping opacity-70 pointer-events-none" />
      </a>
    </div>
  );
}
