import { ChevronLeft, ChevronRight, Film, Flame, Play } from 'lucide-react';
import { useRef } from 'react';
import { MediaImage } from '@/src/components/MediaImage';
import { paletteForTitle } from '@/src/lib/api';
import type { MediaItem, TopTenEntry } from '@/src/types/media';

interface TopTenRowProps {
  title: string;
  subtitle?: string;
  entries: TopTenEntry[];
  onSelect: (item: MediaItem) => void;
  onPlay: (item: MediaItem) => void;
  onWatchTrailer: (item: MediaItem) => void;
}

export function TopTenRow({
  title,
  subtitle,
  entries,
  onSelect,
  onPlay,
  onWatchTrailer,
}: TopTenRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (entries.length === 0) return null;

  const scrollByAmount = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * node.clientWidth * 0.78, behavior: 'smooth' });
  };

  return (
    <section className="kino-animate-in space-y-4">
      <div className="flex items-end justify-between gap-4 px-5 md:px-10 max-w-[1440px] mx-auto">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-500/20 border border-red-400/40 text-[10px] font-mono font-bold uppercase tracking-wider text-red-300">
              <Flame className="w-3 h-3 fill-current" aria-hidden="true" />
              Top 10
            </span>
            <h2 className="font-display text-lg md:text-xl font-bold tracking-tight text-[#F5F6F8]">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-xs text-[#8A93A2]">{subtitle}</p>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label={`Scroll ${title} left`}
            className="kino-btn-glass w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label={`Scroll ${title} right`}
            className="kino-btn-glass w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div
          ref={scrollerRef}
          className="flex gap-3 md:gap-5 overflow-x-auto no-scrollbar pb-3 pt-1 snap-x snap-mandatory"
        >
          {entries.slice(0, 10).map(({ rank, item: rawItem }) => {
            const item: MediaItem = {
              ...rawItem,
              tone: paletteForTitle(rawItem.kind, rawItem.id),
            };
            return (
            <article
              key={`top10-${rank}-${item.kind}-${item.id}`}
              className="group relative snap-start shrink-0 flex items-end pl-12 sm:pl-14 md:pl-16 w-[212px] sm:w-[238px] md:w-[258px] cursor-pointer"
              onClick={() => onSelect(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Number ${rank}: ${item.title}`}
            >
              {/* Giant Netflix-style rank numeral */}
              <span
                aria-hidden="true"
                className="kino-rank-number select-none pointer-events-none absolute left-0 bottom-[-10px] z-0 font-display font-extrabold leading-none transition-all duration-300 group-hover:scale-105 group-hover:-translate-x-1"
                style={{
                  fontSize: rank === 10 ? 'clamp(6rem, 9vw, 8.2rem)' : 'clamp(7rem, 10.5vw, 9.6rem)',
                  letterSpacing: rank === 10 ? '-0.11em' : '-0.06em',
                }}
              >
                {rank}
              </span>

              {/* Poster card */}
              <div className="kino-tile relative z-10 w-full aspect-[2/3] rounded-2xl overflow-hidden bg-[#10131B] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_50px_-14px_rgba(99,102,241,0.45)]">
                <MediaImage
                  item={item}
                  variant="poster"
                  className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Top crimson subtle indicator on #1–#3 */}
                {rank <= 3 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-red-500 via-red-400 to-indigo-500"
                  />
                )}

                {/* Hover overlay actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-3 gap-2">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white line-clamp-1">{item.title}</p>
                    <p className="text-[10px] font-mono text-[#C5CBD6] tabular-nums">
                      {item.kind === 'tv' ? 'Series' : 'Movie'}
                      {item.year ? ` · ${item.year}` : ''}
                      {item.rating ? ` · ${item.rating.toFixed(1)}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlay(item);
                      }}
                      className="kino-btn-accent flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer"
                    >
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>Play</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onWatchTrailer(item);
                      }}
                      aria-label={`Trailer for ${item.title}`}
                      className="kino-btn-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Film className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
