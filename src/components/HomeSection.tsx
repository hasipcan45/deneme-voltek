/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PageId } from '../types';
import { SERVICES_DATA, VALUES_DATA, PARTNERS_DATA } from '../data';
import { Icon } from './Icon';
import { Zap, ShieldCheck, ArrowRight, Activity, Award, Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeSectionProps {
  onPageChange: (page: PageId) => void;
  theme: 'light' | 'dark';
}

export default function HomeSection({ onPageChange, theme }: HomeSectionProps) {
  
  // Slide up transitions
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div id="home-subsections" className="space-y-24 pb-24">
      
      {/* 1. SHORT ABOUT US (ÖZET HAKKIMIZDA) */}
      <section id="home-about-summary" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Interactive Electric graphics or stylized photo */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-3xl blur-2xl opacity-15 dark:opacity-20 pointer-events-none" />
            <div className="relative rounded-3xl border-2 border-amber-500/20 dark:border-[#FFD60A]/10 bg-white dark:bg-[#14162B] p-8 shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <Zap className="w-8 h-8 text-amber-500 opacity-20 animate-bounce" />
              </div>

              <div className="flex flex-col space-y-6">
                <span className="text-xs font-mono font-bold tracking-widest text-amber-500 uppercase">
                  GÜVENİLİR PARTNERİNİZ
                </span>
                
                <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white leading-tight">
                  Her voltajda yüksek mühendislik disiplini ve sıfır hata.
                </h3>
                
                <p className="text-sm leading-relaxed text-text-secondary">
                  Voltek Elektrik, kurulduğu günden bu yana edindiği derin tecrübe ile karmaşık altyapı işlerinizde can ve mal güvenliğinden ödün vermeden çalışır.
                </p>

                {/* Micro highlights */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={18} className="text-[#FFA500] dark:text-[#FFD60A]" />
                    <span className="font-medium">100% Yerel ve Yasal Uyum</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={18} className="text-[#FFA500] dark:text-[#FFD60A]" />
                    <span className="font-medium">TS EN ISO 9001 Kalite Sertifikaları</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={18} className="text-[#FFA500] dark:text-[#FFD60A]" />
                    <span className="font-medium">Uluslararası IEC Standartları</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Rich Text Description */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="flex items-center gap-2 text-amber-600 dark:text-[#FFD60A] font-mono text-sm uppercase tracking-wider font-bold">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span>BİZ KİMİZ?</span>
            </div>
            
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white tracking-tight leading-tight">
              Gücü ve Güveni Tasarlayan <br />
              <span className="text-amber-500 dark:text-[#FFD60A]">Elektrik Mühendisliği Firması</span>
            </h2>
            
            <p className="text-base text-text-secondary leading-relaxed">
              Voltek Elektrik, modern çağın hızla artan enerji altyapısı ihtiyaçlarına inovatif ve dayanıklı çözümler geliştirmek amacıyla kurulmuştur. Sadece kablolar döşemiyor, şehirlerimizin, dev sanayi tesislerimizin ve yeşil enerji santrallerimizin kesintisiz ve akıllı çalışmasını sağlıyoruz.
            </p>
            <p className="text-base text-text-secondary leading-relaxed">
              Tüm çalışmalarımızda "Sıfır İş Kazası" politikasından taviz vermiyor; can güvenliğini ve yüksek mühendislik hesaplarını her şeyin üzerinde tutuyoruz.
            </p>

            <div className="pt-4 flex">
              <button
                onClick={() => { onPageChange('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                id="about-summary-more-btn"
                className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-600 dark:text-[#FFD60A] dark:hover:text-[#FFEA00] font-display font-semibold transition-all group cursor-pointer"
              >
                <span>Hakkımızda Detaylı Bilgi</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. SERVICES SECTION (HİZMETLERİMİZ KART GRID) */}
      <section id="home-services-brief" className="bg-bg-secondary/40 py-20 border-y border-gray-100 dark:border-[#2A2D4E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
              MÜHENDİSLİK ÇÖZÜMLERİMİZ
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white tracking-tight mb-4">
              Hizmet Alanlarımız
            </h2>
            <p className="text-sm sm:text-base text-text-secondary">
              Yüksek kaliteli işçilik ve kusursuz teknik planlama ile sunduğumuz uzmanlık kollarımız.
            </p>
          </div>

          {/* Services Grid (4 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_DATA.map((service, idx) => (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="group relative rounded-2xl p-6 bg-white dark:bg-[#1D1F3B] border border-gray-200 dark:border-[#2A2D4E] hover:border-amber-500/50 dark:hover:border-[#FFD60A]/50 hover:shadow-[0_0_25px_var(--accent-glow)] dark:hover:shadow-[0_0_20px_rgba(255,234,0,0.15)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Frame with Voltage hover animation */}
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 dark:bg-[#FFD60A]/15 text-amber-500 dark:text-[#FFD60A] flex items-center justify-center mb-6 group-hover:animate-vibrate transition-transform">
                    <Icon name={service.icon} size={24} />
                  </div>
                  
                  <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>
                </div>

                <button
                  onClick={() => {
                    onPageChange('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  id={`service-learn-more-${service.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-500 hover:text-amber-600 dark:text-[#FFD60A] dark:hover:text-[#FFEA00] mt-auto uppercase tracking-wider group"
                >
                  <span>Detaylar</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. WHY VOLTEK (NEDEN VOLTEK?) */}
      <section id="home-why-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content column */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest">
              GÜÇLÜ YÖNLERİMİZ
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 dark:text-white tracking-tight leading-tight">
              Neden Voltek Elektrik? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500 dark:from-[#FFD60A] dark:to-[#FF9F1C]">
                Sektördeki Farkımız Nedir?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Çalıştığımız her projede iş kalitesini ve taahhüt verdiğimiz takvimi korumak için sıkı denetim mekanizmaları ve güncel mühendislik yaklaşımları uyguluyoruz.
            </p>
            <div className="pt-4">
              <button
                onClick={() => onPageChange('contact')}
                id="why-us-contact-btn"
                className="px-6 py-3 rounded-xl font-display font-semibold text-sm bg-amber-500 dark:bg-[#FFD60A] text-[#1A1A2E] hover:shadow-[0_0_15px_var(--accent-glow)] transition-all duration-300 cursor-pointer"
              >
                Tanışma Toplantısı Ayarla
              </button>
            </div>
          </div>

          {/* Right Cards column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES_DATA.map((value, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-100 dark:border-[#2A2D4E] shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 dark:bg-[#FFD60A]/10 text-amber-500 dark:text-[#FFD60A] flex items-center justify-center mb-4">
                  <Icon name={value.icon} size={20} />
                </div>
                <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. REFERENCE FIRMAS (MARQUEE SLIDER) */}
      <section id="home-references-marquee" className="py-12 bg-bg-secondary/20 border-y border-gray-200/50 dark:border-[#2A2D4E]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <span className="text-[10px] font-mono tracking-widest text-gray-400 dark:text-gray-500 uppercase font-semibold">
            BİRLİKTE ÇALIŞTIĞIMIZ DÜNYA MARKALARI VE ÇÖZÜM ORTAKLARIMIZ
          </span>
        </div>

        {/* Endless Marquee Sliding Belt */}
        <div className="relative w-full flex overflow-x-hidden select-none">
          <div className="flex gap-16 py-4 items-center whitespace-nowrap animate-marquee">
            {PARTNERS_DATA.map((partner, i) => (
              <div 
                key={`p-1-${i}`}
                className="flex flex-col items-center justify-center px-6"
              >
                <span className="font-display font-extrabold text-xl tracking-widest text-gray-400 dark:text-gray-600 hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200">
                  {partner.logoText}
                </span>
                <span className="text-[9px] font-mono text-gray-400/60 dark:text-gray-500/40 uppercase mt-0.5">{partner.name}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-16 py-4 items-center whitespace-nowrap animate-marquee" aria-hidden="true">
            {PARTNERS_DATA.map((partner, i) => (
              <div 
                key={`p-2-${i}`}
                className="flex flex-col items-center justify-center px-6"
              >
                <span className="font-display font-extrabold text-xl tracking-widest text-gray-400 dark:text-gray-600 hover:text-amber-500 dark:hover:text-[#FFD60A] transition-colors duration-200">
                  {partner.logoText}
                </span>
                <span className="text-[9px] font-mono text-gray-400/60 dark:text-gray-500/40 uppercase mt-0.5">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT CTA BANNER (İLETİŞİME GEÇ CTA) */}
      <section id="home-cta-banner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1E] p-8 sm:p-12 md:p-16 text-center border border-amber-500/20 shadow-2xl">
          
          {/* Accent decoration */}
          <div className="absolute inset-0 bg-radial from-amber-500/5 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-amber-500/10 blur-[50px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-orange-500/10 blur-[50px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center space-y-6 max-w-2xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 shadow-[0_0_15px_#FFD60A]">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
              Yatırımlarınızın Elektrik Altyapısı <br />
              <span className="text-amber-400">Voltek Güvencesiyle</span> Şekillensin
            </h2>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Projenizin çiziminden, en karmaşık taahhüt aşamasına kadar tecrübeli mühendislik çözümleri sunalım. Taleplerinizi bildirin, hızlıca fizibilite yapalım.
            </p>

            <div className="pt-4">
              <button
                onClick={() => { onPageChange('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                id="cta-banner-btn"
                className="px-8 py-4 rounded-xl font-display font-bold text-base bg-amber-500 dark:bg-[#FFD60A] text-[#1A1A2E] hover:shadow-[0_0_20px_#FFD60A] transition-all duration-300 cursor-pointer active:scale-95"
              >
                Ücretsiz Teklif & Keşif Formu
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
