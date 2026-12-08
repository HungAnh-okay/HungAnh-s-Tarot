// Synthesizes gentle, organic paper-cardstock and soft celestial chime audio via Web Audio API.

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // Softened brown-ish / pink-ish noise for warm cardstock paper texture
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.08 * white) / 1.08;
    data[i] = lastOut * 3.2;
  }
  return buffer;
}

function playPaperBrush(
  ctx: AudioContext,
  startTime: number,
  duration: number,
  freqStart: number,
  freqEnd: number,
  peakGain: number
) {
  const source = ctx.createBufferSource();
  source.buffer = createNoiseBuffer(ctx, duration);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(1.4, startTime);
  filter.frequency.setValueAtTime(freqStart, startTime);
  filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), startTime + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + duration * 0.25);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(startTime);
  source.stop(startTime + duration + 0.02);
}

function playSoftChime(
  ctx: AudioContext,
  startTime: number,
  freq: number,
  duration: number,
  peakGain: number
) {
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);

  const overtone = ctx.createOscillator();
  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, startTime);

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.15, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + duration + 0.05);
  overtone.stop(startTime + duration + 0.05);
}

const CHIME_SCALE_HZ = [523.25, 587.33, 659.25, 783.99]; // C5, D5, E5, G5

/**
 * Gentle sound when drawing a card from the fan and flipping it onto the table.
 */
export function playCardFlipSound(slotIndex = 0) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Soft slide out of the fan arc
    playPaperBrush(ctx, now, 0.16, 750, 1750, 0.07);

    // 2. Subtle mid-air turn / flip brush
    playPaperBrush(ctx, now + 0.24, 0.18, 1200, 2400, 0.055);

    // 3. Soft velvet touchdown + delicate pentatonic chime as card settles face-up
    const noteFreq = CHIME_SCALE_HZ[slotIndex % CHIME_SCALE_HZ.length];
    playPaperBrush(ctx, now + 0.56, 0.1, 600, 380, 0.045);
    playSoftChime(ctx, now + 0.58, noteFreq, 0.85, 0.032);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Organic riffling cascade sound when shuffling the 22-card Tarot deck.
 */
export function playShuffleSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 10 crisp yet soft cardstock flutter bursts simulating a riffle shuffle
    const flutterCount = 10;
    for (let i = 0; i < flutterCount; i++) {
      const offset = i * 0.028 + (i % 2 === 0 ? 0 : 0.006);
      const startFreq = 850 + (i % 4) * 160;
      const endFreq = 1900 + (i % 3) * 220;
      const gain = 0.045 + Math.sin((i / flutterCount) * Math.PI) * 0.035;
      playPaperBrush(ctx, now + offset, 0.055, startFreq, endFreq, gain);
    }

    // Gentle fan-out sweep & warm resting harmonic
    playPaperBrush(ctx, now + 0.3, 0.22, 700, 1600, 0.05);
    playSoftChime(ctx, now + 0.32, 440, 0.75, 0.018);
    playSoftChime(ctx, now + 0.36, 659.25, 0.8, 0.014);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Soft brush sound when returning a drawn card back to the fan.
 */
export function playCardReturnSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    playPaperBrush(ctx, now, 0.13, 1400, 620, 0.05);
  } catch {
    // Ignore audio synthesis errors
  }
}

/**
 * Triggers gentle hardware haptic pulse on supported mobile/touch devices.
 */
export function triggerMysticHaptic(pattern: number | number[]) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore unsupported vibration environments
  }
}

