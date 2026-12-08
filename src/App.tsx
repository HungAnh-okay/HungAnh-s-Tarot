import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { JournalView } from './components/JournalView';
import { LandingView } from './components/LandingView';
import { LibraryView } from './components/LibraryView';
import { ResultView } from './components/ResultView';
import { TableView } from './components/TableView';
import {
  DEFAULT_JOURNAL_ENTRIES,
  SPREAD_OPTIONS,
  TAROT_DECK,
  shuffleTarotDeck,
} from './data/tarotDeck';
import {
  AppView,
  DrawnCard,
  JournalEntry,
  SpreadOption,
  TarotCard,
  TopicId,
} from './types/tarot';

const STORAGE_KEY = 'mam_tarot_journal_v1';

function loadJournal(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_JOURNAL_ENTRIES;
}

function formatNowLabel(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `Hôm nay • ${hh}:${mm}`;
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [topic, setTopic] = useState<TopicId>('Tình cảm');
  const [question, setQuestion] = useState<string>('');
  const [activeQuestion, setActiveQuestion] = useState<string>(
    'Mối quan hệ hiện tại của mình đang đi về đâu?'
  );
  const [spread, setSpread] = useState<SpreadOption>(SPREAD_OPTIONS[1]);
  const [allowReversed, setAllowReversed] = useState<boolean>(true);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCard[]>(() =>
    shuffleTarotDeck(TAROT_DECK).slice(0, 22)
  );
  const [selectedCards, setSelectedCards] = useState<DrawnCard[]>([]);
  const [journal, setJournal] = useState<JournalEntry[]>(loadJournal);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(journal));
    } catch {
      // Ignore storage errors
    }
  }, [journal]);

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prepareShuffledTable = () => {
    setShuffledDeck(shuffleTarotDeck(TAROT_DECK).slice(0, 22));
    setSelectedCards([]);
  };

  const handleStartReading = () => {
    const trimmed = question.trim();
    setActiveQuestion(trimmed || 'Thông điệp vũ trụ muốn gửi gắm cho mình lúc này?');
    prepareShuffledTable();
    navigateTo('table');
  };

  const handlePickCard = (card: TarotCard, fanIndex: number) => {
    if (selectedCards.length >= spread.count) return;
    if (selectedCards.some((c) => c.fanIndex === fanIndex)) return;

    const position = spread.positions[selectedCards.length] ?? `Lá ${selectedCards.length + 1}`;
    const isReversed = allowReversed ? Math.random() < 0.35 : false;

    setSelectedCards((prev) => [
      ...prev,
      {
        ...card,
        fanIndex,
        isReversed,
        position,
      },
    ]);
  };

  const handleRemoveSlot = (slotIndex: number) => {
    setSelectedCards((prev) => {
      const next = prev.filter((_, idx) => idx !== slotIndex);
      return next.map((c, idx) => ({
        ...c,
        position: spread.positions[idx] ?? `Lá ${idx + 1}`,
      }));
    });
  };

  const handleSaveToJournal = (note: string) => {
    const entry: JournalEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: formatNowLabel(),
      topic,
      question: activeQuestion,
      cards: selectedCards.map((c) => ({
        cardId: c.id,
        label: `${c.numeral}. ${c.name} (${c.isReversed ? 'Ngược' : 'Xuôi'})`,
        position: c.position,
        isReversed: c.isReversed,
      })),
      note: note || 'Chưa có ghi chú cá nhân.',
    };
    setJournal((prev) => [entry, ...prev]);
  };

  const handleOpenJournalEntry = (entry: JournalEntry) => {
    const reconstructed: DrawnCard[] = entry.cards
      .map((item, idx) => {
        const found = TAROT_DECK.find((c) => c.id === item.cardId) ?? TAROT_DECK[idx];
        return {
          ...found,
          fanIndex: idx,
          isReversed: item.isReversed,
          position: item.position,
        };
      })
      .filter(Boolean);

    if (reconstructed.length > 0) {
      setTopic(entry.topic);
      setActiveQuestion(entry.question);
      setSelectedCards(reconstructed);
      navigateTo('result');
    }
  };

  const handleDeleteJournalEntry = (id: string) => {
    setJournal((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-obsidian-void text-on-obsidian-void">
      {/* Subtle Atmospheric Nebula Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-nebula-purple/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[320px] rounded-full bg-gold-accent/10 blur-3xl"
      />

      <Header
        currentView={currentView}
        journalCount={journal.length}
        onNavigate={navigateTo}
      />

      <main className="relative z-10 flex-1 w-full">
        {currentView === 'landing' && (
          <LandingView
            topic={topic}
            question={question}
            selectedSpreadId={spread.id}
            allowReversed={allowReversed}
            onSelectTopic={setTopic}
            onChangeQuestion={setQuestion}
            onSelectSpread={setSpread}
            onToggleReversed={() => setAllowReversed((prev) => !prev)}
            onStartReading={handleStartReading}
          />
        )}

        {currentView === 'table' && (
          <TableView
            topic={topic}
            question={activeQuestion}
            spread={spread}
            shuffledDeck={shuffledDeck}
            selectedCards={selectedCards}
            onEditQuestion={() => navigateTo('landing')}
            onPickCard={handlePickCard}
            onRemoveSlot={handleRemoveSlot}
            onReshuffle={prepareShuffledTable}
            onRevealCards={() => navigateTo('result')}
          />
        )}

        {currentView === 'result' && (
          <ResultView
            topic={topic}
            question={activeQuestion}
            drawnCards={selectedCards}
            onStartNewReading={() => navigateTo('landing')}
            onSaveToJournal={handleSaveToJournal}
          />
        )}

        {currentView === 'library' && <LibraryView />}

        {currentView === 'journal' && (
          <JournalView
            entries={journal}
            onStartNewReading={() => navigateTo('landing')}
            onOpenEntry={handleOpenJournalEntry}
            onDeleteEntry={handleDeleteJournalEntry}
          />
        )}
      </main>
    </div>
  );
}
