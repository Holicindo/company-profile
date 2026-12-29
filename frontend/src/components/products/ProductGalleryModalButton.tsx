'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Images, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryModalButtonProps {
  gallery: string[];
  productName: string;
}

export function ProductGalleryModalButton({ gallery, productName }: ProductGalleryModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setActiveIndex(0);
          setIsOpen(true);
        }}
        className="flex items-center justify-center gap-2 border border-neutral-300 lg:border-black text-black bg-white px-4 py-3.5 sm:px-8 sm:py-4 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest hover:bg-neutral-50 active:scale-[0.98] transition-all w-full sm:w-auto rounded-xl lg:rounded-none"
      >
        <Images size={15} strokeWidth={1.5} /> Galeri
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 bg-neutral-50">
              <div className="min-w-0 pr-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A67C1E]">
                  Galeri Unit &amp; Lokasi
                </p>
                <h3 className="text-sm sm:text-base font-semibold text-neutral-900 truncate">
                  {productName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-neutral-200 text-neutral-600 hover:text-black transition-colors"
                aria-label="Tutup Galeri"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            {gallery.length > 0 ? (
              <div className="p-4 sm:p-6">
                <div className="relative w-full aspect-[4/3] bg-neutral-100 rounded-xl overflow-hidden border border-neutral-200">
                  <Image
                    src={gallery[activeIndex]}
                    alt={`${productName} - Galeri ${activeIndex + 1}`}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, 768px"
                    unoptimized
                  />
                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors"
                        aria-label="Sebelumnya"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => (prev + 1) % gallery.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors"
                        aria-label="Berikutnya"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1 scrollbar-hide">
                    {gallery.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative flex-shrink-0 w-16 h-16 rounded-lg border overflow-hidden bg-white transition-all ${
                          activeIndex === idx ? 'border-black ring-1 ring-black' : 'border-neutral-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <Image src={url} alt={`Thumb ${idx + 1}`} fill className="object-contain p-1" sizes="64px" unoptimized />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="py-16 px-6 text-center text-neutral-500 text-sm">
                Belum ada foto galeri lokasi untuk unit ini.
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
