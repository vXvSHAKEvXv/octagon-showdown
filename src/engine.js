/* ===== OCTAGON SHOWDOWN ENGINE ===== */
const CARDS = {
  jab:{n:'Jab',t:'strike',c:1,d:3,pos:'S',x:'Quick and cheap. Builds momentum.'},
  cross:{n:'Cross',t:'strike',c:2,d:5,pos:'S',x:'A power straight down the middle.'},
  lowkick:{n:'Low Kick',t:'strike',c:1,d:2,dr:2,pos:'S',x:'Chops the leg. Drains 2 stamina if it lands.'},
  headkick:{n:'Head Kick',t:'strike',c:4,d:9,pos:'S',x:'Expensive and risky. Ends fights.'},
  knee:{n:'Knee',t:'strike',c:2,d:5,pos:'C',x:'A hard knee to the body in the clinch.'},
  elbow:{n:'Elbow',t:'strike',c:1,d:3,pos:'C',x:'A short, cheap elbow in close.'},
  gnp:{n:'Ground & Pound',t:'strike',c:2,d:5,pos:'T',x:'Hammer fists from top position.'},
  clinch:{n:'Clinch Up',t:'move',c:1,d:0,pos:'S',x:'Close the distance. Unlocks knees, elbows and throws.'},
  single:{n:'Single Leg',t:'takedown',c:3,d:2,pos:'SC',x:'Drag the fight to the mat and take top position.'},
  double:{n:'Double Leg',t:'takedown',c:3,d:3,pos:'S',x:'Drive through the hips and take top position.'},
  hiptoss:{n:'Hip Toss',t:'takedown',c:3,d:4,pos:'C',x:'Throw from the clinch and land on top.'},
  scramble:{n:'Scramble',t:'move',c:2,d:0,pos:'BC',x:'Get back to your feet. Breaks any hold you are in.'},
  sweep:{n:'Sweep',t:'move',c:3,d:0,pos:'B',x:'Reverse the position from the bottom. You take top.'},
  armbar:{n:'Armbar',t:'sub',c:3,d:4,pos:'TB',x:'Traps the arm. Locks the hold, taps if already locked.'},
  rnc:{n:'Rear Naked Choke',t:'sub',c:3,d:4,pos:'T',x:'From top only. Locks the hold, taps if already locked.'},
  triangle:{n:'Triangle Choke',t:'sub',c:3,d:4,pos:'B',x:'From the bottom only. Locks the hold, taps if already locked.'},
  guillo:{n:'Guillotine',t:'sub',c:3,d:4,pos:'SC',x:'Standing or clinch. Locks the hold, taps if already locked.'},
  block:{n:'Block',t:'react',rx:'strike',c:1,x:'Reaction to a strike: absorb 4 damage.'},
  slip:{n:'Slip',t:'react',rx:'strike',c:2,x:'Reaction to a strike: avoid it completely. +1 Momentum.'},
  counter:{n:'Counter',t:'react',rx:'strike',c:3,x:'Reaction to a strike: avoid it, hit back for 4. +1 Momentum.'},
  sprawl:{n:'Sprawl',t:'react',rx:'takedown',c:2,x:'Reaction to a takedown: stuff it and hit for 2.'},
  escape:{n:'Escape',t:'react',rx:'sub',c:2,x:'Reaction to a submission: stop it. On your turn, breaks a hold you are caught in.'},
  overhand:{n:'Overhand',t:'strike',c:3,d:7,pos:'S',x:'A looping power punch. Big damage for a moderate price.'},
  bodykick:{n:'Body Kick',t:'strike',c:2,d:4,dr:2,pos:'S',x:'Hurts the ribs. Drains 2 stamina if it lands.'},
  teep:{n:'Teep',t:'strike',c:1,d:2,dr:1,pos:'S',x:'A push kick that keeps range. Drains 1 stamina if it lands.'},
  anklepick:{n:'Ankle Pick',t:'takedown',c:2,d:1,pos:'S',x:'A cheap, sneaky takedown. You take top position.'},
  pullguard:{n:'Pull Guard',t:'move',c:1,d:0,pos:'S',x:'Drop to your back on purpose. Your opponent ends up on top.'},
  plumknee:{n:'Thai Plum Knee',t:'strike',c:3,d:7,pos:'C',x:'Pull the head down and drive the knee through it.'},
  uppercut:{n:'Uppercut',t:'strike',c:2,d:4,mo:1,pos:'C',x:'Short and sharp. Gains an extra Momentum if it lands.'},
  dirtyboxing:{n:'Dirty Boxing',t:'strike',c:1,d:2,dr:1,pos:'C',x:'Short shots against the fence. Drains 1 stamina if it lands.'},
  trip:{n:'Trip',t:'takedown',c:2,d:2,pos:'C',x:'Sweep the leg from the clinch and land on top.'},
  separate:{n:'Separate',t:'move',c:1,d:0,pos:'C',x:'Break the clinch and get back to range. Breaks any hold.'},
  hammerfist:{n:'Hammerfist',t:'strike',c:1,d:3,pos:'T',x:'A quick, cheap shot from top.'},
  groundelbow:{n:'Ground Elbow',t:'strike',c:2,d:6,pos:'T',x:'Splits skin from top position.'},
  mount:{n:'Mount',t:'move',c:2,d:0,pos:'T',x:'Settle your weight on top. Gain 2 Momentum.'},
  kimura:{n:'Kimura',t:'sub',c:3,d:4,pos:'T',x:'From top only. Locks the hold, taps if already locked.'},
  standup:{n:'Stand Up',t:'move',c:1,d:0,pos:'T',x:'Give up top position and return to your feet. Breaks any hold.'},
  upkick:{n:'Upkick',t:'strike',c:2,d:4,pos:'B',x:'Kick up from the bottom at a careless opponent.'},
  guardelbows:{n:'Guard Elbows',t:'strike',c:1,d:2,dr:1,pos:'B',x:'Cheap elbows from guard. Drains 1 stamina if they land.'},
  omoplata:{n:'Omoplata',t:'sub',c:3,d:4,pos:'B',x:'From the bottom only. Locks the hold, taps if already locked.'},
  closeguard:{n:'Close Guard',t:'move',c:1,d:0,pos:'B',x:'Lock the legs and rest. Recover 2 stamina and gain 1 Momentum.'},
  hipbump:{n:'Hip Bump Sweep',t:'move',c:2,d:2,pos:'B',x:'Explode the hips, reverse position and hit for 2. You take top.'},
  wind:{n:'Second Wind',t:'cond',c:0,x:'Catch your breath. Recover 4 stamina.'},
  feint:{n:'Feint',t:'feint',c:1,d:0,pos:'SCTB',x:'Fake an attack. A reaction spent on it is wasted and you gain 1 Momentum. Opens a combo.'}
};
for (const k in CARDS) CARDS[k].id = k;

