/* ===== OCTAGON SHOWDOWN INTERFACE ===== */
const app=document.getElementById('app');
const S={view:'menu',mode:'cpu',picks:[null,null],hum:{rafe:true,bruno:false,mika:false,cass:false},
  G:null,humans:[true,false],viewer:0,cover:false,pend:0,tour:null,timer:null,onEnd:null};
const TYPEL={strike:'Strike',takedown:'Takedown',sub:'Submission',react:'Reaction',move:'Position',cond:'Recovery',feint:'Feint'};
const POSN={S:'Standing',C:'Clinch',G:'Ground'};
const decider=G=>G.phase==='react'?1-G.pending.by:G.active;
const FIDS=Object.keys(FIGHTERS);

/* ---------- helpers ---------- */
function dispDmg(p,def,gas){
  let d=def.d||0; if(!d) return 0;
  if(def.t==='strike'&&p.f==='rafe'&&def.c<=2) d+=1;
  if(def.id==='gnp'&&p.f==='bruno') d+=2;
  if(def.t==='takedown'&&p.f==='bruno') d+=2;
  if(gas==null?p.st<=1:gas) d=Math.max(1,d-2);
  return d;
}
function pips(n,max,cls){ let h=''; for(let k=0;k<max;k++) h+=`<i class="${cls}${k<n?' on':''}"></i>`; return h; }
function tileHTML(f,sel,attr,extra){
  const mx=f.id==='cass'?11:10,uid='t'+(attr||'tour').replace(/\W/g,'');
  return `<${extra?'div':'button'} class="tile${sel?' sel':''}" ${extra?'':`data-a="${attr}"`}>
    <span class="tart">${portrait(f.id,{crop:true,uid:uid})}</span><span class="tstyle">${f.style}</span><span class="tname">${f.name}</span><span class="tnick">&ldquo;${f.nick}&rdquo;</span>
    <span class="tline">Health ${f.hp} &middot; Stamina ${mx}</span><span class="tpass">${f.passive}</span>
    <span class="tsig"><b>${f.sig.n}</b><br>${f.sig.x}</span>${extra||''}</${extra?'div':'button'}>`;
}

/* ---------- views ---------- */
function menuHTML(){
  return `<div class="hero"><div class="eyebrow">A card game of position, stamina and finishes</div>
    <h1>Octagon<br><span>Showdown</span></h1>
    <p>Three rounds. Four original fighters. Win by knockout, submission or the judges' scorecards in about fifteen minutes.</p></div>
    <div class="lineup">${FIDS.map(id=>`<figure>${portrait(id,{uid:'L'})}</figure>`).join('')}</div>
    <div class="modes">
      <button class="mode" data-a="mode:cpu"><h3>Versus computer</h3><p>Pick a fighter and face a rival who reads the fight and reacts.</p></button>
      <button class="mode" data-a="mode:pvp"><h3>Two players</h3><p>Share one screen. A cover screen hides each hand between turns.</p></button>
      <button class="mode" data-a="mode:tour"><h3>Tournament</h3><p>Four fighters, two semi-finals and a final. Any mix of humans and computer.</p></button>
    </div>
    <details class="rules"><summary>How to play</summary><ul>
      <li><b>Rounds.</b> A fight is 3 rounds. Each round is 12 turns, 6 for each fighter.</li>
      <li><b>Your turn.</b> You draw up to 7 cards and gain 2 stamina. Play one card, or Rest for +3 stamina (it also cycles out up to two cards you cannot use right now).</li>
      <li><b>Stamina.</b> The number in each card's circle is its cost. If you start an attack with 1 stamina or less you are gassed and it loses 2 damage. Leg kicks, body kicks and some other cards drain the other fighter's stamina.</li>
      <li><b>Position.</b> Standing, Clinch or Ground. Each card works only from certain positions. A takedown puts you on top. Scramble, Sweep or Hip Bump fixes a bad spot on the ground.</li>
      <li><b>Reads.</b> Attack cards are played face down. Before you see the attack you may commit one reaction: Block, Slip or Counter against strikes, Sprawl against takedowns, Escape against submissions. You see the odds of what their deck can throw from that position. A reaction of the wrong type is wasted. Signature moves are announced.</li>
      <li><b>Feints.</b> A Feint fakes an attack. If your opponent reacts to it, their reaction is wasted and you gain 1 Momentum.</li>
      <li><b>Combos.</b> If your card lands without being answered, you may play one follow-up card that turn for 1 less stamina. A strike chains into a different strike or a takedown; a takedown into a strike; a feint or a position change into a strike, takedown or submission. A reaction that answers the attack breaks the combo; a wasted one does not.</li>
      <li><b>Submissions.</b> A submission locks a hold: the trapped fighter takes 3 at the start of each of their turns. A second submission while the hold is on makes them tap. While trapped you cannot shoot a takedown, pull guard or try your own submission. Escape, Scramble, Sweep, Hip Bump, Separate or Stand Up breaks the hold, and so does the bell.</li>
      <li><b>Redraw.</b> If none of your cards can be played, you may discard your hand and draw a new one. It costs 1 stamina the first time in a round, 2 the second, and so on, and your turn carries on.</li>
      <li><b>Momentum and signatures.</b> Landing attacks builds Momentum up to 5, and every strike you take costs you 1. Spend 3 on your signature move, once per round.</li>
      <li><b>Winning.</b> Drop your opponent's health to 0, make them tap, or win the scorecards. A round is scored by damage dealt plus turns spent on top: 10-9 for the winner, 10-8 for a gap of 10 or more. Level totals after three rounds go to whoever dealt more damage. Between rounds both fighters recover 4 stamina and 3 health.</li>
      <li><b>Decks.</b> Every fighter brings a 40-card deck with moves for every position.</li>
      <li><b>Keys.</b> 1 to 7 play a card, R rests, D redraws, E ends a combo, S uses your signature, T takes the hit, Enter starts the next round.</li></ul></details>`;
}

