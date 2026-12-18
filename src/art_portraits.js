/* ===== ORIGINAL FIGHTER ART: LOOKS AND PORTRAITS ===== */
const LOOKS = {
  rafe:{skin:'#c98f5f',shade:'#a87145',hair:'#f2d36b',shorts:'#f5c400',trim:'#15171c',glove:'#15171c',accent:'#f5c400',ink:'#15171c',
    bg1:'#141c29',bg2:'#2c3d58',h:1.04,w:.92,jaw:'M62,92 C62,62 78,52 100,52 C122,52 138,62 138,92 C138,120 124,148 100,152 C76,148 62,120 62,92 Z'},
  bruno:{skin:'#e3b393',shade:'#c18f6e',hair:'#a24d1f',shorts:'#2f6b3b',trim:'#e8dfc8',glove:'#5a3a20',accent:'#3f8f55',ink:'#ffffff',
    bg1:'#16231a',bg2:'#34503a',h:.97,w:1.2,jaw:'M58,92 C58,62 76,52 100,52 C124,52 142,62 142,92 C142,122 126,150 100,152 C74,150 58,122 58,92 Z'},
  mika:{skin:'#f0cdb5',shade:'#d3a98e',hair:'#16121c',shorts:'#6b3fc4',trim:'#d9d9e6',glove:'#8b8b9a',accent:'#6b3fc4',ink:'#ffffff',
    bg1:'#1b1630',bg2:'#3a2f5c',h:.98,w:.88,jaw:'M65,92 C65,62 80,52 100,52 C120,52 135,62 135,92 C135,118 122,148 100,154 C78,148 65,118 65,92 Z'},
  cass:{skin:'#7a4a2e',shade:'#5f3720',hair:'#1a120c',shorts:'#f2f2f2',trim:'#e8641b',glove:'#e8641b',accent:'#e8641b',ink:'#1a120c',
    bg1:'#26160f',bg2:'#5a3320',h:1,w:1.04,jaw:'M60,92 C60,62 78,52 100,52 C122,52 140,62 140,92 L138,124 Q134,152 100,153 Q66,152 62,124 Z'}
};

const EMBLEM = {
  rafe:L=>`<polygon points="150,14 112,96 138,96 104,184 178,78 150,78 176,14" fill="${L.accent}" opacity=".22"/>`,
  bruno:L=>`<g fill="${L.accent}" opacity=".24"><ellipse cx="140" cy="118" rx="32" ry="26"/><circle cx="104" cy="82" r="11"/><circle cx="128" cy="66" r="11"/><circle cx="154" cy="66" r="11"/><circle cx="178" cy="82" r="11"/></g>`,
  mika:L=>`<path d="M30,40 C90,10 190,40 150,80 C110,118 40,92 70,132 C96,164 170,140 176,176" fill="none" stroke="${L.accent}" stroke-width="16" stroke-linecap="round" opacity=".3"/>`,
  cass:L=>`<polygon points="96,40 182,40 182,62 150,76 150,100 170,118 170,140 80,140 80,118 100,100 100,76 74,62 74,50" fill="${L.accent}" opacity=".24"/>`
};

function hairBack(fid,L){
  if (fid==='mika') return `<path d="M126,62 C176,44 188,112 160,148 C168,108 156,84 128,80 Z" fill="${L.hair}"/><ellipse cx="130" cy="68" rx="7" ry="9" fill="${L.shorts}"/>`;
  return '';
}
function hairFront(fid,L){
  switch (fid){
    case 'rafe': return `<polygon points="60,88 54,60 72,66 74,40 90,56 100,32 112,56 128,40 130,66 146,60 140,88 132,72 100,66 68,72" fill="${L.hair}"/>
      <polygon points="66,72 80,56 76,70 88,68 70,90 74,76" fill="#15171c"/>
      <path d="M118,88 L128,84" stroke="${L.shade}" stroke-width="3" stroke-linecap="round"/>`;
    case 'bruno': return `<path d="M60,90 C56,58 78,48 100,48 C122,48 144,58 140,90 C132,70 68,70 60,90 Z" fill="${L.hair}"/>
      <path d="M62,106 C62,150 80,162 100,162 C120,162 138,150 138,106 C130,132 118,138 100,138 C82,138 70,132 62,106 Z" fill="${L.hair}"/>`;
    case 'mika': return `<path d="M64,92 C60,58 80,48 100,48 C122,48 140,58 136,92 C128,72 72,72 64,92 Z" fill="${L.hair}"/>
      <path d="M100,52 C96,64 80,72 66,84" fill="none" stroke="#2a2438" stroke-width="2" opacity=".6"/>`;
    case 'cass': return `<g fill="${L.hair}"><circle cx="76" cy="62" r="15"/><circle cx="100" cy="54" r="17"/><circle cx="124" cy="62" r="15"/><circle cx="64" cy="78" r="10"/><circle cx="136" cy="78" r="10"/></g>
      <path d="M60,84 C80,72 120,72 140,84 L140,94 C120,84 80,84 60,94 Z" fill="${L.accent}"/>`;
  }
  return '';
}

