import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const file of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const text = readFileSync('/input/' + file, 'utf8');
  const rows = Array.from(text).reverse().join('').split('\n').reverse();
  writeFileSync('/output/' + file.slice(0, -2) + 'out', !text || text.endsWith('\n') ? rows.join('\n') : rows.join('\n') + '\n');
}
