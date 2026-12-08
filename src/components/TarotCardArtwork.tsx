import React, { useState } from 'react';
import { TAROT_CARD_BACK_IMAGE } from '../data/tarotDeck';
import { TarotCard, TarotSuit } from '../types/tarot';

interface CardBackProps {
  className?: string;
}

export const TarotCardBack: React.FC<CardBackProps> = ({ className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`w-full h-full rounded-[6px] bg-indigo-card border border-gold-accent/50 flex items-center justify-center relative overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 120 180" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="cardBackGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#090712" stopOpacity="0.95" />
            </radialGradient>
          </defs>
          <rect width="120" height="180" fill="url(#cardBackGlow)" />
          <rect
            x="8"
            y="8"
            width="104"
            height="164"
            rx="4"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <rect
            x="13"
            y="13"
            width="94"
            height="154"
            rx="2"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.3"
            strokeWidth="0.75"
          />
          <circle cx="60" cy="90" r="28" fill="none" stroke="#F2CA50" strokeOpacity="0.65" strokeWidth="1" />
          <circle cx="60" cy="90" r="18" fill="none" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="0.8" />
          <path
            d="M60 52 L64 84 L94 90 L64 96 L60 128 L56 96 L26 90 L56 84 Z"
            fill="#F2CA50"
            fillOpacity="0.75"
          />
          <circle cx="60" cy="28" r="3" fill="#D4AF37" fillOpacity="0.6" />
          <circle cx="60" cy="152" r="3" fill="#D4AF37" fillOpacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={TAROT_CARD_BACK_IMAGE}
      alt="Mặt sau lá bài Tarot"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`w-full h-full object-cover rounded-[6px] pointer-events-none ${className}`}
    />
  );
};

interface SuitGlyphProps {
  suit: TarotSuit;
  numeral: string;
}

const SuitGlyph: React.FC<SuitGlyphProps> = ({ suit, numeral }) => {
  switch (suit) {
    case 'wands':
      return (
        <g stroke="#F2CA50" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <line x1="80" y1="54" x2="80" y2="156" />
          <path d="M80 48 C87 58 87 68 80 74 C73 68 73 58 80 48 Z" fill="#F2CA50" fillOpacity="0.25" />
          <path d="M80 86 L92 78" />
          <path d="M80 112 L68 104" />
          <circle cx="80" cy="105" r="32" strokeOpacity="0.25" strokeDasharray="3 4" />
        </g>
      );
    case 'cups':
      return (
        <g stroke="#D3BBFF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 68 H104 C104 98 92 112 80 112 C68 112 56 98 56 68 Z" fill="#6D28D9" fillOpacity="0.28" />
          <line x1="80" y1="112" x2="80" y2="142" />
          <path d="M62 146 H98 L92 140 H68 Z" fill="#D3BBFF" fillOpacity="0.25" />
          <path d="M72 55 C76 48 84 48 88 55" stroke="#F2CA50" />
          <circle cx="80" cy="102" r="34" stroke="#D4AF37" strokeOpacity="0.22" />
        </g>
      );
    case 'swords':
      return (
        <g stroke="#BFCDFF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M80 44 L86 64 L84 126 H76 L74 64 Z" fill="#BFCDFF" fillOpacity="0.18" />
          <line x1="80" y1="48" x2="80" y2="154" />
          <path d="M60 126 C68 122 92 122 100 126" stroke="#F2CA50" strokeWidth="2" />
          <circle cx="80" cy="156" r="4" fill="#F2CA50" fillOpacity="0.5" />
          <circle cx="80" cy="100" r="34" stroke="#D4AF37" strokeOpacity="0.22" />
        </g>
      );
    case 'pentacles':
      return (
        <g stroke="#F2CA50" strokeWidth="1.4" fill="none" strokeLinejoin="round">
          <circle cx="80" cy="102" r="32" fill="#D4AF37" fillOpacity="0.12" />
          <circle cx="80" cy="102" r="26" strokeOpacity="0.5" />
          <polygon
            points="80,74 87,94 108,94 91,106 97,126 80,114 63,126 69,106 52,94 73,94"
            fill="#F2CA50"
            fillOpacity="0.2"
          />
        </g>
      );
    default:
      return (
        <g stroke="#F2CA50" strokeWidth="1.4" fill="none">
          <circle cx="80" cy="102" r="36" strokeOpacity="0.45" />
          <circle cx="80" cy="102" r="24" strokeOpacity="0.7" strokeDasharray="2 3" />
          <path
            d="M80 58 L86 96 L122 102 L86 108 L80 146 L74 108 L38 102 L74 96 Z"
            fill="#F2CA50"
            fillOpacity="0.22"
          />
          <text
            x="80"
            y="106"
            textAnchor="middle"
            fill="#FBF0D8"
            fontSize="11"
            fontFamily='"Playfair Display", Georgia, serif'
            letterSpacing="1"
          >
            {numeral}
          </text>
        </g>
      );
  }
};

interface TarotCardArtworkProps {
  card: TarotCard;
  isReversed?: boolean;
  fillContainer?: boolean;
  className?: string;
}

export const TarotCardArtwork: React.FC<TarotCardArtworkProps> = ({
  card,
  isReversed = false,
  fillContainer = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const sizeClass = fillContainer ? 'w-full h-full' : 'w-full aspect-[2/3]';

  if (card.image && !imgError) {
    return (
      <img
        src={card.image}
        alt={`${card.numeral}. ${card.name} — ${card.viName}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${sizeClass} object-cover rounded-[6px] ${
          isReversed ? 'rotate-180' : ''
        } ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-[6px] bg-gradient-to-b from-[#1E173D] via-[#120D28] to-[#0B0818] border border-gold-accent/40 relative overflow-hidden flex flex-col justify-between select-none ${
        isReversed ? 'rotate-180' : ''
      } ${className}`}
      role="img"
      aria-label={`${card.numeral}. ${card.name} — ${card.viName}`}
    >
      <svg viewBox="0 0 160 240" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id={`glow-${card.id}`} cx="50%" cy="42%" r="52%">
            <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#16112E" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#090712" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="160" height="240" fill={`url(#glow-${card.id})`} />

        {/* Filigree frame */}
        <rect
          x="8"
          y="8"
          width="144"
          height="224"
          rx="6"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <rect
          x="13"
          y="13"
          width="134"
          height="214"
          rx="4"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.25"
          strokeWidth="0.75"
        />

        {/* Top Numeral */}
        <text
          x="80"
          y="33"
          textAnchor="middle"
          fill="#F2CA50"
          fontSize="12"
          fontWeight="600"
          fontFamily='"Playfair Display", Georgia, serif'
          letterSpacing="2"
        >
          {card.numeral}
        </text>
        <line x1="48" y1="40" x2="112" y2="40" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.75" />

        {/* Celestial Stars */}
        <circle cx="28" cy="30" r="1.3" fill="#F2CA50" fillOpacity="0.7" />
        <circle cx="132" cy="30" r="1.3" fill="#F2CA50" fillOpacity="0.7" />
        <circle cx="28" cy="178" r="1.1" fill="#D3BBFF" fillOpacity="0.6" />
        <circle cx="132" cy="178" r="1.1" fill="#D3BBFF" fillOpacity="0.6" />

        {/* Suit / Arcana Emblem */}
        <SuitGlyph suit={card.suit} numeral={card.numeral} />

        {/* Bottom Title Plate */}
        <line x1="28" y1="184" x2="132" y2="184" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="0.75" />
        <text
          x="80"
          y="202"
          textAnchor="middle"
          fill="#FBF0D8"
          fontSize="10.5"
          fontWeight="600"
          fontFamily='"Playfair Display", Georgia, serif'
          letterSpacing="0.8"
        >
          {card.name.toUpperCase()}
        </text>
        <text
          x="80"
          y="218"
          textAnchor="middle"
          fill="#D0C5AF"
          fontSize="9.5"
          fontFamily='"Plus Jakarta Sans", system-ui, sans-serif'
        >
          {card.viName}
        </text>
      </svg>
    </div>
  );
};