function pickHTML(){
  const m=S.mode,P=S.picks;
  const row=(slot,title,withRandom)=>`<h3>${title}</h3><div class="tiles">${
    FIDS.map(id=>tileHTML(FIGHTERS[id],P[slot]===id,`pick:${slot}:${id}`)).join('')}${
    withRandom?`<button class="tile${P[slot]==='random'?' sel':''}" data-a="pick:${slot}:random"><span class="tstyle">Surprise me</span><span class="tname">Random</span><span class="tpass">A fighter chosen when the bell rings.</span></button>`:''}</div>`;
  let body='',ok=false;
  if(m==='cpu'){ body=row(0,'Choose your fighter',false)+row(1,'Choose your opponent',true); ok=!!P[0]&&!!P[1]; }
  else if(m==='pvp'){ body=row(0,'Player 1 (blue corner)',false)+row(1,'Player 2 (red corner)',false); ok=!!P[0]&&!!P[1]; }
  else {
    const humans=FIDS.filter(id=>S.hum[id]).length;
    body=`<h3>Who is in the field?</h3><p style="color:var(--mute);margin:8px 0 0">Four fighters enter. Mark each one Human or Computer. Brackets are drawn at random.</p><div class="tiles">${
      FIDS.map(id=>tileHTML(FIGHTERS[id],S.hum[id],'',`<button class="tgl${S.hum[id]?' on':''}" data-a="tgl:${id}">${S.hum[id]?'Human':'Computer'}</button>`)).join('')}</div>
      <p style="color:var(--mute)">${humans} human${humans===1?'':'s'} in the tournament${humans===0?' (you will just watch the results)':''}.</p>`;
    ok=true;
  }
  return `<div class="top"><div class="rnd">${m==='cpu'?'Versus computer':m==='pvp'?'Two players':'Tournament'}</div><button class="btn sm" data-a="menu">Back</button></div>${body}
    <div class="row"><button class="btn primary" data-a="go"${ok?'':' disabled'}>${m==='tour'?'Draw the bracket':'Enter the octagon'}</button></div>`;
}

