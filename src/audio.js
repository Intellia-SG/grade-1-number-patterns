/* =========================================================================
   STRICT NON-OVERLAPPING AUDIO ENGINE + WEB AUDIO SFX
   - Single active audio element at any time
   - Synchronous cancellation on phase/slide/question skip or unmount
   - No skipped-phase or buffered-audio bleed
   ========================================================================= */
export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

export const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, rate: 1.04, pitch: 1.16 },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, rate: 0.98, pitch: 1.08 },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, rate: 0.94, pitch: 1.06 },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, rate: 0.92, pitch: 1.04 },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, rate: 0.90, pitch: 0.98 },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, rate: 0.96, pitch: 1.02 }
};

export let audioMuted = false;
let ttsVoice = null;
let currentAudioElement = null;
let currentQueue = 0;
let audioCtx = null;

function getAudioCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playClick() {
  if (audioMuted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(680, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.065);
  } catch {}
}

export function playSFX(type = 'correct') {
  if (audioMuted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    if (type === 'correct' || type === 'badge') {
      const notes = type === 'badge' ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.07, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    }
  } catch {}
}

function pickVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find(v => /female|alice|zira|samantha|victoria|google us english|google uk english female/i.test(v.name)) ||
    voices.find(v => v.lang && v.lang.startsWith('en')) ||
    voices[0]
  );
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    ttsVoice = pickVoice();
  };
  ttsVoice = pickVoice();
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

function cleanupCurrentAudio() {
  if (currentAudioElement) {
    try {
      currentAudioElement.onended = null;
      currentAudioElement.onerror = null;
      currentAudioElement.onplay = null;
      currentAudioElement.pause();
      currentAudioElement.removeAttribute('src');
      currentAudioElement.load();
    } catch {}
    currentAudioElement = null;
  }
}

export function stopNarration() {
  currentQueue++;
  cleanupCurrentAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

function speakSegment(seg, queueToken) {
  return new Promise((resolve) => {
    if (audioMuted || queueToken !== currentQueue || !seg || !seg.text) {
      return resolve();
    }

    if (seg.file) {
      try {
        cleanupCurrentAudio();
        const audio = new Audio(seg.file);
        currentAudioElement = audio;

        const finish = () => {
          if (currentAudioElement === audio) {
            cleanupCurrentAudio();
          }
          resolve();
        };

        audio.onplay = () => {
          // Critical guard: if user skipped phase/slide while buffering, stop immediately
          if (queueToken !== currentQueue || audioMuted) {
            finish();
          }
        };

        audio.onended = finish;

        audio.onerror = () => {
          if (currentAudioElement === audio) {
            cleanupCurrentAudio();
          }
          // Only fall back if this narration is still active and not cancelled
          if (queueToken === currentQueue && !audioMuted) {
            fallbackSpeech(seg, queueToken).then(resolve);
          } else {
            resolve();
          }
        };

        audio.play().catch((err) => {
          if (currentAudioElement === audio) {
            cleanupCurrentAudio();
          }
          // AbortError happens on fast navigation/skip — do NOT fall back to speechSynthesis!
          if (err?.name === 'AbortError' || queueToken !== currentQueue || audioMuted) {
            return resolve();
          }
          fallbackSpeech(seg, queueToken).then(resolve);
        });
        return;
      } catch {
        // Fall through
      }
    }

    fallbackSpeech(seg, queueToken).then(resolve);
  });
}

function fallbackSpeech(seg, queueToken) {
  return new Promise((resolve) => {
    if (
      audioMuted ||
      queueToken !== currentQueue ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !seg.text
    ) {
      return resolve();
    }
    try {
      window.speechSynthesis.cancel();
      const cfg = STYLE_SETTINGS[seg.style] || STYLE_SETTINGS.statement;
      const utter = new SpeechSynthesisUtterance(seg.text);
      if (ttsVoice) utter.voice = ttsVoice;
      utter.rate = cfg.rate;
      utter.pitch = cfg.pitch;
      utter.volume = 1;
      utter.onend = resolve;
      utter.onerror = resolve;
      window.speechSynthesis.speak(utter);
    } catch {
      resolve();
    }
  });
}

export async function narrate(segments, autoplay = true) {
  if (!autoplay || audioMuted) {
    stopNarration();
    return;
  }
  stopNarration();
  const myQueue = currentQueue;
  const segList = Array.isArray(segments) ? segments : [segments];
  for (const seg of segList) {
    if (myQueue !== currentQueue || audioMuted) return;
    await speakSegment(seg, myQueue);
  }
}

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = text => ({ text, style: 'celebration' });
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });
export const instruct = text => ({ text, style: 'encouragement' });
