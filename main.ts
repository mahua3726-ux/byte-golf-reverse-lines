import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const input = readFileSync('/input/' + name, 'utf8');
  const lines = Array.from(input).reverse().join('').split('\n').reverse();
  writeFileSync('/output/' + name.slice(0, -2) + 'out', input.endsWith('\n') || !input ? lines.join('\n') : lines.join('\n') + '\n');
}