function panelHTML(G,i,isMe,left){
  const p=G.p[i],f=FIGHTERS[p.f],pct=Math.round(100*p.hp/p.max);
  const st=G.phase==='react'&&G.pending&&G.pending.hidden&&G.pending.by===i&&G.pending.st0!=null?G.pending.st0:p.st;
  const chips=[];
  if(G.pos==='G') chips.push(`<span class="chip pos">${G.top===i?'On top':'On bottom'}</span>`);
  if(G.lock===i) chips.push('<span class="chip warn">Trapped in hold</span>');
  if(st<=1) chips.push('<span class="chip warn">Gassed</span>');
  if(p.mo>=3&&p.sig) chips.push(`<span class="chip gold">${canSig(G,i).ok?'Signature ready':'Signature charged'}</span>`);
  if(!p.sig) chips.push('<span class="chip">Signature used</span>');
  const who=S.humans[0]&&S.humans[1]?`Player ${i+1}`:(S.humans[i]?'You':'Computer');
  return `<section class="fighter c${i}${left?'':' opp'}${G.fx[i]?' hit':''}" aria-label="${f.name}">
    <div class="head"><span class="ava">${portrait(p.f,{crop:true,uid:'a'+i})}</span><div class="hd2">
    <div class="who"><span class="nm">${f.short}</span><span class="cn">${i===0?'Blue':'Red'}&nbsp;corner &middot; ${who.replace(' ','&nbsp;')}</span></div>
    <div class="sub">${f.name} &ldquo;${f.nick}&rdquo; &middot; ${f.style}</div></div></div>
    <div class="meter"><label>HP</label><div class="bar"><i class="${pct<=30?'low':''}" style="width:${pct}%"></i></div><b>${p.hp}/${p.max}</b></div>
    <div class="meter"><label>STA</label><div class="pips">${pips(st,p.maxst,'pip')}</div><b>${st}</b></div>
    <div class="meter"><label>MOM</label><div class="pips">${pips(p.mo,5,'dia')}</div><b>${p.mo}</b></div>
    <div class="chips">${chips.join('')}</div>
    <div class="sub">${isMe?'':`Hand: ${p.hand.length} cards &middot; `}Deck ${p.deck.length}</div></section>`;
}

function cardHTML(p,id,idx,enabled,rx,why,cmb){
  const def=CARDS[id],d=dispDmg(p,def),G=S.G,pi=G?G.p.indexOf(p):-1,cost=pi>=0&&enabled?costIn(G,pi,def):costOf(p,def);
  const stat=d>0?`${d}<small>DMG</small>`:(def.id==='wind'?`+4<small>STA</small>`:`<small>${TYPEL[def.t]}</small>`);
  return `<button class="card t-${def.t}${rx?' rx':''}${cmb?' cmb':''}" data-a="${rx?'react':'card'}:${idx}"${enabled?'':' disabled'} title="${enabled?'':why||''}">
    <span class="hd"><span class="ct">${TYPEL[def.t]}${def.pos&&def.t!=='react'?'<br>'+(def.pos.length===4?'Anywhere':def.pos.split('').map(c=>({S:'Stand',C:'Clinch',T:'Top',B:'Bottom'}[c])).join('/<wbr>')):''}</span><span class="cost">${cost}</span></span>
    <span class="cn">${def.n}</span><span class="cx">${def.x}</span><span class="cd">${stat}</span>
    <span class="key">${idx+1}</span></button>`;
}

