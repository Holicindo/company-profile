'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  Building2,
  ExternalLink,
  FileText,
  ArrowRight,
} from 'lucide-react';
import type { Portfolio } from '@/types';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectGalleryProps {
  projects: Portfolio[];
}

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [deckIndex, setDeckIndex] = useState(0);
  const { t } = useLanguage();

  const nextDeck = () => setDeckIndex((prev) => (prev + 1) % projects.length);
  const prevDeck = () => setDeckIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <div className="space-y-12 sm:space-y-20">

      {/* ── 1. GALLERY GRID ── */}
      <div>
        <div className="mb-6 sm:mb-10 pb-4 sm:pb-5 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
          <div>
            <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 mb-1 sm:mb-2">
              {t('Portofolio Lengkap', 'Full Portfolio')}
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2C1810] tracking-tight">
              {t('Galeri Instalasi', 'Installation Gallery')}
            </h2>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-md leading-relaxed">
            {t('Album foto hasil instalasi Holicindo di seluruh Indonesia.', 'Photo albums of Holicindo installation projects across Indonesia.')}
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="relative py-6 sm:py-10 overflow-hidden">
            {/* 3D Curved Pill Deck Stage */}
            <div
              className="relative h-[280px] sm:h-[380px] md:h-[420px] flex items-center justify-center"
              style={{ perspective: '1400px' }}
            >
              {projects.map((p, idx) => {
                const total = projects.length;
                let offset = idx - deckIndex;
                // Wrap around for smooth circular feel
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const abs = Math.abs(offset);
                const isHidden = abs > 2;
                const isCenter = offset === 0;
                const clampedOffset = Math.max(-3, Math.min(3, offset));
                const translateX = clampedOffset * 58; // percentage spacing
                const rotateY = clampedOffset * -22;
                const scale = isCenter ? 1 : abs === 1 ? 0.82 : abs === 2 ? 0.66 : 0.54;
                const opacity = isCenter ? 1 : abs === 1 ? 0.78 : abs === 2 ? 0.35 : 0;
                const zIndex = isHidden ? 0 : 30 - abs * 10;

                return (
                  <div
                    key={p.id}
                    onClick={() => {
                      if (!isCenter && !isHidden) setDeckIndex(idx);
                    }}
                    className={`absolute w-[78%] sm:w-[58%] md:w-[50%] max-w-[580px] aspect-[16/10] rounded-[36px] overflow-hidden border ${isCenter
                        ? 'border-[#C9A84C] shadow-[0_28px_60px_-18px_rgba(44,24,16,0.48)]'
                        : 'border-white/40 shadow-[0_18px_36px_-18px_rgba(44,24,16,0.3)] cursor-pointer'
                      }`}
                    style={{
                      transform: `translate3d(${translateX}%, 0, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                      opacity,
                      zIndex,
                      pointerEvents: isHidden ? 'none' : 'auto',
                      willChange: 'transform, opacity',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {p.imageUrl ? (
                      <Image
                        src={p.imageUrl}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 80vw, 50vw"
                        unoptimized
                        priority={abs <= 1}
                        loading="eager"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-[#2C1810] flex items-center justify-center">
                        <Building2 size={44} className="text-white/20" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 rounded-[36px] ring-1 ring-inset ring-white/20 pointer-events-none" />

                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        {p.clientName && (
                          <p className="text-[9px] sm:text-[11px] font-bold text-[#E6C973] uppercase tracking-[0.2em] mb-0.5 sm:mb-1 truncate">
                            {p.clientName}
                          </p>
                        )}
                        <h3 className="font-bold text-sm sm:text-xl text-white leading-snug line-clamp-2 drop-shadow-sm">
                          {p.title}
                        </h3>
                      </div>

                      {isCenter && (
                        <Link
                          href={`/projects/${p.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#C9A84C] hover:bg-[#E0BE63] text-[#2C1810] text-[10px] sm:text-[11px] font-bold uppercase tracking-widest transition-colors shadow-lg"
                        >
                          {t('Detail', 'Details')}
                          <ArrowRight size={12} />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Deck Controls */}
            {projects.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={prevDeck}
                  aria-label="Sebelumnya"
                  className="w-10 h-10 rounded-full bg-white border border-neutral-200 hover:border-[#C9A84C] text-[#2C1810] flex items-center justify-center shadow-sm transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex items-center gap-1.5 max-w-[180px] overflow-hidden">
                  {projects.slice(0, 12).map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setDeckIndex(i)}
                      aria-label={`Proyek ${i + 1}`}
                      className="h-1.5 rounded-full transition-all duration-300"
                      style={{
                        width: i === deckIndex ? '20px' : '6px',
                        backgroundColor: i === deckIndex ? '#C9A84C' : '#D4D4D4',
                      }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextDeck}
                  aria-label="Selanjutnya"
                  className="w-10 h-10 rounded-full bg-white border border-neutral-200 hover:border-[#C9A84C] text-[#2C1810] flex items-center justify-center shadow-sm transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-20 bg-neutral-50 border border-neutral-200">
            <Building2 size={36} className="text-neutral-300 mx-auto mb-3" />
            <p className="text-neutral-500 font-light text-base">
              {t('Belum ada proyek yang dapat ditampilkan.', 'No projects available to display.')}
            </p>
          </div>
        )}
      </div>

      {/* ── 3. FLOATING E-KATALOG PDF CTA ── */}
      <a
        href="/catalogue-showcase-2026.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Unduh E-Katalog PDF 2026', 'Download 2026 E-Catalog PDF')}
        className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#2C1810] hover:bg-[#3a2016] text-white border border-[#C9A84C]/70 hover:border-[#C9A84C] shadow-[0_12px_30px_-8px_rgba(44,24,16,0.55)] hover:shadow-[0_16px_38px_-8px_rgba(201,168,76,0.45)] transition-all duration-300 hover:-translate-y-1"
      >
        <span className="w-8 h-8 rounded-full bg-[#C9A84C] text-[#2C1810] flex items-center justify-center flex-shrink-0 shadow-inner">
          <FileText size={16} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#E6C973]">
            {t('E-Katalog 2026', '2026 E-Catalog')}
          </span>
          <span className="text-[11px] font-bold flex items-center gap-1">
            {t('Unduh PDF', 'Open PDF')} <ExternalLink size={10} />
          </span>
        </span>
      </a>

    </div>
  );
}
