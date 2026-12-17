/* =========================================================================
   OFFLINE ELEVENLABS AUDIO GENERATOR (Alice Voice Xb7hH8MSUJpSbSDYk0k2)
   Generates all stage, simulation/explore, learn, 100 practice questions,
   100 practice hints, challenge puzzles/hints, and celebration MP3s.
   Usage: node scripts/generate_audio.js
   ========================================================================= */
import fs from 'fs';
import path from 'path';
import { AUDIO_MAP } from '../src/audioMap.js';

const MODEL_ID = 'eleven_multilingual_v2';

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  const vars = {};
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    for (const line of content.split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.+)$/);
      if (m) vars[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return {
    apiKey: process.env.VITE_ELEVENLABS_API_KEY || vars.VITE_ELEVENLABS_API_KEY,
    voiceId: process.env.VITE_ELEVENLABS_VOICE_ID || vars.VITE_ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2'
  };
}

async function synthesizeWithRetry(apiKey, voiceId, entry, key, retries = 3) {
  const voiceSettings = STYLE_SETTINGS[entry.style] || STYLE_SETTINGS.statement;
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: entry.text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings
      })
    });

    if (res.ok) {
      return Buffer.from(await res.arrayBuffer());
    }

    const errBody = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      const waitMs = attempt * 1500;
      console.warn(`Retry ${attempt} for ${key} (${res.status}) in ${waitMs}ms...`);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }
    throw new Error(`ElevenLabs failed for ${key}: ${res.status} ${errBody}`);
  }
}

async function main() {
  const { apiKey, voiceId } = loadEnv();
  if (!apiKey) {
    console.error('Missing VITE_ELEVENLABS_API_KEY in .env.local or environment.');
    process.exit(1);
  }

  const entries = Object.entries(AUDIO_MAP);
  console.log(`Total audio clips in AUDIO_MAP: ${entries.length} (Voice: ${voiceId})`);

  let generated = 0;
  let skipped = 0;

  for (let i = 0; i < entries.length; i++) {
    const [key, entry] = entries[i];
    const outFile = path.resolve(process.cwd(), 'public', entry.file.replace(/^\//, ''));
    fs.mkdirSync(path.dirname(outFile), { recursive: true });

    if (fs.existsSync(outFile) && fs.statSync(outFile).size > 500) {
      skipped++;
      continue;
    }

    const buffer = await synthesizeWithRetry(apiKey, voiceId, entry, key);
    fs.writeFileSync(outFile, buffer);
    generated++;

    if (generated % 20 === 0 || i === entries.length - 1) {
      console.log(`Progress: ${i + 1}/${entries.length} (generated: ${generated}, skipped: ${skipped})`);
    }

    await new Promise(r => setTimeout(r, 140));
  }

  console.log(`Completed! Generated: ${generated}, Skipped existing: ${skipped}, Total: ${entries.length}`);
}

main().catch(err => {
  console.error('Audio generation error:', err.message || err);
  process.exit(1);
});
