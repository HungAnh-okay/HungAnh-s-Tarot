import React from 'react';
import { JournalEntry } from '../types/tarot';

interface JournalViewProps {
  entries: JournalEntry[];
  onStartNewReading: () => void;
  onOpenEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  onStartNewReading,
  onOpenEntry,
  onDeleteEntry,
}) => {
  return (
    <section
      aria-label="Nhật ký trải bài"
      className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-headline text-[26px] sm:text-[34px] leading-[34px] sm:leading-[42px] font-semibold text-cream-text">
            Nhật ký Trải Bài
          </h1>
          <p className="font-body text-[14px] text-on-surface-variant">
            Lưu giữ những lần trò chuyện cùng Tarot và dòng suy ngẫm của riêng bạn.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNewReading}
          className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-gold-accent text-on-gold-accent font-label text-[13px] font-semibold shadow-lg transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            add
          </span>
          <span>Rút bài mới</span>
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[20px] bg-celestial-glass/80 border border-gold-accent/25 p-10 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[36px] text-primary" aria-hidden="true">
            menu_book
          </span>
          <h2 className="font-title text-[18px] font-semibold text-cream-text">
            Nhật ký của bạn đang trống
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant max-w-md">
            Sau mỗi lần rút bài và chiêm nghiệm, bạn có thể viết ghi chú và lưu lại trải bài tại đây để nhìn lại hành trình của mình.
          </p>
          <button
            type="button"
            onClick={onStartNewReading}
            className="mt-2 px-6 py-2.5 rounded-full bg-gold-accent/20 text-primary border border-gold-accent font-label text-[13px] font-semibold cursor-pointer"
          >
            Bắt đầu trải bài đầu tiên
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-[16px] bg-celestial-glass border border-gold-accent/25 p-6 flex flex-col gap-3 transition-colors duration-150 hover:border-gold-accent/55"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-0.5 rounded-full bg-gold-accent/20 text-primary font-label text-[11px] font-medium">
                  {entry.topic}
                </span>
                <span className="font-label text-[11px] font-medium text-outline">
                  {entry.date}
                </span>
              </div>

              <h2 className="font-title text-[16px] font-semibold text-cream-text">
                “{entry.question}”
              </h2>

              <p className="font-label text-[12px] font-medium text-primary">
                {entry.cards.map((c) => c.label).join('  •  ')}
              </p>

              <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
                {entry.note}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-outline-variant/25">
                <button
                  type="button"
                  onClick={() => onDeleteEntry(entry.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-on-surface-variant hover:text-error font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    delete_outline
                  </span>
                  <span>Xóa</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEntry(entry)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface-container-low border border-gold-accent/35 text-cream-text hover:border-gold-accent hover:text-primary font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    visibility
                  </span>
                  <span>Xem lại giải nghĩa</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
