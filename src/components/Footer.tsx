/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageId } from '../types';
import { Zap, MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: PageId) => void;
  theme: 'light' | 'dark';
}

export default function Footer({ onPageChange, theme }: FooterProps) {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="main-footer"
      className={`border-t relative z-10 ${
        theme === 'light'
          ? 'bg-white text-[#1A1A2E] border-[#EAE6DA]'
          : 'bg-[#0B0C1A] text-[#F5F5F7] border-[#2A2D4E]'
      }`}
    >
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand details (stays neutral on backgrounds as per logo rule) */}
          <div className="flex flex-col space-y-4">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => onPageChange('home')}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-500/10">
                <Zap className="w-6 h-6 text-[#FFC300]" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-amber-500">
                VOLTEK
              </span>
            </div>
            
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Yüksek mühendislik standartları, güçlü kadro ve sıfır taviz iş güvenliği prensibiyle geleceğin elektrik altyapısını bugünden güvenle inşa ediyoruz.
            </p>

            {/* Social media links with vibration and glows */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-300 dark:border-[#2A2D4E] text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-[#FFD60A] hover:border-amber-500 dark:hover:border-[#FFD60A] hover:animate-vibrate transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-300 dark:border-[#2A2D4E] text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-[#FFD60A] hover:border-amber-500 dark:hover:border-[#FFD60A] hover:animate-vibrate transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-gray-300 dark:border-[#2A2D4E] text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-[#FFD60A] hover:border-amber-500 dark:hover:border-[#FFD60A] hover:animate-vibrate transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg tracking-wide mb-6 text-gray-900 dark:text-white">
              Hızlı Menü
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { id: 'home', label: 'Anasayfa' },
                { id: 'about', label: 'Hakkımızda' },
                { id: 'services', label: 'Hizmetlerimiz' },
                { id: 'projects', label: 'Projelerimiz' },
                { id: 'contact', label: 'İletişim' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      onPageChange(link.id as PageId);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-gray-600 dark:text-gray-400 hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corporate Services Links */}
          <div>
            <h3 className="font-display font-bold text-lg tracking-wide mb-6 text-gray-900 dark:text-white">
              Hizmetlerimiz
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <button 
                  onClick={() => { onPageChange('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200 text-left"
                >
                  Elektrik Taahhüt
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onPageChange('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200 text-left"
                >
                  Proje Tasarım & Çizim
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onPageChange('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200 text-left"
                >
                  Teknik Müşavirlik
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onPageChange('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200 text-left"
                >
                  Elektrik Malzeme Tedariği
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Contact */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-display font-bold text-lg tracking-wide mb-2 text-gray-900 dark:text-white">
              Bize Ulaşın
            </h3>
            <div className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
              <MapPin size={18} className="text-amber-500 mt-1 shrink-0" />
              <span>İkitelli OSB, Metal İş Sanayi Sitesi, 11. Blok No: 45, Başakşehir, İstanbul</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <Phone size={18} className="text-amber-500 shrink-0" />
              <a href="tel:+902125554554" className="hover:text-amber-500 dark:hover:text-[#FFD60A]">
                +90 (212) 555 45 54
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
              <Mail size={18} className="text-amber-500 shrink-0" />
              <a href="mailto:info@voltekelektrik.com" className="hover:text-amber-500 dark:hover:text-[#FFD60A]">
                info@voltekelektrik.com
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className={`border-t py-6 ${theme === 'light' ? 'border-[#EAE6DA]/80' : 'border-[#2A2D4E]/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600 dark:text-gray-400">
          <span>
            &copy; {currentYear} Voltek Elektrik A.Ş. Tüm hakları saklıdır.
          </span>
          <div className="flex items-center gap-6">
            <span>Yarını Aydınlatıyoruz</span>
            <button
              onClick={scrollToTop}
              id="scroll-to-top-button"
              className="flex items-center gap-1.5 py-1 px-2.5 rounded bg-gray-100 dark:bg-[#14162B] border border-gray-300 dark:border-[#2A2D4E] hover:bg-amber-500 dark:hover:bg-[#FFD60A] hover:text-[#1A1A2E] dark:hover:text-[#1A1A2E] transition-all duration-300 cursor-pointer"
            >
              <span>Yukarı</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
