export type TarotSuit = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export type AppView = 'landing' | 'table' | 'result' | 'library' | 'journal';

export type TopicId =
  | 'Tình cảm'
  | 'Học tập & Sự nghiệp'
  | 'Phát triển bản thân'
  | 'Thông điệp ngày mới';

export interface TarotCard {
  id: string;
  numeral: string;
  name: string;
  viName: string;
  suit: TarotSuit;
  suitLabel: string;
  element: string;
  image?: string;
  keywords: [string, string, string];
  uprightMeaning: string;
  reversedMeaning: string;
  loveMeaning: string;
  careerMeaning: string;
  growthMeaning: string;
  reflectionPrompt: string;
}

export interface SpreadOption {
  id: string;
  count: 1 | 3;
  title: string;
  durationLabel: string;
  description: string;
  positions: string[];
  icon: string;
}

export interface DrawnCard extends TarotCard {
  fanIndex: number;
  isReversed: boolean;
  position: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  topic: TopicId;
  question: string;
  cards: {
    cardId: string;
    label: string;
    position: string;
    isReversed: boolean;
  }[];
  note: string;
}
