import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { getProducts } from '@/lib/api';

interface CategoryInfo {
  title: string;
  models: string;
  application: string;
  description: string;
  benefits: string[];
  waTemplate: string;
  apiCategorySlug: string;
}

const CATEGORY_MAP: Record<string, CategoryInfo> = {
  showcase: {
    title: 'Display Systems',
    models: 'M5, FG, CG, A3, OI Series',
    application: 'Bakery, Pastry, Gelato, Cafe & Patisserie',
    description:
      'Dirancang untuk memaksimalkan daya tarik visual produk makanan Anda sekaligus menjaga suhu dan kelembapan tetap stabil agar kesegaran kue, roti, dan gelato bertahan lebih lama.',
    benefits: [
      'Kaca tempered anti-embun dengan visibilitas jernih',
      'Pencahayaan LED premium untuk tampilan produk lebih menggugah',
      'Kontrol suhu digital presisi & hemat energi',
    ],
    waTemplate: 'Halo Holicindo, saya ingin konsultasi dan minta penawaran terkait *Display Systems (Showcase)*.',
    apiCategorySlug: 'showcase',
  },
  refrigerator: {
    title: 'Commercial Refrigeration',
    models: 'Undercounter, Upright Chiller, Blast Freezer',
    application: 'Dapur Restoran, Hotel, Catering & Supermarket',
    description:
      'Solusi pendingin komersial berkapasitas besar dengan konstruksi stainless steel food-grade (SUS304) untuk menjaga kualitas bahan baku tetap higienis dan segar di dapur beraktivitas tinggi.',
    benefits: [
      'Pendinginan cepat & merata dengan kompresor industrial',
      'Material stainless steel3D Orbital Showcase di halaman Beranda/Katalog mudah dibersihkan',
      'Efisiensi listrik optimal untuk operasional 24 jam',
    ],
    waTemplate: 'Halo Holicindo, saya ingin konsultasi dan minta penawaran terkait *Commercial Refrigeration*.',
    apiCategorySlug: 'refrigerator',
  },
  'bar-system': {
    title: 'Bar Systems',
    models: 'Modular Bar Station, Speed Rail, Ice Bin',
    application: 'Coffee Shop, Bar, Lounge & Beverage Outlet',
    description:
      'Meja bar modular yang dirancang ergonomis untuk mempercepat alur kerja barista dan bartender, mengintegrasikan area kerja, penyimpanan es, dan pendingin dalam satu sistem.',
    benefits: [
      'Tata letak ergonomis mempercepat penyajian minuman',
      'Konstruksi kokoh dan higienis untuk area basah',
      'Dapat disesuaikan (custom) dengan ukuran outlet Anda',
    ],
    waTemplate: 'Halo Holicindo, saya ingin konsultasi dan minta penawaran terkait *Bar Systems*.',
    apiCategorySlug: 'bar-system',
  },
  icemaker: {
    title: 'Ice Machine',
    models: 'Cube Ice, Flake Ice, Bullet Ice Series',
    application: 'Coffee Shop, Restoran, Bar & Industri Perikanan',
    description:
      'Mesin pembuat es kristal komersial dengan kapasitas produksi tinggi, menghasilkan es yang jernih, padat, dan higienis untuk mendukung kebutuhan minuman maupun pengawetan.',
    benefits: [
      'Produksi es cepat & konsisten sesuai kapasitas harian',
      'Sistem filtrasi higienis menghasilkan es kristal jernih',
      'Desain kompak dengan perawatan yang mudah',
    ],
    waTemplate: 'Halo Holicindo, saya ingin konsultasi dan minta penawaran terkait *Ice Machine*.',
    apiCategorySlug: 'icemaker',
  },
};

function getCategoryInfo(slug: string): CategoryInfo {
  const key = slug.toLowerCase();
  if (CATEGORY_MAP[key]) return CATEGORY_MAP[key];
  if (key.includes('ice')) return CATEGORY_MAP.icemaker;
  if (key.includes('bar')) return CATEGORY_MAP['bar-system'];
  if (key.includes('refri') || key.includes('chiller') || key.includes('freezer')) return CATEGORY_MAP.refrigerator;
  if (key.includes('show') || key.includes('display')) return CATEGORY_MAP.showcase;

  const formatted = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: formatted,
    models: 'Commercial Series',
    application: 'HORECA, F&B, Retail & Food Service',
    description: `Rangkaian unit ${formatted} komersial dari Holicindo yang dirancang untuk keandalan, efisiensi energi, dan performa optimal bagi bisnis kuliner Anda.`,
    benefits: [
      'Standar kualitas industrial & food-grade',
      'Garansi resmi & dukungan teknisi berpengalaman',
      'Tersedia opsi dimensi dan spesifikasi sesuai kebutuhan',
    ],
    waTemplate: `Halo Holicindo, saya ingin konsultasi dan minta penawaran terkait *${formatted}*.`,
    apiCategorySlug: slug,
  };
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> | { slug: string } }): Promise<Metadata> {
  const params = await props.params;
  const info = getCategoryInfo(params.slug);
  return {
    title: `${info.title} | Holicindo`,
    description: info.description,
  };
}