const FIGHTERS = {
  rafe:{id:'rafe',name:'Rafe Castellan',short:'Rafe',nick:'Lightning',style:'Striker',hp:44,
    passive:'Strikes costing 2 or less deal +1 damage. Starts with 44 health.',
    deck:{overhand:1,bodykick:1,teep:1,uppercut:1,plumknee:1,dirtyboxing:1,separate:1,standup:1,upkick:1,guardelbows:1,feint:2,jab:4,cross:3,lowkick:2,headkick:1,knee:2,elbow:2,clinch:1,sprawl:2,slip:2,block:2,counter:1,escape:2,scramble:2,wind:1,gnp:1},
    sig:{n:'Thunderclap Spin',t:'strike',c:4,d:10,pos:'S',react:['slip','counter'],x:'A spinning heel that shakes the arena. Block cannot stop it.'}},
  bruno:{id:'bruno',name:'Bruno Kowal',short:'Bruno',nick:'The Bear',style:'Wrestler',hp:46,
    passive:'Takedowns cost 1 less and deal +2. Ground & Pound deals +2. Starts with 46 health.',
    deck:{anklepick:1,trip:1,dirtyboxing:1,plumknee:1,hammerfist:1,groundelbow:2,mount:1,kimura:1,hipbump:1,standup:1,feint:2,double:3,single:3,hiptoss:2,clinch:2,gnp:3,jab:1,rnc:2,armbar:1,sprawl:3,block:2,escape:3,scramble:1,wind:1},
    sig:{n:'Avalanche Suplex',t:'takedown',c:3,d:10,pos:'SC',react:[],x:'Lifts the opponent clean over his head. Cannot be sprawled.'}},
  mika:{id:'mika',name:'Mika Aoyama',short:'Mika',nick:'Silk',style:'Grappler',hp:35,
    passive:'Submissions cost 1 less.',
    deck:{pullguard:1,trip:1,separate:1,kimura:1,omoplata:1,closeguard:1,hipbump:1,guardelbows:1,upkick:1,mount:1,single:3,double:1,clinch:2,hiptoss:1,guillo:1,armbar:1,rnc:1,triangle:1,sweep:2,scramble:2,feint:2,gnp:2,jab:2,cross:2,escape:3,sprawl:2,block:2},
    sig:{n:'Python Coil',t:'sub',c:3,d:5,pos:'TB',react:[],x:'Wraps up everything at once. Cannot be escaped on contact.'}},
  cass:{id:'cass',name:'Cass Boone',short:'Cass',nick:'Ironjaw',style:'Balanced',hp:39,
    passive:'Stamina maxes at 11. Gains +1 Momentum each round.',
    deck:{overhand:1,teep:1,bodykick:1,trip:1,uppercut:1,hammerfist:1,groundelbow:1,omoplata:1,hipbump:1,separate:1,feint:2,jab:1,cross:2,lowkick:1,knee:1,elbow:1,clinch:2,single:2,double:1,hiptoss:1,gnp:2,rnc:1,armbar:1,guillo:1,triangle:1,scramble:1,sweep:1,block:2,slip:1,sprawl:2,escape:1,counter:1,wind:1},
    sig:{n:'Ironjaw Hurricane',t:'strike',c:4,d:11,pos:'SC',react:[],x:'A storm of strikes that nothing can stop.'}}
};
for (const k in FIGHTERS) FIGHTERS[k].sig.id = 'sig';

