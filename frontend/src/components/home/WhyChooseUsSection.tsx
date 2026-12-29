'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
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
          {/* Card 1: Kualitas Terjamin */}
          <div
            className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 min-h-[130px] sm:min-h-[170px] flex flex-col justify-center items-center text-center shadow-sm overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #F7F3EC, #E6DDD2)',
              ...splitStyle('24px', '18px', 350),
            }}
          >
            <div className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-[#C9A84C]/25 blur-2xl" />
            <h3 className="text-xs sm:text-xl font-semibold text-neutral-900 mb-1 sm:mb-2 relative z-10">{f0.title}</h3>
            <p className="text-[10px] sm:text-sm text-neutral-600 leading-snug sm:leading-relaxed max-w-xs relative z-10">{f0.desc}</p>
          </div>

          {/* Card 2: Garansi Resmi */}
          <div
            className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-8 min-h-[130px] sm:min-h-[170px] flex flex-col justify-center items-center text-center shadow-sm overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #EDE8E1, #DCD1C2)',
              ...splitStyle('24px', '18px', 750),
            }}
          >
            <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full bg-[#2C1810]/20 blur-xl" />
            <h3 className="text-xs sm:text-xl font-semibold text-neutral-900 mb-1 sm:mb-2 relative z-10">{f1.title}</h3>
            <p className="text-[10px] sm:text-sm text-neutral-600 leading-snug sm:leading-relaxed max-w-xs relative z-10">{f1.desc}</p>
          </div>

          {/* Card 3: 5000+ Project (Tall Right on Desktop, Side-by-side with Teknisi on Mobile) */}
          <div
            className="order-4 lg:order-none lg:row-span-2 relative z-20 overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#9E846C] via-[#4A3222] to-[#1D1008] text-white p-4 sm:p-8 flex flex-col justify-between min-h-[170px] sm:min-h-[300px] shadow-xl"
            style={{
              transform: expanded ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(-104%, 0, 0) scale(1.02)',
              transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }}
          >
            <div
              className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#F5D778]/25 blur-[60px]"
              style={{ animation: 'float-3d-stage 7s ease-in-out infinite' }}
            />
            <div className="relative z-10 text-center lg:pt-4">
              <h3 className="text-sm sm:text-3xl font-semibold text-white mb-1 sm:mb-3 leading-tight">{f3.title}</h3>
              <p className="text-[10px] sm:text-sm text-neutral-200/90 leading-snug sm:leading-relaxed">{f3.desc}</p>
            </div>
            <div className="relative z-10 border-t border-white/15 pt-2.5 sm:pt-6 mt-3 sm:mt-8">
              <h4 className="text-[11px] sm:text-lg font-semibold text-[#F5D778] mb-0.5 sm:mb-1.5">{f4.title}</h4>
              <p className="text-[10px] sm:text-sm text-neutral-200/85 leading-snug sm:leading-relaxed">{f4.desc}</p>
            </div>
          </div>

          {/* Card 4: Teknisi Berpengalaman (Wide Photo on Desktop, Side-by-side with 5000+ on Mobile) */}
          <div
            className="order-3 lg:order-none lg:col-span-2 relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[170px] sm:min-h-[260px] flex flex-col justify-end p-4 sm:p-8 text-center shadow-md group"
            style={splitStyle('0px', '24px', 1150)}
          >
            <Image
              src={initialData?.image || '/images/about/hero-bg-02.jpg'}
              alt={f2.title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 50vw, 66vw"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
            <div className="relative z-10 max-w-lg mx-auto">
              <h3 className="text-sm sm:text-3xl font-semibold text-white mb-1 sm:mb-2 leading-snug">{f2.title}</h3>
              <p className="text-[10px] sm:text-sm text-neutral-200 leading-snug sm:leading-relaxed">{f2.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
