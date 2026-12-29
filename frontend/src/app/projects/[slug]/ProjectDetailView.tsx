'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import { sanitizeProjectDescription, extractProjectDetails } from '@/lib/content-parser';
import { useLanguage } from '@/context/LanguageContext';

const IndonesiaCoverageMap = dynamic(
  () => import('@/components/projects/IndonesiaCoverageMap'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[300px] sm:h-[380px] rounded-2xl bg-[#FAF9F6] border border-neutral-200/80 animate-pulse flex items-center justify-center text-xs text-neutral-400">
        Memuat peta...
      </div>
    ),
  }
);

interface ProjectDetailViewProps {
  project: any;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const { t } = useLanguage();
  const gallery: string[] = Array.isArray(project?.galleryUrls) && project.galleryUrls.length
    ? project.galleryUrls.filter(Boolean)
    : project?.imageUrl
    ? [project.imageUrl]
    : [];

  const [activeIdx, setActiveIdx] = useState(0);
  const currentHero = gallery[activeIdx] || project?.imageUrl || null;

  // Extract structured fields (Industri/Bisnis, Kebutuhan, Solusi Holic) from description
  const { cleanText, extracted } = extractProjectDetails(project?.description || '');
  const displayDescription =
    cleanText || sanitizeProjectDescription(project?.description, project?.title, project?.clientName);

