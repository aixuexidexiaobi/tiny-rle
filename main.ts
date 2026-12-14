import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
  const i = process.env.MAKEFUN_INPUT_DIR ?? '/input';
  const o = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const n = readdirSync(i)[0];
  writeFileSync(o+'/'+n.replace(/in$/,'out'),readFileSync(i+'/'+n,'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g,a=>a.length+a[0]));