import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DrawnCard, SpreadOption, TarotCard, TopicId } from '../types/tarot';
import {
  playCardFlipSound,
  playCardReturnSound,
  playShuffleSound,
  triggerMysticHaptic,
} from '../utils/tarotAudio';
import { TarotCardArtwork, TarotCardBack } from './TarotCardArtwork';

interface TableViewProps {
  topic: TopicId;
  question: string;
  spread: SpreadOption;
  shuffledDeck: TarotCard[];
  selectedCards: DrawnCard[];
  onEditQuestion: () => void;
  onPickCard: (card: TarotCard, fanIndex: number) => void;
  onRemoveSlot: (slotIndex: number) => void;
  onReshuffle: () => void;
  onRevealCards: () => void;
}

interface FlyingCardFlight {
  flightId: string;
  fanIndex: number;
  slotIndex: number;
  card: TarotCard;
  isReversed: boolean;
  fromX: number;
  fromY: number;
  fromRotate: number;
  fromScale: number;
  toX: number;
  toY: number;
  slotWidth: number;
  slotHeight: number;
}

export const TableView: React.FC<TableViewProps> = ({
  topic,
  question,
  spread,
  shuffledDeck,
  selectedCards,
  onEditQuestion,
  onPickCard,
  onRemoveSlot,
  onReshuffle,
  onRevealCards,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [shuffleGeneration, setShuffleGeneration] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [fanStepX, setFanStepX] = useState(34);
  const [flyingCards, setFlyingCards] = useState<FlyingCardFlight[]>([]);
  const [justLandedSlots, setJustLandedSlots] = useState<Record<number, boolean>>({});
  const [fanTremorActive, setFanTremorActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('mam_tarot_sound_enabled');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const fanRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const updateFanScale = () => {
      const w = window.innerWidth;
      if (w < 480) setFanStepX(11);
      else if (w < 768) setFanStepX(18);
      else if (w < 1024) setFanStepX(26);
      else setFanStepX(34);
    };
    updateFanScale();
    window.addEventListener('resize', updateFanScale);
    return () => {
      window.removeEventListener('resize', updateFanScale);
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const total = shuffledDeck.length;
  const mid = (total - 1) / 2;
  const isReady = selectedCards.length === spread.count;
  const hasActiveFlight = flyingCards.length > 0;

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('mam_tarot_sound_enabled', String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) {
        playCardReturnSound();
      }
      return next;
    });
  };

  const handleReshuffle = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setFlyingCards([]);
    setJustLandedSlots({});
    setHoveredIndex(null);
    setIsShuffling(true);
    if (soundEnabled) {
      playShuffleSound();
    }
    if (!prefersReducedMotion) {
      triggerMysticHaptic([10, 18, 10, 18, 12]);
    }
    onReshuffle();
    setShuffleGeneration((prev) => prev + 1);
    const tid = window.setTimeout(() => setIsShuffling(false), 420);
    timersRef.current.push(tid);
  };

  const handleCardClick = (card: TarotCard, fanIndex: number, angle: number) => {
    if (selectedCards.length >= spread.count) return;
    if (selectedCards.some((s) => s.fanIndex === fanIndex)) return;
    if (flyingCards.some((f) => f.fanIndex === fanIndex)) return;

    const targetSlotIndex = selectedCards.length;
    const fanEl = fanRefs.current[fanIndex];
    const slotEl = slotRefs.current[targetSlotIndex];

    // Commit selection immediately so state & slot assignment stay deterministic
    onPickCard(card, fanIndex);
    if (soundEnabled) {
      playCardFlipSound(targetSlotIndex);
    }

    if (!prefersReducedMotion) {
      triggerMysticHaptic([14, 26, 10]);
      setFanTremorActive(true);
      const tremorTid = window.setTimeout(() => setFanTremorActive(false), 240);
      timersRef.current.push(tremorTid);
    }

    if (prefersReducedMotion || !fanEl || !slotEl) {
      setJustLandedSlots((prev) => ({ ...prev, [targetSlotIndex]: true }));
      const tid = window.setTimeout(() => {
        setJustLandedSlots((prev) => ({ ...prev, [targetSlotIndex]: false }));
      }, 450);
      timersRef.current.push(tid);
      return;
    }

    const fanRect = fanEl.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();
    const fromScale = slotRect.width > 0 ? fanRect.width / slotRect.width : 0.8;

    const flightId = `${card.id}-${fanIndex}-${Date.now()}`;
    const flight: FlyingCardFlight = {
      flightId,
      fanIndex,
      slotIndex: targetSlotIndex,
      card,
      isReversed: false,
      fromX: fanRect.left + fanRect.width / 2 - slotRect.width / 2,
      fromY: fanRect.top + fanRect.height / 2 - slotRect.height / 2,
      fromRotate: angle,
      fromScale,
      toX: slotRect.left,
      toY: slotRect.top,
      slotWidth: slotRect.width,
      slotHeight: slotRect.height,
    };

    setFlyingCards((prev) => [...prev, flight]);
  };

  const handleFlightComplete = (flightId: string, slotIndex: number) => {
    setFlyingCards((prev) => prev.filter((f) => f.flightId !== flightId));
    setJustLandedSlots((prev) => ({ ...prev, [slotIndex]: true }));
    if (!prefersReducedMotion) {
      triggerMysticHaptic(18);
    }
    const tid = window.setTimeout(() => {
      setJustLandedSlots((prev) => ({ ...prev, [slotIndex]: false }));
    }, 680);
    timersRef.current.push(tid);
  };

  return (
    <section
      aria-label="Bàn xáo bài và rút bài"
      className="max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 flex flex-col items-center justify-between gap-8"
    >
      {/* Top Context Bar */}
      <div className="w-full rounded-[16px] bg-celestial-glass/80 border border-gold-accent/25 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold-accent/20 text-primary border border-gold-accent/60 font-label text-[12px] font-medium whitespace-nowrap">
            {topic}
          </span>
          <p className="font-body text-[14px] text-cream-text italic">“{question}”</p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-label text-[12px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              soundEnabled
                ? 'bg-surface-container-low border-gold-accent/35 text-cream-text hover:border-gold-accent'
                : 'bg-surface-container-lowest border-outline-variant/40 text-outline hover:text-on-surface-variant'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[15px] ${
                soundEnabled ? 'text-primary' : 'text-outline'
              }`}
              aria-hidden="true"
            >
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
            <span>{soundEnabled ? 'Âm thanh' : 'Đã tắt âm'}</span>
          </button>

          <button
            type="button"
            onClick={onEditQuestion}
            className="inline-flex items-center gap-1.5 font-label text-[12px] font-medium text-on-surface-variant hover:text-primary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              edit
            </span>
            <span>Đổi câu hỏi</span>
          </button>
        </div>
      </div>

      {/* 22-Card Horizontal Fan Arc */}
      <div className="w-full flex flex-col items-center pt-2 sm:pt-4">
        <div
          aria-label="Bộ bài Tarot 22 lá úp"
          className={`relative w-full max-w-5xl h-56 sm:h-64 flex items-center justify-center select-none ${
            fanTremorActive ? 'animate-mystic-tremor' : ''
          }`}
        >
          {shuffledDeck.map((card, i) => {
            const offset = i - mid;
            const angle = offset * 2.4;
            const translateX = offset * fanStepX;
            const translateY = Math.pow(Math.abs(offset), 1.65) * 0.95;
            const alreadyPicked = selectedCards.some((s) => s.fanIndex === i);
            const isHovered = hoveredIndex === i && !alreadyPicked && !isReady;
            const lift = isHovered ? -22 : 0;

            return (
              <motion.button
                key={`${shuffleGeneration}-${card.id}-${i}`}
                ref={(el) => {
                  fanRefs.current[i] = el;
                }}
                type="button"
                disabled={alreadyPicked || isReady}
                aria-label={`Chọn lá bài số ${i + 1}`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(i)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => handleCardClick(card, i, angle)}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        x: 0,
                        y: 12,
                        rotate: 0,
                        scale: 0.9,
                        opacity: 0.5,
                      }
                }
                animate={{
                  x: isShuffling ? 0 : translateX,
                  y: isShuffling ? 10 : translateY + lift,
                  rotate: isShuffling ? (i % 2 === 0 ? -2 : 2) : angle,
                  scale: alreadyPicked ? 0.92 : isHovered ? 1.06 : 1,
                  opacity: alreadyPicked ? 0.14 : isReady ? 0.68 : 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 24,
                  mass: 0.8,
                  delay: isShuffling ? 0 : i * 0.012,
                }}
                style={{
                  zIndex: isHovered ? 35 : i + 1,
                }}
                className={`absolute w-20 h-32 sm:w-28 sm:h-44 rounded-[12px] bg-indigo-card p-1 border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  alreadyPicked
                    ? 'border-outline-variant cursor-default pointer-events-none'
                    : isReady
                    ? 'border-gold-accent/30 cursor-default'
                    : isHovered
                    ? 'border-gold-accent shadow-[0_12px_32px_rgba(212,175,55,0.45)] cursor-pointer'
                    : 'border-gold-accent/45 hover:border-gold-accent cursor-pointer'
                }`}
              >
                <TarotCardBack />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Bottom Spread Slots & Actions */}
      <div className="w-full max-w-4xl flex flex-col items-center gap-6 pb-4">
        <div className="text-center flex flex-col items-center gap-1.5">
          <h1 className="font-headline text-[20px] sm:text-[24px] leading-8 font-semibold text-cream-text text-balance">
            Hãy tĩnh tâm và chọn {spread.count} lá bài thu hút bạn nhất (Đã chọn{' '}
            <span className="text-primary tabular-nums">{selectedCards.length}</span>/
            <span className="tabular-nums">{spread.count}</span>)
          </h1>
          <p className="font-body text-[14px] text-on-surface-variant">
            Chạm vào một lá bài trên cung tròn để rút và lật mở thông điệp bên dưới.
          </p>
        </div>

        {/* Spread Slots */}
        <div
          className={
            spread.count === 1
              ? 'grid grid-cols-1 gap-6 w-full max-w-xs justify-items-center'
              : 'grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-2xl'
          }
        >
          {spread.positions.map((posLabel, idx) => {
            const picked = selectedCards[idx];
            const isInFlight = flyingCards.some((f) => f.slotIndex === idx);
            const justLanded = Boolean(justLandedSlots[idx]);

            return (
              <div key={posLabel} className="flex flex-col items-center gap-2">
                <span
                  className={`font-label text-[11px] sm:text-[12px] font-medium uppercase tracking-wider text-center ${
                    picked ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {posLabel}
                </span>

                <div
                  ref={(el) => {
                    slotRefs.current[idx] = el;
                  }}
                  className="relative w-24 h-36 sm:w-36 sm:h-52 perspective-1200"
                >
                  {picked && !isInFlight ? (
                    <motion.button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) {
                          playCardReturnSound();
                        }
                        if (!prefersReducedMotion) {
                          triggerMysticHaptic(10);
                        }
                        onRemoveSlot(idx);
                      }}
                      title="Nhấn để chọn lại lá bài này"
                      aria-label={`Đã rút ${picked.name} ở vị trí ${posLabel}. Nhấn để đổi lá`}
                      initial={prefersReducedMotion ? false : { scale: 0.98 }}
                      animate={
                        justLanded && !prefersReducedMotion
                          ? {
                              scale: [1, 1.03, 0.985, 1.01, 1],
                              y: [0, 3, -1.5, 0.5, 0],
                              rotate: [0, -1, 0.8, -0.35, 0],
                            }
                          : { scale: 1, y: 0, rotate: 0 }
                      }
                      transition={{
                        duration: justLanded ? 0.36 : 0.2,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group w-full h-full rounded-[12px] border border-gold-accent bg-indigo-card p-1.5 shadow-[0_0_26px_rgba(212,175,55,0.3)] relative overflow-visible cursor-pointer transition-transform duration-150 hover:-translate-y-1"
                    >
                      <div className="w-full h-full rounded-[8px] overflow-hidden relative">
                        <TarotCardArtwork
                          card={picked}
                          isReversed={picked.isReversed}
                          fillContainer
                        />
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute inset-0 bg-obsidian-void/70 flex items-center justify-center font-label text-[12px] font-medium text-cream-text px-2 text-center">
                          Đổi lá khác
                        </span>
                      </div>
                      {justLanded && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[12px] border-2 border-primary animate-card-land"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-1 rounded-[16px] border border-secondary/60 shadow-[0_0_28px_rgba(109,40,217,0.45)] animate-mystic-aura"
                          />
                        </>
                      )}
                    </motion.button>
                  ) : (
                    <div
                      className={`w-full h-full rounded-[12px] border-2 border-dashed flex flex-col items-center justify-center gap-1.5 px-2 text-center transition-colors duration-200 ${
                        isInFlight
                          ? 'border-gold-accent/70 bg-gold-accent/10 text-primary'
                          : 'border-gold-accent/45 bg-celestial-glass/50 text-on-surface-variant'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[20px] text-gold-accent/60"
                        aria-hidden="true"
                      >
                        {isInFlight ? 'auto_awesome' : 'add_circle_outline'}
                      </span>
                      <span className="font-label text-[11px] font-medium">
                        {isInFlight ? 'Đang lật lá...' : `Chờ chọn lá ${idx + 1}`}
                      </span>
                    </div>
                  )}
                </div>

                {/* Settled card title & orientation caption */}
                <div className="min-h-[34px] flex flex-col items-center text-center">
                  {picked && !isInFlight ? (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <span className="font-title text-[12px] sm:text-[13px] font-semibold text-cream-text leading-tight">
                        {picked.name}
                      </span>
                      <span
                        className={`font-label text-[10px] sm:text-[11px] font-medium ${
                          picked.isReversed ? 'text-secondary' : 'text-on-surface-variant'
                        }`}
                      >
                        {picked.isReversed ? 'Lá ngược' : 'Lá xuôi'}
                      </span>
                    </motion.div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleReshuffle}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-celestial-glass text-cream-text border border-gold-accent/40 font-label text-[14px] font-semibold transition-colors duration-150 hover:border-gold-accent hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">
              shuffle
            </span>
            <span>Xáo lại bộ bài</span>
          </button>

          <button
            type="button"
            disabled={!isReady || hasActiveFlight}
            onClick={onRevealCards}
            className={`inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-full bg-gradient-to-r from-primary to-gold-accent text-on-gold-accent font-label text-[14px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 ${
              isReady && !hasActiveFlight
                ? 'shadow-lg hover:-translate-y-0.5 cursor-pointer'
                : 'opacity-45 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              visibility
            </span>
            <span>Xem giải nghĩa chi tiết</span>
          </button>
        </div>
      </div>

      {/* 3D Flying & Flipping Card Overlay */}
      <AnimatePresence>
        {flyingCards.map((flight) => {
          const settledCard = selectedCards[flight.slotIndex];
          const isReversed = settledCard?.isReversed ?? flight.isReversed;
          const midX = (flight.fromX + flight.toX) / 2;
          const midY = Math.min(flight.fromY, flight.toY) - 68;

          return (
            <div
              key={flight.flightId}
              aria-hidden="true"
              className="fixed inset-0 pointer-events-none z-50 perspective-1200"
            >
              <motion.div
                style={{
                  width: flight.slotWidth,
                  height: flight.slotHeight,
                  transformStyle: 'preserve-3d',
                }}
                initial={{
                  x: flight.fromX,
                  y: flight.fromY,
                  rotateZ: flight.fromRotate,
                  rotateY: 0,
                  rotateX: 0,
                  scale: flight.fromScale,
                }}
                animate={{
                  x: [flight.fromX, midX, flight.toX],
                  y: [flight.fromY, midY, flight.toY],
                  rotateZ: [flight.fromRotate, flight.fromRotate * 0.25, 0],
                  rotateY: [0, 92, 180],
                  rotateX: [0, 12, 0],
                  scale: [flight.fromScale, 1.12, 1],
                }}
                transition={{
                  duration: 0.72,
                  times: [0, 0.45, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                onAnimationComplete={() =>
                  handleFlightComplete(flight.flightId, flight.slotIndex)
                }
                className="relative preserve-3d"
              >
                {/* Back Face (Visible at 0deg -> 90deg) */}
                <div className="absolute inset-0 backface-hidden rounded-[12px] border border-gold-accent bg-indigo-card p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                  <TarotCardBack />
                </div>

                {/* Front Face (Visible at 90deg -> 180deg) */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className="absolute inset-0 backface-hidden rounded-[12px] border border-gold-accent bg-indigo-card p-1.5 shadow-[0_18px_44px_rgba(212,175,55,0.38)]"
                >
                  <TarotCardArtwork
                    card={flight.card}
                    isReversed={isReversed}
                    fillContainer
                  />
                </div>
              </motion.div>
            </div>
          );
        })}
      </AnimatePresence>
    </section>
  );
};