function fightHTML(){
  const G=S.G,v=S.viewer,o=1-v,me=G.p[v],d=decider(G);
  const L=S.humans[0]&&S.humans[1]?0:v,R=1-L;
  const posName=G.pos==='S'?'Standing':G.pos==='C'?'Clinch':'Ground';
  const sub=G.pos==='G'?`${short(G,G.top)} on top`:(G.lock!=null?'':G.pos==='C'?'Tied up':'Open space');
  const lockTxt=G.lock!=null?`Hold locked on ${short(G,G.lock)}`:'';
  const sc=[0,1].map(k=>G.rd.dmg[k]+G.rd.ctrl[k]);
  const cards=G.cards.map((c,k)=>`<span class="sc">R${k+1} <b>${c.pts[L]}-${c.pts[R]}</b></span>`).join('');
  const myTurn=!G.over&&G.phase==='play'&&G.active===v;
  const reacting=G.phase==='react'&&1-G.pending.by===v;
  const opts=reacting?reactOptions(G,v,G.pending):[];
  let prompt='',threat='',actions='';
  if(reacting){
    const a=G.pending,dm=dispDmg(G.p[a.by],a.def,!!a.gas);
    prompt=`React!<small>Pick a highlighted reaction, or take it.</small>`;
    if(a.hidden){
      const od=G.odds||attackOdds(G,a.by),nm={strike:'Strike',takedown:'Takedown',sub:'Submission',feint:'Feint'};
      const rows=Object.keys(nm).filter(k=>od[k]>0).sort((x,y)=>od[y]-od[x]).map(k=>`<span>${nm[k]} <b>${Math.round(od[k]*100)}%</b></span>`).join('');
      prompt=`Read it!<small>Commit a reaction before you see the attack, or take it.</small>`;
      threat=`<div class="threat"><b>${short(G,a.by)}</b> makes a move${a.follow?` following up a ${CARDS[a.chainId].n}`:''} from ${G.pos==='G'?(G.top===a.by?'top position':'the bottom'):POSN[G.pos].toLowerCase()}. A reaction of the wrong type is wasted.${G.lock===v?' You are trapped: a submission now makes you tap.':''}
        <div class="odds" aria-label="What their deck can throw from here">${rows}</div></div>`;
    } else threat=`<div class="threat"><b>${short(G,a.by)}</b> goes for <b>${a.def.n}</b>${dm?` (${dm} damage)`:''}. ${a.def.t==='sub'?(G.lock===v?'You are already trapped. This will make you tap out!':'It will lock a hold on you.'):a.def.t==='takedown'?'It will put you on the mat.':''}</div>`;
    actions=`<button class="btn" data-a="take">Take the hit (T)</button>`;
  } else if(myTurn&&G.chain){
    const nf=me.hand.filter(id=>canPlay(G,v,CARDS[id]).ok).length;
    prompt=`Combo!<small>${nf} card${nf===1?'':'s'} can follow up for 1 less stamina, or end your turn.</small>`;
    actions=`<button class="btn" data-a="endcombo">End turn (E)</button>`;
  } else if(myTurn){
    const sg=FIGHTERS[me.f].sig,cs=canSig(G,v);
    prompt=`Your turn<small>Play a card, use your signature, or rest.</small>`;
    const rd=canRedraw(G,v);
    actions=`<button class="btn" data-a="rest">Rest +3 stamina (R)</button>
      <button class="btn" data-a="redraw"${rd.ok?'':' disabled'} title="${rd.ok?'Discard your hand and draw a new one. Does not end your turn.':rd.why}">Redraw hand &middot; ${rd.cost} sta (D)</button>
      <button class="btn gold" data-a="sig"${cs.ok?'':' disabled'} title="${cs.ok?'':cs.why}">Signature: ${sg.n} &middot; ${costOf(me,sg)} sta &middot; 3 mom (S)</button>`;
  } else if(G.over){ prompt='Fight over';
  } else if(G.phase==='break'){ prompt=`End of round ${G.round}`;
  } else {
    const who=G.phase==='react'?short(G,d):short(G,G.active);
    prompt=`${who} is ${G.phase==='react'?'reacting':'working'}&hellip;<small>Plan your next move.</small>`;
  }
  const hideHand=S.humans[0]&&S.humans[1]&&(G.over||G.phase==='break');
  const hand=hideHand?'':me.hand.map((id,idx)=>{
    let en=false,why='';
    if(reacting){ en=opts.includes(idx); why='Not a valid reaction'; }
    else if(myTurn){ const r=canPlay(G,v,CARDS[id]); en=r.ok; why=r.why; }
    else why='Wait for your turn';
    return cardHTML(me,id,idx,en,reacting&&en,why,myTurn&&!!G.chain&&en);
  }).join('');
  return `<div class="top"><div class="rnd">Round ${G.round} of 3<small>Turn ${Math.min(G.turn+1,TURNS)} of ${TURNS}</small></div>
      <button class="btn sm" data-a="menu">Quit to menu</button></div>
    <div class="board">
      ${panelHTML(G,R,R===v,false)}
      <section class="arena" aria-label="Octagon"><div id="stageSlot" class="stage"></div>
        <div class="posl">${posName}<small>${sub}${lockTxt?(sub?' &middot; ':'')+lockTxt:''}</small></div>
        <ul class="log" aria-live="polite">${G.log.slice(-7).map(l=>`<li>${l}</li>`).join('')}</ul></section>
      ${panelHTML(G,L,L===v,true)}
    </div>
    <div class="score"><span>Scorecards</span>${cards||'<span class="sc">none yet</span>'}<span class="sc">This round <b>${sc[L]}-${sc[R]}</b></span></div>
    <div class="prompt">${prompt}</div>${threat}
    <div class="hand">${hand||`<span style="color:var(--mute)">${hideHand?'Hands are hidden between rounds.':'No cards in hand.'}</span>`}</div>
    <div class="actions">${actions}</div>
    <div class="score"><span class="sc">Deck ${me.deck.length}</span><span class="sc">Discard ${me.disc.length}</span></div>`;
}

