import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
  const i = process.env.MAKEFUN_INPUT_DIR ?? '/input',o = process.env.MAKEFUN_OUTPUT_DIR ?? '/output',n = readdirSync(i)[0];
  writeFileSync(o+'/'+n.replace(/in$/,'out'),readFileSync(i+'/'+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]));