  const handlePrev = () => {
    if (!gallery.length) return;
    setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    if (!gallery.length) return;
    setActiveIdx((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="container-wide py-8 sm:py-12">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2C1810]/70 hover:text-[#C9A84C] mb-6 sm:mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          {t('Kembali ke Semua Proyek', 'Back to All Projects')}
        </Link>

        {/* Main 2-Column Layout: Left Solution Sidebar + Right Detail Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: Solution Sidebar (text-only) */}
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#2C1810] text-white overflow-hidden shadow-lg border border-[#3d251a]">
              {/* Top Section */}
              <div className="p-6 sm:p-7 border-b border-white/10">
                <p className="text-[#C9A84C] text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-2">
                  {t('SOLUTION', 'SOLUTION')}
                </p>
                <h1 className="text-xl sm:text-2xl font-bold leading-snug text-white mb-5">
                  {project?.title}
                </h1>

                <div className="space-y-4 text-xs sm:text-sm">
                  {project?.clientName && (
                    <div>
                      <p className="text-[#C9A84C] font-bold uppercase tracking-wider text-[10px] mb-0.5">
                        {t('KLIEN', 'CLIENT')}
                      </p>
                      <p className="text-white/85">{project.clientName}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-[#C9A84C] font-bold uppercase tracking-wider text-[10px] mb-0.5">
                      {t('INDUSTRY', 'INDUSTRY')}
                    </p>
                    <p className="text-white/85">
                      {extracted?.industry || project?.category || t('Coffee Chain / Bakery Chain', 'Coffee Chain / Bakery Chain')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#C9A84C] font-bold uppercase tracking-wider text-[10px] mb-0.5">
                      {t('COVERAGE', 'COVERAGE')}
                    </p>
                    <p className="text-white/85">
                      {project?.location || t('Nationwide, Indonesia', 'Nationwide, Indonesia')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#C9A84C] font-bold uppercase tracking-wider text-[10px] mb-0.5">
                      {t('SCOPE OF WORK', 'SCOPE OF WORK')}
                    </p>
                    <p className="text-white/85 leading-relaxed">
                      {extracted?.solution ||
                        t(
                          'Design Standardization, Manufacturing, Delivery & Installation',
                          'Design Standardization, Manufacturing, Delivery & Installation'
                        )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="p-6 sm:p-7 space-y-3 text-xs sm:text-sm text-white/80">
                <p className="text-[#C9A84C] font-bold uppercase tracking-wider text-[10px] mb-2">
                  {t('KEUNGGULAN SOLUSI', 'SOLUTION HIGHLIGHTS')}
                </p>
                <p className="leading-relaxed">
                  {extracted?.requirement ||
                    t(
                      'Desain modular yang konsisten untuk memudahkan replikasi di berbagai cabang.',
                      'Consistent modular design engineered for easy replication across branches.'
                    )}
                </p>
                <p className="leading-relaxed">
                  {t(
                    'Instalasi rapi & terstandar oleh tim teknisi berpengalaman di seluruh Indonesia.',
                    'Neat, standardized installation by experienced technicians nationwide.'
                  )}
                </p>
              </div>
            </div>
          </aside>

          {/* RIGHT: Hero Photo, Outlet Selector, Description, Map, Sketch & Production, 2 Feature Cards */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6 sm:space-y-8">
            {/* 1. Hero Photo (Barang jadi di toko customer) */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden bg-neutral-200 shadow-sm border border-neutral-200/80">
              {currentHero ? (
                <Image
                  src={currentHero}
                  alt={project?.title || 'Project Showcase'}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  unoptimized
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#2C1810]/10">
                  <Building2 size={56} className="text-[#2C1810]/30" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                <p className="text-[#C9A84C] text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-1">
                  {project?.clientName || t('Barang jadi di toko customer', 'Completed Installation')}
                </p>
                <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                  {project?.title}
                </h2>
              </div>
            </div>

            {/* 2. Horizontal < Outlet 1–4 > Gallery Carousel */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-neutral-200 hover:border-[#C9A84C] text-[#2C1810] flex items-center justify-center shadow-sm transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {gallery.slice(0, 4).map((imgUrl, idx) => {
                    const isSelected = idx === activeIdx;
                    return (
                      <button
                        key={imgUrl + idx}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`group text-left rounded-2xl overflow-hidden border-2 transition-all bg-white shadow-sm ${
                          isSelected
                            ? 'border-[#C9A84C] ring-2 ring-[#C9A84C]/20'
                            : 'border-neutral-200 hover:border-[#C9A84C]/60'
                        }`}
                      >
                        <div className="relative aspect-[4/3] bg-neutral-100">
                          <Image
                            src={imgUrl}
                            alt={`Outlet ${idx + 1}`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 640px) 45vw, 18vw"
                            unoptimized
                          />
                        </div>
                        <div className="px-2.5 py-2">
                          <p className="text-[11px] sm:text-xs font-bold text-[#2C1810] truncate">
                            {t(`Outlet ${idx + 1}`, `Outlet ${idx + 1}`)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-neutral-200 hover:border-[#C9A84C] text-[#2C1810] flex items-center justify-center shadow-sm transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* 3. Description Text Block */}
            <div className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-8">
              <p className="text-neutral-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {displayDescription}
              </p>
            </div>

            {/* 4. Nationwide Coverage (Interactive OpenStreetMap with 17 gold pins) */}
            <div className="bg-white border border-neutral-200 rounded-3xl p-5 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-[#C9A84C] text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] mb-1">
                    {t('NATIONWIDE COVERAGE', 'NATIONWIDE COVERAGE')}
                  </p>
                  <h3 className="text-base sm:text-xl font-bold text-[#2C1810]">
                    {t('Jangkauan Instalasi Seluruh Indonesia', 'Installation Coverage Across Indonesia')}
                  </h3>
                </div>
                <p className="text-[11px] text-neutral-500">
                  {t('Klik pin atau scroll untuk zoom', 'Click a pin or scroll to zoom')}
                </p>
              </div>

              <IndonesiaCoverageMap />

              <p className="text-[11px] text-neutral-500 mt-4">
                {t(
                  'Sistem display terintegrasi yang diterapkan secara seragam di berbagai cabang untuk pengalaman brand yang konsisten.',
                  'Integrated display systems deployed uniformly across branches for a consistent brand experience.'
                )}
              </p>
            </div>

            {/* 5. Sketch / Production Split Block (Feature 1 | Feature 2) */}
            <div className="rounded-3xl bg-white border border-neutral-200 overflow-hidden shadow-sm">
              <div className="px-5 sm:px-8 pt-5 sm:pt-6 pb-3 border-b border-neutral-100">
                <p className="text-[#C9A84C] text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">
                  {t('PROSES & GALERI PRODUKSI', 'SKETCH & PRODUCTION')}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
                <div className="p-5 sm:p-8 flex flex-col gap-4">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
                    {gallery[1] || gallery[0] ? (
                      <Image
                        src={gallery[1] || gallery[0]}
                        alt="Feature 1"
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 35vw"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-300">
                        <Building2 size={36} />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#2C1810] mb-1">
                      {t('Desain & Standarisasi', 'Design & Standardization')}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {t(
                        'Perencanaan layout dan spesifikasi unit display agar seragam di seluruh outlet.',
                        'Layout planning and display unit specifications for consistency across all outlets.'
                      )}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-8 flex flex-col gap-4">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
                    {gallery[2] || gallery[0] ? (
                      <Image
                        src={gallery[2] || gallery[0]}
                        alt="Feature 2"
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 35vw"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-300">
                        <Building2 size={36} />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#2C1810] mb-1">
                      {t('Produksi & Instalasi', 'Production & Installation')}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {t(
                        'Fabrikasi presisi di workshop hingga pemasangan langsung di lokasi customer.',
                        'Precision fabrication at our workshop through on-site installation at customer stores.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Two Bottom Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="rounded-2xl bg-white border border-neutral-200 p-5 sm:p-6 shadow-sm">
                <p className="text-[#C9A84C] text-[10px] font-black uppercase tracking-[0.2em] mb-1.5">
                  {t('FEATURE 1', 'FEATURE 1')}
                </p>
                <h4 className="text-base sm:text-lg font-bold text-[#2C1810] mb-2">
                  {t('Kualitas Terstandar', 'Standardized Quality')}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {t(
                    'Material pilihan dan finishing presisi untuk daya tahan jangka panjang di operasional harian.',
                    'Selected materials and precision finishing for long-term durability in daily operations.'
                  )}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-neutral-200 p-5 sm:p-6 shadow-sm">
                <p className="text-[#C9A84C] text-[10px] font-black uppercase tracking-[0.2em] mb-1.5">
                  {t('FEATURE 2', 'FEATURE 2')}
                </p>
                <h4 className="text-base sm:text-lg font-bold text-[#2C1810] mb-2">
                  {t('Dukungan Nasional', 'Nationwide Support')}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                  {t(
                    'Tim teknisi dan suku cadang siap mendukung ekspansi bisnis Anda di berbagai kota Indonesia.',
                    'Dedicated technicians and spare parts ready to support your expansion across Indonesia.'
                  )}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A84C] hover:text-[#2C1810] transition-colors"
                >
                  {t('Konsultasikan Proyek Anda', 'Discuss Your Project')}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
