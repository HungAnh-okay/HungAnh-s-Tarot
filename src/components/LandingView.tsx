import React from 'react';
import { SPREAD_OPTIONS, TOPICS } from '../data/tarotDeck';
import { SpreadOption, TopicId } from '../types/tarot';

interface LandingViewProps {
  topic: TopicId;
  question: string;
  selectedSpreadId: string;
  allowReversed: boolean;
  onSelectTopic: (topic: TopicId) => void;
  onChangeQuestion: (q: string) => void;
  onSelectSpread: (spread: SpreadOption) => void;
  onToggleReversed: () => void;
  onStartReading: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  topic,
  question,
  selectedSpreadId,
  allowReversed,
  onSelectTopic,
  onChangeQuestion,
  onSelectSpread,
  onToggleReversed,
  onStartReading,
}) => {
  const activeTopicConfig = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

  return (
    <section
      aria-label="Trang chủ và thiết lập câu hỏi"
      className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 flex flex-col items-center gap-8"
    >
      {/* Hero Section */}
      <div className="text-center max-w-2xl flex flex-col items-center gap-4">
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-celestial-glass border border-gold-accent/30 text-primary">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            auto_awesome
          </span>
          <span className="font-label text-[12px] font-medium tracking-wide">
            Không gian chiêm nghiệm tĩnh lặng
          </span>
        </div>

        <h1 className="font-display text-[32px] sm:text-[48px] leading-[40px] sm:leading-[58px] font-bold tracking-[0.5px] text-cream-text text-balance">
          Lắng nghe thông điệp từ vũ trụ
        </h1>

        <p className="font-body text-[15px] sm:text-[16px] leading-[26px] text-on-surface-variant text-pretty max-w-xl">
          Hít thở sâu, giữ tâm trí an yên và gửi gắm điều bạn đang băn khoăn để những lá bài phản chiếu góc nhìn sâu sắc nhất.
        </p>
      </div>

      {/* Interactive Intention Card */}
      <div className="w-full rounded-[24px] bg-celestial-glass/90 backdrop-blur-md border border-gold-accent/35 p-5 sm:p-8 shadow-2xl flex flex-col gap-8">
        {/* Topic Selector */}
        <div className="flex flex-col gap-2.5">
          <span className="font-label text-[12px] font-medium text-on-surface-variant tracking-wide">
            Chủ đề bạn muốn soi chiếu
          </span>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Chọn chủ đề">
            {TOPICS.map((item) => {
              const active = item.id === topic;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectTopic(item.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gold-accent/20 text-primary border border-gold-accent'
                      : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/60 hover:border-gold-accent/50 hover:text-cream-text'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[15px]"
                    style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.id}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Intention Input Field + Quick Suggestion Chips */}
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-medium text-on-surface-variant tracking-wide">
              Câu hỏi hoặc ý định của bạn
            </span>
            <input
              id="intention-input"
              type="text"
              value={question}
              onChange={(e) => onChangeQuestion(e.target.value)}
              placeholder="Nhập điều bạn đang trăn trở..."
              className="w-full rounded-[12px] bg-surface-container-lowest border border-outline-variant/70 px-4 py-3.5 text-on-surface placeholder:text-outline font-body text-[16px] focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none transition-colors duration-150"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-[12px] font-medium text-outline">Gợi ý nhanh:</span>
            {activeTopicConfig.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => onChangeQuestion(suggestion)}
                className="inline-flex items-center px-4 py-1.5 rounded-full bg-indigo-card text-on-indigo-card border border-outline-variant/50 font-label text-[12px] font-medium transition-colors duration-150 hover:border-gold-accent/60 hover:text-primary cursor-pointer text-left"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Spread Selection Cards */}
        <div className="flex flex-col gap-2.5">
          <span className="font-label text-[12px] font-medium text-on-surface-variant tracking-wide">
            Chọn kiểu trải bài
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {SPREAD_OPTIONS.map((spread) => {
              const active = spread.id === selectedSpreadId;
              return (
                <button
                  key={spread.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectSpread(spread)}
                  className={`text-left h-full rounded-[16px] p-6 flex flex-col justify-between gap-2 cursor-pointer transition-all duration-200 ${
                    active
                      ? 'bg-indigo-card border border-gold-accent shadow-lg'
                      : 'bg-surface-container-low border border-outline-variant/60 hover:border-gold-accent/60'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          active ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {spread.icon}
                      </span>
                      {active ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-gold-accent/20 text-primary font-label text-[11px] font-medium">
                          Đang chọn
                        </span>
                      ) : (
                        <span className="font-label text-[11px] font-medium text-outline">
                          {spread.durationLabel}
                        </span>
                      )}
                    </div>
                    <h2
                      className={`font-title text-[16px] leading-6 font-semibold ${
                        active ? 'text-primary' : 'text-cream-text'
                      }`}
                    >
                      {spread.title}
                    </h2>
                    <p
                      className={`font-body text-[14px] leading-[22px] ${
                        active ? 'text-on-indigo-card' : 'text-on-surface-variant'
                      }`}
                    >
                      {spread.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Controls: Reversed Toggle + Primary CTA */}
        <div className="pt-4 border-t border-outline-variant/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="inline-flex items-center gap-4">
            <button
              id="reversed-toggle"
              type="button"
              role="switch"
              aria-checked={allowReversed}
              aria-label="Cho phép lá bài ngược (Reversed)"
              onClick={onToggleReversed}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer ${
                allowReversed ? 'bg-gold-accent' : 'bg-surface-container-highest'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full transition-transform duration-150 ${
                  allowReversed
                    ? 'translate-x-6 bg-on-gold-accent'
                    : 'translate-x-1 bg-on-surface-variant'
                }`}
              />
            </button>
            <span
              onClick={onToggleReversed}
              className="font-body text-[14px] text-cream-text cursor-pointer select-none"
            >
              Cho phép lá bài ngược (Reversed)
            </span>
          </div>

          <button
            type="button"
            onClick={onStartReading}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-gold-accent text-on-gold-accent font-label text-[14px] font-semibold shadow-xl transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              auto_fix_high
            </span>
            <span>Bắt đầu trải bài</span>
          </button>
        </div>
      </div>
    </section>
  );
};