function portrait(fid,o){
  o=o||{};
  const L=LOOKS[fid],F=FIGHTERS[fid],id=fid+(o.uid||''),crop=!!o.crop;
  const vb=crop?'24 34 152 152':'0 0 200 240';
  const brow=fid==='bruno'?5:fid==='mika'?2.4:3.6;
  const scale=`translate(100 0) scale(${L.w} 1) translate(-100 0)`;
  const nick=F.nick.toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Portrait of ${F.name}, ${F.style.toLowerCase()}" class="port">
  <title>${F.name} "${F.nick}"</title>
  <defs><linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L.bg1}"/><stop offset="1" stop-color="${L.bg2}"/></linearGradient></defs>
  <rect x="0" y="0" width="200" height="240" fill="url(#bg${id})"/>
  ${EMBLEM[fid](L)}
  <polygon points="0,150 200,110 200,128 0,170" fill="${L.accent}" opacity=".16"/>
  ${hairBack(fid,L)}
  <g transform="${scale}">
    <path d="M10,240 L10,214 C10,192 44,180 80,172 L120,172 C156,180 190,192 190,214 L190,240 Z" fill="${L.skin}"/>
    <path d="M70,186 C84,196 116,196 130,186" fill="none" stroke="${L.shade}" stroke-width="3" stroke-linecap="round"/>
    <path d="M100,196 L100,226" stroke="${L.shade}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  </g>
  <rect x="84" y="136" width="32" height="42" rx="12" fill="${L.shade}"/>
  <ellipse cx="62" cy="104" rx="${fid==='bruno'?8:6}" ry="${fid==='bruno'?12:10}" fill="${L.shade}"/>
  <ellipse cx="138" cy="104" rx="${fid==='bruno'?8:6}" ry="${fid==='bruno'?12:10}" fill="${L.shade}"/>
  <path d="${L.jaw}" fill="${L.skin}"/>
  <path d="M70,122 C76,140 90,148 100,148" fill="none" stroke="${L.shade}" stroke-width="3" opacity=".35" stroke-linecap="round"/>
  <ellipse cx="84" cy="98" rx="7.5" ry="4.6" fill="#f6f6f6"/><ellipse cx="116" cy="98" rx="7.5" ry="4.6" fill="#f6f6f6"/>
  <circle cx="86" cy="98.5" r="3.3" fill="#1a1410"/><circle cx="118" cy="98.5" r="3.3" fill="#1a1410"/>
  <path d="M74,89 Q84,${fid==='mika'?85:84} 94,90" fill="none" stroke="${L.hair==='#f2d36b'?'#8a6a2a':L.hair}" stroke-width="${brow}" stroke-linecap="round"/>
  <path d="M106,90 Q116,${fid==='mika'?85:84} 126,89" fill="none" stroke="${L.hair==='#f2d36b'?'#8a6a2a':L.hair}" stroke-width="${brow}" stroke-linecap="round"/>
  <path d="M100,100 C97,110 94,116 98,119 L104,119" fill="none" stroke="${L.shade}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${fid==='mika'?'M88,132 Q100,138 112,130':fid==='cass'?'M88,134 Q100,138 112,134':'M88,133 Q100,137 112,133'}" fill="none" stroke="#3a1c14" stroke-width="3.2" stroke-linecap="round"/>
  ${hairFront(fid,L)}
  <g>
    <circle cx="52" cy="${crop?186:178}" r="25" fill="${L.glove}"/><rect x="38" y="${crop?198:190}" width="28" height="9" rx="3" fill="${L.trim}" opacity=".9"/>
    <circle cx="148" cy="${crop?186:178}" r="25" fill="${L.glove}"/><rect x="134" y="${crop?198:190}" width="28" height="9" rx="3" fill="${L.trim}" opacity=".9"/>
    <path d="M42,168 C46,160 58,158 66,162" fill="none" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
    <path d="M138,162 C146,158 156,160 160,168" fill="none" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
  </g>
  ${crop?'':`<polygon points="0,206 200,198 200,236 0,240" fill="${L.accent}"/>
  <text x="100" y="222" text-anchor="middle" font-family="'Big Shoulders Display','Impact','Arial Narrow',sans-serif" font-weight="900" font-size="26" letter-spacing="1" fill="${L.ink}">${F.short.toUpperCase()}</text>
  <text x="100" y="234" text-anchor="middle" font-family="'Barlow','Arial',sans-serif" font-weight="700" font-size="8.5" letter-spacing="3" fill="${L.ink}">${nick}</text>`}
</svg>`;
}
