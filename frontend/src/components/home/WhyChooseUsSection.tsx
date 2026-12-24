'use client';

import { useLanguage } from '@/context/LanguageContext';

interface WhyChooseUsSectionProps {
  initialData?: {
    title?: string;
    titleId?: string;
    titleEn?: string;
    subtitle?: string;
    subtitleId?: string;
    subtitleEn?: string;
    features?: Array<{ titleId?: string; titleEn?: string; title: string; descriptionId?: string; descriptionEn?: string; description?: string; desc?: string }>;
  };
}

export function WhyChooseUsSection({ initialData }: WhyChooseUsSectionProps) {
  const { t } = useLanguage();

  const defaultFeatures = [
    { title: t('Kualitas Terjamin', 'Guaranteed Quality'), desc: t('Seluruh produk memenuhi standar kualitas internasional dengan bahan baku pilihan.', 'All products meet international quality standards with selected raw materials.') },
    { title: t('Garansi Resmi', 'Official Warranty'), desc: t('Setiap produk dilengkapi garansi resmi dan dukungan purna jual terpercaya.', 'Every product comes with an official warranty and reliable after-sales support.') },
    { title: t('Teknisi Berpengalaman', 'Experienced Technicians'), desc: t('Tim teknisi kami berpengalaman lebih dari 20 tahun di industri mesin makanan.', 'Our technician team has over 20 years of experience in the food machinery industry.') },
    { title: t('500+ Klien', '500+ Clients'), desc: t('Dipercaya lebih dari 500 pelanggan dari berbagai segmen industri food & beverage.', 'Trusted by over 500 customers from various segments of the food & beverage industry.') },
    { title: t('Pengiriman Tepat Waktu', 'On-Time Delivery'), desc: t('Komitmen ketepatan waktu pengiriman dan instalasi di seluruh Indonesia.', 'Commitment to timely delivery and installation across Indonesia.') },
    { title: t('Support 24/7', '24/7 Support'), desc: t('Tim support siap membantu Anda kapan saja untuk memastikan operasional lancar.', 'Our support team is ready to help you anytime to ensure smooth operations.') },
  ];

  // Use CMS features if provided, fall back to defaults
  // Normalize: CMS saves 'description', component uses 'desc'
  const features = (initialData?.features && initialData.features.length > 0)
    ? initialData.features.map(f => ({
        title: t(f.titleId || f.title, f.titleEn || f.title),
        desc: t(f.descriptionId || f.description || f.desc || '', f.descriptionEn || f.description || f.desc || '')
      }))
    : defaultFeatures;

  return (
    <section className="py-8 sm:py-16 bg-white relative overflow-hidden border-b border-neutral-200">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row gap-3 sm:gap-12 mb-6 sm:mb-16">
          <div className="md:w-1/3">
            <h2 className="text-xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black mb-1 sm:mb-6">
              {t(
                initialData?.titleId || initialData?.title || 'Mengapa Memilih Kami',
                initialData?.titleEn || 'Why Choose Us'
              )}
            </h2>
          </div>
          <div className="md:w-2/3 border-l-2 border-neutral-900 pl-3 sm:pl-8 md:pl-12 flex items-center">
            <p className="text-neutral-800 font-medium text-xs sm:text-lg md:text-xl leading-relaxed max-w-2xl">
              {t(
                initialData?.subtitleId || initialData?.subtitle || 'Berpengalaman lebih dari 20 tahun sebagai pionir penyedia peralatan dapur komersial dan mesin F&B di Indonesia. Kami menghadirkan presisi, kualitas, dan keandalan pada setiap instalasi bisnis Anda.',
                initialData?.subtitleEn || 'Over 20 years of experience as a pioneer provider of commercial kitchen equipment and F&B machinery in Indonesia. We deliver precision, quality, and reliability in every installation for your business.'
              )}
            </p>
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 scrollbar-hide sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-12 sm:gap-y-16">
          {features.map(({ title, desc }, idx) => (
            <div key={idx} className="w-[72vw] flex-shrink-0 snap-center sm:w-auto bg-neutral-50/80 sm:bg-transparent p-4 sm:p-0 rounded-2xl sm:rounded-none border border-neutral-200/80 sm:border-0 sm:border-t-2 sm:border-neutral-900 sm:pt-6 flex flex-col justify-start">
              <span className="text-[10px] sm:text-base font-black block mb-1 sm:mb-3 uppercase tracking-[0.2em]" style={{ color: '#C9A84C' }}>0{idx + 1}</span>
              <h3 className="text-black font-bold text-sm sm:text-2xl mb-1.5 sm:mb-3 tracking-tight leading-snug">{title}</h3>
              <p className="text-neutral-600 text-xs sm:text-base font-normal leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
