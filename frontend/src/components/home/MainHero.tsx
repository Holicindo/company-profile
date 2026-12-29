'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Play, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface MainHeroProps {
  initialData?: {
    subtitle?: string;
    subtitleId?: string;
    subtitleEn?: string;
    title?: { line1?: string; line2?: string; line1Id?: string; line1En?: string; line2Id?: string; line2En?: string };
    slides?: string[];
  };
  heroData?: {
    title?: string;
    titleId?: string;
    titleEn?: string;
    description?: string;
    descriptionId?: string;
    descriptionEn?: string;
    videoUrl?: string;
  };
}

const DEFAULT_HERO_SLIDES = [
  '/images/about/hero-bg-02.jpg',
  '/images/experiences/hero_experiences_(4).png',
  '/images/experiences/hero_experiences_(1).png',
  '/images/experiences/hero_experiences _(7).png',
];

export function MainHero({ initialData, heroData }: MainHeroProps) {
  const { t } = useLanguage();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const videoSrc = heroData?.videoUrl
    ? (heroData.videoUrl.includes('autoplay=1') ? heroData.videoUrl : `${heroData.videoUrl}${heroData.videoUrl.includes('?') ? '&' : '?'}autoplay=1`)
    : 'https://www.youtube.com/embed/SWEAJdRmvqk?autoplay=1';

  const heroSlides = (initialData?.slides && initialData.slides.length > 0)
    ? initialData.slides
    : DEFAULT_HERO_SLIDES;

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (currentSlide >= heroSlides.length) {
      setCurrentSlide(0);
    }
  }, [heroSlides.length, currentSlide]);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <>
      <section className="relative min-h-[420px] sm:min-h-[680px] lg:min-h-[820px] py-12 sm:py-24 lg:py-32 flex flex-col justify-center overflow-hidden bg-black">

      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-[2000ms] ease-out ${index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
          >
            <Image
              src={slide}
              alt={`Holicindo Showcase ${index + 1}`}
              fill
              className="object-cover object-center"
              priority={index === 0}
              quality={100}
              sizes="100vw"
              unoptimized
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30 md:to-transparent"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="container-wide relative z-10 w-full text-white flex flex-col items-center text-center px-4">
        <div className="max-w-4xl -mt-2 sm:-mt-6 md:-mt-10">
          <span className="inline-block px-3 py-0.5 sm:px-3.5 sm:py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5 sm:mb-6 rounded-full">
            {t('Est. 2001', 'Est. 2001')}
          </span>
          <h1 className="text-lg sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.28] sm:leading-[1.4] tracking-tight mb-3 sm:mb-8 drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 via-neutral-400 to-white animate-shimmer-text">
            {t(initialData?.title?.line1Id || initialData?.title?.line1 || 'Spesialis Showcase & Pendingin', initialData?.title?.line1En || initialData?.title?.line1 || 'Specialist in Commercial Showcase')} <br className="hidden sm:inline" />
            {t(initialData?.title?.line2Id || initialData?.title?.line2 || 'Komersial Terpercaya Indonesia.', initialData?.title?.line2En || initialData?.title?.line2 || '& Refrigeration Solutions.')}
          </h1>

          <p className="text-[10px] sm:text-sm font-black uppercase tracking-[0.2em] text-[#F5D778] mb-1.5 sm:mb-3">
            {t('SHOWCASE & PENDINGIN KOMERSIAL', 'COMMERCIAL SHOWCASE & REFRIGERATION')}
          </p>
          <p className="text-[11px] sm:text-base lg:text-lg text-neutral-200 font-light leading-relaxed max-w-xs sm:max-w-2xl mx-auto mb-4 sm:mb-8">
            {t(
              heroData?.descriptionId || heroData?.description || 'Display showcase custom, kulkas komersial, mesin es, dan sistem bar — dirancang khusus untuk operasional komersial Anda.',
              heroData?.descriptionEn || heroData?.description || 'Custom display showcases, commercial chillers, ice machines, and bar systems — engineered for your commercial operations.'
            )}
          </p>

          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-9 py-2.5 sm:py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/35 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 active:scale-95 shadow-lg"
          >
            <Play size={15} className="fill-current" />
            {t('Tonton Video', 'Watch Video')}
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 sm:bottom-10 left-0 right-0 z-10 flex justify-center gap-1.5 sm:gap-3">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 sm:w-10 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>

      {/* Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsVideoOpen(false)}
        >
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors"
              aria-label="Close video"
            >
              <X size={18} />
            </button>
            <iframe
              src={videoSrc}
              title="Holicindo Profile Video"
              className="w-full h-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
