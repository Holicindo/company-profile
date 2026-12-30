'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Facebook, Instagram, Youtube, Linkedin, ExternalLink, Mail } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const socialLinks = [
  { name: 'Facebook', href: 'https://web.facebook.com/holicindo.id', icon: Facebook, bg: 'bg-[#1877F2]/25', border: 'border-[#1877F2]/80', hover: 'hover:bg-[#1877F2]' },
  { name: 'Instagram', href: 'https://www.instagram.com/holicindo.id?igsi=MTZqYmh4bzNmaGwzcw==', icon: Instagram, bg: 'bg-[#E4405F]/25', border: 'border-[#E4405F]/80', hover: 'hover:bg-[#E4405F]' },
  { name: 'YouTube', href: 'https://youtube.com/@holicindo?si=WnStCOlV6evmhiPi', icon: Youtube, bg: 'bg-[#FF0000]/25', border: 'border-[#FF0000]/80', hover: 'hover:bg-[#FF0000]' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/pt-holicindo-dasa-anugerah/', icon: Linkedin, bg: 'bg-[#0A66C2]/25', border: 'border-[#0A66C2]/80', hover: 'hover:bg-[#0A66C2]' },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-dark-metallic relative overflow-hidden flex flex-col">
      {/* ── Immersive CTA Section ── */}
      <div className="py-7 sm:py-14 md:py-16 relative border-b border-white/5">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container-wide relative z-10">
          <div className="max-w-4xl mx-auto text-center px-2 flex flex-col items-center">
            <h2 className="text-xl sm:text-4xl md:text-5xl font-light tracking-wide text-white mb-2 sm:mb-4 pb-1">
              {t('Siap Mengembangkan Bisnis Anda?', 'Ready to Elevate Your Business?')}
            </h2>
            <p className="text-neutral-200 font-normal text-xs sm:text-base md:text-lg mb-4 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              {t(
                'Konsultasikan spesifikasi mesin dan kebutuhan peralatan industri kuliner Anda langsung dengan ahlinya. Chat tim kami sekarang.',
                'Consult machinery specifications & commercial culinary equipment needs directly with our experts. Chat our team now.'
              )}
            </p>
            <div className="flex flex-row gap-2 sm:gap-3 justify-center w-full sm:w-auto">
              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/6281111825718" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group flex flex-1 sm:flex-none items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white rounded-full transition-all duration-300 bg-[#128C7E]/25 hover:bg-[#128C7E] shadow-sm border border-[#128C7E]/80 active:scale-[0.98] whitespace-nowrap"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                {t('Chat via WhatsApp', 'Chat via WhatsApp')}
              </a>

              {/* Email Button */}
              <a 
                href="mailto:info@holicindo.com" 
                className="group flex flex-1 sm:flex-none items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white rounded-full transition-all duration-300 bg-[#1976D2]/25 hover:bg-[#1976D2] shadow-sm border border-[#1976D2]/80 active:scale-[0.98] whitespace-nowrap"
              >
                <Mail size={14} strokeWidth={2.25} className="sm:w-4 sm:h-4 flex-shrink-0" />
                {t('Email Kami', 'Email Us')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Minimalist B2B Footer ── */}
      <div className="container-wide py-5 sm:py-10 relative z-10">

        {/* ── MOBILE: compact 2-row grid | DESKTOP: original 3-col flex ── */}
        <div className="flex flex-col lg:flex-row gap-5 sm:gap-6 items-start justify-between">

          {/* TOP ROW on mobile: Brand (left) + Social (right) side by side */}
          <div className="w-full lg:hidden grid grid-cols-2 gap-4 items-start">
            {/* Brand */}
            <div className="flex flex-col">
              <Image src="/logo.png" alt="Holicindo Logo" width={100} height={28} className="object-contain logo-3d-living mb-2" />
              <p className="text-[11px] leading-relaxed text-neutral-300 font-normal">
                {t(
                  'Spesialis showcase kue, chiller komersial, dan refrigerator industri untuk HORECA Indonesia.',
                  'Specialist in cake showcases, commercial chillers, and industrial refrigerators for Indonesian HORECA.'
                )}
              </p>
            </div>
            {/* Social */}
            <div className="flex flex-col items-end">
              <p className="text-[9px] text-white uppercase tracking-[0.2em] mb-2 font-bold flex items-center gap-1.5 justify-end">
                <span className="gold-line"></span> {t('Temui Kami:', 'Find Us:')}
              </p>
              <div className="flex flex-wrap gap-2 justify-end">
                {socialLinks.map(s => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-8 h-8 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 rounded-full shadow-sm border ${s.bg} ${s.border} ${s.hover}`}
                      title={s.name}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* BOTTOM ROW on mobile: Address full-width */}
          <div className="w-full lg:hidden pt-3 border-t border-white/10">
            <p className="text-[9px] text-white uppercase tracking-[0.2em] mb-1.5 font-bold flex items-center gap-1.5">
              <span className="gold-line"></span> Jakarta
            </p>
            <p className="text-[11px] text-neutral-300 leading-relaxed font-normal mb-1.5">
              Green Sedayu Bizpark Blok GSB No. 016, Cakung Tim., Jakarta Timur 13910
            </p>
            <a
              href="https://maps.app.goo.gl/bYT5nUqigmC3iS3SA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] text-neutral-300 hover:text-white transition-colors underline underline-offset-4 decoration-neutral-400 hover:decoration-white font-normal"
            >
              {t('Lihat di Maps', 'View on Maps')} <ExternalLink size={11} strokeWidth={2} />
            </a>
          </div>

          {/* ── DESKTOP ONLY: original 3-col layout (unchanged) ── */}
          <div className="hidden lg:flex lg:w-[26%] flex-col">
            <Image src="/logo.png" alt="Holicindo Logo" width={120} height={35} className="object-contain brightness-0 invert mb-4" />
            <p className="text-sm leading-relaxed text-neutral-200 font-normal">
              {t(
                'Spesialis showcase kue, chiller komersial, dan refrigerator industri untuk HORECA Indonesia.',
                'Specialist in cake showcases, commercial chillers, and industrial refrigerators for Indonesian HORECA.'
              )}
            </p>
          </div>
          <div className="hidden lg:block lg:w-[40%] lg:ml-12 pt-0">
            <p className="text-[10px] text-white uppercase tracking-[0.2em] mb-3 font-bold flex items-center gap-2">
              <span className="gold-line"></span> Jakarta
            </p>
            <p className="text-sm text-neutral-200 leading-relaxed font-normal mb-2">
              Green Sedayu Bizpark Blok GSB No. 016, Cakung Tim., Jakarta Timur 13910
            </p>
            <a
              href="https://maps.app.goo.gl/bYT5nUqigmC3iS3SA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-200 hover:text-white transition-colors underline underline-offset-4 decoration-neutral-300 hover:decoration-white font-normal"
            >
              {t('Lihat di Maps', 'View on Maps')} <ExternalLink size={12} strokeWidth={2} />
            </a>
          </div>
          <div className="hidden lg:flex lg:w-[22%] lg:ml-auto flex-col">
            <p className="text-[10px] text-white uppercase tracking-[0.2em] mb-3 font-bold flex items-center gap-2">
              <span className="gold-line"></span> {t('Temui Kami:', 'Find Us:')}
            </p>
            <div className="flex gap-3 pt-1">
              {socialLinks.map(s => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-11 h-11 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 rounded-full shadow-sm border ${s.bg} ${s.border} ${s.hover}`}
                    title={s.name}
                  >
                    <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gold-subtle relative z-10 bg-[#080301]">
        <div className="container-wide py-2.5 sm:py-3.5">
          <div className="flex flex-row items-center justify-between gap-2 overflow-hidden">
            <p className="text-[7px] sm:text-[10px] font-semibold uppercase tracking-wide sm:tracking-widest text-neutral-300 whitespace-nowrap">
              © {new Date().getFullYear()} Holicindo. All rights reserved.
            </p>
            <p className="text-[7px] sm:text-[10px] font-semibold uppercase tracking-wide sm:tracking-widest text-neutral-300 text-right whitespace-nowrap truncate">
              {t('Food Machinery, Refrigerator & Showcase', 'Food Machinery, Refrigerator & Showcase')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
