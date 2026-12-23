// Node 22: writes game/, screenshots/ (placeholder notes), dossier.json to /output
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
const out = '/output';
mkdirSync(out + '/game', { recursive: true });
mkdirSync(out + '/screenshots', { recursive: true });
if (existsSync('game')) cpSync('game', out + '/game', { recursive: true });
writeFileSync(out + '/dossier.json', JSON.stringify({
  name: 'BotArena', discipline: 'sealed-bid delivery orders',
  screens: ['Arena', 'Replay', 'Leaderboard', 'Version comparison', 'Developer'],
  bots: ['Sprint', 'Marge', 'Taktik', 'Zufall-fix', 'Taktik-v2'],
  determinism: 'same seed + bots => same duel log + hash'
}, null, 2));
console.log('wrote', out);
