import { AUDIO_MAP } from './audioMap.js';
import { cheer, instruct, narrate, say, stopNarration } from './audio.js';

export function playStageNarration(key, muted) {
  if (muted) {
    stopNarration();
    return;
  }
  const seg = AUDIO_MAP[key];
  if (seg) {
    narrate(seg, true);
  }
}

export function stopAllNarration() {
  stopNarration();
}

export function speakPrompt(text, muted, audioKey = null) {
  if (muted) {
    stopNarration();
    return;
  }
  if (audioKey && AUDIO_MAP[audioKey]) {
    narrate(AUDIO_MAP[audioKey], true);
    return;
  }
  if (text) {
    narrate(say(text), true);
  }
}

export function speakSuccess(text, muted, audioKey = null) {
  if (muted) {
    stopNarration();
    return;
  }
  if (audioKey && AUDIO_MAP[audioKey]) {
    narrate(AUDIO_MAP[audioKey], true);
    return;
  }
  if (text) {
    narrate(cheer(text), true);
  }
}

export function speakTryAgain(text, muted, audioKey = null) {
  if (muted) {
    stopNarration();
    return;
  }
  if (audioKey && AUDIO_MAP[audioKey]) {
    narrate(AUDIO_MAP[audioKey], true);
    return;
  }
  if (text) {
    narrate(instruct(text), true);
  }
}
