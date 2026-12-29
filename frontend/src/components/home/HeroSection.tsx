'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface HeroSectionProps {
  initialData?: {
    badge?: string;
    title?: string;
    titleId?: string;
    titleEn?: string;
    description?: string;
    descriptionId?: string;
    descriptionEn?: string;
    image?: string;
    stats?: { products?: string; warranty?: string; support?: string };
    videoUrl?: string;
  };
}

export function HeroSection({ initialData }: HeroSectionProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<number>(0);
  const { t } = useLanguage();

  const hotspots = [
    {
      title: t('Kaca Anti-Embun', 'Anti-Fog Glass'),
      desc: t('Kaca tempered 2-lapis menjaga visibilitas produk tetap jernih.', 'Double-layer tempered glass keeps product visibility crystal clear.'),
      pos: 'top-[32%] left-[38%]',
    },
    {
      title: t('Pencahayaan LED', 'LED Lighting'),
      desc: t('LED 3000K–5000K menonjolkan warna asli kue & pastry.', '3000K–5000K LED highlights the natural colors of cakes & pastries.'),
      pos: 'top-[48%] right-[28%]',
    },
    {
      title: t('Kompresor Industrial', 'Industrial Compressor'),
      desc: t('Pendinginan stabil, hemat energi, dan siap operasional nonstop.', 'Stable cooling, energy-efficient, and built for continuous operation.'),
      pos: 'bottom-[24%] left-[48%]',
    },
  ];

  const title = t(
    initialData?.titleId || initialData?.title || 'Tingkatkan Daya Jual dengan Showcase & Chiller Premium.',
    initialData?.titleEn || initialData?.title || 'Boost Your Sales with Premium Showcase & Commercial Chiller.'
  );
  const description = t(
    initialData?.descriptionId || initialData?.description || 'Dari cake showcase berlampu LED hingga blast freezer industri — Holicindo menghadirkan solusi pendingin dan display spesifikasi HORECA dengan garansi resmi, siap kirim ke seluruh Indonesia.',
    initialData?.descriptionEn || initialData?.description || 'From LED-lit cake showcases to industrial blast freezers — Holicindo delivers HORECA-grade refrigeration and display solutions with official warranty, ready for nationwide delivery.'
  );

  const videoSrc = initialData?.videoUrl
    ? (initialData.videoUrl.includes('autoplay=1') ? initialData.videoUrl : `${initialData.videoUrl}${initialData.videoUrl.includes('?') ? '&' : '?'}autoplay=1`)
    : 'https://www.youtube.com/embed/SWEAJdRmvqk?autoplay=1';

  return (
    <>
      <section id="industrial-equipment" className="relative bg-white min-h-0 lg:min-h-[70vh] flex flex-col justify-center border-b border-neutral-200 overflow-hidden">

        {/* Absolute Right Side - Full-Bleed Installation Photo + Video Play Preview (Desktop) */}
        <div className="hidden lg:flex absolute top-0 right-0 bottom-0 w-full lg:w-[50%] bg-neutral-900 items-center justify-center overflow-hidden z-0 group">
          <img
            src="/images/about/hero-bg-02.jpg"
            alt="Holicindo Commercial Showcase Installation"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/40" />
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            aria-label={t('Tonton Video', 'Watch Video')}
            className="relative z-10 flex flex-col items-center gap-3 focus:outline-none group/play"
          >
            <span className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md border border-[#F5D778]/70 flex items-center justify-center text-[#F5D778] shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover/play:scale-110 group-hover/play:bg-[#F5D778] group-hover/play:text-black">
              <Play size={30} className="fill-current ml-1" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white drop-shadow">
              {t('Putar Video Profil', 'Play Profile Video')}
            </span>
          </button>
        </div>

        {/* Content Container */}
        <div className="container-wide relative z-20 w-full">
          <div className="w-full lg:w-1/2 flex flex-col justify-center py-6 sm:py-12 lg:py-16 bg-white lg:bg-transparent p-0 lg:pr-8">
            <span className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#C9A84C] mb-2 sm:mb-4 flex items-center gap-2 sm:gap-3">
              <span className="w-6 sm:w-8 h-[2px] bg-[#C9A84C]"></span> {t('SHOWCASE & PENDINGIN KOMERSIAL', 'COMMERCIAL SHOWCASE & REFRIGERATION')}
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-black leading-[1.25] sm:leading-[1.2] mb-3 sm:mb-6 tracking-tight max-w-md">
              {title}
            </h2>
            <p className="text-xs sm:text-base text-neutral-600 font-normal leading-relaxed mb-5 sm:mb-12 max-w-md">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={() => setIsVideoOpen(true)}
                className="flex items-center justify-center gap-2.5 sm:gap-3 bg-[#2C1810] text-white border border-[#2C1810] px-6 sm:px-8 py-3.5 sm:py-5 text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-all w-full sm:w-auto shadow-md group">
                <Play size={14} className="fill-white group-hover:scale-110 transition-transform" />
                {t('Tonton Video', 'Watch Video')}
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-lg">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-none border border-neutral-800 overflow-hidden shadow-2xl">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white hover:bg-neutral-200 rounded-none flex items-center justify-center text-black transition-colors"
            >
              <X size={20} />
            </button>
            <iframe
              src={videoSrc}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </>
  );
}



