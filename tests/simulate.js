const fs=require('fs');
const src=fs.readFileSync(require('path').join(__dirname,'..','src','engine.js'),'utf8')+';module.exports={CARDS,FIGHTERS,simulate,newFight,playCard,rest,deckOf};';
const m={exports:{}};new Function('module','exports',src)(m,m.exports);
const {CARDS,FIGHTERS,simulate,deckOf}=m.exports;
// deck checks
for(const f of Object.keys(FIGHTERS)){const d=deckOf(f);const bad=d.filter(id=>!CARDS[id]);console.log(f,'deck size',d.length,bad.length?'BAD '+bad:'ok');}
// sims
const ids=Object.keys(FIGHTERS);const N=600;
const wins={},meth={},turns=[];let draws=0,errs=0;
ids.forEach(a=>wins[a]={w:0,g:0});
const h2h={};
for(const a of ids)for(const b of ids){if(a===b)continue;h2h[a+'>'+b]=0;
 for(let n=0;n<N/4;n++){
  try{const G=simulate(a,b);
   wins[a].g++;wins[b].g++;
   if(G.result.winner==null)draws++;else{const w=[a,b][G.result.winner];wins[w].w++;if(w===a)h2h[a+'>'+b]++;}
   meth[G.result.method]=(meth[G.result.method]||0)+1;
   for(const p of G.p){if(p.hp<0||p.hp>p.max||p.st<0||p.st>p.maxst||p.mo<0||p.mo>5)throw new Error('range '+JSON.stringify(p));}
   turns.push((G.round-1)*12+G.turn+1);
  }catch(e){errs++;console.log('ERR',e.message);}
 }}
console.log('errors',errs,'draws',draws);
for(const f of ids)console.log(f,(100*wins[f].w/wins[f].g).toFixed(1)+'% win');
console.log(meth);
console.log('avg turns',(turns.reduce((a,b)=>a+b,0)/turns.length).toFixed(1),'of 36');
console.log(h2h);
