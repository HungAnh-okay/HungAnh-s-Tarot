import React, { useState } from 'react';
import { DrawnCard, TopicId } from '../types/tarot';
import { TarotCardArtwork } from './TarotCardArtwork';

interface ResultViewProps {
  topic: TopicId;
  question: string;
  drawnCards: DrawnCard[];
  onStartNewReading: () => void;
  onSaveToJournal: (note: string) => void;
}

function getTopicPerspective(card: DrawnCard, topic: TopicId): string {
  if (topic === 'Tình cảm') return card.loveMeaning;
  if (topic === 'Học tập & Sự nghiệp') return card.careerMeaning;
  return card.growthMeaning;
}

export const ResultView: React.FC<ResultViewProps> = ({
  topic,
  question,
  drawnCards,
  onStartNewReading,
  onSaveToJournal,
}) => {
  const [activeTab, setActiveTab] = useState<number>(drawnCards.length > 1 ? 1 : 0);
  const [note, setNote] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const isOverview = activeTab === drawnCards.length;
  const currentCard = drawnCards[Math.min(activeTab, drawnCards.length - 1)];

  const showTemporaryStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleSave = () => {
    onSaveToJournal(note.trim());
    showTemporaryStatus('Đã lưu trải bài vào Nhật ký!');
  };

  const handleShare = async () => {
    const summaryLines = [
      `Mầm Tarot — ${topic}`,
      `Câu hỏi: "${question}"`,
      ...drawnCards.map(
        (c) =>
          `• ${c.position}: ${c.numeral}. ${c.name} — ${c.viName} (${
            c.isReversed ? 'Ngược' : 'Xuôi'
          })`
      ),
    ];
    if (note.trim()) summaryLines.push(`Ghi chú: ${note.trim()}`);
    const shareText = summaryLines.join('\n');

    try {
      if (navigator.share) {
        await navigator.share({ title: 'Mầm Tarot — Kết quả trải bài', text: shareText });
        showTemporaryStatus('Đã chia sẻ kết quả trải bài!');
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        showTemporaryStatus('Đã sao chép kết quả trải bài vào bộ nhớ tạm!');
        return;
      }
    } catch {
      // User cancelled native share or clipboard unavailable
    }
    showTemporaryStatus('Đã chuẩn bị thẻ kết quả để lưu giữ!');
  };

  const buildOverviewNarrative = () => {
    if (drawnCards.length === 1) {
      const c = drawnCards[0];
      return `Trải bài 1 lá xoay quanh thông điệp của ${c.numeral}. ${c.name} (${c.viName}) ở trạng thái ${
        c.isReversed ? 'ngược' : 'xuôi'
      }. ${c.isReversed ? c.reversedMeaning : c.uprightMeaning}`;
    }

    const [first, second, third] = drawnCards;
    return `Hành trình trải bài đi từ nền tảng "${first.position}" với năng lượng của ${first.name} (${
      first.isReversed ? 'Ngược' : 'Xuôi'
    }), qua điểm nhấn "${second.position}" cùng ${second.name} (${
      second.isReversed ? 'Ngược' : 'Xuôi'
    }), và mở ra hướng chuyển biến ở "${third.position}" với ${third.name} (${
      third.isReversed ? 'Ngược' : 'Xuôi'
    }). Hãy kết nối ba mảnh ghép này với cảm nhận hiện tại của bạn để chọn bước đi an yên nhất.`;
  };

  return (
    <section
      aria-label="Kết quả lật bài và giải nghĩa"
      className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8"
    >
      {/* Top Section: Question & Revealed Cards */}
      <div className="flex flex-col items-center gap-6">
        <div className="text-center flex flex-col items-center gap-1.5">
          <span className="font-label text-[12px] font-medium text-primary">
            Chủ đề: {topic}
          </span>
          <h1 className="font-headline text-[26px] sm:text-[34px] leading-[34px] sm:leading-[42px] font-semibold text-cream-text text-balance">
            “{question}”
          </h1>
        </div>

        <div
          className={
            drawnCards.length === 1
              ? 'grid grid-cols-1 gap-6 w-full max-w-xs mx-auto items-start'
              : 'grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mx-auto items-start'
          }
        >
          {drawnCards.map((card, idx) => {
            const active = activeTab === idx;
            return (
              <button
                key={`${card.id}-${idx}`}
                type="button"
                onClick={() => setActiveTab(idx)}
                className="flex flex-col items-center gap-2.5 text-center cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-lg p-1"
              >
                <span
                  className={`font-label text-[12px] font-medium tracking-widest uppercase ${
                    active ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {card.position}
                </span>

                <div
                  className={`w-44 sm:w-48 rounded-[14px] bg-indigo-card p-2 transition-transform duration-200 group-hover:-translate-y-1 ${
                    active
                      ? 'border-2 border-gold-accent shadow-[0_0_28px_rgba(212,175,55,0.3)]'
                      : 'border border-gold-accent/45 shadow-lg'
                  }`}
                >
                  <TarotCardArtwork card={card} isReversed={card.isReversed} />
                </div>

                <div className="flex flex-col items-center gap-1">
                  <span
                    className={`font-title text-[16px] leading-6 font-semibold ${
                      active ? 'text-primary' : 'text-cream-text'
                    }`}
                  >
                    {card.name} ({card.numeral})
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-label text-[11px] font-medium ${
                      card.isReversed
                        ? 'bg-secondary-container/50 text-secondary border border-secondary/40'
                        : 'bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    {card.isReversed ? 'Lá ngược (Reversed)' : 'Lá xuôi (Upright)'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Reading Detail Panel */}
      <div className="rounded-[24px] bg-celestial-glass/95 border border-gold-accent/35 p-5 sm:p-8 flex flex-col gap-6">
        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Chọn phần giải nghĩa"
          className="flex flex-wrap items-center gap-2 border-b border-outline-variant/40 pb-4"
        >
          {drawnCards.map((card, idx) => {
            const active = activeTab === idx;
            return (
              <button
                key={`tab-${card.id}-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-full font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-gold-accent/20 text-primary border border-gold-accent'
                    : 'text-on-surface-variant hover:text-cream-text'
                }`}
              >
                {card.position}: {card.name}
                {card.isReversed ? ' (Ngược)' : ''}
              </button>
            );
          })}

          {drawnCards.length > 1 && (
            <button
              type="button"
              role="tab"
              aria-selected={isOverview}
              onClick={() => setActiveTab(drawnCards.length)}
              className={`px-4 py-2 rounded-full font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                isOverview
                  ? 'bg-gold-accent/20 text-primary border border-gold-accent'
                  : 'text-on-surface-variant hover:text-cream-text'
              }`}
            >
              Tổng quan trải bài
            </button>
          )}
        </div>

        {/* Active Panel Content */}
        {isOverview ? (
          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-[24px] leading-8 font-semibold text-cream-text">
              Tổng quan trải bài
            </h2>
            <p className="font-body text-[15px] leading-relaxed text-on-surface">
              {buildOverviewNarrative()}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {drawnCards.map((c, idx) => (
                <div
                  key={`sum-${c.id}-${idx}`}
                  className="rounded-[14px] bg-surface-container-low/70 border border-outline-variant/40 p-4 flex flex-col gap-1.5"
                >
                  <span className="font-label text-[11px] font-medium text-primary uppercase tracking-wider">
                    {c.position}
                  </span>
                  <h3 className="font-title text-[15px] font-semibold text-cream-text">
                    {c.numeral}. {c.name} ({c.isReversed ? 'Ngược' : 'Xuôi'})
                  </h3>
                  <p className="font-body text-[13px] leading-relaxed text-on-surface-variant">
                    {c.isReversed ? c.reversedMeaning : c.uprightMeaning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-[22px] sm:text-[24px] leading-8 font-semibold text-cream-text">
                {currentCard.numeral}. {currentCard.name} — {currentCard.viName}{' '}
                {currentCard.isReversed ? '(Ngược)' : '(Xuôi)'}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/40 text-secondary border border-secondary/30 font-label text-[12px] font-medium">
                  Nguyên tố: {currentCard.element}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant/50 font-label text-[12px] font-medium">
                  Từ khóa: {currentCard.keywords.join(' • ')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[16px] bg-surface-container-low/70 border border-outline-variant/40 p-6 flex flex-col gap-2">
                <h3 className="font-title text-[16px] font-semibold text-primary">
                  Ý nghĩa tại vị trí {currentCard.position}
                </h3>
                <p className="font-body text-[14px] leading-relaxed text-on-surface">
                  {currentCard.isReversed
                    ? currentCard.reversedMeaning
                    : currentCard.uprightMeaning}
                </p>
              </div>

              <div className="rounded-[16px] bg-surface-container-low/70 border border-outline-variant/40 p-6 flex flex-col gap-2">
                <h3 className="font-title text-[16px] font-semibold text-primary">
                  Góc nhìn {topic}
                </h3>
                <p className="font-body text-[14px] leading-relaxed text-on-surface">
                  {getTopicPerspective(currentCard, topic)}
                </p>
              </div>
            </div>

            {/* Highlighted Reflection Prompt */}
            <div className="rounded-[16px] bg-indigo-card border border-gold-accent/45 p-6 flex items-start gap-4">
              <span className="flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-gold-accent/20 text-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  history_edu
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-[16px] font-semibold text-cream-text">
                  Câu hỏi tự vấn cho bạn
                </h3>
                <p className="font-body text-[16px] leading-[26px] text-cream-text/90">
                  “{currentCard.reflectionPrompt}”
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Reflection & Action Footer */}
        <div className="pt-6 border-t border-outline-variant/40 flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-medium text-on-surface-variant">
              Ghi chú cảm nhận vào Nhật ký
            </span>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Viết lại suy nghĩ, cảm xúc hoặc thông điệp đọng lại với bạn sau trải bài này..."
              className="w-full rounded-[12px] bg-surface-container-lowest border border-outline-variant/70 p-4 text-on-surface placeholder:text-outline font-body text-[14px] focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none transition-colors duration-150"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span
              role="status"
              aria-live="polite"
              className={`font-label text-[12px] font-medium text-primary transition-opacity duration-150 ${
                statusMessage ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {statusMessage ?? ' '}
            </span>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onStartNewReading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface-variant border border-outline-variant/50 font-label text-[14px] font-semibold transition-colors duration-150 hover:border-gold-accent hover:text-cream-text cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  refresh
                </span>
                <span>Trải bài mới</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-celestial-glass text-cream-text border border-gold-accent/40 font-label text-[14px] font-semibold transition-colors duration-150 hover:border-gold-accent hover:bg-surface-container-low cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  share
                </span>
                <span>Chia sẻ thẻ kết quả</span>
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full bg-gradient-to-r from-primary to-gold-accent text-on-gold-accent font-label text-[14px] font-semibold shadow-lg transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  bookmark_add
                </span>
                <span>Lưu vào Nhật ký</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
