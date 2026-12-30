'use client';

import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Cormorant_Garamond } from 'next/font/google';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, Clock, Calendar, Sparkles, BookOpen, Mic, MicOff } from 'lucide-react';
import type { BlogPost } from '@/types';
import { INSIGHTS_ARTICLES } from '@/data/insights-articles';
import { useLanguage } from '@/context/LanguageContext';

const insightsSerif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

interface BlogGalleryProps { initialPosts?: BlogPost[]; }

export function BlogGallery({ initialPosts = [] }: BlogGalleryProps) {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('Semua Topik');
  const [searchQuery, setSearchQuery] = useState('');
  const [deckIndex, setDeckIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [isListening, setIsListening] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const recognitionRef = useRef<any>(null);

  // Refetch posts when language changes
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { getBlogPosts } = await import('@/lib/api');
        const data = await getBlogPosts({ page: 1, limit: 20, lang: lang.toLowerCase() });
        setPosts(data.items || []);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      }
    };
    fetchPosts();
  }, [lang]);

  const startVoiceSearch = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { alert('Browser Anda tidak mendukung voice search.'); return; }
    if (isListening) { recognitionRef.current?.stop(); setIsListening(false); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'EN' ? 'en-US' : 'id-ID';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (e: any) => { setSearchQuery(e.results[0][0].transcript); };
    recognitionRef.current = recognition;
    recognition.start();
  }, [isListening, lang]);

  useEffect(() => { return () => { recognitionRef.current?.stop(); }; }, []);

  const translateCategoryName = (cat: string) => {
    if (lang !== 'EN') return cat;
    if (cat === 'Pencahayaan & Suasana') return 'Lighting & Ambience';
    if (cat === 'Suhu & Kenyamanan Termal') return 'Temperature & Thermal Comfort';
    if (cat === 'Detail Pelayanan & Service') return 'Service & Hospitality Details';
    return cat;
  };

  const allArticles = useMemo(() => {
    const combined = [...posts];
    INSIGHTS_ARTICLES.forEach((draft) => {
      if (!combined.some((p) => p.slug === draft.slug)) combined.push(draft);
    });
    return combined;
  }, [posts]);

  const categories = [
    { id: 'Semua Topik', label: t('Semua Topik', 'All Topics') },
    { id: 'Pencahayaan & Suasana', label: t('Pencahayaan & Suasana', 'Lighting & Ambience') },
    { id: 'Suhu & Kenyamanan Termal', label: t('Suhu & Kenyamanan Termal', 'Temperature & Thermal Comfort') },
    { id: 'Detail Pelayanan & Service', label: t('Detail Pelayanan & Service', 'Service & Hospitality Details') },
  ];

  const filteredArticles = useMemo(() => {
    return allArticles.filter((article) => {
      const matchesCategory = activeCategory === 'Semua Topik' || (article as any).category === activeCategory ||
        (activeCategory === 'Pencahayaan & Suasana' && (article.title.toLowerCase().includes('cahaya') || article.title.toLowerCase().includes('pencahayaan'))) ||
        (activeCategory === 'Suhu & Kenyamanan Termal' && (article.title.toLowerCase().includes('suhu') || article.title.toLowerCase().includes('suasana'))) ||
        (activeCategory === 'Detail Pelayanan & Service' && (article.title.toLowerCase().includes('pelayanan') || article.title.toLowerCase().includes('layanan')));
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || article.title.toLowerCase().includes(query) ||
        (article.excerpt && article.excerpt.toLowerCase().includes(query)) ||
        (article.content && article.content.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [allArticles, activeCategory, searchQuery]);

  const fmtDate = (d?: string) => {
    if (!d) return 'Holicindo';
    try {
      return new Date(d).toLocaleDateString(lang === 'EN' ? 'en-US' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch { return d; }
  };

  return (
    <div>

      {/* HEADER BANNER — Deep Espresso AMOLED with Soft Ambient 3D Blur Orbs */}
      <div
        className="relative text-white py-10 sm:py-16 lg:py-24 overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 55% 0%, #3d210b 0%, #140903 52%, #000000 100%)' }}
      >
        {/* Soft 3D Ambient Blur Orbs (same refined vibe as WhyChooseUs cards) */}
        <div className="pointer-events-none absolute -top-24 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#C9A84C]/22 blur-[90px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/5 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#8C5828]/25 blur-[100px]" />
        <div className="pointer-events-none absolute top-1/3 -left-20 w-56 h-56 rounded-full bg-[#E6C973]/12 blur-[85px]" />
        {/* Soft top highlight */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-700/10 via-transparent to-black/35 pointer-events-none" />
        <div className="relative z-10 container-wide text-center px-5 sm:px-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 bg-white/10 border border-white/20 text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-neutral-200 mb-3 sm:mb-6 rounded-full">
            <Sparkles size={10} className="text-white/80 sm:w-[13px] sm:h-[13px]" /> {t('Pusat Wawasan & Edukasi F&B', 'F&B Insights & Education Hub')}
          </div>
          {/* Title — Elegant Editorial Serif Font (Ref Gambar 1, Insights only) */}
          <h1
            className={`${insightsSerif.className} text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-white mb-3 sm:mb-6 pb-1 leading-[1.05]`}
          >
            Holic <span className="italic text-[#F5D778]">Insights</span>
          </h1>
          {/* Description — hidden on mobile to save space */}
          <p className="hidden sm:block text-neutral-300 font-normal text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('Temukan panduan praktis pencahayaan, standar suhu ruangan, dan strategi pelayanan terbaik untuk tingkatkan kenyamanan serta kepuasan pelanggan F&B Anda.', 'Discover practical guides on lighting, room temperature standards, and service strategies to elevate customer experience & satisfaction in F&B.')}
          </p>
          {/* Mobile short description */}
          <p className="sm:hidden text-neutral-400 text-[11px] mb-4 leading-relaxed max-w-xs mx-auto">
            {t('Panduan & wawasan seputar industri F&B untuk bisnis Anda.', 'Guides & insights for the F&B industry.')}
          </p>
          {/* Search — Pill shape with mic */}
          <div className="max-w-xs sm:max-w-md mx-auto">
            <div className={`flex items-center bg-white/95 rounded-full shadow-lg border-2 transition-all duration-200 ${
              isListening ? 'border-red-400 ring-2 ring-red-300/50' : 'border-white/60 focus-within:border-white focus-within:ring-2 focus-within:ring-white/30'
            }`}>
              {/* Search icon */}
              <div className="pl-3 sm:pl-4 flex-shrink-0">
                <Search size={14} strokeWidth={2.5} className="text-neutral-400 sm:w-[17px] sm:h-[17px]" />
              </div>
              {/* Divider */}
              <div className="w-px h-4 bg-neutral-300 mx-2 flex-shrink-0" />
              {/* Input */}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isListening ? t('Mendengarkan...', 'Listening...') : t('Cari topik atau nama mesin...', 'Search topics...')}
                className="flex-1 min-w-0 py-2.5 sm:py-3 text-[11px] sm:text-sm text-[#2C1810] placeholder-neutral-400 font-medium bg-transparent focus:outline-none"
              />
              {/* Clear or Mic button */}
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mr-1.5 px-2 py-1 text-[9px] font-bold text-neutral-400 hover:text-neutral-700 uppercase tracking-wider transition-colors"
                >✕</button>
              ) : (
                <button
                  type="button"
                  onClick={startVoiceSearch}
                  title={t('Cari dengan suara', 'Search by voice')}
                  className={`mr-1.5 flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isListening
                      ? 'bg-red-500 text-white animate-pulse shadow-md'
                      : 'bg-neutral-100 text-neutral-500 hover:bg-[#2C1810] hover:text-white'
                  }`}
                >
                  {isListening ? <MicOff size={13} className="sm:w-4 sm:h-4" /> : <Mic size={13} className="sm:w-4 sm:h-4" />}
                </button>
              )}
            </div>
            {isListening && (
              <p className="text-center text-[10px] text-red-300 mt-1.5 animate-pulse">
                {t('🎙 Sedang mendengarkan, bicara sekarang...', '🎙 Listening, speak now...')}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* CONTENT SECTION — Clean Soft Warm Brown Hint (same clean style as /projects, slightly deeper) */}
      <div
        className="relative pt-5 sm:pt-10 pb-6"
        style={{
          background:
            'linear-gradient(180deg, #E2D2BA 0px, #F1E7D8 180px, #FAF7F2 360px, #FFFFFF 560px)',
        }}
      >
      <div className="container-wide">

        {/* CENTERED HEADER & CLEAN GOLD PILL CATEGORY BAR */}
        <div className="flex flex-col items-center text-center gap-3 sm:gap-4 pt-1 pb-2 sm:py-5">
          <div className="max-w-2xl">
            <h2
              className={`${insightsSerif.className} text-4xl sm:text-5xl md:text-6xl font-medium text-[#2C1810] tracking-tight leading-[1.08]`}
            >
              {t('Koleksi', 'Articles &')}{' '}
              <span className="italic text-[#8C6715]">
                {t('Artikel & Panduan', 'Guides Collection')}
              </span>
            </h2>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1.5 sm:mt-2">
              {t('Temukan wawasan praktis untuk meningkatkan standar layanan dan kenyamanan pelanggan Anda.', 'Find practical insights to elevate your service standards and customer comfort.')}
            </p>
          </div>
          {/* MOBILE: Compact 2x2 Grid of Frosted Warm-Glass Pills */}
          <div className="grid grid-cols-2 gap-1.5 w-full max-w-[290px] sm:hidden">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setDeckIndex(0);
                }}
                className={[
                  'px-2.5 py-1.5 text-[9px] font-bold tracking-wide transition-all rounded-full backdrop-blur-xl border text-center leading-tight shadow-[0_6px_16px_-8px_rgba(44,24,16,0.22)]',
                  activeCategory === cat.id
                    ? 'bg-[#2C1810] text-[#F5D778] border-[#2C1810]'
                    : 'bg-gradient-to-b from-[#FBF8F3]/80 via-[#EAE0D2]/70 to-white/85 text-[#2C1810] border-[#DFD2C0]',
                ].join(' ')}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* DESKTOP: Separated Horizontal Frosted Warm-Glass Pills */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setDeckIndex(0);
                }}
                className={[
                  'whitespace-nowrap shrink-0 px-5 py-2 text-xs font-bold tracking-wider transition-all rounded-full backdrop-blur-xl border shadow-[0_6px_18px_-8px_rgba(44,24,16,0.2)]',
                  activeCategory === cat.id
                    ? 'bg-[#2C1810] text-[#F5D778] border-[#2C1810]'
                    : 'bg-gradient-to-b from-[#FBF8F3]/80 via-[#EAE0D2]/70 to-white/85 hover:from-white hover:to-[#F4ECE0] text-[#2C1810] border-[#DFD2C0] hover:border-[#C9A84C]',
                ].join(' ')}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* UNIFORM GLASS BENTO GRID — 2 cols on mobile, 3 cols on desktop (no tilt) */}
        {filteredArticles.length > 0 ? (
          <>
            {/* MOBILE ONLY: Multi-Direction Swipe Stacked Card Deck (shrink & fade out smoothly) */}
            <div className="sm:hidden mt-3">
              {(() => {
                const total = filteredArticles.length;
                const safeIdx = deckIndex % total;
                const handleNextDeck = () => setDeckIndex((prev) => (prev + 1) % total);
                const dragDist = Math.hypot(drag.x, drag.y);
                const isDragging = dragDist > 0;

                return (
                  <div className="max-w-[300px] mx-auto">
                    <div
                      className="relative h-[435px] pt-16 select-none touch-none"
                      style={{ perspective: '900px' }}
                      onTouchStart={(e) => {
                        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                        setDrag({ x: 0, y: 0 });
                      }}
                      onTouchMove={(e) => {
                        if (!touchStart.current) return;
                        setDrag({
                          x: e.touches[0].clientX - touchStart.current.x,
                          y: e.touches[0].clientY - touchStart.current.y,
                        });
                      }}
                      onTouchEnd={(e) => {
                        if (!touchStart.current) return;
                        const dx = e.changedTouches[0].clientX - touchStart.current.x;
                        const dy = e.changedTouches[0].clientY - touchStart.current.y;
                        if (Math.hypot(dx, dy) > 55) handleNextDeck();
                        touchStart.current = null;
                        setDrag({ x: 0, y: 0 });
                      }}
                    >
                      {filteredArticles.map((post, idx) => {
                        const rel = (idx - safeIdx + total) % total;
                        if (rel > 2) return null;

                        const isFront = rel === 0;
                        const progress = Math.min(1, dragDist / 170);
                        const baseTranslateY = rel === 0 ? 0 : rel === 1 ? -32 : -60;
                        const translateX = isFront ? drag.x * 0.55 : 0;
                        const translateY = isFront ? drag.y * 0.55 : baseTranslateY;
                        // 3D Paper-fold tilt following swipe direction + shrink
                        const foldRotateX = isFront ? Math.max(-68, Math.min(68, drag.y * -0.45)) : 0;
                        const foldRotateY = isFront ? Math.max(-68, Math.min(68, drag.x * 0.45)) : 0;
                        const foldRotateZ = isFront ? Math.max(-14, Math.min(14, drag.x * 0.08)) : 0;
                        const scale = isFront
                          ? Math.max(0.58, 1 - progress * 0.42)
                          : rel === 1
                          ? 0.92 + progress * 0.08
                          : 0.84 + progress * 0.08;
                        const opacity = isFront
                          ? Math.max(0.08, 1 - progress * 0.92)
                          : rel === 1
                          ? 0.92
                          : 0.78;
                        const blurPx = isFront ? progress * 1.8 : rel === 1 ? 0.6 : 1.4;
                        const zIndex = 30 - rel * 10;

                        return (
                          <div
                            key={post.id}
                            className="absolute inset-x-0 top-16 rounded-[22px] p-3 bg-white/92 backdrop-blur-xl border border-[#DFD2C0] shadow-[0_14px_32px_-14px_rgba(44,24,16,0.26)] will-change-transform"
                            style={{
                              transform: isFront
                                ? `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${foldRotateX}deg) rotateY(${foldRotateY}deg) rotateZ(${foldRotateZ}deg) scale(${scale})`
                                : `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                              transformOrigin: isFront && drag.y < -15 ? 'center top' : 'center center',
                              backfaceVisibility: 'hidden',
                              opacity,
                              filter: blurPx > 0.05 ? `blur(${blurPx}px)` : undefined,
                              zIndex,
                              pointerEvents: isFront ? 'auto' : 'none',
                              transition: isDragging
                                ? 'none'
                                : 'transform 460ms cubic-bezier(0.22,1,0.36,1), opacity 380ms ease, filter 380ms ease',
                            }}
                          >
                            {/* Top Date Badge */}
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#DFD2C0] text-[#2C1810] text-[9px] font-semibold">
                                <Calendar size={9} />
                                {fmtDate(post.publishedAt)}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[9px] text-neutral-500 font-medium">
                                <Clock size={9} /> 4 min
                              </span>
                            </div>

                            <h3 className="font-bold text-[15px] text-[#1D1008] leading-snug line-clamp-3 mb-1.5">
                              {t(post.title, post.titleEn || post.title)}
                            </h3>

                            {post.excerpt && (
                              <p className="text-neutral-600 text-[11px] line-clamp-3 leading-relaxed mb-3">
                                {t(
                                  post.excerpt.replace(/<[^>]*>/g, ''),
                                  post.excerptEn?.replace(/<[^>]*>/g, '') ||
                                    post.excerpt.replace(/<[^>]*>/g, '')
                                )}
                              </p>
                            )}

                            <Link
                              href={'/news/' + post.slug}
                              className="block relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-200"
                            >
                              {post.featuredImage ? (
                                <Image
                                  src={post.featuredImage}
                                  alt={post.title}
                                  fill
                                  className="object-cover"
                                  sizes="300px"
                                  unoptimized
                                />
                              ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-[#2C1810] to-[#1a0f0a] flex items-center justify-center">
                                  <BookOpen size={26} className="text-white/25" />
                                </div>
                              )}
                              <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#1D1008]/90 text-[#F5D778] border border-white/20 flex items-center justify-center shadow-lg">
                                <ArrowUpRight size={13} />
                              </span>
                            </Link>
                          </div>
                        );
                      })}
                    </div>

                    {/* Subtle Swipe Hint */}
                    {total > 1 && (
                      <p className="text-center text-[9px] font-semibold text-[#2C1810]/60 tracking-wider uppercase mt-1">
                        {t('Usap ke segala arah', 'Swipe any direction')} ·{' '}
                        {String(safeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </p>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* DESKTOP GRID — Frosted tinted glass using softly blurred article image */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
              {filteredArticles.map((post) => (
                <Link
                  key={post.id}
                  href={'/news/' + post.slug}
                  className="group relative overflow-hidden flex flex-col justify-between rounded-[24px] p-4 border border-[#DFD2C0] hover:border-[#C9A84C] shadow-[0_14px_32px_-14px_rgba(44,24,16,0.22)] hover:shadow-[0_22px_42px_-14px_rgba(44,24,16,0.32)] transition-all duration-300 hover:-translate-y-1 bg-[#F5EFE6]"
                >
                  {/* Softly blurred ambient image bleed behind frosted layer (matches mobile stacked glass look) */}
                  {post.featuredImage && (
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      <Image
                        src={post.featuredImage}
                        alt=""
                        fill
                        aria-hidden
                        className="object-cover scale-125 blur-2xl opacity-55"
                        sizes="360px"
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FBF8F3]/78 via-[#EFE6DA]/62 to-white/88 backdrop-blur-xl" />

                  {/* Top Date Badge (left) + Read Time (right) */}
                  <div className="relative z-10 mb-3.5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 border border-[#DFD2C0] text-[#2C1810] text-[10px] font-semibold shadow-sm">
                        <Calendar size={10} />
                        <span className="truncate">{fmtDate(post.publishedAt)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#2C1810]/70 font-medium">
                        <Clock size={10} /> 4 min
                      </span>
                    </div>

                    <h3 className="font-bold text-base lg:text-[17px] text-[#1D1008] leading-snug line-clamp-2 mb-1.5 group-hover:text-[#8C6715] transition-colors">
                      {t(post.title, post.titleEn || post.title)}
                    </h3>

                    {post.excerpt && (
                      <p className="text-[#2C1810]/75 text-xs line-clamp-2 leading-relaxed">
                        {t(
                          post.excerpt.replace(/<[^>]*>/g, ''),
                          post.excerptEn?.replace(/<[^>]*>/g, '') ||
                            post.excerpt.replace(/<[^>]*>/g, '')
                        )}
                      </p>
                    )}
                  </div>

                  {/* Bottom Rounded Inset Image + Floating Dark/Gold Circular Icon */}
                  <div className="relative z-10 aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-200 shadow-sm">
                    {post.featuredImage ? (
                      <Image
                        src={post.featuredImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        unoptimized
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#2C1810] to-[#1a0f0a] flex items-center justify-center">
                        <BookOpen size={30} className="text-white/25" />
                      </div>
                    )}

                    <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#1D1008]/90 group-hover:bg-[#C9A84C] text-[#F5D778] group-hover:text-[#1D1008] border border-white/20 flex items-center justify-center shadow-lg transition-all duration-300">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16 sm:py-24 bg-neutral-50 border border-neutral-200 mt-6 sm:mt-10 rounded-2xl">
            <BookOpen size={36} className="text-neutral-400 mx-auto mb-4 sm:w-10 sm:h-10" />
            <p className="text-neutral-600 font-medium text-sm sm:text-base mb-2">{t('Tidak ditemukan artikel yang sesuai.', 'No matching articles found.')}</p>
            <p className="text-neutral-400 text-xs">{t('Coba gunakan kata kunci lain.', 'Try using different keywords.')}</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
