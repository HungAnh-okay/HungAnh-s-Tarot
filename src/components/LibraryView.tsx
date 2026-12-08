import React, { useEffect, useMemo, useState } from 'react';
import { TAROT_DECK } from '../data/tarotDeck';
import { TarotCard, TarotSuit } from '../types/tarot';
import { TarotCardArtwork } from './TarotCardArtwork';

type SuitFilter = 'all' | TarotSuit;

const FILTER_TABS: { id: SuitFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả (78)' },
  { id: 'major', label: 'Bộ Ẩn Chính (22)' },
  { id: 'wands', label: 'Gậy (Wands)' },
  { id: 'cups', label: 'Cốc (Cups)' },
  { id: 'swords', label: 'Kiếm (Swords)' },
  { id: 'pentacles', label: 'Tiền (Pentacles)' },
];

export const LibraryView: React.FC = () => {
  const [activeSuit, setActiveSuit] = useState<SuitFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TAROT_DECK.filter((card) => {
      const matchSuit = activeSuit === 'all' || card.suit === activeSuit;
      if (!matchSuit) return false;
      if (!q) return true;
      const haystack = `${card.numeral} ${card.name} ${card.viName} ${card.suitLabel} ${card.element} ${card.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeSuit, searchQuery]);

  return (
    <section
      aria-label="Thư viện 78 lá bài Tarot"
      className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8"
    >
      {/* Header & Search */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-[26px] sm:text-[34px] leading-[34px] sm:leading-[42px] font-semibold text-cream-text">
              Thư viện 78 Lá Bài Tarot
            </h1>
            <p className="font-body text-[14px] text-on-surface-variant">
              Tra cứu biểu tượng, nguyên tố và thông điệp xuôi — ngược của từng lá bài.
            </p>
          </div>

          <div className="w-full md:w-80">
            <label className="block">
              <span className="sr-only">Tìm kiếm lá bài</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-4 text-outline text-[18px] pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên lá bài hoặc từ khóa..."
                  className="w-full rounded-full bg-celestial-glass border border-outline-variant/70 pl-11 pr-4 py-2.5 text-on-surface placeholder:text-outline font-body text-[14px] focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none transition-colors duration-150"
                />
              </div>
            </label>
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Lọc theo bộ bài"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeSuit === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSuit(tab.id)}
                className={`px-4 py-2 rounded-full font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-gold-accent/20 text-primary border border-gold-accent'
                    : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/60 hover:border-gold-accent/50 hover:text-cream-text'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredCards.length === 0 ? (
        <div className="rounded-[20px] bg-celestial-glass/80 border border-gold-accent/25 p-10 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[32px] text-primary" aria-hidden="true">
            search_off
          </span>
          <p className="font-title text-[18px] text-cream-text">
            Không tìm thấy lá bài phù hợp
          </p>
          <p className="font-body text-[14px] text-on-surface-variant">
            Thử tìm với tên tiếng Anh, tiếng Việt hoặc xóa bộ lọc để xem lại toàn bộ 78 lá.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveSuit('all');
              setSearchQuery('');
            }}
            className="mt-2 px-5 py-2 rounded-full bg-gold-accent/20 text-primary border border-gold-accent font-label text-[12px] font-medium cursor-pointer"
          >
            Xem tất cả 78 lá
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filteredCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              className="text-left h-full rounded-[16px] bg-celestial-glass border border-gold-accent/25 p-4 flex flex-col gap-4 transition-all duration-200 hover:border-gold-accent hover:-translate-y-1 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="w-full rounded-[8px] overflow-hidden bg-indigo-card border border-gold-accent/20">
                <TarotCardArtwork card={card} />
              </div>

              <div className="flex flex-col gap-2.5 flex-1 justify-between w-full">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[11px] font-medium text-primary uppercase tracking-wider">
                    {card.numeral} • {card.suitLabel}
                  </span>
                  <h2 className="font-title text-[14px] leading-5 font-semibold text-cream-text">
                    {card.numeral}. {card.name} — {card.viName}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {card.keywords.slice(0, 2).map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label text-[11px] font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Card Detail Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-card-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-void/80 backdrop-blur-md"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-celestial-glass border border-gold-accent/45 p-6 sm:p-8 shadow-2xl flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-medium text-primary uppercase tracking-wider">
                  {selectedCard.numeral} • {selectedCard.suitLabel} • Nguyên tố {selectedCard.element}
                </span>
                <h2
                  id="modal-card-title"
                  className="font-headline text-[22px] sm:text-[26px] font-semibold text-cream-text"
                >
                  {selectedCard.numeral}. {selectedCard.name} — {selectedCard.viName}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Đóng chi tiết lá bài"
                onClick={() => setSelectedCard(null)}
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/50 text-on-surface-variant hover:text-cream-text hover:border-gold-accent flex items-center justify-center shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <div className="w-48 md:w-full mx-auto rounded-[14px] bg-indigo-card border border-gold-accent/40 p-2">
                <TarotCardArtwork card={selectedCard} />
              </div>

              <div className="md:col-span-2 flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {selectedCard.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/50 text-on-surface-variant font-label text-[12px] font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>

                <div className="rounded-[14px] bg-surface-container-low/70 border border-outline-variant/40 p-4 flex flex-col gap-1.5">
                  <h3 className="font-title text-[15px] font-semibold text-primary">
                    Thông điệp lá xuôi (Upright)
                  </h3>
                  <p className="font-body text-[14px] leading-relaxed text-on-surface">
                    {selectedCard.uprightMeaning}
                  </p>
                </div>

                <div className="rounded-[14px] bg-surface-container-low/70 border border-outline-variant/40 p-4 flex flex-col gap-1.5">
                  <h3 className="font-title text-[15px] font-semibold text-secondary">
                    Thông điệp lá ngược (Reversed)
                  </h3>
                  <p className="font-body text-[14px] leading-relaxed text-on-surface">
                    {selectedCard.reversedMeaning}
                  </p>
                </div>

                <div className="rounded-[14px] bg-indigo-card border border-gold-accent/40 p-4 flex flex-col gap-1">
                  <h3 className="font-title text-[14px] font-semibold text-cream-text">
                    Câu hỏi tự vấn
                  </h3>
                  <p className="font-body text-[14px] text-cream-text/90 italic">
                    “{selectedCard.reflectionPrompt}”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
