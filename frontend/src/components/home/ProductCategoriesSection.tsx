'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductCategory } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

interface ProductCategoriesSectionProps {
  categories: ProductCategory[];
  customData?: {
    title?: string;
    titleId?: string;
    titleEn?: string;
    subtitle?: string;
    subtitleId?: string;
    subtitleEn?: string;
    cards?: Array<{ nameId?: string; nameEn?: string; name?: string; slug: string; descriptionId?: string; descriptionEn?: string; description?: string; image: string }>;
  };
}

export function ProductCategoriesSection({ categories, customData }: ProductCategoriesSectionProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fallback = [
    {
      id: 1,
      slug: 'machinery',
      name: 'Machinery',
      imageUrl: '/machinery.png',
      description: t('Mesin produksi makanan & minuman industri', 'Industrial food & beverage production machines'),
    },
    {
      id: 2,
      slug: 'refrigerator',
      name: 'Refrigerator',
      imageUrl: '/refrigerator.png',
      description: t('Pendingin komersial & blast freezer', 'Commercial refrigeration & blast freezers'),
    },
    {
      id: 3,
      slug: 'showcase',
      name: 'Showcase',
      imageUrl: '/showcase.png',
      description: t('Display & showcase produk makanan', 'Food product display & showcase'),
    },
  ];

  // Use customData from admin if available, otherwise use fallback logic
  let display: any[] = [];

  if (customData?.cards && customData.cards.length > 0) {
    // Use admin custom data
    display = customData.cards.map(card => ({
      slug: card.slug,
      name: t(card.nameId || card.name || '', card.nameEn || card.name || ''),
      imageUrl: card.image,
      description: t(card.descriptionId || card.description || '', card.descriptionEn || card.description || ''),
    }));
  } else {
    // Fallback to original logic
    const displayCats = ['showcase', 'refrigerator', 'machinery'].map(slug => {
      const found = categories.find(c => c.slug === slug);
      const fall = fallback.find(f => f.slug === slug);
      return found ? { ...found, imageUrl: fall?.imageUrl || null, description: fall?.description || '' } : fall;
    }).filter(Boolean);

    display = displayCats.length === 3 ? displayCats : (categories.filter(c => !c.parentId).slice(0, 3));
  }

  const sectionTitle = t(
    customData?.titleId || customData?.title || 'Display & Pendingin untuk Bisnis Anda',
    customData?.titleEn || 'Display & Cooling for Your Business'
  );
  const sectionSubtitle = t(
    customData?.subtitleId || customData?.subtitle || 'Jika Anda sedang mencari unit showcase untuk kebutuhan restoran, toko roti, hotel, atau pabrik makanan yang memerlukan spesifikasi khusus (bukan ukuran standar rumah tangga), produk dari PT Holicindo bisa menjadi salah satu opsi yang tepat.',
    customData?.subtitleEn || 'If you are looking for showcase units for restaurant, bakery, hotel, or food factory needs that require special specifications (not standard household sizes), PT Holicindo products could be the right choice.'
  );

  useEffect(() => {
    if (isPaused || display.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % display.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, display.length]);

  return (
    <section className="relative py-8 sm:py-12 bg-white overflow-x-hidden">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 sm:gap-6 mb-5 sm:mb-10 pb-2 sm:pb-4">
          <div>
            <p className="text-[#C9A84C] font-black text-xs sm:text-sm uppercase tracking-[0.25em] mb-1.5 sm:mb-4">{t('Kategori Produk', 'Product Categories')}</p>
            <h2 className="text-xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black">{sectionTitle}</h2>
            <p className="text-xs sm:text-base text-neutral-600 font-light mt-2 sm:mt-4 max-w-2xl leading-relaxed">
              {sectionSubtitle}
            </p>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-[#C9A84C] hover:text-black font-bold uppercase tracking-widest hover:gap-4 transition-all self-start md:self-auto pt-1">
            {t('Lihat Semua', 'View All')} <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
        {/* ── Compact 3D Orbital Showcase Stage (No Heavy Box BG) ── */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative py-4 sm:py-6"
        >
          {/* Subtle Orbital Ring */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[420px] sm:w-[700px] h-[420px] sm:h-[700px] rounded-full border border-[#C9A84C]/20" />

          {display.length > 0 && (() => {
            const safeIdx = activeIndex % display.length;
            const active = display[safeIdx];
            const activeName = (active?.name || '').replace(/&amp;/g, '&');

            return (
              <div className="relative z-10 flex flex-col items-center">
                {/* Big Background Typography - Exact Canva Linear Gradient 180deg Above Unit Top */}
                <div className="pointer-events-none select-none text-center pt-6 sm:pt-16 -mb-1 sm:-mb-4 lg:-mb-6 relative z-0 w-full">
                  <span
                    className="inline-block whitespace-nowrap text-[clamp(1.05rem,4.6vw,4.75rem)] font-black uppercase tracking-tight bg-clip-text text-transparent leading-none scale-y-[1.85] origin-bottom"
                    style={{
                      backgroundImage: 'linear-gradient(180deg, #000000, #050200, #bfbcb9, #ffffff)',
                    }}
                  >
                    {activeName}
                  </span>
                </div>

                {/* 3D Center Stage - Compact on Mobile, Large on Desktop */}
                <div className="relative w-full max-w-6xl h-56 sm:h-[420px] lg:h-[480px] flex items-center justify-center [perspective:1100px] z-10">
                  {display.map((cat: any, idx: number) => {
                    let offset = idx - safeIdx;
                    if (offset > display.length / 2) offset -= display.length;
                    if (offset < -display.length / 2) offset += display.length;
                    const isCenter = offset === 0;
                    const isSide = Math.abs(offset) === 1;
                    const clampedOffset = isCenter ? 0 : offset > 0 ? 1 : -1;
                    const translateX = isSide ? offset * 82 : clampedOffset * 135;
                    const translateZ = isCenter ? 90 : isSide ? -110 : -220;
                    const rotateY = (isSide ? offset : clampedOffset) * -18;
                    const scale = isCenter ? 1.32 : isSide ? 0.78 : 0.52;
                    const opacity = isCenter ? 1 : isSide ? 0.7 : 0;

                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => isSide && setActiveIndex(idx)}
                        aria-label={cat.name}
                        className="absolute w-52 h-52 sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none will-change-transform"
                        style={{
                          transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                          opacity,
                          pointerEvents: isCenter || isSide ? 'auto' : 'none',
                          zIndex: isCenter ? 20 : isSide ? 10 : 1,
                        }}
                      >
                        {cat.imageUrl ? (
                          <Image
                            src={cat.imageUrl}
                            alt={cat.name}
                            fill
                            className={`object-contain transition-all duration-700 ${isCenter ? 'float-3d-stage' : ''
                              }`}
                            sizes="(max-width: 640px) 240px, 380px"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full rounded-2xl bg-neutral-100 border border-neutral-200" />
                        )}
                      </button>
                    );
                  })}

                  {/* Prev / Next Controls */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + display.length) % display.length)}
                    aria-label="Sebelumnya"
                    className="absolute left-0 sm:left-2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-neutral-300 text-neutral-800 hover:border-black hover:text-black shadow-md flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % display.length)}
                    aria-label="Berikutnya"
                    className="absolute right-0 sm:right-2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white border border-neutral-300 text-neutral-800 hover:border-black hover:text-black shadow-md flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Active Category Info & CTA */}
                <div className="text-center max-w-xl mx-auto mt-3 sm:mt-4">
                  <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900 tracking-tight mb-1">
                    {activeName}
                  </h3>
                  {active?.description && (
                    <p className="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed mb-4">
                      {active.description}
                    </p>
                  )}
                  <Link
                    href={`/products/category/${active?.slug}`}
                    className="btn-gold-shimmer inline-flex items-center gap-2 px-7 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    {t('Eksplorasi Unit', 'Explore Units')} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
