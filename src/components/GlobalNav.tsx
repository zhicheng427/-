import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CHAPTERS } from '../types/data';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Top-bar quick jumps (5 concise editorial anchors so desktop header remains crisp single-line)
const QUICK_NAV_IDS = [
  'chapter-02',
  'chapter-03',
  'chapter-05',
  'chapter-07',
  'chapter-09',
];

export function GlobalNav() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('chapter-01');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = CHAPTERS.map((chapter) => document.getElementById(chapter.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.08, 0.2, 0.45],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen]);

  const scrollToChapter = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    setIsDrawerOpen(false);
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const quickNavChapters = CHAPTERS.filter((c) => QUICK_NAV_IDS.includes(c.id));
  const activeChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || isDrawerOpen
          ? 'bg-[#F7F5F0]/95 backdrop-blur-sm border-b border-[#D8D2C7]'
          : 'bg-[#F7F5F0]/80 backdrop-blur-[2px] border-b border-transparent'
      }`}
    >
      {/* Top reading progress bar */}
      <div
        className="h-[2.5px] w-full bg-[#EAE6DF] overflow-hidden"
        role="progressbar"
        aria-label="閱讀進度"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
      >
        <div
          className="h-full origin-left bg-[#202522] will-change-transform"
          style={{
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>

      {/* 3-Zone Top Bar */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-8 h-14">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#chapter-01"
          onClick={(e) => {
            e.preventDefault();
            scrollToChapter('chapter-01');
          }}
          className="font-editorial text-[15px] sm:text-base font-semibold tracking-tight text-[#202522] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#508BA2]"
        >
          不生，是不想還是不敢？
        </a>

        {/* Zone 2: Clean single-line quick chapter links (Desktop) */}
        <nav aria-label="主要章節快速導覽" className="hidden lg:flex items-center gap-6">
          {quickNavChapters.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToChapter(chapter.id);
                }}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#508BA2] ${
                  isActive
                    ? 'text-[#202522] font-medium'
                    : 'text-[#5A605C] hover:text-[#202522]'
                }`}
              >
                <span className="font-num text-[11px] tracking-wider text-[#A0A0A0] mr-1.5">
                  {chapter.code.replace('CH ', '')}
                </span>
                {chapter.shortTitle}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#202522] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Collapsible full 9-chapter directory toggle */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-expanded={isDrawerOpen}
            aria-controls="collapsible-chapter-menu"
            className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] text-xs sm:text-[13px] font-medium text-[#202522] border border-[#D8D2C7] bg-[#F7F5F0] hover:bg-[#EAE6DF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#508BA2]"
          >
            <span className="hidden sm:inline">
              全九章目錄（<span className="font-num">{activeChapter.code}</span>）
            </span>
            <span className="sm:hidden font-num">{activeChapter.code}</span>
            {isDrawerOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <>
                <ChevronDown className="hidden sm:block h-3.5 w-3.5" aria-hidden="true" />
                <Menu className="sm:hidden h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Full 9-Chapter Navigation Panel */}
      {isDrawerOpen && (
        <div
          id="collapsible-chapter-menu"
          className="border-t border-[#D8D2C7] bg-[#F7F5F0] shadow-[0_12px_32px_rgba(32,37,34,0.06)] max-h-[82svh] overflow-y-auto"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8D2C7] pb-3 mb-4">
              <p className="text-xs tracking-[0.14em] text-[#5A605C]">
                專題九章目錄 · 淡江大學大眾傳播學系「光宗耀組」
              </p>
              <span className="font-num text-xs text-[#5A605C]">
                閱讀進度 {Math.round(scrollProgress * 100)}%
              </span>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
              {CHAPTERS.map((chapter) => {
                const isActive = activeId === chapter.id;
                return (
                  <li key={chapter.id} className="border-b border-[#EAE6DF]">
                    <button
                      type="button"
                      onClick={() => scrollToChapter(chapter.id)}
                      className={`w-full text-left py-3 min-h-[44px] flex items-start justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#508BA2] ${
                        isActive ? 'text-[#202522]' : 'text-[#5A605C] hover:text-[#202522]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-num tracking-wider">
                          <span
                            className={
                              isActive ? 'text-[#508BA2] font-semibold' : 'text-[#A0A0A0]'
                            }
                          >
                            {chapter.code}
                          </span>
                          <span aria-hidden="true" className="text-[#D8D2C7]">
                            ·
                          </span>
                          <span className="font-sans text-[11px] text-[#8B8F8C]">
                            {chapter.part}
                          </span>
                          {isActive && (
                            <>
                              <span aria-hidden="true" className="text-[#D8D2C7]">
                                ·
                              </span>
                              <span className="font-sans text-[#508BA2] font-medium">
                                目前閱讀
                              </span>
                            </>
                          )}
                        </div>
                        <p
                          className={`mt-1 text-sm font-editorial ${
                            isActive ? 'font-semibold text-[#202522]' : 'text-[#202522]/85'
                          }`}
                        >
                          {chapter.fullTitle}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </header>
  );
}
