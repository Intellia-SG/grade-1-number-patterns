/* =========================================================================
   ELEVENLABS-ONLY NON-OVERLAPPING AUDIO ENGINE + WEB AUDIO SFX
   - Voice Provider: ElevenLabs
   - Voice Name: Alice (Clear, Engaging Educator)
   - Voice ID: Xb7hH8MSUJpSbSDYk0k2
   - Model: eleven_multilingual_v2
   - NO robotic browser speechSynthesis fallback
   ========================================================================= */
export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
export const MODEL_ID = 'eleven_multilingual_v2';
export const NARRATION_PLAYBACK_RATE = 0.88; // Gentle Grade 1 pace without changing pitch

export const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
let audioCtx = null;
let pendingGestureRetryCleanup = null;
const dynamicAudioCache = new Map();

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

export function unlockAudio() {
  getAudioCtx();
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

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

function clearPendingGestureRetry() {
  if (pendingGestureRetryCleanup) {
    pendingGestureRetryCleanup();
    pendingGestureRetryCleanup = null;
  }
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
  clearPendingGestureRetry();
  cleanupCurrentAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

async function fetchDynamicElevenLabsUrl(seg) {
  const apiKey = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_ELEVENLABS_API_KEY : null;
  if (!apiKey || !seg?.text) return null;

  const cacheKey = `${seg.style || 'statement'}:${seg.text}`;
  if (dynamicAudioCache.has(cacheKey)) {
    return dynamicAudioCache.get(cacheKey);
  }

  try {
    const voiceSettings = STYLE_SETTINGS[seg.style] || STYLE_SETTINGS.statement;
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: seg.text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings
      })
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    dynamicAudioCache.set(cacheKey, url);
    return url;
  } catch {
    return null;
  }
}

function playAudioUrl(url, queueToken) {
  return new Promise((resolve) => {
    if (audioMuted || queueToken !== currentQueue || !url) {
      return resolve();
    }

    try {
      cleanupCurrentAudio();
      const audio = new Audio(url);
      audio.preservesPitch = true;
      audio.webkitPreservesPitch = true;
      audio.mozPreservesPitch = true;
      audio.playbackRate = NARRATION_PLAYBACK_RATE;
      currentAudioElement = audio;

      const finish = () => {
        if (currentAudioElement === audio) {
          cleanupCurrentAudio();
        }
        resolve();
      };

      audio.onplay = () => {
        if (queueToken !== currentQueue || audioMuted) {
          finish();
        }
      };

      audio.onended = finish;
      audio.onerror = finish;

      audio.play().catch((err) => {
        if (currentAudioElement === audio) {
          cleanupCurrentAudio();
        }
        // If browser autoplay blocked before first user tap, queue a one-time retry on next pointer/key gesture
        if (err?.name === 'NotAllowedError' && queueToken === currentQueue && !audioMuted && typeof window !== 'undefined') {
          clearPendingGestureRetry();
          const retryOnGesture = () => {
            clearPendingGestureRetry();
            if (queueToken === currentQueue && !audioMuted) {
              playAudioUrl(url, queueToken).then(resolve);
            } else {
              resolve();
            }
          };
          window.addEventListener('pointerdown', retryOnGesture, { once: true });
          window.addEventListener('keydown', retryOnGesture, { once: true });
          pendingGestureRetryCleanup = () => {
            window.removeEventListener('pointerdown', retryOnGesture);
            window.removeEventListener('keydown', retryOnGesture);
          };
          return;
        }
        resolve();
      });
    } catch {
      resolve();
    }
  });
}

async function speakSegment(seg, queueToken) {
  if (audioMuted || queueToken !== currentQueue || !seg || !seg.text) {
    return;
  }

  // 1. Always use pre-generated static ElevenLabs MP3 file when available
  if (seg.file) {
    await playAudioUrl(seg.file, queueToken);
    return;
  }

  // 2. Dynamic ElevenLabs Alice fallback if an unmapped phrase ever occurs (no browser TTS!)
  const dynamicUrl = await fetchDynamicElevenLabsUrl(seg);
  if (dynamicUrl && queueToken === currentQueue && !audioMuted) {
    await playAudioUrl(dynamicUrl, queueToken);
  }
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
