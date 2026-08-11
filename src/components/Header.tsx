/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { PageId } from '../types';
import { Zap, Menu, X, Phone, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  onPageChange: (page: PageId) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export default function Header({ currentPage, onPageChange, theme, onThemeToggle }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Anasayfa' },
    { id: 'about', label: 'Hakkımızda' },
    { id: 'services', label: 'Hizmetlerimiz' },
    { id: 'projects', label: 'Projelerimiz' },
    { id: 'contact', label: 'İletişim' }
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? theme === 'light' 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-[#EAE6DA]/80' 
            : 'bg-[#0B0C1A]/95 backdrop-blur-md shadow-2xl border-b border-[#2A2D4E]/80'
          : theme === 'light'
            ? 'bg-white border-b border-[#EAE6DA]/30'
            : 'bg-[#0B0C1A] border-b border-[#2A2D4E]/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Area (Logo yellow accent stays neutral) */}
          <div 
            id="logo-container" 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onPageChange('home')}
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 group-hover:bg-amber-500/20 transition-all duration-300 shadow-inner">
              {/* Animated electric spark logo mark */}
              <Zap className="w-7 h-7 text-[#FFC300] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 animate-pulse" />
              <div className="absolute inset-0 rounded-xl border border-[#FFC300]/30 group-hover:border-[#FFC300]/70 group-hover:scale-105 transition-all duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-wider text-amber-500">
                VOLTEK
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase opacity-70">
                Elektrik Mühendislik
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => onPageChange(item.id)}
                className={`relative px-4 py-2 rounded-lg font-display text-sm font-medium tracking-wide transition-all duration-300 ${
                  currentPage === item.id
                    ? theme === 'light'
                      ? 'text-[#FFA500] bg-[#FFC300]/10 font-semibold'
                      : 'text-[#FFD60A] bg-[#FFD60A]/10 font-semibold'
                    : 'text-text-secondary hover:text-amber-500 dark:hover:text-[#FFD60A] hover:bg-gray-100 dark:hover:bg-[#14162B]'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-amber-500 dark:bg-[#FFD60A] rounded-full shadow-[0_0_8px_var(--accent-glow)]" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions: Electric Switch Toggler & Quick Call Button */}
          <div id="header-actions" className="hidden md:flex items-center gap-6">
            
            {/* Real Electrical Light Switch Toggle */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tracking-tight text-text-secondary uppercase hidden lg:inline">
                {theme === 'light' ? 'IŞIK AÇIK' : 'IŞIK KAPALI'}
              </span>
              
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-mono font-bold text-text-secondary mb-1">ON</span>
                <button
                  id="theme-switch-toggle"
                  onClick={onThemeToggle}
                  aria-label="Işık Anahtarı"
                  className={`relative w-10 h-16 rounded-lg bg-gray-200 dark:bg-[#1D1F3B] border-2 border-gray-300 dark:border-[#2A2D4E] shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),_0_2px_4px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col justify-between items-center p-1 cursor-pointer`}
                >
                  {/* Indicator Light Led */}
                  <div 
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      theme === 'light' 
                        ? 'bg-amber-400 shadow-[0_0_8px_#FFD60A]' 
                        : 'bg-red-500/40 shadow-[0_0_2px_#ef4444]'
                    }`}
                  />
                  
                  {/* The actual switch rock */}
                  <div 
                    className={`w-7 h-8 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 transition-all duration-200 shadow-md flex items-center justify-center ${
                      theme === 'light' 
                        ? 'transform -translate-y-0.5 border-b-4 border-b-gray-400' 
                        : 'transform translate-y-0.5 border-t-4 border-t-gray-900'
                    }`}
                  >
                    <div className="w-1 h-3 rounded-full bg-gray-300 dark:bg-gray-500" />
                  </div>
                </button>
                <span className="text-[9px] font-mono font-bold text-text-secondary mt-1">OFF</span>
              </div>
            </div>

            {/* Quick Contact CTA with Electric glow on hover */}
            <a
              id="header-call-button"
              href="tel:+902125554554"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-display text-sm font-semibold bg-amber-500 dark:bg-[#FFD60A] text-[#1A1A2E] shadow-[0_4px_14px_rgba(255,195,0,0.4)] hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-300 active:scale-95 group"
            >
              <Phone className="w-4 h-4 group-hover:animate-vibrate" />
              <span>Hemen Arayın</span>
            </a>
          </div>

          {/* Mobile Right Controls: Switch & Menu Button */}
          <div className="flex md:hidden items-center gap-4">
            {/* Quick Light Switch Toggler for Mobile */}
            <button
              id="mobile-theme-toggler"
              onClick={onThemeToggle}
              className="p-2 rounded-lg bg-gray-100 dark:bg-[#1D1F3B] border border-gray-200 dark:border-[#2A2D4E] text-amber-500 dark:text-[#FFD60A]"
            >
              {theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Menu Trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#1D1F3B]"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-100 dark:border-[#2A2D4E]/80 bg-white dark:bg-[#0B0C1A] py-4 px-4 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  onPageChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-display font-medium text-base transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-amber-500/10 text-amber-500'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#14162B]'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="pt-4 border-t border-gray-100 dark:border-[#2A2D4E] flex flex-col gap-3">
              <a
                href="tel:+902125554554"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-display font-semibold text-center text-[#1A1A2E] bg-amber-500 dark:bg-[#FFD60A] shadow-md"
              >
                <Phone size={18} />
                <span>+90 (212) 555 45 54</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
