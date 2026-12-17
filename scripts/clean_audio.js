/* =========================================================================
   CLEAN ORPHANED AUDIO FILES NOT IN src/audioMap.js
   Usage: node scripts/clean_audio.js
   ========================================================================= */
import fs from 'fs';
import path from 'path';
import { AUDIO_MAP } from '../src/audioMap.js';

const audioDir = path.resolve(process.cwd(), 'public/assets/audio');
if (!fs.existsSync(audioDir)) {
  console.log('No public/assets/audio directory found.');
  process.exit(0);
}

const activeFiles = new Set(
  Object.values(AUDIO_MAP).map(item => path.basename(item.file))
);

for (const file of fs.readdirSync(audioDir)) {
  if (file.endsWith('.mp3') && !activeFiles.has(file)) {
    fs.unlinkSync(path.join(audioDir, file));
    console.log(`Deleted orphaned audio: ${file}`);
  }
}
