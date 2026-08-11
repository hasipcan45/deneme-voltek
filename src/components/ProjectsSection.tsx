/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PROJECTS_DATA, TESTIMONIALS_DATA } from '../data';
import { MapPin, Calendar, Server, Star, Zap, Layers, CheckCircle } from 'lucide-react';

interface ProjectsSectionProps {
  theme: 'light' | 'dark';
}

export default function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'completed'>('all');

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (filter === 'all') return true;
    return project.status === filter;
  });

  return (
    <div id="projects-page-sections" className="space-y-24 py-12 pb-24">
      
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
          İŞ BİTİRMELERİMİZ VE PORTFOLYO
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white tracking-tight mb-4">
          Referans Projelerimiz
        </h1>
        <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
          Zamanında, bütçesinde ve sıfır iş kazası ile teslim ettiğimiz sanayi tesisleri, güneş enerjisi santralleri ve altyapı projeleri.
        </p>
      </section>

      {/* FILTER BUTTONS ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-3">
        {[
          { id: 'all', label: 'Tüm Projeler' },
          { id: 'ongoing', label: 'Devam Eden Projeler' },
          { id: 'completed', label: 'Tamamlanan Projeler' }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`filter-btn-${tab.id}`}
            onClick={() => setFilter(tab.id as any)}
            className={`px-5 py-2.5 rounded-full font-display text-sm font-semibold border transition-all duration-300 cursor-pointer ${
              filter === tab.id
                ? 'bg-amber-500 dark:bg-[#FFD60A] text-[#1A1A2E] border-amber-500 dark:border-[#FFD60A] shadow-[0_4px_12px_rgba(255,195,0,0.3)]'
                : 'bg-white dark:bg-[#1D1F3B] border-gray-150 dark:border-[#2A2D4E] text-gray-600 dark:text-gray-300 hover:border-amber-500/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {/* PROJECTS GRID CARD VIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                
                {/* Visual Representation Area - Abstract dynamic electric box styled */}
                <div className="h-52 bg-gradient-to-br from-[#14162B] to-[#0A0B18] relative flex items-center justify-center p-6 overflow-hidden">
                  
                  {/* Glowing background circles representing high voltage current */}
                  <div className="absolute w-32 h-32 rounded-full bg-amber-500/10 blur-[40px] animate-pulse" />
                  <div className="absolute inset-0 bg-grid opacity-5 border-b border-gray-800" />
                  
                  {/* Status Tag */}
                  <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider ${
                    project.status === 'ongoing'
                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30'
                      : 'bg-green-500/10 text-green-400 border border-green-500/30'
                  }`}>
                    {project.statusText}
                  </span>

                  {/* High voltage abstract circuit symbol */}
                  <div className="relative flex flex-col items-center gap-2 text-center text-gray-500 group-hover:text-amber-500 transition-colors">
                    <Zap className="w-12 h-12 text-amber-500/40 group-hover:text-amber-400 group-hover:animate-vibrate transition-all duration-300" />
                    <span className="text-[10px] font-mono tracking-widest text-gray-600 uppercase font-bold">
                      {project.category}
                    </span>
                  </div>

                  {/* Year Tag bottom left */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-[10px] font-mono font-bold text-gray-600 dark:text-gray-400 uppercase">
                    <Calendar size={12} className="text-amber-500" />
                    <span>Yıl: {project.year}</span>
                  </div>
                </div>

                {/* Text Description Box */}
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white leading-snug mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

              </div>

              {/* Card Footer Technical metadata */}
              <div className="px-6 py-4 border-t border-gray-100 dark:border-[#2A2D4E]/60 flex items-center justify-between text-xs font-mono text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <MapPin size={12} className="text-amber-500" />
                  <span>{project.location}</span>
                </div>
                
                {project.capacity && (
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-gray-100 dark:bg-[#14162B] text-gray-500 border border-gray-200/50 dark:border-[#2A2D4E]/30">
                    <Server size={12} className="text-amber-500" />
                    <span>{project.capacity}</span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* TESTIMONIALS SLIDER SECTION */}
      <section id="projects-testimonials" className="bg-bg-secondary/40 py-20 border-y border-gray-100 dark:border-[#2A2D4E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
              MÜŞTERİ MEMNUNİYETLERİ
            </span>
            <h2 className="font-display font-bold text-3xl text-gray-900 dark:text-white tracking-tight">
              Müşterilerimiz Ne Diyor?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-sm relative flex flex-col justify-between"
              >
                {/* Upper bubble */}
                <div>
                  
                  {/* Rating stars */}
                  <div className="flex gap-1 mb-4 text-amber-500">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-sm italic text-text-secondary leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* Bottom author signature */}
                <div className="border-t border-gray-100 dark:border-[#2A2D4E]/40 pt-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-sm text-gray-900 dark:text-white leading-tight">
                      {testimonial.name}
                    </span>
                    <span className="text-[11px] text-text-secondary mt-1">
                      {testimonial.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-500 uppercase">
                    {testimonial.company}
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