function scoreTable(G){
  if(!G.cards.length) return '';
  const rows=G.cards.map((c,k)=>`<tr><td>R${k+1}</td><td>${c.dmg[0]} + ${c.ctrl[0]}</td><td>${c.pts[0]}-${c.pts[1]}</td><td>${c.dmg[1]} + ${c.ctrl[1]}</td></tr>`).join('');
  const t=[0,1].map(k=>G.cards.reduce((a,c)=>a+c.pts[k],0));
  return `<table><tr><th>Round</th><th>${short(G,0)}<br>dmg + ctrl</th><th>Score</th><th>${short(G,1)}<br>dmg + ctrl</th></tr>${rows}<tr><td><b>Total</b></td><td></td><td><b>${t[0]}-${t[1]}</b></td><td></td></tr></table>`;
}

function overlayHTML(){
  if(S.view!=='fight'||!S.G) return '';
  const G=S.G;
  if(S.cover){
    const f=FIGHTERS[G.p[S.pend].f];
    return `<div class="ov cover"><div class="box"><div class="eyebrow">Pass the device</div><h2>${f.short}: Player ${S.pend+1}</h2>
      <p style="margin:0;color:var(--mute)">Only ${f.name} should be looking. Your hand is hidden until you are ready.</p>
      <button class="btn primary" data-a="cover">I am ready</button></div></div>`;
  }
  if(G.over){
    const r=G.result,w=r.winner;
    const how=r.method==='Decision'?`Decision, ${r.detail}`:`${r.method}, ${r.detail}`;
    const btns=S.onEnd?`<button class="btn primary" data-a="continue">Continue</button>`
      :`<button class="btn primary" data-a="rematch">Rematch</button><button class="btn" data-a="menu">Main menu</button>`;
    return `<div class="ov"><div class="box"><div class="eyebrow">${w==null?'The judges say':'And the winner is'}</div>
      <h2>${w==null?'Draw':FIGHTERS[G.p[w].f].name}</h2><div style="font-weight:600">${how}</div>${scoreTable(G)}<div class="row">${btns}</div></div></div>`;
  }
  if(G.phase==='break'){
    const c=G.cards[G.cards.length-1];
    return `<div class="ov"><div class="box"><div class="eyebrow">End of round ${G.round}</div>
      <h2>${c.pts[0]}-${c.pts[1]}</h2><div>${c.pts[0]===c.pts[1]?'Even round.':short(G,c.pts[0]>c.pts[1]?0:1)+' takes the round.'} Fighters recover 4 stamina and 3 health.</div>${scoreTable(G)}
      <button class="btn primary" data-a="next">Start round ${G.round+1}</button></div></div>`;
  }
  return '';
}

