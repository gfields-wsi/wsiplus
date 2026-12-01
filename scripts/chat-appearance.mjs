import {writeFileSync} from 'node:fs';
const mode=process.argv[2];
if(!['open','bubbles'].includes(mode))throw new Error('Use open or bubbles');
writeFileSync(new URL('../src/chatAppearance.ts',import.meta.url),`// Reversible appearance trial. 'bubbles' restores the previous user/assistant bubbles.\nexport const CHAT_APPEARANCE: 'open' | 'bubbles' = '${mode}';\n`);
console.log(`Chat appearance: ${mode}. Run npm run build to update the hosting build.`);
