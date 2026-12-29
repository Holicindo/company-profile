'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Portfolio } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

export function ProjectsSection({ projects }: { projects: Portfolio[] }) {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const items = projects.slice(0, 6);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  return (
    <section className="py-8 sm:py-16 bg-white relative overflow-hidden border-b border-neutral-200">
      <div className="container-wide relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 sm:gap-6 mb-5 sm:mb-16">
          <div>
            <p className="text-[#C9A84C] font-black text-xs sm:text-sm uppercase tracking-[0.25em] mb-1.5 sm:mb-4">Portfolio</p>
            <h2 className="text-xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight mb-1.5 sm:mb-4">Project Experiences</h2>
            <p className="text-neutral-800 font-normal text-xs sm:text-lg">
              {t(
                'Jejak keberhasilan instalasi mesin kami yang telah dipercaya oleh ratusan pelaku industri F&B dan HORECA di Indonesia.',
                'The track record of our successful machine installations, trusted by hundreds of F&B and HORECA industry players in Indonesia.'
              )}
            </p>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#C9A84C] hover:text-black transition-colors self-start md:self-auto pt-1">
            {t('Lihat Semua', 'View All')} <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>

        {items.length ? (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="relative rounded-2xl sm:rounded-3xl bg-neutral-50 text-neutral-900 border border-neutral-200 px-3 pt-4 pb-12 sm:px-10 sm:pt-10 sm:pb-20 overflow-hidden"
          >
            <div className="relative h-56 sm:h-96 flex items-center justify-center [perspective:1100px]">
              {items.map((p, idx) => {
                let offset = idx - (activeIdx % items.length);
                if (offset > items.length / 2) offset -= items.length;
                if (offset < -items.length / 2) offset += items.length;

                const isCenter = offset === 0;
                const isSide = Math.abs(offset) === 1;
                const clamped = isCenter ? 0 : offset > 0 ? 1 : -1;
                const translateX = isSide ? offset * 76 : clamped * 120;
                const translateZ = isCenter ? 60 : isSide ? -120 : -220;
                const rotateY = (isSide ? offset : clamped) * -16;
                const scale = isCenter ? 1 : isSide ? 0.72 : 0.5;
                const opacity = isCenter ? 1 : isSide ? 0.6 : 0;

                return (
                  <div
                    key={p.id}
                    onClick={() => isSide && setActiveIdx(idx)}
                    className="absolute w-[62vw] max-w-[260px] sm:max-w-none sm:w-[380px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform cursor-pointer"
                    style={{
                      transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      pointerEvents: isCenter || isSide ? 'auto' : 'none',
                      zIndex: isCenter ? 20 : isSide ? 10 : 1,
                    }}
                  >
                    <div
                      className="bg-white border border-neutral-200 hover:border-[#C9A84C] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl"
                      style={{
                        WebkitBoxReflect:
                          'below 8px linear-gradient(transparent 58%, rgba(255,255,255,0.26))',
                      }}
                    >
                      <Link href={`/projects/${p.slug}`} className="relative block h-32 sm:h-56 overflow-hidden group">
                        {p.imageUrl ? (
                          <Image
                            src={p.imageUrl}
                            alt={p.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            sizes="(max-width: 640px) 62vw, 380px"
                            unoptimized
                          />
                        ) : (
                          <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center">
                            <Building2 size={24} className="text-neutral-400" />
                          </div>
                        )}
                      </Link>
                      <div className="px-3 py-2.5 sm:p-4 flex items-center justify-between gap-2 sm:gap-3 bg-white">
                        <h3 className="text-xs sm:text-base font-semibold text-neutral-900 truncate">{p.title}</h3>
                        <Link
                          href={`/projects/${p.slug}`}
                          className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#A67C1E] hover:text-black flex items-center gap-1 flex-shrink-0"
                        >
                          {t('Detail', 'Details')} <ArrowRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev - 1 + items.length) % items.length)}
                aria-label="Proyek Sebelumnya"
                className="absolute left-0.5 sm:left-3 z-30 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-neutral-300 text-neutral-800 hover:border-black hover:text-black shadow-md flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % items.length)}
                aria-label="Proyek Berikutnya"
                className="absolute right-0.5 sm:right-3 z-30 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-neutral-300 text-neutral-800 hover:border-black hover:text-black shadow-md flex items-center justify-center transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 sm:py-12">
            <Link href="/projects" className="btn-primary inline-flex items-center gap-2">{t('Lihat Semua Proyek', 'View All Projects')} <ArrowRight size={14} strokeWidth={2} /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
