import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Phone, Mail, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/api';
import { parseHtmlContent } from '@/lib/content-parser';
import ProductGallery from '@/components/products/ProductGallery';
import { ProductGalleryModalButton } from '@/components/products/ProductGalleryModalButton';
import { ProductDetailTabs } from '@/components/products/ProductDetailTabs';

interface Props {
  params: { slug: string };
  searchParams?: { fromCategory?: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const p = await getProductBySlug(params.slug);
    const desc = p.shortDescription?.replace(/<[^>]*>/g, '').slice(0, 160)
      || `${p.name} — tersedia di Holicindo, distributor mesin makanan terpercaya Indonesia.`;
    return {
      title: `${p.name} | Holicindo`,
      description: desc,
      openGraph: { title: p.name, description: desc, images: p.imageUrl ? [p.imageUrl] : [] },
    };
  } catch { return { title: 'Produk Tidak Ditemukan | Holicindo' }; }
}

function splitProductModelAndName(rawName: string): { modelCode: string | null; unitName: string } {
  const trimmed = (rawName || '').trim();
  const match = trimmed.match(/^([A-Z0-9][A-Z0-9-]{0,11})\s+(.+)$/);
  if (match) {
    return { modelCode: match[1], unitName: match[2] };
  }
  return { modelCode: null, unitName: trimmed };
}

export default async function ProductDetailPage({ params, searchParams }: Props) {
  let product: any;
  try { product = await getProductBySlug(params.slug); } catch { notFound(); }

  const { modelCode, unitName } = splitProductModelAndName(product.name);
  const backHref = searchParams?.fromCategory
    ? `/products/category/${searchParams.fromCategory}`
    : (product.category?.slug ? `/products?category=${product.category.slug}` : '/products');

  let rawGallery: string[] = product.galleryUrls || [];
  if (product.imageUrl) {
    rawGallery = [product.imageUrl, ...rawGallery];
  }
  const gallery = Array.from(new Set(rawGallery.filter(Boolean))) as string[];
  const waText = `Halo Holicindo, saya tertarik dengan produk *${product.name}*. Boleh minta informasi lebih lanjut?`;

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">

      {/* Sticky Bottom CTA Bar - Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark-metallic text-white px-4 py-3 border-t border-gold-subtle shadow-[0_-8px_30px_rgba(0,0,0,0.25)] z-50 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-widest text-gold font-semibold">Tertarik?</p>
            <p className="text-xs font-medium mt-0.5 truncate">{product.name}</p>
          </div>
          <a
            href={`https://wa.me/6281111825718?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noreferrer"
            className="bg-white text-black px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-100 active:scale-95 transition-all rounded-xl whitespace-nowrap flex-shrink-0 shadow-sm"
          >
            Minta Penawaran
          </a>
        </div>
      </div>

      <div className="container-wide py-5 sm:py-8 lg:py-16">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 px-3.5 py-2 lg:px-0 lg:py-0 rounded-full lg:rounded-none bg-neutral-100 lg:bg-transparent text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-600 hover:text-black hover:bg-neutral-200/70 lg:hover:bg-transparent transition-colors mb-4 sm:mb-6 lg:mb-8"
        >
          <ArrowLeft size={15} strokeWidth={1.75} />
          Kembali ke Produk
        </Link>

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-16">

          {/* KIRI - Galeri Gambar (Client Component) */}
          <ProductGallery gallery={gallery} productName={product.name} />

          {/* KANAN - Tipografi & Spesifikasi */}
          <div className="w-full lg:w-[45%] flex flex-col justify-start">

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium lg:font-light text-black leading-snug lg:leading-tight mb-4 lg:mb-6 tracking-tight">
              {unitName}
            </h1>

            {product.sku && (
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-5 pb-5 lg:mb-6 lg:pb-6 border-b border-neutral-100">
                Ref. <span className="font-medium text-black">{product.sku}</span>
              </p>
            )}

            {/* Modern Bento Spec Pills + Segmented Tabs */}
            <ProductDetailTabs
              descriptionHtml={
                product.description
                  ? parseHtmlContent(product.description).replace(/<(p|h[1-6]|div|strong)[^>]*>\s*Specifications\s*:?\s*<\/\1>/gi, '')
                  : undefined
              }
              gallery={gallery}
              productName={unitName}
              categoryName={product.category?.name}
              modelCode={modelCode}
              waUrl={`https://wa.me/6281111825718?text=${encodeURIComponent(waText)}`}
            />

          </div>
        </div>
      </div>
    </div>
  );
}