/* ---------- tournament ---------- */
const MNAME=['Semi-final 1','Semi-final 2','Final'];
function nextMatch(){ const t=S.tour; for(let k=0;k<3;k++) if(!t.m[k].w) return k; return -1; }
function startTour(){
  const ids=shuffle(FIDS.slice());
  S.tour={m:[{a:ids[0],b:ids[1],w:null,how:''},{a:ids[2],b:ids[3],w:null,how:''},{a:null,b:null,w:null,how:''}],champ:null};
  S.view='tour'; render();
}
function finishMatch(k,G){
  const m=S.tour.m[k];
  let w=G.result.winner;
  if(w==null){ const r=G.p.map(p=>p.hp/p.max); w=r[0]!==r[1]?(r[0]>r[1]?0:1):rnd(2); m.how='Draw, advances on health'; }
  else if(G.result.method==='Decision'){ const t=[0,1].map(q=>G.cards.reduce((a,c)=>a+c.pts[q],0)); m.how='Decision '+t[w]+'-'+t[1-w]+(G.result.detail.includes('tiebreak')?' (damage tiebreak)':''); }
  else m.how=G.result.method+', '+G.result.detail;
  m.w=[m.a,m.b][w];
  if(k===2) S.tour.champ=m.w;
  else if(S.tour.m[0].w&&S.tour.m[1].w){ S.tour.m[2].a=S.tour.m[0].w; S.tour.m[2].b=S.tour.m[1].w; }
}
function playMatch(){
  const k=nextMatch(); if(k<0) return;
  const m=S.tour.m[k],ha=!!S.hum[m.a],hb=!!S.hum[m.b];
  if(!ha&&!hb){ finishMatch(k,simulate(m.a,m.b)); render(); return; }
  startFight(m.a,m.b,[ha,hb],(res,G)=>{ finishMatch(k,G); S.view='tour'; S.G=null; render(); });
}
function tourHTML(){
  const t=S.tour,nx=nextMatch();
  const slot=(id,m)=>id?`<div class="slot${m.w?(m.w===id?' win':' lose'):''}"><span>${FIGHTERS[id].name}</span><em>${S.hum[id]?'HUMAN':'CPU'}</em></div>`:`<div class="slot"><span style="color:var(--mute)">Winner of semi</span></div>`;
  const cards=t.m.map((m,k)=>`<div class="match${k===nx?' next':''}"><div class="eyebrow">${MNAME[k]}</div>${slot(m.a,m)}${slot(m.b,m)}${m.how?`<div style="color:var(--mute);font-size:13.5px">${m.how}</div>`:''}</div>`).join('');
  let foot='';
  if(t.champ){ foot=`<div class="match next"><div class="eyebrow">Tournament champion</div><h2 style="font-size:54px">${FIGHTERS[t.champ].name}</h2><div>${S.hum[t.champ]?'A human player takes the belt.':'The computer takes the belt.'}</div></div>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-a="mode:tour">New tournament</button><button class="btn" data-a="menu">Main menu</button></div>`; }
  else { const m=t.m[nx],both=!S.hum[m.a]&&!S.hum[m.b];
    foot=`<div class="row"><button class="btn primary" data-a="tour-play">${both?'Simulate':'Fight'}: ${MNAME[nx]}</button><button class="btn" data-a="menu">Quit</button></div>`; }
  return `<div class="top"><div class="rnd">Tournament</div></div><div class="bracket">${cards}</div>${foot}`;
}

