/* ===== 2D FIGHTER RIG + ANIMATED STAGE ===== */
const Stage=(function(){
  const W=360,H=200,FLOOR=176,SC=1.1,KS=1.1/.85,TORSO=38,HEAD=15,UA=22,FA=22,TH=36,SH=36;
  const LK=['hn','hf','fn','ff'];
  const R=(r,dx,dy)=>({r:r,dx:dx||0,dy:dy||0});
  const REDUCE=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  let svg=null,gBack=null,gFig=null,gFx=null,gFlash=null,raf=0,lastT=0,auto=true;
  let st=null;

  /* ---------- poses (local units, pelvis at 0,0, floor at y=64, opponent toward +x) ---------- */
  const POSE={
    stand:{a:6,b:8,hn:[30,-50],hf:[16,-46],fn:[22,64],ff:[-22,64],eb:1,ebf:1,rot:0},
    clinch:{a:26,b:20,hn:R('neck',2,-2),hf:R('head',-7,5),fn:[20,64],ff:[-20,64],eb:1,ebf:1,rot:0},
    gbot:{a:-90,b:-92,hn:R('neck',0,2),hf:R('neck',-6,8),fn:R('pelvis',-3,-12),ff:R('pelvis',-9,-3),eb:1,ebf:1,rot:0},
    gtop:{a:58,b:28,hn:R('head',-2,8),hf:R('neck',-6,10),fn:[22,36],ff:[-28,36],eb:1,ebf:1,rot:0}
  };
  const HOLD={
    choke:{hn:R('neck',2,2),hf:R('head',-5,6),b:22},
    arm:{hn:R('hn',0,0),hf:R('hf',0,2),fn:R('neck',0,-2),ff:R('neck',-6,-8)},
    tri:{hn:R('head',-2,-6),hf:R('head',-8,-2),fn:R('head',0,8),ff:R('neck',-6,-4)}
  };
  const HOLDOF={rnc:'choke',guillo:'choke',armbar:'arm',kimura:'arm',omoplata:'arm',triangle:'tri',sig_mika:'arm',sig_rafe:'choke',sig_bruno:'choke',sig_cass:'choke'};

  /* ---------- strike catalogue: [lunge distance, windup, hit] ---------- */
  const PT={lowkick:['pelvis',0,22],bodykick:['pelvis',0,-8],teep:['pelvis',0,-8],knee:['pelvis',0,-10],plumknee:['pelvis',0,-10],gnp:['head',0,0],headkick:['head',0,0]};
  const ATK={
    jab:{dist:50,w:{hn:[8,-44],a:2},h:{a:14,hn:R('head',-9,2)}},
    cross:{dist:48,w:{hn:[2,-44],a:-4,ff:[-26,64]},h:{a:24,hn:R('head',-9,2),fn:[26,64],ff:[-18,64]}},
    overhand:{dist:50,w:{a:-6,hn:[-6,-60],eb:-1},h:{a:32,hn:R('head',-6,-4),eb:-1,dy:4}},
    lowkick:{dist:64,w:{a:-4,fn:[-6,40]},h:{a:-8,fn:R('pelvis',4,24),ff:[-24,64]}},
    bodykick:{dist:64,w:{a:-6,fn:[-6,30]},h:{a:-14,fn:R('pelvis',2,-8),ff:[-24,64]}},
    headkick:{dist:64,w:{a:-10,fn:[-6,20]},h:{a:-28,dy:4,fn:R('head',-4,6),ff:[-24,64]}},
    teep:{dist:62,w:{a:-4,fn:[4,24]},h:{a:-8,fn:R('pelvis',-4,-6),ff:[-24,64]}},
    knee:{dist:36,w:{a:18},h:{a:24,fn:[14,18],hn:R('neck',2,-2),hf:R('head',-7,5)}},
    elbow:{dist:36,w:{a:18,hn:[0,-40],eb:-1},h:{a:30,hn:R('head',-4,4),eb:-1}},
    plumknee:{dist:34,w:{a:20},h:{a:30,hn:R('head',-2,-2),hf:R('neck',0,-6),fn:[14,16]}},
    uppercut:{dist:36,w:{a:10,dy:8,hn:[14,0]},h:{a:22,dy:4,hn:R('head',0,10)}},
    dirtyboxing:{dist:36,w:{a:22,hn:[8,-44]},h:{a:28,hn:R('head',-4,2),hf:R('neck',-2,-8)}},
    gnp:{w:{a:48,hn:[16,-76],eb:-1},h:{a:68,hn:R('head',0,0),hf:R('neck',-6,10)}},
    hammerfist:{w:{a:46,hn:[12,-78],eb:-1},h:{a:66,hn:R('head',0,-2),hf:R('neck',-6,10)}},
    groundelbow:{w:{a:46,hn:[8,-72],eb:-1},h:{a:70,hn:R('head',-2,2),hf:R('neck',-6,10),eb:-1}},
    upkick:{w:{fn:R('pelvis',-4,-14)},h:{fn:R('head',-2,6)}},
    guardelbows:{w:{hn:[-30,-10],eb:-1},h:{hn:R('head',-2,2),eb:-1}},
    single:{dist:34,w:{a:46,b:30,dy:8,hn:R('pelvis',0,14),hf:R('pelvis',-8,16)},h:{a:62,b:40,dy:16,hn:R('pelvis',4,18),hf:R('pelvis',-6,20)}},
    double:{dist:34,w:{a:46,b:30,dy:8,hn:R('pelvis',0,14),hf:R('pelvis',-8,16)},h:{a:62,b:40,dy:16,hn:R('pelvis',4,18),hf:R('pelvis',-6,20)}},
    anklepick:{dist:36,w:{a:40,b:28,dy:10,hn:R('fn',0,0),hf:R('pelvis',-6,16)},h:{a:56,b:36,dy:16,hn:R('fn',0,0),hf:R('ff',0,0)}},
    trip:{dist:36,w:{a:30,hn:R('neck',2,-2),hf:R('head',-7,5)},h:{a:30,fn:R('fn',-2,0),hn:R('neck',2,-2),hf:R('neck',-8,6)}},
    hiptoss:{dist:34,w:{a:22,hn:R('neck',2,-2),hf:R('neck',-6,6)},h:{a:-10,dy:-4,hn:R('neck',2,4),hf:R('pelvis',-2,-6)}},
    guillo:{dist:36,w:{a:28,hn:R('neck',2,-2),hf:R('head',-7,5)},h:{a:38,hn:R('neck',2,2),hf:R('head',-5,6),b:22}},
    rnc:{w:{a:52,hn:R('neck',2,2)},h:{a:58,hn:R('neck',2,2),hf:R('head',-5,6),b:22}},
    armbar:{w:{a:44,hn:R('hn',0,0)},h:{a:48,hn:R('hn',0,0),hf:R('hf',0,2),fn:R('neck',0,-2),ff:R('neck',-6,-8)}},
    kimura:{w:{a:46,hn:R('hn',0,0)},h:{a:52,hn:R('hn',0,0),hf:R('hf',0,2)}},
    triangle:{w:{fn:R('head',0,10)},h:{fn:R('head',0,8),ff:R('neck',-6,-4),hn:R('head',-2,-6)}},
    omoplata:{w:{fn:R('neck',0,-8)},h:{fn:R('neck',0,-2),ff:R('neck',-6,-8),hn:R('hn',0,0)}},
    feint:{dist:56,w:{a:16,b:14,dy:4,hn:[16,-40]},h:{a:-4,b:2,hn:[24,-52],hf:[12,-50]}}
  };
  const LABEL={block:'BLOCK',slip:'SLIP',counter:'COUNTER',sprawl:'SPRAWL',escape:'ESCAPE'};

  /* ---------- helpers ---------- */
  function ik(rx,ry,tx,ty,l1,l2,s){
    const dx=tx-rx,dy=ty-ry,d=Math.hypot(dx,dy)||1e-6,mx=l1+l2-.01,mn=Math.abs(l1-l2)+.01,dd=Math.min(Math.max(d,mn),mx);
    const ux=dx/d,uy=dy/d,a=(l1*l1-l2*l2+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,l1*l1-a*a));
    return {j:[rx+ux*a-uy*h*s,ry+uy*a+ux*h*s],e:[rx+ux*dd,ry+uy*dd]};
  }
  function solve(P){
    const ta=P.a*Math.PI/180,tb=P.b*Math.PI/180;
    const S=[TORSO*Math.sin(ta),-TORSO*Math.cos(ta)],Hd=[S[0]+HEAD*Math.sin(tb),S[1]-HEAD*Math.cos(tb)];
    const an=ik(S[0],S[1],P.hnx,P.hny,UA,FA,P.eb),af=ik(S[0],S[1],P.hfx,P.hfy,UA,FA,P.ebf);
    const ln=ik(0,0,P.fnx,P.fny,TH,SH,-1),lf=ik(0,0,P.ffx,P.ffy,TH,SH,-1);
    return {S:S,Hd:Hd,P:[0,0],En:an.j,hn:an.e,Ef:af.j,hf:af.e,Kn:ln.j,fn:ln.e,Kf:lf.j,ff:lf.e,head:Hd,neck:S,pelvis:[0,0]};
  }
  const f1=n=>n.toFixed(1);
  const ln=(a,b,w,c)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];

  const pt2=(a)=>f1(a[0])+','+f1(a[1]);
  function seg(a,b,w1,w2,fill,extra){
    const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1e-6,nx=-dy/d,ny=dx/d;
    const p1=[a[0]+nx*w1/2,a[1]+ny*w1/2],p2=[b[0]+nx*w2/2,b[1]+ny*w2/2],p3=[b[0]-nx*w2/2,b[1]-ny*w2/2],p4=[a[0]-nx*w1/2,a[1]-ny*w1/2];
    return `<g fill="${fill}"${extra||''}><path d="M${pt2(p1)} L${pt2(p2)} L${pt2(p3)} L${pt2(p4)} Z"/><circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${f1(w1/2)}"/><circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="${f1(w2/2)}"/></g>`;
  }
  const OUT='#14110f';
  function limb(a,b,w1,w2,fill,hi){
    let o=seg(a,b,w1+2.2,w2+2.2,OUT,' opacity=".55"')+seg(a,b,w1,w2,fill);
    if(hi){ const m1=lerp(a,b,.15),m2=lerp(a,b,.8),dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,k=w1*.22;
      o+=`<line x1="${f1(m1[0]-nx*k)}" y1="${f1(m1[1]-ny*k)}" x2="${f1(m2[0]-nx*k)}" y2="${f1(m2[1]-ny*k)}" stroke="#fff" stroke-width="${f1(w1*.18)}" stroke-linecap="round" opacity=".22"/>`; }
    return o;
  }
  function headSVG(fid,L,ko,i){
    const eye=ko?`<path d="M2.4,-3.4 L6.2,0.2 M6.2,-3.4 L2.4,0.2" stroke="#1a1410" stroke-width="1.2" stroke-linecap="round"/>`
      :`<ellipse cx="4.8" cy="-1.6" rx="2.3" ry="1.5" fill="#f4efe8"/><circle cx="5.6" cy="-1.5" r="1.05" fill="${L.iris||'#2a1a10'}"/><circle cx="5.7" cy="-1.5" r=".5" fill="#0d0a08"/>`;
    const brow=fid==='rafe'?'#9a7430':L.hair;
    const face=`<path d="M1.6,-4.9 Q4.8,-6.4 8,-4.7" stroke="${brow}" stroke-width="${fid==='bruno'?1.8:1.3}" fill="none" stroke-linecap="round"/>${eye}
      <path d="M9.6,-1 Q12.4,2.4 10,3.2" fill="${L.skin}" stroke="${L.shade}" stroke-width=".9"/>
      <path d="M5.2,6 Q7.6,6.6 9.4,5.6" stroke="#3a1c14" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
    const shade=`<path d="M-10.4,-2 A10.6,11.6 0 0 0 2,11.4 Q-4,9 -6.6,3 Q-8.4,-1 -10.4,-2 Z" fill="${L.shade}" opacity=".8"/>`;
    const ear=`<ellipse cx="-1.6" cy="1" rx="2.2" ry="3" fill="${L.shade}"/><path d="M-1.6,-.6 q1,1.4 0,3" stroke="#000" stroke-width=".7" opacity=".3" fill="none"/>`;
    let back='',front='';
    if(fid==='rafe') front=`<polygon points="-10,-1 -12.5,-9.5 -6.4,-8.2 -5.6,-16 -.4,-10.6 3,-17 6,-9.6 11.6,-13.4 9.6,-5 10.6,-.6 4,-6.4 -4,-6.4" fill="${L.hair}"/><path d="M-5.6,-15 L-4.6,-9 M3,-16 L3.4,-9.6 M11,-12.6 L8,-7.4" stroke="#fff6c8" stroke-width=".9" opacity=".6" stroke-linecap="round"/><polygon points="-6.4,-8.2 -2,-11.4 -3,-8 1,-8 -5,-4 -4,-7" fill="#15171c"/>`;
    else if(fid==='bruno') front=`<path d="M-10.8,-1 A10.8,11 0 0 1 10.8,-1 L8.2,-4 Q0,-8.6 -8.2,-4 Z" fill="${L.hair}"/><path d="M-7.8,1.6 Q-6.2,14.4 2,14.4 Q9.6,13.4 11,3 Q8.6,8.4 6.4,8.6 Q3,4.8 -.6,8.2 Q-5,8.6 -7.8,1.6 Z" fill="${L.hair}"/><path d="M-3,9.4 l.6,3 M1,11 l.4,3 M5,10.4 l-.2,3" stroke="#6e2f10" stroke-width=".9" stroke-linecap="round"/><path d="M3.6,5 Q7,3.6 10.6,5" stroke="${L.hair}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    else if(fid==='mika'){ back=`<path d="M-8,-6 C-23,-13 -32,2 -25,16 C-27,18 -28,22 -26,24 C-22,12 -17,-1 -8,0 Z" fill="${L.hair}"/><path d="M-19,-6 C-25,0 -26,8 -24,14" stroke="#fff" stroke-width=".8" opacity=".2" fill="none"/><circle cx="-8.4" cy="-4.2" r="2.6" fill="${L.shorts}"/>`; front=`<path d="M-10.6,0 A10.6,11 0 0 1 10.6,0 L8.4,-3.6 Q2,-9 -8,-3.2 Z" fill="${L.hair}"/><path d="M-1,-9.6 C2,-7 6,-5.6 9,-4.4" stroke="#3a3150" stroke-width=".9" fill="none"/>`; }
    else { back=`<circle cx="-9.6" cy="-2" r="4.4" fill="${L.hair}"/>`; front=`<g fill="${L.hair}"><circle cx="-4" cy="-10.4" r="5.6"/><circle cx="3" cy="-11.4" r="5.8"/><circle cx="8.6" cy="-7.8" r="4.6"/><circle cx="-9.2" cy="-5.8" r="4.6"/><circle cx="-.6" cy="-13.6" r="3.6"/></g><g stroke="#5a4130" stroke-width=".7" fill="none" opacity=".8"><path d="M-6,-12 q2,-2 4,0"/><path d="M1,-13 q2,-2 4,0"/></g><path d="M-10.6,-3.2 Q0,-8 10.6,-3.2" fill="none" stroke="${L.accent}" stroke-width="3.2"/><path d="M-10.6,-4.4 Q0,-9.2 10.6,-4.4" fill="none" stroke="#ffb27a" stroke-width=".8" opacity=".7"/><path d="M-10.4,-3.4 l-5,-3 l1.4,4.2 Z" fill="${L.accent}"/>`; }
    return back+`<ellipse rx="10.6" ry="11.4" cy=".4" fill="url(#stg-sk${i})"/>`+shade+ear+face+front;
  }
  function figSVG(fid,P,J,i,face,s,corner,tm){
    const L=LOOKS[fid],w=L.w,ds=L.shade,sk=L.skin,sh=L.shorts,gl=L.glove;
    const glove=(E,H)=>{const c1=lerp(E,H,.62),c2=lerp(E,H,.9);return seg(c1,c2,8.4*w,8.4*w,L.trim)+`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="7.6" fill="${OUT}" opacity=".55"/><circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="6.8" fill="${gl}"/><circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="6.8" fill="url(#stg-glh)"/>`;};
    const arm=(E,H,S,col,hi)=>limb(S,E,9*w,7.4*w,col,hi)+limb(E,H,7.4*w,6*w,col,hi)+glove(E,H);
    const foot=(K,F,col)=>`<path d="M${f1(F[0]-3)},${f1(F[1]-2.6)} Q${f1(F[0]+2)},${f1(F[1]-4.6)} ${f1(F[0]+9)},${f1(F[1]+.6)} Q${f1(F[0]+9.6)},${f1(F[1]+3)} ${f1(F[0]+6)},${f1(F[1]+3)} L${f1(F[0]-3)},${f1(F[1]+3)} Z" fill="${col}" stroke="${OUT}" stroke-opacity=".5" stroke-width="1"/>`;
    const leg=(K,F,col,hi)=>limb([0,0],K,13.4*w,10*w,col,hi)+limb(K,F,10*w,6.6*w,col,hi)+foot(K,F,col);
    const trunk=(K)=>{const m=lerp([0,0],K,.55);return seg([0,0],m,17*w,14*w,OUT,' opacity=".5"')+seg([0,0],m,15.4*w,12.6*w,sh)+seg(lerp([0,0],m,.1),lerp([0,0],m,.96),2.2,2.2,L.trim,' opacity=".9"');};
    // torso
    const S=J.S,d=Math.hypot(S[0],S[1])||1,ux=S[0]/d,uy=S[1]/d,nx=-uy,ny=ux;
    const at=(t,o)=>[S[0]*t+nx*o*w,S[1]*t+ny*o*w];
    const tp=[at(0,9.6),at(.45,10.8),at(.78,13.2),at(1,10),at(1.06,0),at(1,-10.6),at(.7,-11),at(.35,-9.4),at(0,-10)];
    const torso=`<path d="M${tp.map(pt2).join(' L')} Z" fill="${OUT}" opacity=".55" transform="scale(1.03)"/><path d="M${pt2(tp[0])} C${pt2(at(.3,11.4))} ${pt2(at(.6,12.6))} ${pt2(tp[2])} Q${pt2(at(.98,13))} ${pt2(tp[3])} L${pt2(tp[4])} L${pt2(tp[5])} C${pt2(at(.85,-12))} ${pt2(at(.5,-10.6))} ${pt2(tp[7])} L${pt2(tp[8])} Z" fill="url(#stg-bd${i})"/>
      <path d="M${pt2(at(.62,2))} Q${pt2(at(.74,10))} ${pt2(at(.82,12.4))}" stroke="${ds}" stroke-width="1.3" fill="none" opacity=".8"/>
      <path d="M${pt2(at(.18,7.4))} L${pt2(at(.2,9.4))} M${pt2(at(.33,7.6))} L${pt2(at(.35,9.8))} M${pt2(at(.48,8))} L${pt2(at(.5,10.2))}" stroke="${ds}" stroke-width="1.1" opacity=".6" stroke-linecap="round"/>
      <path d="M${pt2(at(.1,-9))} C${pt2(at(.4,-10.4))} ${pt2(at(.7,-10.6))} ${pt2(at(.98,-10))} L${pt2(at(.98,-6))} C${pt2(at(.6,-6))} ${pt2(at(.3,-6))} ${pt2(at(.1,-6))} Z" fill="#000" opacity=".16"/>`;
    const waist=seg(at(.04,-10.4),at(.04,10),3.4,3.4,L.trim);
    let o=`<g transform="translate(${f1(P.x)} ${f1(P.y)}) scale(${f1(face*s)} ${f1(s)}) rotate(${f1(P.rot)})">`;
    o+=arm(J.Ef,J.hf,J.S,ds,false)+leg(J.Kf,J.ff,ds,false)+trunk(J.Kf);
    o+=limb(J.S,J.Hd,8.6*w,8*w,ds)+torso;
    o+=leg(J.Kn,J.fn,sk,true)+trunk(J.Kn)+waist;
    o+=`<g transform="translate(${f1(J.Hd[0])} ${f1(J.Hd[1])}) rotate(${f1(P.b)})">${headSVG(fid,L,P.ko,i)}</g>`;
    o+=arm(J.En,J.hn,J.S,sk,true);
    return o+'</g>';
  }
  const sc=i=>SC*LOOKS[st.fid[i]].h;

  /* ---------- world layout ---------- */
  const sideOf=i=>st.flip?1-i:i;
  const faceOf=i=>sideOf(i)===0?1:-1;
  function mkP(){return {x:180,y:FLOOR-64*SC,rot:0,a:6,b:8,eb:1,ebf:1,hnx:30,hny:-50,hfx:16,hfy:-46,fnx:22,fny:64,ffx:-22,ffy:64,ko:0};}
  function baseOf(i){
    const sn=st.snap,side=sideOf(i),s=sc(i),w=LOOKS[st.fid[i]].w;
    if(sn.pos==='S'&&!(sn.lock!=null&&!st.over)) return {x:side===0?112:248,y:FLOOR-64*s,pose:POSE.stand};
    if(sn.pos==='S') return {x:side===0?152:208,y:FLOOR-58*s,pose:POSE.clinch};
    if(sn.pos==='C') return {x:side===0?152:208,y:FLOOR-58*s,pose:POSE.clinch};
    const bottom=sn.top===i?1-i:i,top=sn.top;
    const bs=sideOf(bottom),bx=bs===0?142:218,tx=bs===0?bx+31:bx-31;
    if(i===bottom) return {x:bx,y:FLOOR-12*s*w,pose:POSE.gbot};
    return {x:tx,y:FLOOR-36*s,pose:POSE.gtop};
  }
  function jointWorld(j,name,dx,dy){
    const J=st.J[j];if(!J)return [180,120];
    const p=st.P[j],s=sc(j),f=faceOf(j),q=J[name]||[0,0];
    return [p.x+f*s*(q[0]+(dx||0)*0),p.y+s*q[1]];
  }
  function resolveLimb(spec,i){
    if(Array.isArray(spec)) return spec;
    const o=1-i,w=jointWorld(o,spec.r),p=st.P[i],s=sc(i),f=faceOf(i);
    return [(w[0]-p.x)/(s*f)+spec.dx,(w[1]-p.y)/s+spec.dy];
  }
  function applyO(T,o,i,base,b2){
    for(const k in o){
      const v=o[k];
      if(k==='x'){ if(v.dist!=null) T.x=b2[1-i].x-faceOf(i)*v.dist*KS; else if(v.dx!=null) T.x=base.x+v.dx*faceOf(i); }
      else if(k==='dy') T.y+=v;
      else T[k]=v;
    }
  }
  function targets(){
    const b2=[baseOf(0),baseOf(1)],out=[null,null],e=cur?st.t-cur.t0:0,rates=[st.fast?22:12,st.fast?22:12];
    for(let i=0;i<2;i++){
      const base=b2[i],T=Object.assign({x:base.x,y:base.y},base.pose);
      const sn=st.snap;
      if(sn.lock!=null&&!st.over){
        const ho=HOLDOF[sn.lockId];
        if(ho&&i===1-sn.lock) applyO(T,Object.assign({},HOLD[ho]),i,base,b2);
        if(sn.lockId==='sig_mika'&&i===1-sn.lock) applyO(T,{fn:HOLD.tri.fn,ff:HOLD.tri.ff},i,base,b2);
        if(i===sn.lock){ T.b=(T.b||0)+16; }
      }
      if(cur){
        for(const sg of cur.segs){
          if(e>=sg.t&&e<sg.t+sg.d&&(sg.w==='b'||(sg.w==='a'?cur.a:cur.d)===i)){
            applyO(T,sg.o,i,base,b2); if(sg.k) rates[i]=Math.max(rates[i],sg.k);
            if(sg.set&&!sg.done){ sg.done=true; Object.assign(st.P[i],sg.set); }
          }
        }
      }
      if(st.over) applyOver(T,i,base,b2);
      out[i]=T;
    }
    return {T:out,rates:rates};
  }
  function applyOver(T,i,base,b2){
    const ov=st.over,win=ov.winner,lose=win==null?null:1-win,tt=st.t;
    const down=(ov.method==='KO'||ov.method==='Submission');
    if(win==null){ Object.assign(T,{hn:[18,-58],hf:[10,-54]}); return; }
    if(i===lose&&down){
      const x=sideOf(i)===0?120:240;
      Object.assign(T,{x:x,y:FLOOR-12*sc(i),rot:0,a:-90,b:-92,hn:ov.method==='Submission'?[8+Math.sin(tt*.03)*6,14]:[-34,8],hf:[-22,10],fn:[30,-8],ff:[26,2],eb:1,ebf:1});
      if(ov.method==='KO') T.ko=1;
    } else if(i===win){
      const x=sideOf(i)===0?170:190;
      Object.assign(T,{x:sideOf(i)===0?150:210,y:FLOOR-64*sc(i)+(Math.sin(tt*.01)>0?-2:0),a:0,b:-4,hn:[14,-92],hf:[-6,-90],fn:[22,64],ff:[-22,64],eb:-1,ebf:-1});
    } else { Object.assign(T,{a:14,b:18,hn:[16,-30],hf:[10,-28]}); }
  }

  /* ---------- exchanges (act -> rx -> res) ---------- */
  let cur=null,queue=[];
  function A(t,d,o,k){return {t:t,d:d,w:'a',o:o,k:k};}
  function D(t,d,o,k){return {t:t,d:d,w:'d',o:o,k:k};}
  const BODY=['a','b','dy','x','rot'];
  const strip=o=>{const r={};for(const k in o) if(!BODY.includes(k)) r[k]=o[k];return r;};
  const onBack=(ex,i)=>ex.act.snap&&ex.act.snap.pos==='G'&&ex.act.snap.top!==i;
  function attackPart(ex){
    const p=attackPart0(ex);
    if(onBack(ex,ex.act.by)) for(const sg of p.segs) if(sg.w==='a') sg.o=strip(sg.o);
    return p;
  }
  function attackPart0(ex){
    const a=ex.act,id=a.sig?'sig_'+a.f:a.id,segs=[];let len=140;
    if(a.sig) return sigAttack(ex,id);
    const e=ATK[id];
    if(e){
      const lunge=e.dist?{x:{dist:e.dist+16}}:{};
      const hit=Object.assign({},e.h,e.dist?{x:{dist:e.dist}}:{});
      segs.push(A(0,150,Object.assign({},lunge,e.w),16));
      const hs=A(150,Infinity,hit,34);segs.push(hs);ex.hs=hs;len=190;
    } else if(id==='wind'||id==='rest'){
      segs.push(A(0,640,{a:30,b:22,dy:6,hn:[22,12],hf:[14,14]},8));len=640;
    } else if(id==='clinch'){
      segs.push(A(0,200,{x:{dist:46},a:18},14));len=200;
    } else if(id==='mount'){
      segs.push(A(0,380,{a:70,hn:[34,-36],hf:[28,-34],eb:-1},10));len=380;
    } else if(id==='closeguard'){
      segs.push(A(0,420,{fn:R('pelvis',-2,-8),ff:R('pelvis',-8,2),hn:R('neck',0,2)},12));len=420;
    } else if(id==='pullguard'){
      segs.push(A(0,240,{dy:22,a:-20},12));len=240;
    } else len=120;
    return {segs:segs,len:len};
  }
  function sigAttack(ex,id){
    const segs=[];let len=500;
    if(id==='sig_rafe'){
      segs.push(A(0,320,{x:{dist:70},rot:360,a:-14,fn:R('head',-4,6),hn:[8,-44]},9));
      const hs=A(320,Infinity,{x:{dist:62},rot:360,a:-20,fn:R('head',-4,6)},30);segs.push(hs);ex.hs=hs;
      len=360;ex.spin=true;
    } else if(id==='sig_bruno'){
      segs.push(A(0,260,{x:{dist:30},a:44,dy:10,hn:R('pelvis',2,10),hf:R('pelvis',-6,12)},14));
      const hs=A(260,Infinity,{x:{dist:28},a:-18,dy:-4,hn:R('pelvis',4,-30),hf:R('pelvis',-4,-26)},18);segs.push(hs);ex.hs=hs;
      segs.push(D(220,420,{dy:-64,rot:-150,hn:[-20,-30],hf:[-30,-24]},9));len=640;
    } else if(id==='sig_mika'){
      segs.push(A(0,320,{x:{dist:34},a:48,hn:R('hn',0,0),hf:R('neck',0,4),fn:R('neck',0,-4)},13));
      const hs=A(320,Infinity,{x:{dist:34},a:50,hn:R('hn',0,0),hf:R('hf',0,2),fn:R('head',0,8),ff:R('neck',-6,-4)},24);segs.push(hs);ex.hs=hs;len=360;
    } else {
      for(let k=0;k<6;k++) segs.push(A(k*95,95,{x:{dist:40},a:20+(k%2)*8,[k%2?'hf':'hn']:R('head',-9,k%3*2-2),[k%2?'hn':'hf']:[14,-48]},34));
      const hs=A(570,Infinity,{x:{dist:40},a:24,hn:R('head',-9,2)},30);segs.push(hs);ex.hs=hs;len=600;
    }
    return {segs:segs,len:len};
  }
  function resultPart(ex,off){
    const a=ex.act,r=ex.res,att=a.by,def=1-att,segs=[],fx=[];let len=380;
    const id=a.sig?'sig_'+a.f:a.id;let out=r.out;
    const pt=PT[id]||['head',0,0];
    const lab=txt=>fx.push({k:'float',i:def,txt:txt,col:'#fff',dy:-2,dx:-34});
    if(out==='misread'){ fx.push({k:'float',i:def,txt:'MISREAD',col:'#ffd166',dy:-2,dx:-34}); out='land'; }
    if(a.t==='feint'){
      if(out==='feint'){ fx.push({k:'float',i:def,txt:'FEINT!',col:'#ffd166',dy:-2,dx:-34}); segs.push(D(off,300,{x:{dx:-8},a:-14,b:-10},22)); len=420; }
      return {segs:segs,len:len,fx:fx};
    }
    const gd=a.snap&&a.snap.pos==='G',dTop=gd&&a.snap.top===def;
    if(gd&&(a.t==='strike'||a.t==='sub')){
      if(out==='land'&&a.t==='strike'){
        segs.push(D(off,260,dTop?{a:34,b:-6,shake:1}:{b:-112,shake:1},30));
        fx.push({k:'burst',i:def,j:pt[0],dy:pt[2],col:LOOKS[st.fid[att]].accent});
      } else if(out==='land'){ segs.push(D(off,320,{shake:2},18));len=420; }
      else if(out==='block'){ segs.push(D(off,300,{shake:1},24));fx.push({k:'float',i:def,txt:'BLOCK',col:'#7fd1ff',dy:-2,dx:-34}); }
      else if(out==='slip'){ segs.push(D(off,300,dTop?{a:30}:{b:-70},24));lab('SLIP'); }
      else if(out==='counter'){
        segs.push(D(off+60,220,{hn:R('head',-6,2)},34));segs.push(A(off+110,260,{shake:2},30));
        fx.push({k:'burst',i:att,j:'head',dy:0,col:'#7fd1ff'});lab('COUNTER');len=520;
      } else if(out==='escape'){ segs.push(D(off,360,{shake:3},22));lab('ESCAPE');len=440; }
    } else if(a.t==='strike'||a.t==='takedown'||a.t==='sub'){
      if(ex.rx){ ex.rxd=true; }
      if(out==='land'){
        if(a.t==='strike'){
          segs.push(D(off,260,{x:{dx:-9},a:-12,b:-20,shake:1},30));
          fx.push({k:'burst',i:def,j:pt[0],dy:pt[2],col:LOOKS[st.fid[att]].accent});
        } else if(a.t==='takedown'){
          segs.push(D(off,220,{dy:-34,rot:-70,hn:[-14,-24],hf:[-20,-18]},16));
          fx.push({k:'dust',i:def});len=520;
        } else {
          segs.push(D(off,320,{a:-6,b:20,shake:2},18));len=420;
        }
      } else if(out==='block'){
        segs.push(D(off,300,{hn:[22,-58],hf:[14,-54],a:2,b:14,x:{dx:-4}},24));
        fx.push({k:'float',i:def,txt:'BLOCK',col:'#7fd1ff',dy:-2,dx:-34});
      } else if(out==='slip'){
        segs.push(D(off,300,{a:-18,b:-8,dy:6,x:{dx:-10}},24));lab('SLIP');
      } else if(out==='counter'){
        segs.push(D(off,120,{a:-18,b:-8,dy:6},24));
        segs.push(D(off+110,200,{x:{dist:46},a:22,hn:R('head',-9,2)},34));
        segs.push(A(off+110,260,{a:-12,b:-20,x:{dx:-8}},30));
        fx.push({k:'burst',i:att,j:'head',dy:0,col:'#7fd1ff'});lab('COUNTER');len=520;
      } else if(out==='sprawl'){
        segs.push(A(off,380,{x:{dist:30},a:74,b:50,dy:24,hn:R('pelvis',6,20),hf:R('pelvis',-4,22)},26));
        segs.push(D(off,380,{a:64,b:34,dy:12,fn:[-40,64],ff:[-62,64],hn:R('neck',2,6),hf:R('pelvis',-14,-8)},22));
        lab('SPRAWL');len=520;
      } else if(out==='escape'){
        segs.push(D(off,360,{shake:3,a:-4},22));lab('ESCAPE');len=440;
      }
    } else if(id==='sweep'||id==='hipbump'){
      segs.push(A(off,220,{dy:-22,a:-40},18));len=380;
    } else if(id==='scramble'||id==='standup'||id==='separate'){
      segs.push(A(off,200,{dy:-8},14));len=300;
    }
    return {segs:segs,len:len,fx:fx};
  }
  function startEx(ex){
    const p=attackPart(ex);
    cur={t0:st.t,a:ex.act.by,d:1-ex.act.by,segs:p.segs,len:ex.res?p.len:Infinity,ex:ex,atkLen:p.len,snaps:[],fxd:[]};
    if(ex.act.sig) addFlash(ex);
    if(ex.res) finishEx();
  }
  function finishEx(){
    const ex=cur.ex,e=st.t-cur.t0,off=Math.max(e,cur.atkLen),rp=resultPart(ex,off);
    for(const sg of rp.segs) cur.segs.push(sg);
    if(ex.hs){ ex.hs.d=off+rp.len-ex.hs.t; }
    cur.len=off+rp.len;
    cur.snaps.push({t:off+40,snap:ex.res.snap});
    const tot=ex.dmg.filter(d=>d.who===1-ex.act.by).reduce((a,d)=>a+d.amt,0);
    for(const f of rp.fx){ if(f.k==='burst') f.amp=tot||3; cur.fxd.push({t:off+60,f:f,done:false}); }
    for(const d of ex.dmg) cur.fxd.push({t:off+60,f:{k:'float',i:d.who,txt:'-'+d.amt,col:'#ff6b6b',dy:-24,big:1},done:false});
    cur.finished=true;
  }
  function addFlash(ex){
    const L=LOOKS[ex.act.f];
    st.flash={t0:st.t,col:L.accent};
    st.banner={t0:st.t,txt:FIGHTERS[ex.act.f].sig.n.toUpperCase(),col:L.accent};
  }
  function soloStart(ev){
    if(ev.k==='round'){ st.snap=ev.snap; st.over=null; st.fast=false; cur=null; for(const p of st.P){p.ko=0;p.rot=0;} }
    else if(ev.k==='end'){
      st.snap=ev.snap; st.over={winner:ev.winner,method:ev.method};
      for(const p of st.P) p.rot=0;
      if(ev.method==='KO'){ st.slowUntil=st.real+(REDUCE?0:900); st.shakeR=st.real; st.shakeA=7; st.flash={t0:st.t,col:'#ffffff'}; }
    } else if(ev.k==='choke'){ cur={t0:st.t,a:0,d:ev.who,segs:[{t:0,d:420,w:'d',o:{shake:2}}],len:420,ex:null,atkLen:0,snaps:[],fxd:[],finished:true,choke:true}; }
  }

  /* ---------- event intake ---------- */
  function pull(G){
    const evs=G.evs||[];
    for(const ev of evs){
      if(ev.n<=st.seen) continue;
      st.seen=ev.n;
      if(ev.k==='act') queue.push({act:ev,rx:null,res:null,dmg:[]});
      else if(ev.k==='rx'||ev.k==='res'||ev.k==='dmg'){
        let ex=null;
        if(cur&&cur.ex&&!cur.ex.res) ex=cur.ex;
        for(let q=queue.length-1;q>=0&&!ex;q--) if(queue[q].act&&!queue[q].res) ex=queue[q];
        if(!ex&&ev.k==='dmg'){ const lq=queue[queue.length-1]; if(lq&&lq.solo&&lq.solo.k==='choke'){ (lq.dmg=lq.dmg||[]).push(ev); continue; } if(cur&&!cur.ex&&cur.choke&&!cur.dmgDone){ st.floats.push({i:ev.who,txt:'-'+ev.amt,col:'#ff6b6b',t0:st.t,dy:-24,big:1}); continue; } }
        if(!ex){ if(ev.k==='dmg') st.floats.push({i:ev.who,txt:'-'+ev.amt,col:'#ff6b6b',t0:st.t,dy:-24,big:1}); continue; }
        if(ev.k==='rx') ex.rx=ev; else if(ev.k==='dmg') ex.dmg.push(ev); else { ex.res=ev; if(ex.act.hidden){ ex.act.id=ev.id; ex.act.t=ev.t; } if(cur&&cur.ex===ex&&!cur.finished) finishEx(); }
      } else queue.push({solo:ev});
    }
    if(queue.length>6){ const keep=queue.slice(-3); for(const q of queue.slice(0,-3)){ const s=q.solo?q.solo.snap:(q.res?q.res.snap:null); if(s) st.snap=s; if(q.solo&&q.solo.k==='round'){st.over=null;} } queue=keep; }
  }

  /* ---------- background + fx ---------- */
  function bgSVG(){
    let mesh='',crowd='',dots='',posts='',lamps='';
    for(let x=-60;x<W+60;x+=14) mesh+=`M${x},44 L${x+44},132 M${x+44},44 L${x},132 `;
    let cx=0;const R=k=>{const v=Math.sin(k*12.9898)*43758.5453;return v-Math.floor(v);};
    crowd='M0,132 L0,96 ';for(let k=0;cx<W+12;k++){const r=6+R(k)*4,y=96+R(k+7)*8;crowd+=`Q${f1(cx+r)},${f1(y-r*1.6)} ${f1(cx+r*2)},${f1(y)} `;cx+=r*2;}crowd+=`L${W},132 Z`;
    for(let k=0;k<26;k++) dots+=`<circle cx="${f1(R(k+3)*W)}" cy="${f1(86+R(k+11)*30)}" r="${f1(.6+R(k+5)*.8)}" fill="#fff" opacity="${f1(.25+R(k+9)*.5)}"/>`;
    for(const x of [8,124,236,352]) posts+=`<rect x="${x-4}" y="40" width="8" height="94" rx="2" fill="#1b2029"/><rect x="${x-5}" y="40" width="10" height="7" rx="2" fill="#2c3340"/>`;
    for(const x of [60,180,300]){ lamps+=`<polygon points="${x-6},10 ${x+6},10 ${x+70},170 ${x-70},170" fill="url(#stg-beam)"/><circle cx="${x}" cy="9" r="9" fill="url(#stg-glow)"/><rect x="${x-5}" y="4" width="10" height="6" rx="1.5" fill="#3a4150"/><ellipse cx="${x}" cy="10.2" rx="4" ry="1.6" fill="#fffbe6"/>`; }
    return `<defs>
      <linearGradient id="stg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07090d"/><stop offset="1" stop-color="#1b212c"/></linearGradient>
      <linearGradient id="stg-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ced6"/><stop offset=".25" stop-color="#e6e9ee"/><stop offset="1" stop-color="#b6bcc6"/></linearGradient>
      <linearGradient id="stg-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8dc" stop-opacity=".22"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></linearGradient>
      <radialGradient id="stg-glow"><stop offset="0" stop-color="#fffbe6" stop-opacity=".9"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></radialGradient>
      <radialGradient id="stg-vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
      <radialGradient id="stg-glh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      <radialGradient id="stg-shadow"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <g id="stg-dyn"></g>
      <clipPath id="stg-clip"><rect width="${W}" height="${H}" rx="6"/></clipPath></defs>
    <g clip-path="url(#stg-clip)">
      <rect width="${W}" height="${H}" fill="url(#stg-sky)"/>
      <rect x="0" y="0" width="${W}" height="5" fill="#2c3340"/>
      ${lamps}
      <path d="${crowd}" fill="#0f1218"/>${dots}
      <rect x="0" y="44" width="${W}" height="88" fill="#000" opacity=".25"/>
      <path d="${mesh}" stroke="#aab3c2" stroke-width=".8" opacity=".32" fill="none"/>
      <rect x="0" y="40" width="${W}" height="4" fill="#2c3340"/>${posts}
      <rect x="0" y="132" width="${W}" height="${H-132}" fill="url(#stg-floor)"/>
      <rect x="0" y="128" width="${W}" height="6" fill="#141820"/><rect x="0" y="128" width="${W}" height="1.4" fill="#4a5262"/>
      <path d="M0,150 L26,134 L26,${H} L0,${H} Z" fill="var(--fb)" opacity=".5"/><path d="M${W},150 L${W-26},134 L${W-26},${H} L${W},${H} Z" fill="var(--fr)" opacity=".5"/>
      <ellipse cx="180" cy="${FLOOR+8}" rx="150" ry="15" fill="none" stroke="#7d8594" stroke-width="1.6" opacity=".55"/>
      <text x="180" y="${FLOOR+12}" text-anchor="middle" font-family="'Big Shoulders Display',Impact,sans-serif" font-weight="900" font-size="15" letter-spacing="6" fill="#8b93a1" opacity=".35" transform="translate(180 ${FLOOR+12}) scale(1 .55) translate(-180 -${FLOOR+12})">OCTAGON SHOWDOWN</text>
    </g>`;
  }
  function fighterDefs(){
    let d='';
    for(let i=0;i<2;i++){ const L=LOOKS[st.fid[i]];
      d+=`<radialGradient id="stg-sk${i}" cx=".62" cy=".38" r=".8"><stop offset="0" stop-color="${L.skin}"/><stop offset=".6" stop-color="${L.skin}"/><stop offset="1" stop-color="${L.shade}"/></radialGradient>
      <linearGradient id="stg-bd${i}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${L.skin}"/><stop offset=".55" stop-color="${L.skin}"/><stop offset="1" stop-color="${L.shade}"/></linearGradient>`; }
    return d;
  }
  function render(){
    let figs='',sh='';
    const order=st.snap.pos==='G'&&!st.over&&st.snap.top!=null?[1-st.snap.top,st.snap.top]:[0,1];
    for(const i of order){
      const P=st.P[i],f=faceOf(i),s=sc(i),corner=i===0?'var(--fb)':'var(--fr)';
      const J=st.J[i];
      sh+=`<ellipse cx="${f1(P.x)}" cy="${FLOOR+3}" rx="34" ry="7" fill="url(#stg-shadow)"/><ellipse cx="${f1(P.x)}" cy="${FLOOR+3}" rx="24" ry="3.6" fill="${corner}" opacity=".5"/>`;
      figs+=figSVG(st.fid[i],P,J,i,f,s,corner,st.t);
      const hw=jointWorld(i,'head');
      figs+=`<path d="M${f1(hw[0]-5)},${f1(hw[1]-24)} l5,7 l5,-7 z" fill="${corner}" stroke="var(--bg)" stroke-width="1"/>`;
    }
    let tr='';
    if(!REDUCE) for(let i=0;i<2;i++) for(const l of LK){ const q=st.tr[i][l]; if(q.length<3||!q.hot) continue;
      const col=LOOKS[st.fid[i]].accent;
      for(let k=1;k<q.length;k++) tr+=`<line x1="${f1(q[k-1][0])}" y1="${f1(q[k-1][1])}" x2="${f1(q[k][0])}" y2="${f1(q[k][1])}" stroke="${col}" stroke-width="${f1(1.5+k*1.3)}" stroke-linecap="round" opacity="${f1(.08+k*.07)}"/>`; }
    gFig.innerHTML=sh+tr+figs;
    let fx='';
    const t=st.t;
    st.fx=st.fx.filter(e=>t-e.t0<e.dur);
    for(const e of st.fx){
      const k=(t-e.t0)/e.dur;
      if(e.k==='burst'){const r=6+k*16,o=1-k;fx+=`<g transform="translate(${f1(e.x)} ${f1(e.y)})" opacity="${f1(o)}"><polygon points="0,${-r} ${r*.3},${-r*.3} ${r},0 ${r*.3},${r*.3} 0,${r} ${-r*.3},${r*.3} ${-r},0 ${-r*.3},${-r*.3}" fill="${e.col}" stroke="#fff" stroke-width="1.2"/></g>`;}
      else if(e.k==='dust'){fx+=`<ellipse cx="${f1(e.x)}" cy="${FLOOR+2}" rx="${f1(10+k*46)}" ry="${f1(3+k*6)}" fill="#8b93a1" opacity="${f1(.35*(1-k))}"/><ellipse cx="${f1(e.x)}" cy="${FLOOR+2}" rx="${f1(10+k*40)}" ry="${f1(3+k*5)}" fill="none" stroke="#8b93a1" stroke-width="2.4" opacity="${f1(1-k)}"/>`;}
      else if(e.k==='ring'){const r=4+k*(18+e.amp*2.2);fx+=`<circle cx="${f1(e.x)}" cy="${f1(e.y)}" r="${f1(r)}" fill="none" stroke="#fff" stroke-width="${f1(3.2*(1-k)+.4)}" opacity="${f1(.9*(1-k))}"/>`;}
      else if(e.k==='spark'){const d0=4+k*e.v*22,d1=d0+6*(1-k);fx+=`<line x1="${f1(e.x+Math.cos(e.a)*d0)}" y1="${f1(e.y+Math.sin(e.a)*d0)}" x2="${f1(e.x+Math.cos(e.a)*d1)}" y2="${f1(e.y+Math.sin(e.a)*d1)}" stroke="${e.col}" stroke-width="1.8" stroke-linecap="round" opacity="${f1(1-k)}"/>`;}
      else if(e.k==='sweat'){fx+=`<circle cx="${f1(e.x+e.vx*k*26)}" cy="${f1(e.y+e.vy*k*26+k*k*34)}" r="${f1(1.3*(1-k*.5))}" fill="#dff3ff" opacity="${f1(.9*(1-k))}"/>`;}
    }
    st.floats=st.floats.filter(e=>t-e.t0<1100);
    for(const e of st.floats){
      const k=(t-e.t0)/1100,hw=jointWorld(e.i,'head'),yy=Math.max(22,hw[1]+e.dy-k*26);
      fx+=`<text x="${f1(hw[0]+(e.dx||0))}" y="${f1(yy)}" text-anchor="middle" font-family="var(--disp),Impact,sans-serif" font-weight="900" font-size="${e.big?24:17}" fill="${e.col}" stroke="#000" stroke-width="3" paint-order="stroke" opacity="${f1(1-k*k)}">${e.txt}</text>`;
    }
    if(st.banner){const k=(t-st.banner.t0)/1400;if(k>=1)st.banner=null;else fx+=`<text x="180" y="${H-8}" text-anchor="middle" font-family="var(--disp),Impact,sans-serif" font-weight="900" font-size="26" fill="${st.banner.col}" stroke="#000" stroke-width="4" paint-order="stroke" opacity="${f1(k<.8?1:1-(k-.8)*5)}" letter-spacing="1">${st.banner.txt}</text>`;}
    gFx.innerHTML=fx;
    if(st.flash){const k=(t-st.flash.t0)/500;if(k>=1){st.flash=null;gFlash.setAttribute('opacity','0');}else{gFlash.setAttribute('fill',st.flash.col);gFlash.setAttribute('opacity',f1(.32*(1-k)));}}
    const sr=st.real-st.shakeR,sa=REDUCE?0:(st.shakeR&&sr<360?st.shakeA*(1-sr/360):0);
    gFig.parentNode.setAttribute('transform',`translate(${f1(Math.sin(st.real*.11)*sa)} ${f1(Math.cos(st.real*.13)*sa*.6)})`);
  }

  /* ---------- main step ---------- */
  function step(dt){
    const wait=!cur&&queue.length&&queue[0].act&&queue[0].act.hidden&&!queue[0].res;
    const ql=wait?0:queue.length;
    st.fast=ql>=2;
    st.real+=dt;
    const ts=(!REDUCE&&st.real<st.stopUntil)?.06:(!REDUCE&&st.real<st.slowUntil)?.35:1;
    st.t+=dt*ts*(ql>=3?2.2:ql>=1?1.5:1);
    if(!cur&&queue.length&&!wait){
      const q=queue.shift();
      if(q.solo){ soloStart(q.solo); if(q.dmg&&cur) for(const d of q.dmg) cur.fxd.push({t:120,f:{k:'float',i:d.who,txt:'-'+d.amt,col:'#ff6b6b',dy:-24,dx:30,big:1},done:false}); } else startEx(q);
    }
    if(cur){
      const e=st.t-cur.t0;
      for(const s of cur.snaps) if(!s.done&&e>=s.t){ s.done=true; if(s.snap) st.snap=s.snap; }
      for(const x of cur.fxd) if(!x.done&&e>=x.t){ x.done=true; spawn(x.f); }
      if(cur.finished&&e>=cur.len) cur=null;
    }
    const tg=targets();
    for(let i=0;i<2;i++){
      const T=tg.T[i],P=st.P[i],k=REDUCE?30:tg.rates[i],al=1-Math.exp(-k*dt/1000);
      if(!T.rot&&Math.abs(P.rot)>300) P.rot-=360*Math.sign(P.rot);
      for(const key of ['x','y','rot','a','b','eb','ebf']){ const v=T[key]!=null?T[key]:P[key]; P[key]+=(v-P[key])*al; }
      P.ko=T.ko?1:0;
      for(const l of LK){ const q=resolveLimb(T[l],i); P[l+'x']+=(q[0]-P[l+'x'])*al; P[l+'y']+=(q[1]-P[l+'y'])*al; }
      let idle=REDUCE||st.over?0:1;
      const bob=Math.sin(st.t*.006+i*2)*idle;
      const sh=(T.shake||0)*Math.sin(st.t*.07+i)*1.6;
      const stand=st.snap.pos!=='G';
      const Pv=Object.assign({},P);
      if(stand){Pv.y+=bob*1.2;Pv.hny+=bob*1.6;Pv.hfy-=bob*1.2;}
      Pv.a+=sh*2;Pv.x+=sh;
      st.J[i]=solve(Pv);st.PV[i]=Pv;
      if(!REDUCE){ const J=st.J[i],s2=sc(i),f=faceOf(i);
        for(const l of LK){ const q=st.tr[i][l],wp=[Pv.x+f*s2*J[l][0],Pv.y+s2*J[l][1]],lp=q[q.length-1];
          const v=lp?Math.hypot(wp[0]-lp[0],wp[1]-lp[1])/Math.max(dt,1)*16:0;
          q.push(wp); if(q.length>6) q.shift(); q.hot=v>(ts<1?0.6:5.5)&&!!cur&&cur.ex; } }
    }
    st.Pdraw=st.PV;
    render2();
  }
  function render2(){
    const keep=st.P;st.P=st.PV;render();st.P=keep;
  }
  function spawn(f){
    if(f.k==='float'){ st.floats.push({i:f.i,txt:f.txt,col:f.col,t0:st.t,dy:f.dy,dx:f.dx||0,big:f.big}); return; }
    const w=f.k==='burst'?jointWorld(f.i,f.j):[st.P[f.i].x,FLOOR];
    const x=w[0],y=w[1]+(f.dy||0)*sc(f.i)*.6;
    st.fx.push({k:f.k,x,y,col:f.col,t0:st.t,dur:f.k==='dust'?520:300});
    if(f.k==='burst'){
      const amp=f.amp||4;
      st.fx.push({k:'ring',x,y,amp,t0:st.t,dur:340});
      for(let n=0;n<5+Math.min(5,amp>>1);n++) st.fx.push({k:'spark',x,y,a:Math.random()*Math.PI*2,v:.7+Math.random()*.8,col:n%2?'#fff':f.col,t0:st.t,dur:260+Math.random()*120});
      const hw=jointWorld(f.i,'head'),away=faceOf(f.i)*-1;
      for(let n=0;n<3+Math.min(4,amp>>2);n++) st.fx.push({k:'sweat',x:hw[0],y:hw[1]-4,vx:away*(.4+Math.random()*.9),vy:-.6-Math.random()*.6,t0:st.t,dur:520});
      st.stopUntil=st.real+(REDUCE?0:Math.min(150,45+amp*9));
      st.shakeR=st.real; st.shakeA=Math.min(6.5,1+amp*.45);
    } else if(f.k==='dust'){ st.shakeR=st.real; st.shakeA=2.5; }
  }

  /* ---------- public ---------- */
  function liveSnap(G){return {pos:G.pos,top:G.top,lock:G.lock,lockId:G.lockId||null};}
  function init(G,flip){
    st={t:0,fid:[G.p[0].f,G.p[1].f],flip:!!flip,snap:liveSnap(G),seen:G.seq||0,G:G,P:[mkP(),mkP()],PV:[mkP(),mkP()],J:[null,null],fx:[],floats:[],over:null,flash:null,banner:null,shake:0,fast:false,real:0,stopUntil:0,slowUntil:0,shakeR:0,shakeA:0,tr:[{hn:[],hf:[],fn:[],ff:[]},{hn:[],hf:[],fn:[],ff:[]}]};
    const dyn=svg&&svg.querySelector('#stg-dyn'); if(dyn) dyn.outerHTML=`<g id="stg-dyn">${fighterDefs()}</g>`;
    queue=[];cur=null;
    for(let i=0;i<2;i++){const b=baseOf(i);st.P[i].x=b.x;st.P[i].y=b.y;}
    for(let i=0;i<2;i++){ const T=targets().T[i],P=st.P[i]; Object.assign(P,{a:T.a,b:T.b}); for(const l of LK){const q=Array.isArray(T[l])?T[l]:[20,0];P[l+'x']=q[0];P[l+'y']=q[1];} st.J[i]=solve(P); }
    for(let k=0;k<30;k++) step(16);
    st.t=0;
  }
  function build(){
    svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Animated octagon showing the fighters');
    svg.innerHTML=bgSVG()+`<g clip-path="url(#stg-clip)"><g><g id="stg-fig"></g></g><g id="stg-fx"></g><rect id="stg-flash" width="${W}" height="${H}" fill="#fff" opacity="0"/></g>`;
    gFig=svg.querySelector('#stg-fig');gFx=svg.querySelector('#stg-fx');gFlash=svg.querySelector('#stg-flash');
  }
  function loop(ts){
    raf=requestAnimationFrame(loop);
    if(!st||!auto) return;
    const dt=Math.min(50,ts-lastT||16);lastT=ts;
    step(dt);
  }
  function attach(slot,G,flip){
    if(!svg) build();
    if(!st||st.G!==G||st.flip!==!!flip){
      const keepFlip=!!flip;
      init(G,keepFlip);
    }
    pull(G);
    if(!cur&&!queue.length&&!st.over){ const live=liveSnap(G); if(JSON.stringify(live)!==JSON.stringify(st.snap)) st.snap=live; }
    if(slot&&svg.parentNode!==slot){ slot.replaceChildren(svg); }
    if(!raf) raf=requestAnimationFrame(loop);
  }
  function detach(){ if(raf){cancelAnimationFrame(raf);raf=0;} }
  return {attach:attach,detach:detach,init:init,pull:pull,step:step,liveSnap:liveSnap,
    _:{get st(){return st;},setSnap:s=>{st.snap=s;},setOver:o=>{st.over=o;},setAuto:v=>{auto=v;},build:build,get svg(){return svg;},queue:()=>queue,cur:()=>cur,solve:solve}};
})();
