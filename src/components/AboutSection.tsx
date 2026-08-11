/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TIMELINE_DATA, VALUES_DATA } from '../data';
import { Icon } from './Icon';
import { Award, Shield, Eye, Target, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutSectionProps {
  theme: 'light' | 'dark';
}

export default function AboutSection({ theme }: AboutSectionProps) {
  return (
    <div id="about-page-sections" className="space-y-24 py-12 pb-24">
      
      {/* HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
          KURUMSAL PROFİL
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white tracking-tight mb-4">
          Voltek Elektrik Hakkında
        </h1>
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
          Mühendislik disiplini ve kusursuz işçiliği bir araya getirerek, her tesis ve her kabloda güvenliğin ışığını yakıyoruz.
        </p>
      </section>

      {/* 1. BİZ KİMİZ? DETAIL SECTION */}
      <section id="about-who-we-are" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight leading-snug">
              14 Yıllık Tecrübe ve Yenilikçi Yaklaşımlarla Enerjiye Yön Veriyoruz
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Voltek Elektrik, mühendislik, taahhüt ve projelendirme konularında güçlü adımlarla ilerleyen bir kuruluştur. Kurulduğumuz günden itibaren müşteri memnuniyeti odaklı, uluslararası kalite ve emniyet standartlarına uygun, uzun vadeli çözümler tasarlamayı ilke edindik.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Elektrik altyapıları, bir projenin en hassas ve hata kabul etmeyen parçasıdır. Bu bilinçle, teknoloji dünyasındaki tüm yenilikleri yakından takip eden uzman kadromuzla, en küçük kablodan en büyük trafo merkezine kadar her aşamada üstün mühendislik disiplini sergiliyoruz.
            </p>

            {/* Micro counters in a card */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-[#14162B] border border-gray-100 dark:border-[#2A2D4E]/80">
                <span className="font-display font-extrabold text-2xl text-amber-500 dark:text-[#FFD60A] block">%100</span>
                <span className="text-xs text-text-secondary">Zamanında ve Bütçesinde Teslimat</span>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-[#14162B] border border-gray-100 dark:border-[#2A2D4E]/80">
                <span className="font-display font-extrabold text-2xl text-amber-500 dark:text-[#FFD60A] block">7/24</span>
                <span className="text-xs text-text-secondary">Mühendislik ve Teknik Destek</span>
              </div>
            </div>
          </div>

          {/* Graphical Blueprint Panel */}
          <div className="relative">
            <div className="absolute inset-0 bg-amber-500/5 dark:bg-[#FFD60A]/5 rounded-3xl blur-2xl pointer-events-none" />
            <div className="relative border-2 border-dashed border-amber-500/30 dark:border-[#FFD60A]/20 bg-gray-50 dark:bg-[#14162B]/60 p-8 rounded-3xl overflow-hidden shadow-inner flex flex-col justify-center min-h-[300px]">
              
              {/* Technical Blueprint styling details */}
              <div className="absolute top-0 left-0 p-3 font-mono text-[9px] text-gray-400 dark:text-gray-500 select-none uppercase">
                SYSTEM CONFIG // VOLTEK_MDB_SYS_2026
              </div>

              <div className="flex flex-col space-y-4 pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-gray-900 dark:text-white">Uluslararası Standartlar</h4>
                    <p className="text-xs text-gray-400">IEC, EN ve TSE normlarına %100 uygun imalatlar.</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-gray-900 dark:text-white">Sertifikalı Güç</h4>
                    <p className="text-xs text-gray-400">SMM Belgeli uzman mühendis kadrosu.</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-gray-900 dark:text-white">Uçtan Uca Entegrasyon</h4>
                    <p className="text-xs text-gray-400">Planlama, malzeme, montaj ve kabul süreçleri tek elde.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. VİZYON & MİSYON (TWO COLUMN CARD) */}
      <section id="about-vision-mission" className="bg-bg-secondary/40 py-20 border-y border-gray-100 dark:border-[#2A2D4E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Vision card */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#1D1F3B] border border-gray-200 dark:border-[#2A2D4E] shadow-sm relative group hover:border-amber-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                <Eye size={24} />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-4">
                Vizyonumuz
              </h3>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Yenilikçi teknolojileri ve sürdürülebilir enerji sistemlerini mühendislik disiplini ile harmanlayarak, Türkiye\'nin ve bölgenin en saygın elektrik taahhüt ve mühendislik markası olmak. Geleceğin akıllı şebekelerinde, yüksek güvenlikli dağıtım hatlarında ve yeşil enerji tesislerinde yön belirleyici bir güç haline gelmek.
              </p>
            </div>

            {/* Mission card */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#1D1F3B] border border-gray-200 dark:border-[#2A2D4E] shadow-sm relative group hover:border-amber-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-4">
                Misyonumuz
              </h3>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                İş sağlığı ve güvenliğini en üst basamakta tutarak; müşterilerimize kaliteli, uluslararası normlara uygun, çevreye duyarlı, yüksek verimli ve ekonomik elektrik çözümleri sunmak. Yatırımcılarımızın projelerini zamanında ve eksiksiz teslim ederek, mühendislik sorumluluğumuzu gururla taşımak.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. TARİHÇE (TIMELINE DESIGN) */}
      <section id="about-history-timeline" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
            TARİHSEL SERÜVEN
          </span>
          <h2 className="font-display font-bold text-3xl text-gray-900 dark:text-white tracking-tight">
            Gelişim Yolculuğumuz
          </h2>
        </div>

        {/* Dynamic Vertical Timeline */}
        <div className="relative border-l-2 border-gray-200 dark:border-[#2A2D4E] ml-4 md:ml-32 space-y-12">
          {TIMELINE_DATA.map((event, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group">
              
              {/* Year Badge on Left for wide screens, otherwise absolute node marker */}
              <div className="absolute -left-2 top-1.5 w-4.5 h-4.5 rounded-full bg-white dark:bg-[#0B0C1A] border-4 border-amber-500 dark:border-[#FFD60A] group-hover:scale-125 transition-transform duration-200 shadow-[0_0_8px_var(--accent-glow)] z-10" />
              
              {/* Year label box positioned to the left in MD screens */}
              <div className="hidden md:block absolute -left-32 top-0.5 w-24 text-right font-display font-extrabold text-2xl text-amber-500 dark:text-[#FFD60A]">
                {event.year}
              </div>

              {/* Box Content card */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-sm hover:shadow-md transition-shadow">
                {/* Year tag for mobile */}
                <span className="inline-block md:hidden font-display font-extrabold text-lg text-amber-500 dark:text-[#FFD60A] mb-2">
                  {event.year}
                </span>
                
                <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">
                  {event.title}
                </h3>
                
                <p className="text-sm text-text-secondary leading-relaxed">
                  {event.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* 4. DEĞERLERİMİZ (ICON LIST) */}
      <section id="about-core-values" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
            BİZİ BİZ YAPAN DEĞERLER
          </span>
          <h2 className="font-display font-bold text-3xl text-gray-900 dark:text-white tracking-tight">
            Temel Değerlerimiz
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Önce Güvenlik (İSG)', desc: 'Elektrik işinde en küçük ihmal can kaybına yol açabilir. Saha güvenliğini her şeyin üstünde tutuyor ve sıfır toleransla denetliyoruz.', icon: 'Activity' },
            { title: 'Sürekli Gelişim', desc: 'Mühendislik durağan değildir. Akıllı evlerden mega GES projelerine kadar her yeniliği kadromuza entegre ediyoruz.', icon: 'TrendingUp' },
            { title: 'Şeffaf Bütçeleme', desc: 'İhale şartnamesine sadık kalır, gizli maliyetler çıkarmayız. Karşılıklı dürüstlük işimizin temel kuralıdır.', icon: 'Shield' },
            { title: 'Çevreye Saygı', desc: 'Yenilenebilir enerjiyi ve verimliliği teşvik eden yeşil tasarımlarla dünyamızın geleceğini koruyoruz.', icon: 'Leaf' }
          ].map((val, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4 shadow-sm">
                <Icon name={val.icon} size={24} />
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">
                {val.title}
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
}
