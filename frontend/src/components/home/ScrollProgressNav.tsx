'use client';

import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'section-categories', num: '01', label: 'Kategori' },
  { id: 'section-custom', num: '02', label: 'Custom' },
  { id: 'section-why', num: '03', label: 'Keunggulan' },
  { id: 'section-projects', num: '04', label: 'Proyek' },
];

export function ScrollProgressNav() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('section-hero');
      const threshold = hero ? hero.offsetHeight * 0.65 : 350;
      setShowNav(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Scroll section navigator"
      className={`fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-4 transition-all duration-300 ${
        showNav ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'
      }`}
    >
      {/* Vertical connecting line */}
      <span className="pointer-events-none absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#2C1810]/25" />

      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            aria-label={`${sec.num} - ${sec.label}`}
            className="group relative flex items-center justify-center w-5 h-5 focus:outline-none"
          >
            {/* Floating Label Pill (left of dot) */}
            <span
              className={`absolute right-7 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider transition-all duration-300 ${
                isActive
                  ? 'opacity-100 translate-x-0 bg-[#2C1810]/90 text-[#F5D778] border border-[#C9A84C]/50 shadow-md'
                  : 'opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 bg-[#2C1810]/85 text-white'
              }`}
            >
              {sec.num} - {sec.label}
            </span>

            {/* Hollow Ring -> Filled Gold Active Dot */}
            <span
              className={`relative z-10 block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-3.5 h-3.5 bg-[#C9A84C] border-2 border-[#F5D778] shadow-[0_0_12px_rgba(201,168,76,0.65)]'
                  : 'w-2.5 h-2.5 bg-white border-[1.5px] border-[#2C1810]/45 group-hover:border-[#C9A84C]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
