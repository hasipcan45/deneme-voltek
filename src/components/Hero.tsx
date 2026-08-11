/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { PageId } from '../types';
import { Zap, ArrowRight, Play, Server, Cpu } from 'lucide-react';

interface HeroProps {
  onPageChange: (page: PageId) => void;
  theme: 'light' | 'dark';
}

export default function Hero({ onPageChange, theme }: HeroProps) {
  return (
    <section 
      id="hero-section" 
      className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-radial from-transparent to-bg-secondary"
    >
      
      {/* BACKGROUND ELECTRICAL CIRCUIT SVG ANIMATION */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-60 select-none">
        <svg 
          className="w-full h-full" 
          viewBox="0 0 1440 800" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          {/* Grid background lines */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gray-200 dark:text-gray-800/40" />
            </pattern>
            
            {/* Linear Glow Gradients */}
            <linearGradient id="glowGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFC300" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFA500" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="glowGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFEA00" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Grid background fill */}
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Circuit Pathway 1 */}
          <path 
            d="M 100,150 L 400,150 L 500,250 L 800,250 L 900,150 L 1300,150" 
            stroke="url(#glowGrad1)" 
            strokeWidth="2" 
            strokeLinecap="round"
            className="spark-line opacity-60"
          />
          {/* Circuit Pathway 2 */}
          <path 
            d="M 200,650 L 500,650 L 600,550 L 1000,550 L 1100,650 L 1380,650" 
            stroke="url(#glowGrad2)" 
            strokeWidth="1.5" 
            strokeLinecap="round"
            className="spark-line opacity-55"
          />
          {/* Circuit Pathway 3 (Cross vertical) */}
          <path 
            d="M 1200,100 L 1200,400 L 1100,500 L 1100,750" 
            stroke="url(#glowGrad1)" 
            strokeWidth="2.5" 
            strokeLinecap="round"
            className="spark-line opacity-50"
          />

          {/* Animated Blinking Node Dots & Core Voltages */}
          {/* Left top node */}
          <circle cx="400" cy="150" r="5" className="fill-amber-400 dark:fill-[#FFEA00] animate-pulse shadow-[0_0_10px_#FFD60A]" />
          <circle cx="400" cy="150" r="12" stroke="#FFC300" strokeWidth="1" className="opacity-40 animate-ping" />

          {/* Center junction node */}
          <circle cx="800" cy="250" r="6" className="fill-amber-400 dark:fill-[#FFD60A] animate-pulse" />
          <circle cx="800" cy="250" r="16" stroke="#FFD60A" strokeWidth="1" className="opacity-35 animate-ping" />

          {/* Right mid node */}
          <circle cx="1100" cy="500" r="5" className="fill-orange-400 dark:fill-[#FF9F1C] animate-pulse" />

          {/* Bottom left node */}
          <circle cx="500" cy="650" r="7" className="fill-amber-500 dark:fill-[#FFEA00] animate-pulse" />
          <circle cx="500" cy="650" r="18" stroke="#FFA500" strokeWidth="1" className="opacity-30 animate-ping" />

          {/* Animated Electron Packets (SVG circles following path coordinates using CSS offsets) */}
          <circle r="4" fill="#FFC300" className="opacity-85 shadow-lg">
            <animateMotion 
              path="M 100,150 L 400,150 L 500,250 L 800,250 L 900,150 L 1300,150" 
              dur="6s" 
              repeatCount="indefinite" 
            />
          </circle>
          
          <circle r="5" fill="#FFEA00" className="opacity-90 shadow-lg">
            <animateMotion 
              path="M 200,650 L 500,650 L 600,550 L 1000,550 L 1100,650 L 1380,650" 
              dur="8s" 
              begin="2s"
              repeatCount="indefinite" 
            />
          </circle>

          <circle r="3.5" fill="#FF9F1C" className="opacity-80">
            <animateMotion 
              path="M 1200,100 L 1200,400 L 1100,500 L 1100,750" 
              dur="5s" 
              repeatCount="indefinite" 
            />
          </circle>
        </svg>
      </div>

      {/* Decorative ambient electric dust particles / light blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-amber-500/10 dark:bg-[#FFD60A]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-orange-500/10 dark:bg-[#FFEA00]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* HERO FOREGROUND CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        
        {/* Top Micro-badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 dark:bg-[#FFD60A]/10 border border-amber-500/30 dark:border-[#FFD60A]/30 text-amber-600 dark:text-[#FFD60A] text-xs font-mono font-semibold uppercase tracking-wider mb-8"
        >
          <Zap className="w-3.5 h-3.5 animate-pulse" />
          <span>Voltek Elektrik A.Ş. — Mühendislik Gücü</span>
        </motion.div>

        {/* Strong Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-gray-900 dark:text-white max-w-5xl leading-[1.1] mb-6"
        >
          Yarının Teknolojisiyle <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-400 to-amber-300 dark:from-[#FFD60A] dark:to-[#FF9F1C] drop-shadow-sm select-none">
            Geleceği Aydınlatıyoruz
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-text-secondary max-w-3xl leading-relaxed mb-10"
        >
          Endüstriyel tesisler, fabrikalar ve vizyoner projeler için birinci sınıf elektrik taahhüt, proje tasarımı ve teknik müşavirlik hizmetleri sunuyoruz. Sürdürülebilir, güvenli ve yüksek voltajlı çözümler.
        </motion.p>

        {/* CTA Button Grid */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Main CTA button with spark/glow hover effects */}
          <button
            onClick={() => onPageChange('contact')}
            id="hero-cta-primary"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-display font-semibold text-base bg-amber-500 dark:bg-[#FFD60A] text-[#1A1A2E] hover:shadow-[0_0_30px_rgba(255,214,10,0.7)] transition-all duration-300 active:scale-98 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>Bizimle İletişime Geçin</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Secondary button */}
          <button
            onClick={() => onPageChange('services')}
            id="hero-cta-secondary"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-display font-semibold text-base border-2 border-gray-300 dark:border-[#2A2D4E] text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#14162B] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Hizmetlerimizi İnceleyin</span>
          </button>
        </motion.div>

        {/* Trust Indicators / Stats (Clean, professional, not cluttered) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-20 pt-10 border-t border-gray-200 dark:border-[#2A2D4E]/50 w-full max-w-4xl"
        >
          {[
            { value: '14+', label: 'Yıllık Sektör Tecrübesi', icon: Server },
            { value: '350+', label: 'Başarılı Proje', icon: Zap },
            { value: '50MW+', label: 'Kurulu Enerji Gücü', icon: Cpu },
            { value: '%100', label: 'Güvenlik ve Başarı', icon: Server }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="font-display font-bold text-3xl md:text-4xl text-amber-500 dark:text-[#FFD60A]">
                {stat.value}
              </span>
              <span className="text-xs text-text-secondary mt-1 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>

    </section>
  );
}
