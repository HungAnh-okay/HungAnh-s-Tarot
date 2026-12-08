import React from 'react';
import { AppView } from '../types/tarot';

interface HeaderProps {
  currentView: AppView;
  journalCount: number;
  onNavigate: (view: AppView) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, journalCount, onNavigate }) => {
  const isReadingActive = currentView === 'landing' || currentView === 'table' || currentView === 'result';

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-[14px] leading-5 font-semibold text-primary border-b border-gold-accent pb-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer'
      : 'font-label text-[14px] leading-5 font-semibold text-on-surface-variant hover:text-cream-text pb-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <header className="sticky top-0 z-30 border-b border-gold-accent/15 bg-obsidian-void/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-18 sm:h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-celestial-glass border border-gold-accent/40 text-primary shrink-0">
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              dark_mode
            </span>
          </span>
          <span className="font-headline text-[20px] leading-7 font-semibold text-cream-text tracking-wide">
            Mầm Tarot
          </span>
        </button>

        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            aria-current={isReadingActive ? 'page' : undefined}
            className={navLinkClass(isReadingActive)}
          >
            Rút bài
          </button>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            aria-current={currentView === 'library' ? 'page' : undefined}
            className={navLinkClass(currentView === 'library')}
          >
            Thư viện 78 lá
          </button>
          <button
            type="button"
            onClick={() => onNavigate('journal')}
            aria-current={currentView === 'journal' ? 'page' : undefined}
            className={navLinkClass(currentView === 'journal')}
          >
            Nhật ký
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('journal')}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-celestial-glass text-cream-text border border-gold-accent/35 font-label text-[12px] font-medium transition-colors duration-150 hover:border-gold-accent hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px] text-primary" aria-hidden="true">
              history
            </span>
            <span>Lịch sử ({journalCount})</span>
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Điều hướng di động"
        className="flex md:hidden items-center justify-center gap-6 px-4 py-2 border-t border-gold-accent/10 bg-obsidian-void/90"
      >
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className={navLinkClass(isReadingActive)}
        >
          Rút bài
        </button>
        <button
          type="button"
          onClick={() => onNavigate('library')}
          className={navLinkClass(currentView === 'library')}
        >
          Thư viện 78 lá
        </button>
        <button
          type="button"
          onClick={() => onNavigate('journal')}
          className={navLinkClass(currentView === 'journal')}
        >
          Nhật ký
        </button>
      </nav>
    </header>
  );
};
