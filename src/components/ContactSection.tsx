/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, MessageCircle, Instagram, Facebook, Linkedin, Zap } from 'lucide-react';

interface ContactSectionProps {
  theme: 'light' | 'dark';
}

export default function ContactSection({ theme }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API call and reveal Turkish success alert
    setIsSubmitted(true);
    setTimeout(() => {
      // Clear values safely
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div id="contact-page-sections" className="space-y-16 py-12 pb-24">
      
      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-amber-600 dark:text-[#FFD60A] font-mono text-xs font-bold uppercase tracking-widest block mb-3">
          BİZİMLE İLETİŞİME GEÇİN
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 dark:text-white tracking-tight mb-4">
          İletişim ve Destek Hattı
        </h1>
        <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Projeleriniz için teknik destek, malzeme tedariği fiyat listesi veya ücretsiz saha keşif talebinde bulunun. 24 saat içinde dönüş sağlıyoruz.
        </p>
      </section>

      {/* THREE CARDS FOR CONTACT METADATA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Address */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
              <MapPin size={24} />
            </div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">
              Merkez Ofis & Depo
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              İkitelli Organize Sanayi Bölgesi, Metal İş Sanayi Sitesi, 11. Blok No: 45, Başakşehir / İstanbul
            </p>
          </div>

          {/* Card 2: Phone call (with quick tel link) */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
              <Phone size={24} />
            </div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">
              Telefonla İletişim
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              Hafta içi 08:30 - 18:30 saatleri arasında destek ve teklif ekibimize ulaşın.
            </p>
            <a
              id="contact-call-btn"
              href="tel:+902125554554"
              className="px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-[#1A1A2E] transition-all"
            >
              Hemen Ara: +90 (212) 555 45 54
            </a>
          </div>

          {/* Card 3: Email & Socials */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
              <Mail size={24} />
            </div>
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">
              Elektronik Posta
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              Şartname, proje detayları ve teknik çizim dökümanlarınızı bize mail olarak gönderin.
            </p>
            <a
              href="mailto:info@voltekelektrik.com"
              className="text-xs sm:text-sm text-amber-500 font-mono font-semibold hover:underline"
            >
              info@voltekelektrik.com
            </a>
          </div>

        </div>
      </section>

      {/* FORM AND GOOGLE MAPS BLOCK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Modern Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] p-8 shadow-xl flex flex-col justify-between">
            
            {isSubmitted ? (
              <div id="contact-success-alert" className="flex flex-col items-center justify-center text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center animate-bounce shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="font-display font-bold text-2xl text-gray-900 dark:text-white">
                  Talebiniz Başarıyla Alındı!
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
                  Voltek Mühendislik ekibi mesajınızı aldı. Teknik yöneticilerimiz en geç 2 saat içinde belirttiğiniz telefon numarası üzerinden geri dönüş sağlayacaktır.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2 rounded-xl text-xs font-mono font-bold bg-amber-500 dark:bg-[#FFD60A] text-[#1A1A2E]"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} id="contact-form" className="space-y-6">
                <div className="flex items-center gap-2 text-amber-500 font-mono text-xs uppercase tracking-wider font-bold mb-4">
                  <Zap size={14} className="animate-pulse" />
                  <span>Teklif & Bilgi Talep Formu</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="form-name" className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      Adınız Soyadınız *
                    </label>
                    <input
                      required
                      type="text"
                      id="form-name"
                      placeholder="Örn: Ahmet Yılmaz"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2A2D4E] bg-gray-50 dark:bg-[#14162B] text-gray-900 dark:text-white text-sm focus:outline-none focus:border-amber-500 placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="form-email" className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      E-Posta Adresiniz *
                    </label>
                    <input
                      required
                      type="email"
                      id="form-email"
                      placeholder="Örn: ahmet@sirketiniz.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2A2D4E] bg-gray-50 dark:bg-[#14162B] text-gray-900 dark:text-white text-sm focus:outline-none focus:border-amber-500 placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="form-phone" className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      Telefon Numaranız *
                    </label>
                    <input
                      required
                      type="tel"
                      id="form-phone"
                      placeholder="Örn: 0532 123 45 67"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2A2D4E] bg-gray-50 dark:bg-[#14162B] text-gray-900 dark:text-white text-sm focus:outline-none focus:border-amber-500 placeholder-gray-400 dark:placeholder-gray-500"
                    />
                  </div>

                  {/* Subject field */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="form-subject" className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      Konu *
                    </label>
                    <select
                      required
                      id="form-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2A2D4E] bg-gray-50 dark:bg-[#14162B] text-gray-900 dark:text-white text-sm focus:outline-none focus:border-amber-500"
                    >
                      <option value="" className="text-gray-900 bg-white dark:bg-[#1D1F3B] dark:text-white">Lütfen seçiniz</option>
                      <option value="taahhut" className="text-gray-900 bg-white dark:bg-[#1D1F3B] dark:text-white">Elektrik Taahhüt Talebi</option>
                      <option value="proje" className="text-gray-900 bg-white dark:bg-[#1D1F3B] dark:text-white">Proje ve Çizim İşleri</option>
                      <option value="danismanlik" className="text-gray-900 bg-white dark:bg-[#1D1F3B] dark:text-white">Müşavirlik & Danışmanlık</option>
                      <option value="malzeme" className="text-gray-900 bg-white dark:bg-[#1D1F3B] dark:text-white">Malzeme Satışı ve Fiyat Listesi</option>
                      <option value="diger" className="text-gray-900 bg-white dark:bg-[#1D1F3B] dark:text-white">Diğer Konular</option>
                    </select>
                  </div>
                </div>

                {/* Message field */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="form-message" className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                    Mesajınız veya Proje Açıklaması *
                  </label>
                  <textarea
                    required
                    id="form-message"
                    rows={5}
                    placeholder="Lütfen talebinizin detaylarını veya bütçenizi kısaca belirtiniz..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#2A2D4E] bg-gray-50 dark:bg-[#14162B] text-gray-900 dark:text-white text-sm focus:outline-none focus:border-amber-500 placeholder-gray-400 dark:placeholder-gray-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    id="contact-form-submit"
                    className="w-full px-6 py-4 rounded-xl font-display font-bold text-sm text-[#1A1A2E] bg-amber-500 dark:bg-[#FFD60A] hover:shadow-[0_0_20px_var(--accent-glow)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                  >
                    <span>Mesajı Güvenle Gönder</span>
                    <Send size={16} />
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Right Block: Google Map Embed Placeholder and WhatsApp Link card */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
            
            {/* Styled map frame */}
            <div className="rounded-3xl bg-white dark:bg-[#1D1F3B] border border-gray-150 dark:border-[#2A2D4E] p-4 shadow-xl flex-grow overflow-hidden relative min-h-[300px]">
              {/* Maps placeholder / Clean Styled iframe */}
              <iframe
                title="Voltek Elektrik Harita"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12034.343161313463!2d28.784578873095!3d41.07812850980486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa57f8447d33d%3A0xb35154564c7816e8!2zxLBraXRlbGxpIE9yZ2FuaXplIFNhbmF5aSBCw7ZsZ2VzaSwgQmHFn2FrxZ9laGlyL8Swc3RhbmJ1bA!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '1.25rem', filter: theme === 'dark' ? 'invert(90%) hue-rotate(180deg)' : 'none' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)]"
              />
            </div>

            {/* Quick WhatsApp Support Card inside layout */}
            <div className="rounded-3xl p-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex flex-col justify-between items-start">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <MessageCircle size={24} />
                </div>
                <h4 className="font-display font-bold text-base text-gray-900 dark:text-white">
                  WhatsApp Hızlı Destek
                </h4>
              </div>
              
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                Yazılı olarak hızlıca soru sormak veya teknik şartname yüklemek için WhatsApp hattımızı kullanabilirsiniz.
              </p>

              <a
                id="contact-whatsapp-inline"
                href="https://wa.me/902125554554?text=Merhaba,%20Voltek%20Elektrik%20hizmetleri%20hakk%C4%B1nda%20teklif%20almak%20istiyorum."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display text-sm font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <MessageCircle size={18} />
                <span>WhatsApp'tan Yazın</span>
              </a>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
