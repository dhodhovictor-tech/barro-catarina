// Nome de módulo (import * as N) usado numa função antes de ela criar outra coisa com o mesmo nome: trava na hora de rodar, e a checagem de sintaxe não vê.  node teste/sombras.mjs
import fs from 'fs'; const D = new URL('../js/', import.meta.url); let ruim = 0, vi = 0;
for (const f of fs.readdirSync(D).filter(f => f.endsWith('.js'))) {
  const s = fs.readFileSync(new URL(f, D), 'utf8'), nomes = [...s.matchAll(/import \* as (\w+)/g)].map(m => m[1]), fn = s.split(/\n(?=(?:async )?function |const |let |\$\()/);
  for (const n of nomes) for (const t of fn) { vi++; const cria = t.search(new RegExp(`(?:const|let)\\b[^;]*?[ ,]${n} = `)), usa = t.search(new RegExp(`(?<![\\w.$])${n}\\.\\w`)); if (cria >= 0 && usa >= 0 && usa < cria) { ruim++; console.log('FALHA', f, n, t.slice(0, 60)); } }
}
console.log(ruim ? ruim + ' falha(s)' : `${vi} trechos. tudo certo`); process.exit(ruim ? 1 : 0);