const HAND = 7, TURNS = 12, ROUNDS = 3;
const rnd = n => Math.floor(Math.random() * n);
function shuffle(a){ for (let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function deckOf(fid){ const d=[]; for (const [id,n] of Object.entries(FIGHTERS[fid].deck)) for (let k=0;k<n;k++) d.push(id); return d; }
function mkPlayer(fid){
  const f=FIGHTERS[fid], max=fid==='cass'?11:10;
  return {f:fid,hp:f.hp,max:f.hp,st:max,maxst:max,mo:0,hand:[],deck:shuffle(deckOf(fid)),disc:[],sig:true,dealt:0,redraws:0};
}
function drawTo(p,n){
  while (p.hand.length<n){
    if (!p.deck.length){ if (!p.disc.length) break; p.deck=shuffle(p.disc); p.disc=[]; }
    p.hand.push(p.deck.pop());
  }
}
const short=(G,i)=>FIGHTERS[G.p[i].f].short;
function holdName(G){ const id=G.lockId||''; return id.startsWith('sig_')?FIGHTERS[id.slice(4)].sig.n:(CARDS[id]?CARDS[id].n:'the hold'); }
const snapOf=G=>({pos:G.pos,top:G.top,lock:G.lock,lockId:G.lockId});
function emit(G,e){ e.n=++G.seq; G.evs.push(e); if (G.evs.length>80) G.evs.shift(); }
function post(G){
  if (G.over&&!G.endE){ G.endE=true; emit(G,{k:'end',winner:G.result.winner,method:G.result.method,snap:snapOf(G)}); }
}
const say=(G,m)=>{ G.log.push(m); if (G.log.length>60) G.log.shift(); };
const gain=(p,n)=>{ p.mo=Math.min(5,p.mo+n); };
function ppos(G,i){ return G.pos==='G' ? (G.top===i?'T':'B') : G.pos; }
const CHAIN={strike:['strike','takedown'],takedown:['strike'],feint:['strike','takedown','sub'],move:['strike','takedown','sub']};
const ATTACK=['strike','takedown','sub','feint'];
function costIn(G,i,def){ return Math.max(0,costOf(G.p[i],def)-(G.chain&&G.active===i&&def.t!=='react'?1:0)); }
function attackOdds(G,i,act){
  const f=FIGHTERS[G.p[i].f],pp=ppos(G,i),w={strike:0,takedown:0,sub:0,feint:0};
  const allow=act&&act.follow?CHAIN[act.chainT]||[]:null;
  for (const [id,n] of Object.entries(f.deck)){
    const c=CARDS[id]; if (!ATTACK.includes(c.t)||!c.pos.includes(pp)) continue;
    if (allow&&(!allow.includes(c.t)||id===act.chainId)) continue;
    if (G.lock===i&&(c.t==='takedown'||c.t==='sub')) continue;
    w[c.t]+=n;
  }
  const tot=w.strike+w.takedown+w.sub+w.feint||1;
  for (const k in w) w[k]/=tot;
  return w;
}
function costOf(p,def){
  let c=def.c;
  if (p.f==='bruno' && def.t==='takedown') c--;
  if (p.f==='mika' && def.t==='sub') c--;
  return Math.max(0,c);
}

function newFight(a,b){
  const G={round:1,turn:0,start:0,active:0,pos:'S',top:null,lock:null,phase:'play',pending:null,over:false,result:null,
    log:[],cards:[],rd:{dmg:[0,0],ctrl:[0,0]},p:[mkPlayer(a),mkPlayer(b)],fx:[false,false],evs:[],seq:0,lockId:null,endE:false,chain:null};
  G.p.forEach(p=>{ drawTo(p,HAND); if (p.f==='cass') gain(p,1); });
  emit(G,{k:'round',snap:snapOf(G)});
  say(G,'Round 1. Fight!');
  beginTurn(G);
  return G;
}

function beginTurn(G){
  const i=G.active,p=G.p[i];
  drawTo(p,HAND);
  p.st=Math.min(p.maxst,p.st+2);
  G.phase='play';
  if (G.lock===i){
    say(G,short(G,i)+' is trapped in the hold and takes 3.');
    emit(G,{k:'choke',who:i});
    hit(G,i,3,1-i,holdName(G));
  }
}

function hit(G,target,amt,src,how){
  if (amt<=0||G.over) return;
  const p=G.p[target];
  p.hp=Math.max(0,p.hp-amt);
  G.rd.dmg[src]+=amt; G.p[src].dealt+=amt;
  G.fx[target]=true;
  emit(G,{k:'dmg',who:target,amt:amt});
  if (p.hp<=0) finish(G,src,how?'Submission':'KO',(how?how+', ':'')+'Round '+G.round);
}

function finish(G,winner,method,detail){
  G.over=true; G.phase='over'; G.pending=null;
  G.result={winner,method,detail};
  say(G,winner==null?'The fight is declared a draw.':short(G,winner)+' wins by '+method+'.');
}

function canSig(G,i){
  const p=G.p[i],sg=FIGHTERS[p.f].sig;
  if (G.over||G.phase!=='play'||G.active!==i) return {ok:false,why:'Not your turn'};
  if (G.chain) return {ok:false,why:'Not as a combo follow-up'};
  if (!p.sig) return {ok:false,why:'Already used this round'};
  if (p.mo<3) return {ok:false,why:'Needs 3 Momentum'};
  const c=costOf(p,sg);
  if (p.st<c) return {ok:false,why:'Need '+c+' stamina'};
  if (G.lock===i&&(sg.t==='takedown'||sg.t==='sub')) return {ok:false,why:'Trapped in a hold: break it first'};
  if (!sg.pos.includes(ppos(G,i))) return {ok:false,why:'Wrong position'};
  return {ok:true};
}

function canPlay(G,i,def){
  const p=G.p[i];
  if (G.over||G.phase!=='play'||G.active!==i) return {ok:false,why:'Not your turn'};
  const cost=costIn(G,i,def);
  if (G.chain){
    if (!(CHAIN[G.chain.t]||[]).includes(def.t)) return {ok:false,why:'Does not follow '+CARDS[G.chain.id].n};
    if (def.id===G.chain.id) return {ok:false,why:'Combo needs a different card'};
  }
  if (def.t==='react'){
    if (def.id!=='escape'||G.lock!==i) return {ok:false,why:'Reaction: play it when attacked'};
    return p.st>=cost?{ok:true}:{ok:false,why:'Need '+cost+' stamina'};
  }
  if (G.lock===i&&(def.t==='takedown'||def.t==='sub'||def.id==='pullguard')) return {ok:false,why:'Trapped in a hold: break it first'};
  if (p.st<cost) return {ok:false,why:'Need '+cost+' stamina'};
  if (def.pos && !def.pos.includes(ppos(G,i))) return {ok:false,why:'Wrong position'};
  return {ok:true};
}

function playCard(G,i,idx){
  const p=G.p[i],id=p.hand[idx];
  if (id==null) return false;
  const def=CARDS[id];
  if (!canPlay(G,i,def).ok) return false;
  const gas=p.st<=1,follow=!!G.chain,st0=p.st,chainT=follow?G.chain.t:null,chainId=follow?G.chain.id:null;
  p.st-=costIn(G,i,def); p.hand.splice(idx,1); p.disc.push(id);
  G.fx=[false,false]; G.chain=null;
  dispatch(G,{by:i,def,sig:false,gas,follow,st0,chainT,chainId});
  post(G);
  return true;
}

function playSig(G,i){
  if (!canSig(G,i).ok) return false;
  const p=G.p[i],def=FIGHTERS[p.f].sig,gas=p.st<=1;
  p.st-=costOf(p,def); p.mo-=3; p.sig=false;
  G.fx=[false,false];
  say(G,short(G,i)+' unleashes '+def.n+'!');
  dispatch(G,{by:i,def,sig:true,gas});
  post(G);
  return true;
}

function canRedraw(G,i){
  const p=G.p[i],cost=p.redraws+1;
  if (G.over||G.phase!=='play'||G.active!==i) return {ok:false,cost,why:'Not your turn'};
  if (G.chain) return {ok:false,cost,why:'Finish or end your combo first'};
  if (p.hand.some(id=>id!=='feint'&&canPlay(G,i,CARDS[id]).ok)) return {ok:false,cost,why:'You still have a playable card'};
  if (p.st<cost) return {ok:false,cost,why:'Need '+cost+' stamina'};
  return {ok:true,cost};
}

function redraw(G,i){
  const r=canRedraw(G,i);
  if (!r.ok) return false;
  const p=G.p[i],n=p.hand.length||HAND;
  p.st-=r.cost; p.redraws++;
  p.disc.push(...p.hand); p.hand=[];
  drawTo(p,Math.max(n,HAND));
  say(G,short(G,i)+' redraws a new hand (-'+r.cost+' stamina).');
  post(G);
  return true;
}

function endCombo(G,i){
  if (G.over||G.phase!=='play'||G.active!==i||!G.chain) return false;
  G.chain=null; say(G,short(G,i)+' resets.');
  endTurn(G); post(G);
  return true;
}

function rest(G,i){
  if (G.over||G.phase!=='play'||G.active!==i||G.chain) return false;
  const p=G.p[i];
  G.fx=[false,false];
  p.st=Math.min(p.maxst,p.st+3);
  for (let n=0;n<2;n++){
    const k=p.hand.findIndex(id=>CARDS[id].t!=='react'&&!canPlay(G,i,CARDS[id]).ok);
    if (k>=0) p.disc.push(p.hand.splice(k,1)[0]);
  }
  say(G,short(G,i)+' takes a breather (+3 stamina).');
  emit(G,{k:'act',by:i,id:'rest',t:'cond',sig:false,f:p.f,snap:snapOf(G)});
  emit(G,{k:'res',by:i,id:'rest',t:'cond',sig:false,f:p.f,out:'ok',dmg:0,snap:snapOf(G)});
  endTurn(G);
  post(G);
  return true;
}

function reactOptions(G,d,act){
  const p=G.p[d],out=[],P=act.hidden?(G.pending===act&&G.odds?G.odds:attackOdds(G,act.by,act)):null;
  p.hand.forEach((id,idx)=>{
    const c=CARDS[id];
    if (c.t!=='react') return;
    if (act.hidden){ if (!(P[c.rx]>0)) return; }
    else {
      if (c.rx!==act.def.t) return;
      if (act.def.react && !act.def.react.includes(id)) return;
    }
    if (p.st<c.c) return;
    out.push(idx);
  });
  return out;
}

function dispatch(G,act){
  const def=act.def,d=1-act.by;
  act.hidden=!act.sig&&ATTACK.includes(def.t);
  emit(G,{k:'act',by:act.by,id:act.hidden?null:def.id,t:act.hidden?null:def.t,sig:!!act.sig,hidden:act.hidden,f:G.p[act.by].f,snap:snapOf(G)});
  if (act.sig||act.hidden){
    if (reactOptions(G,d,act).length){
      if (act.hidden) say(G,short(G,act.by)+' makes a move'+(act.follow?' in combination':'')+'.');
      G.phase='react'; G.pending=act; G.odds=act.hidden?attackOdds(G,act.by,act):null; return;
    }
  }
  if (!act.sig) say(G,short(G,act.by)+(act.follow?' follows up with ':' goes for ')+def.n+'.');
  resolve(G,act,null);
}

function doReact(G,idx){
  if (G.phase!=='react') return false;
  const act=G.pending,d=1-act.by,p=G.p[d],def=act.def;
  let rid=null;
  if (idx!=null){
    if (!reactOptions(G,d,act).includes(idx)) return false;
    rid=p.hand[idx]; p.st-=CARDS[rid].c; p.hand.splice(idx,1); p.disc.push(rid);
  }
  G.pending=null; G.phase='play'; G.odds=null;
  if (act.hidden) say(G,short(G,act.by)+(act.follow?' follows up with ':' throws ')+def.n+'.');
  resolve(G,act,rid);
  post(G);
  return true;
}

function resolve(G,act,rid){
  const i=act.by,o=1-i,p=G.p[i],q=G.p[o],def=act.def,A=short(G,i),B=short(G,o);
  let dmg=def.d||0,stopped=false,out='land';
  const fin=()=>emit(G,{k:'res',by:i,id:def.id,t:def.t,sig:!!act.sig,f:p.f,out:out,dmg:dmg,snap:snapOf(G)});
  if (rid){
    const rc=CARDS[rid],ok=def.t!=='feint'&&rc.rx===def.t&&!(def.react&&!def.react.includes(rid));
    emit(G,{k:'rx',by:o,id:rid,miss:!ok});
    if (!ok){
      if (def.t==='feint'){ out='feint'; gain(p,1); say(G,B+' bites on the feint. '+rc.n+' is wasted and '+A+' gains 1 Momentum.'); }
      else { out='misread'; say(G,B+' reads it wrong. '+rc.n+' is wasted.'); }
      rid=null;
    }
  } else if (def.t==='feint') say(G,B+' does not bite.');
  if (dmg>0&&def.t==='strike'&&p.f==='rafe'&&def.c<=2) dmg+=1;
  if (def.id==='gnp'&&p.f==='bruno') dmg+=2;
  if (def.t==='takedown'&&p.f==='bruno') dmg+=2;
  if (dmg>0&&act.gas){ dmg=Math.max(1,dmg-2); say(G,A+' is gassed and loses power.'); }
  if (rid==='block'){ out='block'; dmg=Math.max(0,dmg-4); say(G,dmg>0?B+' blocks. Only '+dmg+' gets through.':B+' blocks it completely.'); }
  else if (rid==='slip'){ out='slip'; stopped=true; gain(q,1); say(G,B+' slips it clean. +1 Momentum.'); }
  else if (rid==='counter'){ out='counter'; stopped=true; gain(q,1); say(G,B+' counters and hits back for 4.'); hit(G,i,4,o); }
  else if (rid==='sprawl'){ out='sprawl'; stopped=true; say(G,B+' sprawls and stuffs the takedown for 2.'); hit(G,i,2,o); }
  else if (rid==='escape'){ out='escape'; stopped=true; say(G,B+' escapes the submission.'); }
  if (G.over){ fin(); return; }
  if (!stopped){
    switch (def.t){
      case 'strike':
        if (dmg>0){
          say(G,A+' lands '+def.n+' for '+dmg+'.');
          hit(G,o,dmg,i);
          if (!G.over){ gain(p,1+(def.mo||0)); q.mo=Math.max(0,q.mo-1); if (def.dr) q.st=Math.max(0,q.st-def.dr); }
        }
        break;
      case 'takedown':
        say(G,A+' lands '+def.n+' for '+dmg+' and takes top position.');
        hit(G,o,dmg,i);
        if (!G.over){ G.pos='G'; G.top=i; G.lock=null; gain(p,1); }
        break;
      case 'sub':
        hit(G,o,dmg,i,def.n);
        if (!G.over){
          if (G.lock===o){ finish(G,i,'Submission',def.n+', Round '+G.round); }
          else { G.lock=o; G.lockId=act.sig?'sig_'+p.f:def.id; gain(p,1); say(G,A+' locks in the '+def.n+'. '+B+' is trapped!'); }
        }
        break;
      case 'move':
        if (def.id==='clinch'){ G.pos='C'; G.top=null; say(G,A+' ties up in the clinch.'); }
        else if (def.id==='scramble'){ G.pos='S'; G.top=null; G.lock=null; say(G,A+' scrambles back to the feet.'); }
        else if (def.id==='sweep'){ G.top=i; G.lock=null; say(G,A+' sweeps and takes top position.'); }
        else if (def.id==='pullguard'){ G.pos='G'; G.top=o; say(G,A+' pulls guard. '+B+' is on top.'); }
        else if (def.id==='separate'){ G.pos='S'; G.top=null; G.lock=null; say(G,A+' breaks the clinch.'); }
        else if (def.id==='standup'){ G.pos='S'; G.top=null; G.lock=null; say(G,A+' gives up top and stands.'); }
        else if (def.id==='mount'){ gain(p,2); say(G,A+' settles into the mount. +2 Momentum.'); }
        else if (def.id==='closeguard'){ p.st=Math.min(p.maxst,p.st+2); gain(p,1); say(G,A+' closes guard and recovers 2 stamina.'); }
        else if (def.id==='hipbump'){
          say(G,A+' bumps the hips, reverses and hits for '+dmg+'.');
          hit(G,o,dmg,i);
          if (!G.over){ G.top=i; G.lock=null; gain(p,1); }
        }
        break;
      case 'feint': break;
      case 'cond':
        p.st=Math.min(p.maxst,p.st+4); say(G,A+' recovers 4 stamina.');
        break;
      case 'react':
        G.lock=null; say(G,A+' breaks the hold.');
        break;
    }
  }
  fin();
  if (G.over) return;
  const clean=out==='land'||out==='misread'||out==='feint';
  if (!act.follow&&!act.sig&&clean&&CHAIN[def.t]&&def.id!=='closeguard'){
    G.chain={t:def.t,id:def.id};
    if (G.p[i].hand.some(id=>canPlay(G,i,CARDS[id]).ok)){ say(G,A+' can follow up.'); return; }
    G.chain=null;
  }
  endTurn(G);
}

function endTurn(G){
  if (G.over) return;
  if (G.pos==='G'&&G.top===G.active) G.rd.ctrl[G.active]++;
  G.turn++;
  if (G.turn>=TURNS){ endRound(G); return; }
  G.active=1-G.active;
  beginTurn(G);
}

function endRound(G){
  const rd=G.rd,s=[rd.dmg[0]+rd.ctrl[0],rd.dmg[1]+rd.ctrl[1]];
  let pts=[10,10];
  if (s[0]>s[1]) pts=[10,s[0]-s[1]>=10?8:9];
  else if (s[1]>s[0]) pts=[s[1]-s[0]>=10?8:9,10];
  G.cards.push({s,pts,dmg:rd.dmg.slice(),ctrl:rd.ctrl.slice()});
  G.lock=null; G.lockId=null; G.chain=null;
  say(G,'End of round '+G.round+': '+pts[0]+'-'+pts[1]+'.');
  G.pending=null;
  if (G.round>=ROUNDS){
    const t=[0,1].map(k=>G.cards.reduce((a,c)=>a+c.pts[k],0));
    let w=null,detail=t[0]+'-'+t[1];
    if (t[0]!==t[1]) w=t[0]>t[1]?0:1;
    else if (G.p[0].dealt!==G.p[1].dealt){ w=G.p[0].dealt>G.p[1].dealt?0:1; detail+=' (damage tiebreak)'; }
    if (w!=null&&w===1) detail=t[1]+'-'+t[0]+(detail.includes('tiebreak')?' (damage tiebreak)':'');
    finish(G,w,'Decision',detail);
  } else { G.phase='break'; }
}

function nextRound(G){
  if (G.phase!=='break') return false;
  G.round++; G.rd={dmg:[0,0],ctrl:[0,0]};
  G.pos='S'; G.top=null; G.lock=null; G.pending=null; G.turn=0; G.chain=null;
  G.start=G.round%2===1?0:1; G.active=G.start;
  G.p.forEach(p=>{ p.hp=Math.min(p.max,p.hp+3); p.st=Math.min(p.maxst,p.st+4); p.sig=true; p.redraws=0; if (p.f==='cass') gain(p,1); });
  emit(G,{k:'round',snap:snapOf(G)});
  say(G,'Round '+G.round+'. Fight!');
  beginTurn(G);
  post(G);
  return true;
}

/* ===== COMPUTER OPPONENT ===== */
function cardScore(G,i,id,def,pp,locked,oppLocked){
  const p=G.p[i],cost=costIn(G,i,def);
  let s=0;
  switch (def.t){
    case 'strike': s=def.d*1.6+(p.f==='rafe'&&def.c<=2?1.6:0)+(id==='gnp'&&p.f==='bruno'?3.2:0)+(pp==='T'?2:0)+(def.dr||0)*1.2+(def.mo||0)*1.5; break;
    case 'takedown': s=7+def.d+(p.f==='bruno'?2:0); break;
    case 'sub': s=oppLocked?100:9+def.d+(p.f==='mika'?2:0); break;
    case 'move':
      if (id==='clinch') s=3+((p.f==='bruno'||p.f==='mika')?2:0);
      else if (id==='scramble') s=locked?16:(pp==='B'?8:2);
      else if (id==='sweep') s=locked?12:9;
      else if (id==='separate'||id==='standup') s=locked?16:(id==='standup'?1:2);
      else if (id==='pullguard') s=p.f==='mika'?7:-3;
      else if (id==='mount') s=5;
      else if (id==='closeguard') s=p.st<=4?8:3;
      else if (id==='hipbump') s=locked?13:11;
      break;
    case 'react': s=locked?22:-9; break;
    case 'cond': s=p.st<=3?10:(p.st<=5?3:-4); break;
    case 'feint': {
      const fol=p.hand.some(x=>{const c=CARDS[x];if(!(c.t==='strike'||c.t==='takedown'||c.t==='sub'))return false;if(locked&&c.t!=='strike')return false;return c.pos.includes(pp)&&costOf(p,c)-1<=p.st-cost;});
      s=fol?9:-2; break; }
  }
  if (locked&&!(id==='escape'||id==='scramble'||id==='sweep')) s*=0.35;
  s-=cost*0.7; if (p.st-cost<1) s-=3;
  return s+Math.random()*3;
}

function aiAct(G,i){
  const p=G.p[i],pp=ppos(G,i),locked=G.lock===i,oppLocked=G.lock===1-i,opts=[];
  p.hand.forEach((id,idx)=>{
    const def=CARDS[id];
    if (!canPlay(G,i,def).ok) return;
    opts.push({k:'card',idx,s:cardScore(G,i,id,def,pp,locked,oppLocked)});
  });
  if (G.chain){ opts.push({k:'end',s:3+(p.st<=3?5:0)+Math.random()*2}); opts.sort((a,b)=>b.s-a.s); return opts[0]; }
  const sg=FIGHTERS[p.f].sig;
  if (canSig(G,i).ok) opts.push({k:'sig',s:sg.d*1.4+9+Math.random()*3-costOf(p,sg)*0.5+(oppLocked&&sg.t==='sub'?100:0)});
  const rd=canRedraw(G,i);
  if (rd.ok&&p.st-rd.cost>=2) opts.push({k:'redraw',s:6-rd.cost*1.5+Math.random()*2});
  opts.push({k:'rest',s:p.st<=2?8+Math.random()*2:(opts.length?0.5:5)});
  opts.sort((a,b)=>b.s-a.s);
  return opts[0];
}

function aiReactBlind(G,d,act,opts){
  const p=G.p[d],a=G.p[act.by],locked=G.lock===d,P=Object.assign({},G.odds||attackOdds(G,act.by));
  if (locked&&P.sub>0){ P.sub*=4; const t=P.strike+P.takedown+P.sub+P.feint; for (const k in P) P[k]/=t; }
  const avg=t=>{let s=0,n=0;for(const [id,k] of Object.entries(FIGHTERS[a.f].deck)){const c=CARDS[id];if(c.t===t&&c.pos.includes(ppos(G,act.by))){s+=(c.d||0)*k;n+=k;}}return n?s/n:0;};
  const sd=avg('strike')+(a.f==='rafe'?1:0),td=avg('takedown')+(a.f==='bruno'?2:0);
  let best=null,bs=1.2;
  for (const idx of opts){
    const id=p.hand[idx],c=CARDS[id];
    let v=0;
    if (id==='block') v=P.strike*Math.min(4,sd)*1.1;
    else if (id==='slip') v=P.strike*(sd*1.2+1.5);
    else if (id==='counter') v=P.strike*(sd*1.2+5);
    else if (id==='sprawl') v=P.takedown*(9+td/2+2);
    else if (id==='escape') v=P.sub*(locked?60:14);
    v-=P.feint*1.5+c.c*0.9; v+=Math.random()*1.5;
    if (v>bs){ bs=v; best=idx; }
  }
  return best;
}

function aiReact(G,d){
  const act=G.pending,def=act.def,p=G.p[d],opts=reactOptions(G,d,act);
  if (!opts.length) return null;
  if (act.hidden) return aiReactBlind(G,d,act,opts);
  let base=def.d||0;
  if (def.t==='strike'&&G.p[act.by].f==='rafe'&&def.c<=2) base+=1;
  const threat=def.t==='sub'?(G.lock===d?100:14):def.t==='takedown'?9+base/2:base;
  let best=null,bs=2;
  for (const idx of opts){
    const id=p.hand[idx],c=CARDS[id].c;
    let v=0;
    if (id==='block') v=Math.min(4,base)*1.1;
    else if (id==='slip') v=base*1.2+1.5;
    else if (id==='counter') v=base*1.2+5;
    else if (id==='sprawl') v=threat+2;
    else if (id==='escape') v=threat;
    v-=c*0.9; v+=Math.random()*1.5;
    if (v>bs){ bs=v; best=idx; }
  }
  return best;
}

function aiStep(G,d){
  let ok=false;
  if (G.phase==='react') ok=doReact(G,aiReact(G,d));
  else {
    const a=aiAct(G,d);
    if (a.k==='sig') ok=playSig(G,d);
    else if (a.k==='card') ok=playCard(G,d,a.idx);
    else if (a.k==='redraw') ok=redraw(G,d);
    else if (a.k==='end') ok=endCombo(G,d);
  }
  if (!ok&&!G.over){ if (G.phase==='react') doReact(G,null); else if (G.chain) endCombo(G,d); else rest(G,d); }
}

function simulate(a,b){
  const G=newFight(a,b);
  let guard=0;
  while (!G.over&&guard++<3000){
    if (G.phase==='break'){ nextRound(G); continue; }
    aiStep(G,G.phase==='react'?1-G.pending.by:G.active);
  }
  return G;
}
