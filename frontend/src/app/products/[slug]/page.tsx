import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Phone, Mail, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/api';
import { parseHtmlContent } from '@/lib/content-parser';
import ProductGallery from '@/components/products/ProductGallery';

interface Props { params: { slug: string } }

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

export default async function ProductDetailPage({ params }: Props) {
  let product: any;
  try { product = await getProductBySlug(params.slug); } catch { notFound(); }

  let rawGallery: string[] = product.galleryUrls || [];
  if (product.imageUrl) {
    rawGallery = [product.imageUrl, ...rawGallery];
  }
  const gallery = Array.from(new Set(rawGallery.filter(Boolean))) as string[];
  const waText = `Halo Holicindo, saya tertarik dengan produk *${product.name}*. Boleh minta informasi lebih lanjut?`;

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 pb-24 lg:pb-0">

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
          href={product.category?.slug ? `/products?category=${product.category.slug}` : '/products'}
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
            
            {product.category && (
              <Link
                href={`/products/category/${product.category.slug}`}
                className="inline-block self-start px-3 py-1 lg:px-0 lg:py-0 rounded-full lg:rounded-none bg-neutral-900 lg:bg-transparent text-white lg:text-neutral-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3 lg:mb-6 hover:opacity-80 lg:hover:text-black transition-colors"
              >
                {product.category.name}
              </Link>
            )}

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium lg:font-light text-black leading-snug lg:leading-tight mb-2.5 lg:mb-4 tracking-tight">
              {product.name}
            </h1>

            {product.sku && (
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-5 pb-5 lg:mb-8 lg:pb-8 border-b border-neutral-100">
                Ref. <span className="font-medium text-black">{product.sku}</span>
              </p>
            )}

            {product.shortDescription && (
              <div
                className="prose-content text-neutral-600 font-light leading-relaxed mb-6 lg:mb-10 text-sm md:text-base"
                dangerouslySetInnerHTML={{ __html: parseHtmlContent(product.shortDescription) }}
              />
            )}

            {/* CTA Buttons - Modern Mobile / Sharp Desktop */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3 sm:gap-4 mb-8 lg:mb-16">
              <a
                href={`https://wa.me/6281111825718?text=${encodeURIComponent(waText)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-black text-white px-4 py-3.5 sm:px-8 sm:py-4 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest hover:bg-neutral-800 active:scale-[0.98] transition-all w-full sm:w-auto rounded-xl lg:rounded-none"
              >
                Minta Penawaran
              </a>
              <Link 
                href="/contact" 
                className="flex items-center justify-center gap-2 border border-neutral-300 lg:border-black text-black bg-white px-4 py-3.5 sm:px-8 sm:py-4 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest hover:bg-neutral-50 active:scale-[0.98] transition-all w-full sm:w-auto rounded-xl lg:rounded-none"
              >
                <Mail size={15} strokeWidth={1.5} /> Hubungi Sales
              </Link>
            </div>

            {/* Accordion Specs (Native Details HTML for Server Component) */}
            <div className="border-t border-black divide-y divide-neutral-200">
              
              {product.description && (
                <details className="group" open>
                  <summary className="flex justify-between items-center font-medium cursor-pointer list-none py-5 lg:py-6 text-[11px] uppercase tracking-[0.2em] hover:text-neutral-500 transition-colors outline-none">
                    <span>Technical Details</span>
                    <span className="transition duration-300 group-open:rotate-180">
                      <svg fill="none" height="20" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                    </span>
                  </summary>
                  <div className="text-neutral-600 text-sm font-light leading-relaxed pb-6 lg:pb-8 prose-content" dangerouslySetInnerHTML={{ __html: parseHtmlContent(product.description) }} />
                </details>
              )}

              <details className="group">
                <summary className="flex justify-between items-center font-medium cursor-pointer list-none py-5 lg:py-6 text-[11px] uppercase tracking-[0.2em] hover:text-neutral-500 transition-colors outline-none">
                  <span>Services & Support</span>
                  <span className="transition duration-300 group-open:rotate-180">
                    <svg fill="none" height="20" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="text-neutral-600 pb-6 lg:pb-8 flex flex-col gap-5">
                  <div className="flex items-center gap-4"><ShieldCheck size={20} strokeWidth={1} className="text-neutral-400" /> <span className="uppercase text-[11px] tracking-widest">Garansi Resmi Produk Tersedia</span></div>
                  <div className="flex items-center gap-4"><Truck size={20} strokeWidth={1} className="text-neutral-400" /> <span className="uppercase text-[11px] tracking-widest">Pengiriman Ke Seluruh Indonesia</span></div>
                  <div className="flex items-center gap-4"><Wrench size={20} strokeWidth={1} className="text-neutral-400" /> <span className="uppercase text-[11px] tracking-widest">Instalasi & After-Sales Profesional</span></div>
                </div>
              </details>
              
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
