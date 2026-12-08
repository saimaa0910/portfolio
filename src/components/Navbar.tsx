import { ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_TABS, PROFILE, type TabId } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export function Navbar({ theme, onToggleTheme, activeTab, onSelectTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = activeTab === 'home';
  const isLight = theme === 'light';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleTabClick = (tab: TabId) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  const headerTone = isHome
    ? scrolled
      ? isLight
        ? 'fixed top-0 left-0 border-b border-black/10 bg-[#F7F7FA]/90 text-[#0A0A0D] backdrop-blur-md'
        : 'fixed top-0 left-0 border-b border-[#F0F0FA]/15 bg-black/85 text-[#F0F0FA] backdrop-blur-md'
      : isLight
        ? 'fixed top-0 left-0 bg-gradient-to-b from-[#F7F7FA]/95 via-[#F7F7FA]/75 to-transparent text-[#0A0A0D]'
        : 'fixed top-0 left-0 bg-gradient-to-b from-black/85 via-black/45 to-transparent text-[#F0F0FA]'
    : 'sticky top-0 border-b border-black/10 bg-[#F7F7FA]/95 text-[#0A0A0D] backdrop-blur-md dark:border-[#F0F0FA]/15 dark:bg-black/95 dark:text-[#F0F0FA]';

  const controlBtnTone =
    isHome && !isLight
      ? 'border-[#F0F0FA]/30 text-[#F0F0FA] hover:border-[#F0F0FA] hover:bg-[#F0F0FA] hover:text-black'
      : 'border-black/25 text-[#0A0A0D] hover:bg-[#0A0A0D] hover:text-white dark:border-[#F0F0FA]/30 dark:text-[#F0F0FA] dark:hover:bg-[#F0F0FA] dark:hover:text-black';

  return (
    <>
      <header className={`no-print z-50 w-full transition-all duration-300 ${headerTone}`}>
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
          {/* Stylized Minimalist Wordmark */}
          <button
            type="button"
            onClick={() => handleTabClick('home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="Sai Mukhesh Maamidala Home"
          >
            <span className="font-display text-lg font-bold uppercase tracking-[0.26em] sm:text-xl">
              {PROFILE.shortName}
            </span>
            <svg
              viewBox="0 0 36 16"
              className="h-3.5 w-8 shrink-0 opacity-90 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 14C10 6 21 2 35 1"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            role="tablist"
            aria-label="Portfolio sections"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative py-1 text-[12px] font-semibold uppercase tracking-[0.14em] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-current transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors sm:inline-flex ${controlBtnTone}`}
              title="Open Resume / CV (Google Drive)"
            >
              <span>RESUME</span>
              <ExternalLink className="h-3 w-3 opacity-75" />
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${controlBtnTone}`}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`flex h-8 w-8 items-center justify-center rounded-full border lg:hidden ${controlBtnTone}`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Overlay Menu on Mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center bg-[#F7F7FA]/98 px-8 text-[#0A0A0D] backdrop-blur-md lg:hidden dark:bg-black/95 dark:text-[#F0F0FA]">
          <nav
            aria-label="Mobile portfolio tabs"
            role="tablist"
            className="flex flex-col divide-y divide-black/15 dark:divide-[#F0F0FA]/15"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(tab.id)}
                  className={`py-4 text-right text-sm font-semibold uppercase tracking-[0.18em] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-end gap-2 py-4 text-right text-sm font-semibold uppercase tracking-[0.18em] opacity-80 transition-opacity hover:opacity-100"
            >
              <span>RESUME / CV</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
