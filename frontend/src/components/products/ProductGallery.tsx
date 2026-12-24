'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Props {
  gallery: string[];
  productName: string;
}

export default function ProductGallery({ gallery, productName }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full lg:w-[55%]">
      <div className="relative bg-neutral-50/60 lg:bg-white w-full aspect-square rounded-2xl lg:rounded-none border border-neutral-200/80 lg:border-neutral-200 shadow-sm lg:shadow-none overflow-hidden">
        {gallery[activeIndex] ? (
          <Image
            src={gallery[activeIndex]}
            alt={`${productName} - Slide ${activeIndex + 1}`}
            fill
            className="object-contain p-0 sm:p-2 transition-opacity duration-300"
            sizes="(max-width: 1024px) 100vw, 55vw"
            unoptimized
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-neutral-300 text-xs uppercase tracking-[0.2em]">No Image Available</span>
          </div>
        )}
      </div>

      {/* Thumbnail gallery */}
      {gallery.length > 1 && (
        <div className="flex gap-2.5 sm:gap-4 mt-3 sm:mt-6 overflow-x-auto pb-1 scrollbar-hide">
          {gallery.map((url: string, i: number) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-xl lg:rounded-none border transition-all bg-white overflow-hidden ${
                activeIndex === i ? 'border-black ring-1 ring-black lg:ring-0' : 'border-neutral-200 hover:border-neutral-400'
              }`}
            >
              <Image 
                src={url} 
                alt={`Gambar ${i + 1}`} 
                fill 
                className="object-contain p-1.5 sm:p-2" 
                sizes="96px" 
                unoptimized 
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
