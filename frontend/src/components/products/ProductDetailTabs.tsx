'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, Truck, Wrench, Layers, Sparkles, ArrowUpRight } from 'lucide-react';

interface ProductDetailTabsProps {
  descriptionHtml?: string;
  gallery: string[];
  productName: string;
  categoryName?: string;
  modelCode?: string | null;
  waUrl?: string;
}

export function ProductDetailTabs({
  descriptionHtml,
  gallery,
  productName,
  categoryName,
  modelCode,
  waUrl,
}: ProductDetailTabsProps) {
  const [activeTab, setActiveTab] = useState<'specs' | 'services' | 'gallery'>(
    descriptionHtml ? 'specs' : 'services'
  );

  return (
    <div className="mt-2">
      {/* Bento Highlight Pills (Dark-Light Contrast) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-6">
        <div className="bg-[#F6F6F4] border border-neutral-200/80 rounded-2xl p-3 sm:p-4">
          <div className="flex items-center gap-1.5 text-[#A67C1E] mb-1">
            <Layers size={14} />
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest">Kategori</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
            {categoryName || 'Commercial'}
          </p>
        </div>

        <div className="bg-[#F6F6F4] border border-neutral-200/80 rounded-2xl p-3 sm:p-4">
          <div className="flex items-center gap-1.5 text-[#A67C1E] mb-1">
            <Sparkles size={14} />
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest">Model</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
            {modelCode || 'Custom Unit'}
          </p>
        </div>

        <a
          href={waUrl || '#'}
          target="_blank"
          rel="noreferrer"
          className="bg-dark-metallic text-white border border-[#C9A84C]/50 hover:border-[#F5D778] rounded-2xl p-3 sm:p-4 flex flex-col justify-between transition-all active:scale-[0.98] group"
        >
          <div className="flex items-center justify-between text-[#F5D778] mb-1">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest">Penawaran</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <p className="text-xs sm:text-sm font-semibold text-white truncate">
            Ajukan Sekarang
          </p>
        </a>
      </div>

      {/* Segmented Pill Tabs */}
      <div className="flex items-center gap-1.5 bg-[#F3F2EE] p-1.5 rounded-2xl border border-neutral-200/80 mb-5 overflow-x-auto scrollbar-hide">
        {descriptionHtml && (
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`flex-1 min-w-fit px-4 py-2.5 rounded-xl text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === 'specs'
              ? 'bg-black text-white shadow-sm'
              : 'text-neutral-600 hover:text-black'
              }`}
          >
            Spesifikasi Teknis
          </button>
        )}
        <button
          type="button"
          onClick={() => setActiveTab('services')}
          className={`flex-1 min-w-fit px-4 py-2.5 rounded-xl text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === 'services'
            ? 'bg-black text-white shadow-sm'
            : 'text-neutral-600 hover:text-black'
            }`}
        >
          Layanan &amp; Garansi
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('gallery')}
          className={`flex-1 min-w-fit px-4 py-2.5 rounded-xl text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === 'gallery'
            ? 'bg-black text-white shadow-sm'
            : 'text-neutral-600 hover:text-black'
            }`}
        >
          Galeri ({gallery.length})
        </button>
      </div>

      {/* Tab Content Panel */}
      <div className="bg-[#FAF9F6] border border-neutral-200/80 rounded-2xl p-4 sm:p-6">
        {activeTab === 'specs' && descriptionHtml && (
          <div
            className="text-neutral-700 text-sm font-light leading-relaxed prose-content"
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />
        )}

        {activeTab === 'services' && (
          <div className="grid grid-cols-1 gap-3.5">
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-neutral-200/70">
              <div className="w-10 h-10 rounded-xl bg-dark-metallic text-[#F5D778] flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">Garansi Resmi Produk</p>
                <p className="text-xs text-neutral-500 mt-0.5">Jaminan garansi resmi dan ketersediaan suku cadang asli.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-neutral-200/70">
              <div className="w-10 h-10 rounded-xl bg-dark-metallic text-[#F5D778] flex items-center justify-center flex-shrink-0">
                <Truck size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">Pengiriman Seluruh Indonesia</p>
                <p className="text-xs text-neutral-500 mt-0.5">Pengiriman aman dan terjadwal ke berbagai kota di Indonesia.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-neutral-200/70">
              <div className="w-10 h-10 rounded-xl bg-dark-metallic text-[#F5D778] flex items-center justify-center flex-shrink-0">
                <Wrench size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">Instalasi &amp; After-Sales</p>
                <p className="text-xs text-neutral-500 mt-0.5">Dukungan teknisi berpengalaman untuk instalasi &amp; perawatan.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          gallery.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {gallery.map((url, idx) => (
                <div key={idx} className="relative aspect-square bg-white rounded-xl border border-neutral-200 overflow-hidden">
                  <Image
                    src={url}
                    alt={`${productName} - Galeri ${idx + 1}`}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 640px) 50vw, 200px"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-neutral-500 text-center py-6">
              Belum ada foto galeri tambahan untuk unit ini.
            </p>
          )
        )}
      </div>
    </div>
  );
}

