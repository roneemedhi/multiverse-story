import {readFileSync} from 'node:fs';
const h=readFileSync(new URL('../index.html',import.meta.url),'utf8')+readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
const must=['The Infinite','Chapter','Cosmology','© Ronee Medhi','productbyronee.me','LinkedIn','auth.productbyronee.me/admin-check.js','The Last Page','The Blank Page'];
for(const m of must) if(!h.includes(m)) throw new Error('missing '+m);
const banned=['Marvel','Avengers','Doctor Strange','Loki','Kang','Multiverse of Madness','God of War','Ragnarök','Kratos'];
for(const b of banned) if(h.includes(b)) throw new Error('banned IP term '+b);
const chapters=(h.match(/\{n:\d+,era:/g)||[]).length;
if(chapters!==12) throw new Error('chapters '+chapters);
console.log('smoke ok, 12 chapters,',h.length,'bytes');