/* ---------- flow ---------- */
function render(){
  const G=S.G;
  const body=S.view==='menu'?menuHTML():S.view==='pick'?pickHTML():S.view==='tour'?tourHTML():fightHTML();
  const vk=S.view+(S.view==='fight'?':'+(S.G&&S.G.seq0):'');
  app.innerHTML=`<div class="wrap">${body}</div>${overlayHTML()}`;
  if(vk!==S.lastView){ S.lastView=vk; window.scrollTo(0,0); }
  if(G&&S.view==='fight'&&!S.cover){
    const mine=canAct()&&(G.phase==='react'||!!G.chain),pk=mine?G.seq+':'+G.phase:'';
    if(pk&&pk!==S.lastPrompt){
      const pr=app.querySelector('.prompt'),first=app.querySelector('.hand .card.rx:not(:disabled),.hand .card.cmb');
      if(pr&&window.innerWidth<880){ const r=pr.getBoundingClientRect(); if(r.top<0||r.top>innerHeight*.5) pr.scrollIntoView({block:'start'}); }
      if(first){ const h=first.parentNode; h.scrollLeft=Math.max(0,first.offsetLeft-h.offsetLeft-8); }
    }
    S.lastPrompt=pk;
  }
  if(G&&S.view==='fight'&&!S.cover){
    G.fx=[false,false];
    Stage.attach(document.getElementById('stageSlot'),G,!(S.humans[0]&&S.humans[1])&&S.viewer===1);
  } else Stage.detach();
}
function startFight(a,b,humans,onEnd){
  clearTimeout(S.timer);
  S.G=newFight(a,b); S.G.seq0=Date.now()+Math.random(); S.humans=humans; S.onEnd=onEnd; S.view='fight'; S.cover=false;
  S.viewer=humans[0]?0:1;
  if(humans[0]&&humans[1]){ S.viewer=0; S.cover=true; S.pend=0; }
  tick();
}
function tick(){
  clearTimeout(S.timer);
  const G=S.G;
  if(S.view==='fight'&&G&&!G.over&&G.phase!=='break'){
    const d=decider(G),both=S.humans[0]&&S.humans[1];
    if(both){ if(S.viewer!==d&&!S.cover){
      render();
      S.timer=setTimeout(()=>{ if(S.G!==G||G.over||G.phase==='break') return; S.cover=true; S.pend=decider(G); render(); },1500);
      return; } }
    else if(!S.humans[d]){
      render();
      S.timer=setTimeout(()=>{ if(S.G!==G||G.over) return; aiStep(G,d); tick(); },1050);
      return;
    }
  }
  render();
}
function canAct(){
  const G=S.G;
  return G&&S.view==='fight'&&!G.over&&G.phase!=='break'&&!S.cover&&S.humans[decider(G)]&&decider(G)===S.viewer;
}
function begin(){
  const P=S.picks;
  if(S.mode==='cpu'){
    const me=P[0]; let op=P[1];
    if(op==='random'){ const pool=FIDS.filter(id=>id!==me); op=pool[rnd(pool.length)]; }
    startFight(me,op,[true,false],null);
  } else if(S.mode==='pvp') startFight(P[0],P[1],[true,true],null);
  else startTour();
}
function handle(a){
  const [k,x,y]=a.split(':'),G=S.G;
  switch(k){
    case 'mode': S.mode=x; S.picks=[null,x==='cpu'?'random':null]; S.view='pick'; render(); break;
    case 'pick': S.picks[+x]=y; render(); break;
    case 'tgl': S.hum[x]=!S.hum[x]; render(); break;
    case 'go': begin(); break;
    case 'menu': clearTimeout(S.timer); S.G=null; S.view='menu'; S.cover=false; render(); break;
    case 'tour-play': playMatch(); break;
    case 'card': if(canAct()&&G.phase==='play'){ playCard(G,S.viewer,+x); tick(); } break;
    case 'react': if(canAct()&&G.phase==='react'){ doReact(G,+x); tick(); } break;
    case 'take': if(canAct()&&G.phase==='react'){ doReact(G,null); tick(); } break;
    case 'rest': if(canAct()&&G.phase==='play'){ rest(G,S.viewer); tick(); } break;
    case 'redraw': if(canAct()&&G.phase==='play'){ redraw(G,S.viewer); tick(); } break;
    case 'endcombo': if(canAct()&&G.phase==='play'){ endCombo(G,S.viewer); tick(); } break;
    case 'sig': if(canAct()&&G.phase==='play'){ playSig(G,S.viewer); tick(); } break;
    case 'next': if(G&&G.phase==='break'){ nextRound(G); tick(); } break;
    case 'cover': S.viewer=S.pend; S.cover=false; render(); break;
    case 'continue': if(S.onEnd){ const cb=S.onEnd; S.onEnd=null; cb(G.result,G); } break;
    case 'rematch': startFight(G.p[0].f,G.p[1].f,S.humans.slice(),null); break;
  }
}
app.addEventListener('click',e=>{
  const t=e.target.closest('[data-a]');
  if(!t||t.disabled) return;
  handle(t.dataset.a);
});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if(e.key==='Enter'&&S.view==='fight'&&S.G){
    if(S.cover){ e.preventDefault(); handle('cover'); return; }
    if(S.G.phase==='break'&&!S.G.over){ e.preventDefault(); handle('next'); return; }
  }
  if(!canAct()) return;
  const G=S.G,key=e.key.toLowerCase();
  if(key>='1'&&key<='7'){
    const idx=+key-1;
    if(G.phase==='react') handle('react:'+idx); else handle('card:'+idx);
  } else if(key==='r'&&G.phase==='play') handle('rest');
  else if(key==='s'&&G.phase==='play') handle('sig');
  else if(key==='d'&&G.phase==='play') handle('redraw');
  else if(key==='e'&&G.phase==='play') handle('endcombo');
  else if(key==='t'&&G.phase==='react') handle('take');
});
render();
