import { useEffect, useRef, useState, useCallback, type ReactNode } from 'react';
import { ChevronDown, Check, Code2, Briefcase, Mail, CheckCircle2 } from 'lucide-react';
import { NAV_ITEMS, PROFILE, type PageId } from '../data/portfolio';
import { AvatarImage } from './AvatarImage';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  toastMessage: string | null;
  children: ReactNode;
}

export function Layout({
  currentPage,
  onNavigate,
  toastMessage,
  children,
}: LayoutProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const progressBarRef = useRef<HTMLDivElement>(null);
  const parallaxRefs = useRef<(HTMLDivElement | SVGSVGElement | null)[]>([]);
  const [hoveredNav, setHoveredNav] = useState<PageId | null>(null);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Sliding underline indicator
  const moveIndicator = useCallback((pageId: PageId, instant = false) => {
    const indicator = indicatorRef.current;
    const nav = navRef.current;
    const target = tabRefs.current[pageId];
    if (!indicator || !nav || !target) return;

    if (instant) {
      indicator.style.transition = 'none';
    }
    const navRect = nav.getBoundingClientRect();
    const tabRect = target.getBoundingClientRect();
    const left = tabRect.left - navRect.left + nav.scrollLeft + 8;
    const width = Math.max(20, tabRect.width - 16);
    indicator.style.width = `${width}px`;
    indicator.style.transform = `translateX(${left}px)`;

    if (instant) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  }, []);

  useEffect(() => {
    moveIndicator(hoveredNav ?? currentPage, false);
  }, [currentPage, hoveredNav, moveIndicator]);

  useEffect(() => {
    const onResize = () => moveIndicator(currentPage, true);
    moveIndicator(currentPage, true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => moveIndicator(currentPage, true));
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [currentPage, moveIndicator]);

  // Top scroll progress bar
  useEffect(() => {
    let ticking = false;
    function updateProgress() {
      ticking = false;
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  // Subtle mouse parallax drift on ambient objects
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ticking = false;
    let lastX = 0;
    let lastY = 0;
    const speeds = [0.015, -0.015, 0.03, -0.025, 0.02, -0.03, 0.02];

    function onMouseMove(e: MouseEvent) {
      lastX = e.clientX / window.innerWidth - 0.5;
      lastY = e.clientY / window.innerHeight - 0.5;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          ticking = false;
          parallaxRefs.current.forEach((el, idx) => {
            if (!el) return;
            const speed = speeds[idx] ?? 0.02;
            const dx = (lastX * speed * 600).toFixed(1);
            const dy = (lastY * speed * 600).toFixed(1);
            el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          });
        });
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  const footerNav = NAV_ITEMS.slice(0, 5);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Top Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 h-1 z-[60] pointer-events-none origin-left scale-x-0"
        style={{
          background:
            'linear-gradient(90deg, #A9D7EE 0%, #5D5FEF 55%, #DFC7F2 100%)',
        }}
      />

      {/* Subtle Ambient Margin Objects */}
      <div
        aria-hidden="true"
        className="no-print fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <div
          ref={(el) => {
            parallaxRefs.current[0] = el;
          }}
          className="ambient-dot-grid absolute top-28 left-4 w-28 h-28 opacity-[0.07]"
        />
        <div
          ref={(el) => {
            parallaxRefs.current[1] = el;
          }}
          className="ambient-dot-grid absolute bottom-32 right-6 w-32 h-24 opacity-[0.07]"
        />
        <svg
          ref={(el) => {
            parallaxRefs.current[2] = el;
          }}
          className="animate-float-slow hidden xl:block absolute top-40 left-8 w-6 h-6 opacity-70"
          viewBox="0 0 24 24"
          fill="#A9D7EE"
          stroke="#1A1A1A"
          strokeWidth="1.5"
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
        <div
          ref={(el) => {
            parallaxRefs.current[3] = el;
          }}
          className="animate-float-reverse hidden xl:block absolute top-72 right-10 w-4 h-4 rounded-full bg-pastel-lavender border border-outline opacity-75"
        />
        <div
          ref={(el) => {
            parallaxRefs.current[4] = el;
          }}
          className="animate-float-slow hidden xl:block absolute top-[58%] left-10 w-10 h-4 rounded-full border border-outline/40 bg-pastel-mint/40"
        />
        <svg
          ref={(el) => {
            parallaxRefs.current[5] = el;
          }}
          className="animate-float-reverse hidden xl:block absolute bottom-44 right-12 w-5 h-5 opacity-65"
          viewBox="0 0 24 24"
          fill="#D8B78E"
          stroke="#1A1A1A"
          strokeWidth="1.5"
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
        <div
          ref={(el) => {
            parallaxRefs.current[6] = el;
          }}
          className="animate-float-slow hidden xl:block absolute bottom-28 left-14 w-3 h-3 rounded-full bg-pastel-blue border border-outline opacity-75"
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Persistent Two-Row Light Header */}
        <header className="sticky top-0 z-50 bg-surface-container-low/85 backdrop-blur-md border-b border-outline">
          <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl">
            {/* Top Row: Brand Name + Go to page */}
            <div className="h-16 flex items-center justify-between gap-gutter-lg border-b border-outline-variant">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-full cursor-pointer"
              >
                <AvatarImage
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.name}
                  className="w-9 h-9 rounded-full object-cover object-center border border-outline shrink-0"
                />
                <span className="font-display text-sm sm:text-headline-sm uppercase tracking-wider text-on-surface whitespace-nowrap">
                  {PROFILE.name}
                </span>
              </button>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-surface-container border border-outline-variant font-label text-label-md text-on-surface transition-colors duration-150 hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap cursor-pointer"
                >
                  <span>Go to page</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {dropdownOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 rounded-lg bg-surface-container border border-outline shadow-sm py-2 z-50"
                  >
                    {NAV_ITEMS.map((item) => {
                      const active = item.id === currentPage;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setDropdownOpen(false);
                            onNavigate(item.id);
                          }}
                          className={`w-full flex items-center justify-between px-4 py-2.5 text-left font-label text-label-md transition-colors cursor-pointer ${
                            active
                              ? 'font-bold text-secondary bg-primary-container/60'
                              : 'text-on-surface hover:bg-surface-container-low'
                          }`}
                        >
                          <span>{item.dropdownLabel}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Second Row: Centered Navigation Links with Sliding Indicator */}
            <nav
              ref={navRef}
              aria-label="Primary Navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="relative flex items-center justify-start sm:justify-center gap-1 sm:gap-4 md:gap-6 overflow-x-auto"
            >
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-1 rounded-t-full bg-secondary transition-all duration-300 ease-out"
              />
              {NAV_ITEMS.map((item) => {
                const active = item.id === currentPage;
                return (
                  <button
                    key={item.id}
                    type="button"
                    ref={(el) => {
                      tabRefs.current[item.id] = el;
                    }}
                    aria-current={active ? 'page' : undefined}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onFocus={() => setHoveredNav(item.id)}
                    onBlur={() => setHoveredNav(null)}
                    onClick={() => onNavigate(item.id)}
                    className={`relative px-3 py-3.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer ${
                      active
                        ? 'font-bold text-on-surface'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main
          key={currentPage}
          className="page-enter flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg lg:px-gutter-xl py-12 lg:py-section flex flex-col gap-12 lg:gap-section"
        >
          {children}
        </main>

        {/* Persistent Clean Footer with Electric Indigo Social Buttons */}
        <footer className="border-t border-outline bg-surface-container-low">
          <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-gutter-xl py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <span className="font-display text-headline-sm uppercase text-on-surface">
                {PROFILE.name}
              </span>
              <span className="font-body text-body-md text-on-surface-variant">
                Faculty of Information and Communication Technology (FTMK), UTeM · Melaka, Malaysia
              </span>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
              {footerNav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    item.id === currentPage
                      ? 'text-on-surface font-bold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-secondary text-on-secondary transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline"
              >
                <Code2 className="w-[18px] h-[18px]" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-secondary text-on-secondary transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline"
              >
                <Briefcase className="w-[18px] h-[18px]" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-secondary text-on-secondary transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline"
              >
                <Mail className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`no-print pointer-events-none fixed bottom-6 right-6 z-[70] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-on-primary border border-outline shadow-[3px_3px_0px_#5D5FEF] font-label text-label-md transition-all duration-200 ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <CheckCircle2 className="w-[18px] h-[18px] text-pastel-mint shrink-0" />
        <span>{toastMessage ?? 'Copied!'}</span>
      </div>
    </div>
  );
}
