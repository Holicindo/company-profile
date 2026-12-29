'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface CustomDesignSectionProps {
  initialData?: {
    eyebrowId?: string;
    eyebrowEn?: string;
    titleId?: string;
    titleEn?: string;
    subtitleId?: string;
    subtitleEn?: string;
    image?: string;
    marqueeText?: string;
    ctaLink?: string;
    waLink?: string;
  };
}

export function CustomDesignSection({ initialData }: CustomDesignSectionProps) {
  const { t } = useLanguage();
  const marqueeItems = (initialData?.marqueeText || '100% CUSTOM, 3D DRAWING, SUS304 PREMIUM')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  const repeatedItems = [...marqueeItems, ...marqueeItems];

  return (
    <section className="py-8 sm:py-16 bg-gradient-to-b from-white via-[#F3F2EE] to-white relative overflow-hidden">
      <div className="container-wide relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow Text - Larger Bold Gold */}
        <p
          className="text-xs sm:text-base lg:text-lg font-black uppercase tracking-[0.25em] text-[#C9A84C] mb-2 sm:mb-4"
          dangerouslySetInnerHTML={{
            __html: t(initialData?.eyebrowId || 'CUSTOM DESIGN UNIT', initialData?.eyebrowEn || 'CUSTOM DESIGN UNIT'),
          }}
        />

        {/* Split-Tone Editorial Headline */}
        <h2 className="max-w-4xl text-lg sm:text-4xl lg:text-[44px] font-medium leading-[1.28] tracking-tight text-neutral-900 mb-4 sm:mb-10">
          <span
            dangerouslySetInnerHTML={{
              __html: t(initialData?.titleId || 'Desain & dimensi custom untuk', initialData?.titleEn || 'Custom design & dimensions for').trim(),
            }}
          />
          <span
            className="block text-neutral-400"
            dangerouslySetInnerHTML={{
              __html: t(
                initialData?.subtitleId || 'showcase, chiller, dan bar system yang presisi sesuai outlet Anda.',
                initialData?.subtitleEn || 'showcases, chillers, and bar systems tailored precisely to your outlet.'
              ).trim(),
            }}
          />
        </h2>
      </div>

      {/* Full-Width Marquee Behind Center Floating Visual */}
      <div className="relative w-full flex items-center justify-center py-4 sm:py-6">
        {/* Smooth Infinite Running Background Typography (No Pause / No Jump) */}
        <div className="pointer-events-none select-none absolute inset-x-0 overflow-hidden flex opacity-90">
          <div
            className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10 text-base sm:text-5xl font-black uppercase tracking-tight will-change-transform"
            style={{ animation: 'marquee-left 28s linear infinite' }}
          >
            {repeatedItems.map((item, idx) => {
              const parts = item.split(' ');
              const first = parts[0];
              const rest = parts.slice(1).join(' ');
              return (
                <span key={`a-${idx}`} className="text-black">
                  {first}{rest && <> <span className="text-neutral-300">{rest}</span></>}
                </span>
              );
            })}
          </div>
          <div
            className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10 text-base sm:text-5xl font-black uppercase tracking-tight will-change-transform"
            style={{ animation: 'marquee-left 28s linear infinite' }}
            aria-hidden="true"
          >
            {repeatedItems.map((item, idx) => {
              const parts = item.split(' ');
              const first = parts[0];
              const rest = parts.slice(1).join(' ');
              return (
                <span key={`b-${idx}`} className="text-black">
                  {first}{rest && <> <span className="text-neutral-300">{rest}</span></>}
                </span>
              );
            })}
          </div>
        </div>

        {/* Center Floating Showcase Card (Fits Uploaded Image Without Cropping) */}
        <div className="relative z-10 w-[68vw] max-w-[480px] flex items-center justify-center float-3d-stage">
          <img
            src={initialData?.image || '/images/about/hero-bg-02.jpg'}
            alt="Custom Design Unit Holicindo"
            className="w-auto h-auto max-w-full max-h-[190px] sm:max-h-[360px] object-contain rounded-[20px] sm:rounded-[32px]"
          />
        </div>
      </div>

      {/* Pill CTAs - Side by side on mobile */}
      <div className="container-wide relative z-10 flex flex-row items-center justify-center gap-2.5 sm:gap-3 mt-4 sm:mt-10">
        <Link
          href={initialData?.ctaLink || '/custom-design'}
          className="btn-gold-shimmer inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-8 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest rounded-full hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
        >
          {t('Pelajari Custom', 'Learn More')} <ArrowRight size={13} />
        </Link>
        <a
          href={initialData?.waLink || 'https://wa.me/6281111825718?text=Halo%20Holicindo%2C%20saya%20ingin%20konsultasi%20Custom%20Design%20Unit.'}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#2C1810] text-white px-4 sm:px-8 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest rounded-full hover:bg-black hover:scale-105 active:scale-95 transition-all shadow-md whitespace-nowrap"
        >
          {t('Konsultasi Gratis', 'Consult Now')}
        </a>
      </div>
    </section>
  );
}
