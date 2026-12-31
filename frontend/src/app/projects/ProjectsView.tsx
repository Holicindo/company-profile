'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function ProjectsView({ data }: { data: any; page: number }) {
  const { t } = useLanguage();
  const items: any[] = data?.items || [];
  const [activeIdx, setActiveIdx] = useState(0);

  const safeIdx = items.length ? activeIdx % items.length : 0;

  // Auto-advance always keeps running smoothly (even after clicking)
  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [items.length, activeIdx]);

  const handlePrev = () => {
    if (!items.length) return;
    setActiveIdx((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (!items.length) return;
    setActiveIdx((prev) => (prev + 1) % items.length);
  };

  return (
    <div
      className="relative text-neutral-900 overflow-hidden flex flex-col justify-start pt-4 pb-6 sm:pt-5 sm:pb-6"
      style={{
        background: 'linear-gradient(180deg, #ECE0CE 0%, #F6F0E6 22%, #FAF9F6 52%)',
      }}
    >
      <div className="relative w-full">
        {/* ── TOP EDITORIAL HEADING ── */}
        <div className="container-wide text-center mb-7 sm:mb-9">
          <p className="text-[#C9A84C] text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] mb-1">
            {t('PROJECT EXPERIENCES', 'PROJECT EXPERIENCES')}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight leading-[1.08] text-[#1D1008]">
            {t('Portofolio Instalasi Mesin', 'Machine Installation')}
            <br />
            {t('Holicindo.', 'Portfolio.')}
          </h1>
        </div>

        {/* ── 3D CONCAVE CURVED CORRIDOR GALLERY ── */}
        {items.length > 0 ? (
          <div className="relative w-full">
            <div
              className="relative w-full h-[230px] sm:h-[320px] lg:h-[330px] pb-10 sm:pb-14 flex items-center justify-center overflow-x-clip overflow-y-visible"
              style={{ perspective: '1200px' }}
            >
              {/* Left & Right Arrow Buttons centered vertically on the gallery */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t('Sebelumnya', 'Previous')}
                    className="absolute left-2 sm:left-5 top-[42%] -translate-y-1/2 z-[70] w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/85 hover:bg-[#1D1008] backdrop-blur-md border border-[#C9A84C]/70 hover:border-[#1D1008] text-[#1D1008] hover:text-[#F5D778] flex items-center justify-center shadow-lg transition-colors"
                  >
                    <ArrowLeft size={16} strokeWidth={2.2} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t('Berikutnya', 'Next')}
                    className="absolute right-2 sm:right-5 top-[42%] -translate-y-1/2 z-[70] w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/85 hover:bg-[#1D1008] backdrop-blur-md border border-[#C9A84C]/70 hover:border-[#1D1008] text-[#1D1008] hover:text-[#F5D778] hover:border-[#1D1008] flex items-center justify-center shadow-lg transition-colors"
                  >
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </button>
                </>
              )}

              {items.map((p, idx) => {
                const total = items.length;
                let offset = idx - safeIdx;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const abs = Math.abs(offset);
                const isHidden = abs > 4;
                const isCenter = offset === 0;
                const clamped = Math.max(-5, Math.min(5, offset));

                // Tight edge-to-edge concave corridor (fills left & right completely)
                const translateX =
                  clamped === 0
                    ? 0
                    : Math.sign(clamped) *
                      (abs === 1
                        ? 88
                        : abs === 2
                        ? 158
                        : abs === 3
                        ? 222
                        : abs === 4
                        ? 282
                        : 342);
                const translateZ = isCenter
                  ? 150
                  : abs === 1
                  ? -40
                  : abs === 2
                  ? 10
                  : abs === 3
                  ? 70
                  : 125;
                const rotateY = clamped * -19;
                const scale = isCenter
                  ? 1.4
                  : abs === 1
                  ? 0.84
                  : abs === 2
                  ? 0.94
                  : abs === 3
                  ? 1.08
                  : 1.2;
                const opacity = isHidden
                  ? 0
                  : isCenter
                  ? 1
                  : abs === 1
                  ? 0.92
                  : abs === 2
                  ? 0.86
                  : abs === 3
                  ? 0.8
                  : 0.72;
                const zIndex = isHidden ? 0 : isCenter ? 60 : 50 - abs * 5;

                const cardClassName = `absolute w-[38vw] max-w-[145px] sm:max-w-none sm:w-[205px] lg:w-[215px] aspect-[5/4] rounded-[18px] sm:rounded-[26px] overflow-hidden border bg-black shadow-none focus:outline-none block ${
                  isCenter
                    ? 'border-2 border-[#C9A84C] cursor-pointer'
                    : 'border-black/40 cursor-pointer'
                }`;

                const cardStyle: React.CSSProperties = {
                  transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  pointerEvents: isHidden ? 'none' : 'auto',
                  willChange: 'transform, opacity',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  WebkitBoxReflect:
                    'below 8px linear-gradient(transparent 58%, rgba(255,255,255,0.28))',
                  transition: isHidden
                    ? 'none'
                    : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms cubic-bezier(0.22, 1, 0.36, 1)',
                };

                const cardInner = (
                  <>
                    {p.imageUrl ? (
                      <Image
                        src={p.imageUrl}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 60vw, 360px"
                        unoptimized
                        loading="eager"
                        priority={abs <= 1}
                      />
                    ) : (
                      <div className="w-full h-full bg-[#2C1810] flex items-center justify-center">
                        <Building2 size={40} className="text-white/25" />
                      </div>
                    )}
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isCenter
                          ? 'bg-gradient-to-t from-black/80 via-black/15 to-transparent'
                          : 'bg-black/20'
                      }`}
                    />
                    {isCenter && (
                      <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3.5 sm:left-4 sm:right-4 text-left">
                        <p className="text-white text-xs sm:text-base font-bold truncate leading-snug drop-shadow-sm">
                          {p.title}
                        </p>
                        <p className="text-[#F5D778] text-[9px] sm:text-[10px] font-bold tracking-wider uppercase mt-0.5 flex items-center gap-1 drop-shadow">
                          {t('Lihat Detail', 'View Details')}
                          <ArrowRight size={10} className="opacity-90" />
                        </p>
                      </div>
                    )}
                  </>
                );

                // Always render <Link> so React never unmounts/remounts nodes during transitions
                return (
                  <Link
                    key={p.id}
                    href={`/projects/${p.slug}`}
                    onClick={(e) => {
                      if (!isCenter) {
                        e.preventDefault();
                        if (!isHidden) {
                          const step = offset > 0 ? 1 : -1;
                          setActiveIdx((prev) => (prev + step + total) % total);
                        }
                      }
                    }}
                    aria-label={p.title}
                    className={cardClassName}
                    style={cardStyle}
                  >
                    {cardInner}
                  </Link>
                );
              })}
            </div>

            {/* ── BOTTOM SUBTITLE + E-KATALOG LINK ── */}
            <div className="container-wide text-center mt-2 sm:mt-4 max-w-xl mx-auto px-4">
              <p className="text-neutral-700 text-[10px] sm:text-xs leading-relaxed mb-2.5 sm:mb-3 max-w-[260px] sm:max-w-lg mx-auto">
                {t(
                  'Jejak keberhasilan instalasi mesin kami yang telah dipercaya oleh ratusan pelaku industri F&B dan HORECA di Indonesia.',
                  'The track record of our successful machine installations, trusted by hundreds of F&B and HORECA industry players in Indonesia.'
                )}
              </p>

              {/* Compact Inline E-Katalog PDF Link with Animated Moving Gold Border */}
              <div className="mt-2.5 sm:mt-3 flex justify-center">
                <a
                  href="/catalogue-showcase-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('Unduh E-Katalog PDF 2026', 'Download 2026 E-Catalog PDF')}
                  className="group relative inline-flex rounded-full p-[2px] overflow-hidden shadow-sm transition-transform hover:scale-105 active:scale-95"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[120%] animate-[spin_7s_linear_infinite]"
                    style={{
                      background:
                        'conic-gradient(from 0deg, #C9A84C 0%, #F5D778 25%, #C9A84C 50%, #F5D778 75%, #C9A84C 100%)',
                    }}
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white group-hover:bg-[#2C1810] text-[#2C1810] group-hover:text-[#F5D778] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-colors">
                    <FileText size={12} />
                    {t('E-Katalog 2026 (PDF)', '2026 E-Catalog (PDF)')}
                    <ExternalLink size={10} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="container-wide">
            <div className="text-center py-24 bg-white border border-neutral-200 rounded-3xl">
              <Building2 size={40} className="text-neutral-400 mx-auto mb-4" />
              <p className="text-neutral-600 font-medium text-lg">
                {t('Belum ada portofolio proyek yang ditampilkan.', 'No project portfolio displayed yet.')}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
