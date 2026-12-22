import { ArrowLeft, ArrowRight, Maximize2, Minimize2, RotateCw, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '@/src/components/BrandLogo';
import type { DesktopTvState } from '@/src/lib/desktop';
import type { NavSection } from '@/src/types/media';

interface TopBarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onOpenSearch: () => void;
  solid?: boolean;
  desktopTvState?: DesktopTvState;
  onDesktopTvAction?: (action: 'back' | 'forward' | 'reload' | 'theater' | 'close') => void;
}

const NAV_ITEMS: Array<{ id: NavSection; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'movies-tv', label: 'Movies & TV Shows' },
  { id: 'sports', label: 'Sports' },
  { id: 'tv', label: 'TV' },
  { id: 'mylist', label: 'My List' },
];

export function TopBar({
  activeSection,
  onSelectSection,
  onOpenSearch,
  solid = false,
  desktopTvState,
  onDesktopTvAction,
}: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-250 ${
        solid || scrolled
          ? 'kino-glass-bar'
          : 'bg-gradient-to-b from-[#050609]/92 via-[#050609]/52 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-6">
        {/* Creative Telenet-style IkBetaalJustNiksNET brand mark & wordmark */}
        <button
          type="button"
          onClick={() => onSelectSection('home')}
          aria-label="IkBetaalJustNiksNET Home"
          className="group inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BrandLogo />
        </button>

        {/* Sculpted recessed navigation pill track */}
        <nav
          className="hidden md:flex items-center gap-1 p-1 rounded-full kino-segmented"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'kino-segment-active font-semibold'
                    : 'text-[#A4ACBC] hover:text-[#F5F6F8] hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {desktopTvState?.open && onDesktopTvAction && (
            <div className="flex items-center gap-1 p-1 rounded-full kino-segmented mr-1">
              <button
                type="button"
                onClick={() => onDesktopTvAction('back')}
                disabled={!desktopTvState.canGoBack}
                aria-label="Back"
                className="w-7 h-7 rounded-full hover:bg-white/[0.12] disabled:opacity-30 flex items-center justify-center text-[#F5F6F8] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDesktopTvAction('forward')}
                disabled={!desktopTvState.canGoForward}
                aria-label="Forward"
                className="w-7 h-7 rounded-full hover:bg-white/[0.12] disabled:opacity-30 flex items-center justify-center text-[#F5F6F8] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDesktopTvAction('reload')}
                aria-label="Reload view"
                className="w-7 h-7 rounded-full hover:bg-white/[0.12] flex items-center justify-center text-[#F5F6F8] transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDesktopTvAction('theater')}
                aria-label={desktopTvState.theaterMode === false ? 'Focus stream only' : 'Show full page'}
                className="px-2.5 h-7 rounded-full hover:bg-white/[0.12] flex items-center gap-1.5 text-xs font-medium text-[#F5F6F8] transition-colors cursor-pointer whitespace-nowrap"
              >
                {desktopTvState.theaterMode === false ? (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Stream Only</span>
                  </>
                ) : (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Full Page</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onDesktopTvAction('close')}
                aria-label="Close TV view"
                className="px-2.5 h-7 rounded-full bg-white/[0.12] hover:bg-white/[0.22] flex items-center gap-1 text-xs font-medium text-[#F5F6F8] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Close TV</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenSearch}
            className="kino-btn-accent inline-flex items-center gap-2 pl-3.5 pr-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Search library"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-medium bg-black/25 border border-white/20 text-white/90 leading-none">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Compact sculpted mobile nav track */}
      <nav
        className="flex md:hidden items-center gap-1.5 px-4 pb-2.5 overflow-x-auto no-scrollbar"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'kino-segment-active font-semibold'
                  : 'text-[#A4ACBC] bg-white/[0.05] border border-white/[0.06]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
