'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface WhyChooseUsSectionProps {
  initialData?: {
    title?: string;
    titleId?: string;
    titleEn?: string;
    subtitle?: string;
    subtitleId?: string;
    subtitleEn?: string;
    image?: string;
    features?: Array<{ titleId?: string; titleEn?: string; title: string; descriptionId?: string; descriptionEn?: string; description?: string; desc?: string }>;
  };
}

export function WhyChooseUsSection({ initialData }: WhyChooseUsSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    // Bidirectional: replays smoothly whether scrolling down OR back up
    const obs = new IntersectionObserver(
      ([entry]) => {
        setExpanded(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const defaultFeatures = [
    { title: t('Kualitas Terjamin', 'Guaranteed Quality'), desc: t('Standar internasional dengan material food-grade pilihan.', 'International standards with selected food-grade materials.') },
    { title: t('Garansi Resmi', 'Official Warranty'), desc: t('Dukungan purna jual & suku cadang asli terpercaya.', 'Reliable after-sales support & original spare parts.') },
    { title: t('Teknisi Berpengalaman', 'Experienced Technicians'), desc: t('Tim berpengalaman lebih dari 25 tahun di industri mesin F&B.', 'Over 25 years of experience in the F&B machinery industry.') },
    { title: t('5000+ Proyek', '5000+ Projects'), desc: t('Dipercaya berbagai segmen bisnis kuliner & HORECA Indonesia.', 'Trusted across Indonesia’s culinary & HORECA segments.') },
    { title: t('Pengiriman Tepat Waktu', 'On-Time Delivery'), desc: t('Komitmen ketepatan waktu pengiriman & instalasi nasional.', 'Committed to timely nationwide delivery & installation.') },
  ];

  const features = (initialData?.features && initialData.features.length > 0)
    ? initialData.features.map(f => ({
        title: t(f.titleId || f.title, f.titleEn || f.title),
        desc: t(f.descriptionId || f.description || f.desc || '', f.descriptionEn || f.description || f.desc || '')
      }))
    : defaultFeatures;

  const f0 = features[0] || defaultFeatures[0];
  const f1 = features[1] || defaultFeatures[1];
  const f2 = features[2] || defaultFeatures[2];
  const f3 = features[3] || defaultFeatures[3];
  const f4 = features[4] || defaultFeatures[4];

  // GPU-only slow sequential reveal: Kualitas -> Garansi -> Teknisi
  const splitStyle = (tx: string, ty: string, delayMs: number): React.CSSProperties => ({
    transform: expanded
      ? 'translate3d(0, 0, 0) scale(1)'
      : `translate3d(${tx}, ${ty}, 0) scale(0.92)`,
    opacity: expanded ? 1 : 0,
    transition: `transform 950ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 750ms ease ${delayMs}ms`,
    willChange: 'transform, opacity',
  });

  return (
    <section ref={sectionRef} className="py-10 sm:py-14 bg-[#FAF9F6] relative overflow-hidden">
      <div className="container-wide">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
            {t('Mengapa', 'Why')}{' '}
            <span className="font-bold text-[#A67C1E]">{t('Memilih Kami', 'Choose Us')}</span>
          </h2>
        </div>

        {/* Asymmetric 3D Bento Grid: 2x2 on Mobile, 3-col Asymmetric on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 [perspective:1200px]">
          {/* Card 1: Kualitas Terjamin — Warm Cream Gold (bottom-right gold hint) */}
          <div
            className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 min-h-[130px] sm:min-h-[170px] flex flex-col justify-center items-center text-center shadow-sm overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #FCF8F0, #E8DCC7)',
              ...splitStyle('24px', '18px', 350),
            }}
          >
            <div className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-[#C9A84C]/28 blur-2xl" />
            <h3 className="text-xs sm:text-xl font-semibold text-neutral-900 mb-1 sm:mb-2 relative z-10">{f0.title}</h3>
            <p className="text-[10px] sm:text-sm text-neutral-700 leading-snug sm:leading-relaxed max-w-xs relative z-10">{f0.desc}</p>
          </div>

          {/* Card 2: Garansi Resmi — Warm Cream Gold (top-left sand hint) */}
          <div
            className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 min-h-[130px] sm:min-h-[170px] flex flex-col justify-center items-center text-center shadow-sm overflow-hidden"
            style={{
              background: 'linear-gradient(225deg, #FBF7EE, #EFE3CF)',
              ...splitStyle('24px', '18px', 750),
            }}
          >
            <div className="pointer-events-none absolute -top-10 -left-10 w-32 h-32 rounded-full bg-[#D8C29D]/35 blur-2xl" />
            <h3 className="text-xs sm:text-xl font-semibold text-neutral-900 mb-1 sm:mb-2 relative z-10">{f1.title}</h3>
            <p className="text-[10px] sm:text-sm text-neutral-700 leading-snug sm:leading-relaxed max-w-xs relative z-10">{f1.desc}</p>
          </div>

          {/* Card 3: 5000+ Project — Warm Cream Gold (vertical soft gold hint) */}
          <div
            className="order-4 lg:order-none lg:row-span-2 relative z-20 overflow-hidden rounded-2xl sm:rounded-3xl text-neutral-900 p-4 sm:p-8 flex flex-col justify-between min-h-[170px] sm:min-h-[300px] shadow-sm border border-[#E6D7BE]/60"
            style={{
              background: 'linear-gradient(180deg, #FDF9F2 0%, #EFE1C8 60%, #E3CFAF 100%)',
              transform: expanded ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(-104%, 0, 0) scale(1.02)',
              transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }}
          >
            <div
              className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-[#C9A84C]/22 blur-[50px]"
              style={{ animation: 'float-3d-stage 7s ease-in-out infinite' }}
            />
            <div className="relative z-10 text-center lg:pt-4">
              <h3 className="text-sm sm:text-3xl font-semibold text-neutral-900 mb-1 sm:mb-3 leading-tight">{f3.title}</h3>
              <p className="text-[10px] sm:text-sm text-neutral-700 leading-snug sm:leading-relaxed">{f3.desc}</p>
            </div>
            <div className="relative z-10 border-t border-[#C9A84C]/30 pt-2.5 sm:pt-6 mt-3 sm:mt-8">
              <h4 className="text-[11px] sm:text-lg font-semibold text-[#8C6715] mb-0.5 sm:mb-1.5">{f4.title}</h4>
              <p className="text-[10px] sm:text-sm text-neutral-700 leading-snug sm:leading-relaxed">{f4.desc}</p>
            </div>
          </div>

          {/* Card 4: Teknisi Berpengalaman — Warm Cream Gold (soft radial top-right hint) */}
          <div
            className="order-3 lg:order-none lg:col-span-2 relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[170px] sm:min-h-[240px] flex flex-col justify-center items-center p-4 sm:p-8 text-center shadow-sm"
            style={{
              background: 'linear-gradient(160deg, #F6EFE2 0%, #EDE2CE 55%, #E7D8BE 100%)',
              ...splitStyle('0px', '24px', 1150),
            }}
          >
            <div className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#C9A84C]/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 left-1/4 w-44 h-44 rounded-full bg-white/50 blur-2xl" />
            <div className="relative z-10 max-w-lg mx-auto">
              <h3 className="text-sm sm:text-3xl font-semibold text-neutral-900 mb-1 sm:mb-2 leading-snug">{f2.title}</h3>
              <p className="text-[10px] sm:text-sm text-neutral-700 leading-snug sm:leading-relaxed">{f2.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
