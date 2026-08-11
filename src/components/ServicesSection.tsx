/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SERVICES_DATA } from '../data';
import { Icon } from './Icon';
import { CheckCircle2, Zap, ArrowRight, BookOpen, Layers, HelpCircle } from 'lucide-react';

interface ServicesSectionProps {
  theme: 'light' | 'dark';
}

export default function ServicesSection({ theme }: ServicesSectionProps) {
  const [activeTabId, setActiveTabId] = useState(SERVICES_DATA[0].id);

  const activeService = SERVICES_DATA.find((s) => s.id === activeTabId) || SERVICES_DATA[0];

  return (
    <div id="services-page-sections" className="space-y-16 py-12 pb-24">
      
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
          FAALİYET ALANLARIMIZ
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white tracking-tight mb-4">
          Hizmetlerimiz ve Çözümlerimiz
        </h1>
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
          Planlama evresinden resmi kabullere kadar elektrik mühendisliğinin her aşamasında lider markaların çözümleri ile yanınızdayız.
        </p>
      </section>

      {/* DUAL DESKTOP TAB / MOBILE GRID SYSTEM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Desktop Layout: Interactive Tabs */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Tab Selectors */}
          <div className="col-span-4 flex flex-col space-y-3">
            {SERVICES_DATA.map((service) => {
              const isActive = service.id === activeTabId;
              return (
                <button
                  key={service.id}
                  id={`service-tab-btn-${service.id}`}
                  onClick={() => setActiveTabId(service.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer relative group ${
                    isActive
                      ? 'bg-amber-500/10 dark:bg-[#FFD60A]/10 border-amber-500 dark:border-[#FFD60A] text-amber-500 dark:text-[#FFD60A] shadow-lg shadow-amber-500/5'
                      : 'bg-white dark:bg-[#1D1F3B] border-gray-150 dark:border-[#2A2D4E] text-gray-700 dark:text-gray-300 hover:border-amber-500/40 dark:hover:border-[#FFD60A]/40'
                  }`}
                >
                  {/* Left glowing strip on active */}
                  {isActive && (
                    <span className="absolute left-0 top-4 bottom-4 w-1 bg-amber-500 dark:bg-[#FFD60A] rounded-r-lg" />
                  )}

                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                    isActive 
                      ? 'bg-amber-500 text-[#1A1A2E]' 
                      : 'bg-amber-500/10 text-amber-500 group-hover:animate-vibrate'
                  }`}>
                    <Icon name={service.icon} size={18} />
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-base leading-tight">
                      {service.title}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 line-clamp-1">
                      {service.shortDescription}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Tab Detail view with Custom Electric Glow */}
          <div className="col-span-8 p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-xl relative overflow-hidden transition-all duration-500">
            <div className="absolute top-0 right-0 p-8 text-gray-100 dark:text-[#2A2D4E]/20 select-none">
              <Icon name={activeService.icon} size={120} />
            </div>

            <div className="relative z-10 flex flex-col space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                  <Icon name={activeService.icon} size={20} />
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white">
                  {activeService.title}
                </h2>
              </div>

              <p className="text-base text-text-secondary leading-relaxed border-b border-gray-100 dark:border-[#2A2D4E]/50 pb-6">
                {activeService.fullDescription}
              </p>

              <div>
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  <span>Kapsamlı Uygulama Alanlarımız:</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeService.features.map((feature, i) => (
                    <div 
                      key={i} 
                      className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-[#14162B]/50 border border-gray-100/50 dark:border-[#2A2D4E]/30"
                    >
                      <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-snug">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Mobile Accordion Grid Layout for smaller screens */}
        <div className="lg:hidden space-y-6">
          {SERVICES_DATA.map((service) => {
            const isExpanded = service.id === activeTabId;
            return (
              <div
                key={service.id}
                className="rounded-2xl border border-gray-200 dark:border-[#2A2D4E] bg-white dark:bg-[#1D1F3B] overflow-hidden"
              >
                {/* Header click bar */}
                <button
                  id={`service-mobile-bar-${service.id}`}
                  onClick={() => setActiveTabId(isExpanded ? '' : service.id)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                      <Icon name={service.icon} size={18} />
                    </div>
                    <span className="font-display font-bold text-base text-gray-900 dark:text-white">
                      {service.title}
                    </span>
                  </div>
                  
                  <span className={`text-xl font-mono text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-90 text-amber-500' : ''}`}>
                    &rarr;
                  </span>
                </button>

                {/* Expanded Details body */}
                {isExpanded && (
                  <div className="px-5 pb-6 border-t border-gray-100 dark:border-[#2A2D4E]/50 pt-5 flex flex-col space-y-5 bg-gray-50/50 dark:bg-[#14162B]/20">
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {service.fullDescription}
                    </p>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                        Uygulama Alanları
                      </h4>
                      {service.features.map((feat, index) => (
                        <div key={index} className="flex items-start gap-2.5">
                          <CheckCircle2 size={16} className="text-[#FFA500] dark:text-[#FFD60A] shrink-0 mt-0.5" />
                          <span className="text-xs text-gray-600 dark:text-gray-300 leading-snug">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </section>

      {/* WHY QUALITY MATTERS INFOGRAPHIC SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-amber-500/5 border border-amber-500/20 p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-gray-900 dark:text-white">
                Projenize Özel Keşif ve Detaylı Maliyet Analizi İster misiniz?
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Her işletmenin ve binanın enerji ihtiyaç haritası farklıdır. Uzman mühendislerimiz saha keşfi yaparak projenize en uygun, gereksiz yatırımdan kaçınan, gelecekte genişlemeye uygun esnek bütçe tasarımları oluşturur.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="tel:+902125554554"
                className="w-full lg:w-auto text-center px-6 py-3 rounded-xl font-display font-semibold text-sm bg-[#1A1A2E] dark:bg-amber-500 text-white dark:text-[#1A1A2E] hover:shadow-lg transition-all"
              >
                Mühendisimizle Görüşün
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