export default async function ProductCategoryDetailPage(props: { params: Promise<{ slug: string }> | { slug: string } }) {
  const params = await props.params;
  const info = getCategoryInfo(params.slug);

  const data = await getProducts({ category: info.apiCategorySlug, limit: 24 }).catch(() => ({
    items: [],
    total: 0,
  }));

  const waHref = `https://wa.me/6281111825718?text=${encodeURIComponent(info.waTemplate)}`;

  return (
    <div className="min-h-screen bg-white text-neutral-900 pb-24">
      {/* Category Header */}
      <div className="bg-dark-metallic text-white py-7 sm:py-16 border-b border-gold-subtle">
        <div className="container-wide">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-300 hover:text-white transition-colors mb-4 sm:mb-6"
          >
            <ArrowLeft size={14} /> Kembali ke Beranda
          </Link>

          <h1 className="text-2xl sm:text-5xl font-light tracking-tight text-white mb-2.5 sm:mb-4">
            {info.title}
          </h1>
          <p className="text-neutral-300 text-xs sm:text-base max-w-2xl leading-relaxed mb-5 sm:mb-8">
            {info.description}
          </p>

          {/* Title, Model, Application Bento - Compact Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-8">
            <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-xl sm:rounded-2xl p-2.5 sm:p-4">
              <div className="flex items-center gap-1 text-[#F5D778] mb-0.5 sm:mb-1">
                <Layers size={12} />
                <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">Kategori</span>
              </div>
              <p className="text-[11px] sm:text-sm font-semibold text-white leading-snug">{info.title}</p>
            </div>
            <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-xl sm:rounded-2xl p-2.5 sm:p-4">
              <div className="flex items-center gap-1 text-[#F5D778] mb-0.5 sm:mb-1">
                <Sparkles size={12} />
                <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">Model</span>
              </div>
              <p className="text-[11px] sm:text-sm font-semibold text-white leading-snug">{info.models}</p>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-xl sm:rounded-2xl p-2.5 sm:p-4">
              <div className="flex items-center gap-1 text-[#F5D778] mb-0.5 sm:mb-1">
                <CheckCircle2 size={12} />
                <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest">Aplikasi</span>
              </div>
              <p className="text-[11px] sm:text-sm font-semibold text-white leading-snug">{info.application}</p>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3">
            {info.benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-2 text-[11px] sm:text-sm text-neutral-200">
                <CheckCircle2 size={14} className="text-[#F5D778] flex-shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container-wide py-7 sm:py-14">
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6 pb-3 sm:pb-4 border-b border-neutral-200">
          <h2 className="text-base sm:text-2xl font-bold text-[#2C1810] leading-snug">
            Unit {info.title} <span className="text-neutral-400 font-normal">({data.items.length})</span>
          </h2>
          <Link
            href={`/products?category=${info.apiCategorySlug}`}
            className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#A67C1E] hover:text-black flex items-center gap-1 whitespace-nowrap flex-shrink-0"
          >
            Lihat Semua <ArrowRight size={13} />
          </Link>
        </div>

        {data.items.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6">
            {data.items.map((p: any) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}?fromCategory=${encodeURIComponent(params.slug)}`}
                className="group bg-white border border-neutral-200 hover:border-[#C9A84C]/80 hover:shadow-lg transition-all duration-300 flex flex-col rounded-xl sm:rounded-2xl overflow-hidden"
              >
                <div className="relative h-32 sm:h-52 bg-neutral-50 p-2 sm:p-4 border-b border-neutral-100">
                  {p.imageUrl && (
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      className="object-contain p-1.5 sm:p-3 group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, 25vw"
                      unoptimized
                    />
                  )}
                </div>
                <div className="p-2.5 sm:p-4 flex flex-col flex-1 justify-between">
                  <h3 className="text-[11px] sm:text-sm font-semibold text-neutral-900 line-clamp-2 leading-snug group-hover:text-[#A67C1E] transition-colors">
                    {p.name}
                  </h3>
                  <span className="text-[10px] sm:text-xs font-bold text-[#A67C1E] mt-2 sm:mt-3 inline-flex items-center gap-1">
                    Lihat Detail <ArrowRight size={11} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-neutral-50 rounded-2xl border border-neutral-200">
            <p className="text-sm text-neutral-500 mb-4">Belum ada unit yang ditampilkan di kategori ini.</p>
            <Link href="/products" className="btn-primary">
              Jelajahi Semua Produk
            </Link>
          </div>
        )}
      </div>

      {/* Floating 3D WhatsApp CTA with Category-Specific Template */}
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`Konsultasi ${info.title} via WhatsApp`}
        title={`Tanya tentang ${info.title} via WhatsApp`}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-dark-metallic border border-[#C9A84C]/70 text-[#F5D778] flex items-center justify-center transition-transform hover:scale-110 active:scale-95 wa-bouncy-3d"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
