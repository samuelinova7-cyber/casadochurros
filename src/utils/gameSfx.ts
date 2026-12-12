let audioCtx: AudioContext | null = null;
let isMuted = false;
let lastSpecializedSfxAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function getGameSoundMuted(): boolean {
  return isMuted;
}

export function setGameSoundMuted(muted: boolean): void {
  isMuted = muted;
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  type: OscillatorType = 'triangle',
  volume = 0.08,
  delaySec = 0
) {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Crisp arcade tap/blip for general buttons and navigation */
export function playGameTap(): void {
  if (Date.now() - lastSpecializedSfxAt < 60) return;
  playTone(540, 760, 0.065, 'triangle', 0.06);
}

/** Classic mini-game coin chime when adding items or opening a menu section */
export function playGameCoin(): void {
  lastSpecializedSfxAt = Date.now();
  playTone(987.77, 987.77, 0.075, 'square', 0.04, 0);
  playTone(1318.51, 1318.51, 0.16, 'triangle', 0.075, 0.065);
}

/** Joyful power-up arpeggio for custom gourmet / Cookie Tone actions */
export function playGamePowerUp(): void {
  lastSpecializedSfxAt = Date.now();
  playTone(523.25, 523.25, 0.065, 'triangle', 0.06, 0);
  playTone(659.25, 659.25, 0.065, 'triangle', 0.06, 0.055);
  playTone(783.99, 783.99, 0.065, 'triangle', 0.06, 0.11);
  playTone(1046.5, 1046.5, 0.16, 'triangle', 0.075, 0.165);
}

/** Open / close mini-game blip for accordions and toggles */
export function playGameToggle(opening: boolean): void {
  lastSpecializedSfxAt = Date.now();
  if (opening) {
    playTone(460, 820, 0.09, 'triangle', 0.065);
  } else {
    playTone(680, 380, 0.085, 'triangle', 0.055);
  }
}
