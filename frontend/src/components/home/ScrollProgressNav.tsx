'use client';

import { useEffect, useRef, useState } from 'react';

const SECTIONS = [
  { id: 'section-categories', num: '01', label: 'Kategori' },
  { id: 'section-custom', num: '02', label: 'Custom' },
  { id: 'section-why', num: '03', label: 'Keunggulan' },
  { id: 'section-projects', num: '04', label: 'Proyek' },
];

export function ScrollProgressNav() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastActiveRef = useRef<string | null>(null);

  useEffect(() => {
    const showBadgeTemporarily = (id: string) => {
      setActiveId(id);
      setVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, 1600);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!current?.target?.id) return;
        const id = current.target.id;

        if (id !== lastActiveRef.current) {
          lastActiveRef.current = id;
          showBadgeTemporarily(id);
        }
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Reset when scrolled back up to Hero
    const handleScroll = () => {
      const hero = document.getElementById('section-hero');
      const threshold = hero ? hero.offsetHeight * 0.5 : 280;
      if (window.scrollY < threshold) {
        lastActiveRef.current = null;
        setVisible(false);
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const activeSection = SECTIONS.find((s) => s.id === activeId);

  return (
    <div
      aria-live="polite"
      className={`fixed right-3 sm:right-6 top-24 sm:top-28 z-40 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible && activeSection
          ? 'opacity-100 translate-x-0'
          : 'opacity-0 translate-x-6'
      }`}
    >
      {activeSection && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2C1810]/92 backdrop-blur-sm text-[#F5D778] border border-[#C9A84C]/60 shadow-[0_8px_24px_-6px_rgba(44,24,16,0.45)] text-[10px] sm:text-xs font-bold tracking-wider whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
          {activeSection.num} - {activeSection.label}
        </span>
      )}
    </div>
  );
}
