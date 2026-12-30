'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Star, MessageSquare } from 'lucide-react';
import { parseHtmlContent } from '@/lib/content-parser';
import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useState } from 'react';
import { getBlogPostBySlug } from '@/lib/api';

interface NewsDetailViewProps {
  post: any;
  toc: { text: string; id: string }[];
}

export function NewsDetailView({ post: initialPost, toc: initialToc }: NewsDetailViewProps) {
  const { t, lang } = useLanguage();
  const [post, setPost] = useState(initialPost);
  const [toc, setToc] = useState(initialToc);

  // Refetch when language changes
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getBlogPostBySlug(initialPost.slug, lang.toLowerCase());
        setPost(data);
        
        // Re-extract TOC from new content
        const extractToc = (content: string) => {
          if (!content) return [];
          const lines = content.split('\n');
          const headings: { text: string; id: string }[] = [];
          
          lines.forEach((line) => {
            const trimmed = line.trim();
            if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
              const text = trimmed.replace(/^#+\s*/, '').replace(/\*\*/g, '');
              const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
              headings.push({ text, id });
            }
          });
          return headings;
        };
        
        setToc(extractToc(data.content || ''));
      } catch (err) {
        console.error('Failed to fetch translated post:', err);
      }
    };
    
    fetchPost();
  }, [lang, initialPost.slug]);

  const fmt = (d: string) => {
    try {
      return new Date(d).toLocaleDateString(lang === 'EN' ? 'en-US' : 'id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return d;
    }
  };

  const translateCategory = (cat: string) => {
    if (lang !== 'EN') return cat;
    if (cat === 'Pencahayaan & Suasana') return 'Lighting & Ambience';
    if (cat === 'Suhu & Kenyamanan Termal') return 'Temperature & Thermal Comfort';
    if (cat === 'Detail Pelayanan & Service') return 'Service & Hospitality Details';
    return cat;
  };

  return (
    <div className="min-h-screen bg-white sm:bg-[#F8FAFC]">


      <article className="container-wide py-5 sm:py-10 lg:py-16">
        <Link href="/news" className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-[#2C1810] mb-4 sm:mb-8 transition-colors">
          <ArrowLeft size={15} /> {t('Kembali ke Holic Insights', 'Back to Holic Insights')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white p-0 sm:p-10 lg:p-12 sm:rounded-2xl sm:shadow-sm sm:border sm:border-neutral-200/80">
            {/* Category Pill (soft editorial style like Ref Gambar 4) */}
            <div className="flex items-center gap-2.5 mb-3 sm:mb-5">
              <span className="px-3 py-1 bg-[#F5EFE6] text-[#8C6715] text-[10px] font-bold tracking-wide rounded-full">
                {translateCategory(post.category || 'Holic Insights')}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-[24px] sm:text-4xl lg:text-5xl font-extrabold text-[#1D1008] leading-[1.18] tracking-tight mb-3 sm:mb-4">
              {t(post.title, post.titleEn || post.title)}
            </h1>

            {/* Subtitle / Excerpt (Ref Gambar 4) */}
            {post.excerpt && (
              <p className="text-[14px] sm:text-base text-neutral-600 leading-relaxed mb-4 sm:mb-6">
                {t(
                  post.excerpt.replace(/<[^>]*>/g, ''),
                  post.excerptEn?.replace(/<[^>]*>/g, '') || post.excerpt.replace(/<[^>]*>/g, '')
                )}
              </p>
            )}

            {/* Compact Author Row */}
            <div className="flex items-center gap-3 py-3 sm:py-4 border-y border-neutral-100 mb-5 sm:mb-8">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F5EFE6] border border-[#DFD2C0] text-[#8C6715] flex items-center justify-center font-bold text-sm shrink-0">
                H
              </div>
              <div className="leading-tight">
                <div className="text-[13px] sm:text-sm font-bold text-[#1D1008]">
                  {post.author === 'Tim Holicindo' ? t('Tim Holicindo', 'Holicindo Team') : post.author || t('Tim Holicindo', 'Holicindo Team')}
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5">
                  {fmt(post.publishedAt)} · 5 min read
                </div>
              </div>
            </div>

            {/* Featured Image */}
            {post.featuredImage && (
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-5 sm:mb-10 bg-neutral-900 shadow-sm">
                <img src={post.featuredImage} alt={post.title} className="w-full h-auto aspect-[16/10] sm:aspect-auto object-cover" />
              </div>
            )}

            {/* Article Body */}
            <div className="prose-content max-w-none text-neutral-800 leading-[1.68] sm:leading-relaxed text-[15px] sm:text-lg" dangerouslySetInnerHTML={{ __html: parseHtmlContent(t(post.content, post.contentEn || post.content)) }} />

            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-12 pt-6 border-t border-neutral-100">
                {post.tags.map((tTag: string) => (
                  <span key={tTag} className="px-3 py-1 bg-neutral-100 text-[#2C1810] text-xs font-semibold rounded-full">#{tTag}</span>
                ))}
              </div>
            )}

            {/* DESKTOP: Google Review Card */}
            <div className="hidden lg:flex mt-14 bg-gradient-to-br from-[#F4F8F9] to-slate-100 border border-neutral-200 p-8 rounded-2xl flex-row items-center justify-between gap-6 shadow-sm">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <h3 className="font-bold text-[#2C1810] text-lg mb-1">
                  {t('Bagikan Pengalaman Anda Bersama Holicindo', 'Share Your Experience with Holicindo')}
                </h3>
                <p className="text-neutral-600 text-xs leading-relaxed max-w-md">
                  {t(
                    'Kenyamanan Anda adalah prioritas utama kami. Jika Anda puas dengan panduan & layanan mesin kami, dukung kami lewat Google Review!',
                    'Your satisfaction is our top priority. If you are pleased with our machinery guides & services, support us on Google Review!'
                  )}
                </p>
              </div>
              <a href="https://share.google/jGfkjgTA4pnIYECZu" target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 bg-[#2C1810] text-white hover:bg-black text-xs font-bold uppercase tracking-widest transition-all shrink-0 inline-flex items-center gap-2 rounded-xl shadow-md hover:shadow-lg">
                <MessageSquare size={16} /> {t('Tulis Google Review', 'Write a Google Review')}
              </a>
            </div>

            {/* MOBILE: Compact 2-column CTA Grid (Google Review + Consultation) */}
            <div className="lg:hidden grid grid-cols-2 gap-2.5 mt-7">
              <div className="bg-[#F4F8F9] border border-neutral-200 p-3.5 rounded-2xl flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <h3 className="font-bold text-[#2C1810] text-xs leading-snug mb-1">
                    {t('Bagikan Pengalaman', 'Share Review')}
                  </h3>
                  <p className="text-neutral-600 text-[10px] leading-snug">
                    {t('Dukung kami lewat Google Review.', 'Support us on Google Review.')}
                  </p>
                </div>
                <a href="https://share.google/jGfkjgTA4pnIYECZu" target="_blank" rel="noopener noreferrer" className="w-full py-2 px-2 bg-[#2C1810] text-white text-[9px] font-bold uppercase tracking-wider rounded-full inline-flex items-center justify-center gap-1">
                  <MessageSquare size={11} /> {t('Review', 'Review')}
                </a>
              </div>

              <div className="bg-[#2C1810] text-white p-3.5 rounded-2xl flex flex-col justify-between gap-3">
                <div>
                  <div className="text-[8px] font-extrabold uppercase tracking-widest text-amber-400 mb-1">
                    {t('Konsultasi', 'Consult')}
                  </div>
                  <h4 className="font-bold text-xs leading-snug mb-1">
                    {t('Butuh Mesin F&B?', 'Need F&B Units?')}
                  </h4>
                  <p className="text-neutral-300 text-[10px] leading-snug">
                    {t('Tanya tim ahli kami langsung.', 'Chat our experts directly.')}
                  </p>
                </div>
                <a href="https://wa.me/6281111825718?text=Halo%20Holicindo,%20saya%20tertarik%20konsultasi%20peralatan%20F%26B" target="_blank" rel="noopener noreferrer" className="w-full py-2 px-2 bg-white text-[#2C1810] text-[9px] font-extrabold uppercase tracking-wider rounded-full inline-flex items-center justify-center">
                  {t('Hubungi Tim', 'Contact Us')}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {toc.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#2C1810] mb-4 pb-3 border-b border-neutral-100 flex items-center justify-between">
                  <span>{t('Daftar Isi', 'Table of Contents')}</span>
                  <span className="text-[10px] text-neutral-400 font-normal">{toc.length} {t('Poin', 'Points')}</span>
                </h3>
                <ul className="space-y-3 text-xs">
                  {toc.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-neutral-600 hover:text-[#2C1810] transition-colors leading-snug">
                      <span className="text-[#2C1810] font-bold text-[10px] mt-0.5">{idx + 1}.</span>
                      <span className="font-medium line-clamp-2">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="hidden lg:block bg-[#2C1810] text-white p-6 rounded-2xl shadow-md relative overflow-hidden">
              <div className="relative z-10">
                <div className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-amber-400 mb-1.5 sm:mb-2">Holicindo Insights</div>
                <h4 className="font-bold text-sm sm:text-base mb-1.5 sm:mb-2 leading-snug">
                  {t('Butuh Konsultasi Mesin F&B atau Tata Ruang Komersial?', 'Need F&B Machinery or Commercial Layout Consultation?')}
                </h4>
                <p className="text-neutral-300 text-[11px] sm:text-xs leading-relaxed mb-3.5 sm:mb-5">
                  {t('Tim ahli kami siap membantu memilihkan tipe peralatan terbaik untuk usaha Anda.', 'Our team of experts is ready to assist you in selecting the best equipment for your business.')}
                </p>
                <a href="https://wa.me/6281111825718?text=Halo%20Holicindo,%20saya%20tertarik%20konsultasi%20peralatan%20F%26B" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 sm:py-3 bg-white text-[#2C1810] hover:bg-amber-400 hover:text-black transition-all text-[10px] sm:text-xs font-extrabold uppercase tracking-wider rounded-xl inline-flex items-center justify-center gap-2 shadow">
                  {t('Hubungi Tim Holicindo', 'Contact Holicindo Team')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
