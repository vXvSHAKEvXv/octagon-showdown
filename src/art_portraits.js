/* ===== ORIGINAL FIGHTER ART: LOOKS AND PORTRAITS ===== */
const LOOKS = {
  rafe:{skin:'#c98f5f',shade:'#a87145',hair:'#f2d36b',shorts:'#f5c400',trim:'#15171c',glove:'#15171c',accent:'#f5c400',ink:'#15171c',iris:'#3f74c2',lip:'#a5634a',
    bg1:'#141c29',bg2:'#2c3d58',h:1.04,w:.92,jaw:'M62,92 C62,62 78,52 100,52 C122,52 138,62 138,92 C138,120 124,148 100,152 C76,148 62,120 62,92 Z'},
  bruno:{skin:'#e3b393',shade:'#c18f6e',hair:'#a24d1f',shorts:'#2f6b3b',trim:'#e8dfc8',glove:'#5a3a20',accent:'#3f8f55',ink:'#ffffff',iris:'#5e7d3a',lip:'#c07a66',
    bg1:'#16231a',bg2:'#34503a',h:.97,w:1.2,jaw:'M58,92 C58,62 76,52 100,52 C124,52 142,62 142,92 C142,122 126,150 100,152 C74,150 58,122 58,92 Z'},
  mika:{skin:'#f0cdb5',shade:'#d3a98e',hair:'#16121c',shorts:'#6b3fc4',trim:'#d9d9e6',glove:'#8b8b9a',accent:'#6b3fc4',ink:'#ffffff',iris:'#4a3226',lip:'#c98276',
    bg1:'#1b1630',bg2:'#3a2f5c',h:.98,w:.88,jaw:'M65,92 C65,62 80,52 100,52 C120,52 135,62 135,92 C135,118 122,148 100,154 C78,148 65,118 65,92 Z'},
  cass:{skin:'#7a4a2e',shade:'#5f3720',hair:'#1a120c',shorts:'#f2f2f2',trim:'#e8641b',glove:'#e8641b',accent:'#e8641b',ink:'#1a120c',iris:'#3b2416',lip:'#6e3a28',
    bg1:'#26160f',bg2:'#5a3320',h:1,w:1.04,jaw:'M60,92 C60,62 78,52 100,52 C122,52 140,62 140,92 L138,124 Q134,152 100,153 Q66,152 62,124 Z'}
};

const EMBLEM = {
  rafe:L=>`<polygon points="150,14 112,96 138,96 104,184 178,78 150,78 176,14" fill="${L.accent}" opacity=".22"/>`,
  bruno:L=>`<g fill="${L.accent}" opacity=".24"><ellipse cx="140" cy="118" rx="32" ry="26"/><circle cx="104" cy="82" r="11"/><circle cx="128" cy="66" r="11"/><circle cx="154" cy="66" r="11"/><circle cx="178" cy="82" r="11"/></g>`,
  mika:L=>`<path d="M30,40 C90,10 190,40 150,80 C110,118 40,92 70,132 C96,164 170,140 176,176" fill="none" stroke="${L.accent}" stroke-width="16" stroke-linecap="round" opacity=".3"/>`,
  cass:L=>`<polygon points="96,40 182,40 182,62 150,76 150,100 170,118 170,140 80,140 80,118 100,100 100,76 74,62 74,50" fill="${L.accent}" opacity=".24"/>`
};


function hairBack(fid,L,u){
  if (fid==='mika') return `<path d="M124,60 C178,40 196,112 166,156 C160,170 150,176 140,178 C160,150 162,104 128,82 Z" fill="url(#hr${u})"/>
    <path d="M150,70 C172,90 172,126 156,152" fill="none" stroke="#fff" stroke-width="2" opacity=".14" stroke-linecap="round"/>
    <path d="M140,64 C162,76 168,104 160,128" fill="none" stroke="#000" stroke-width="2" opacity=".25" stroke-linecap="round"/>
    <ellipse cx="129" cy="68" rx="7" ry="9.5" fill="${L.shorts}"/><ellipse cx="127" cy="65" rx="2.4" ry="3.6" fill="#fff" opacity=".35"/>`;
  if (fid==='cass') return `<g fill="url(#hr${u})"><circle cx="58" cy="94" r="11"/><circle cx="142" cy="94" r="11"/></g>`;
  return '';
}
function hairFront(fid,L,u){
  switch (fid){
    case 'rafe': return `<polygon points="58,92 52,58 71,65 72,36 90,54 99,28 112,53 129,36 131,64 149,56 142,92 133,73 100,65 67,73" fill="url(#hr${u})"/>
      <path d="M72,40 L80,60 M99,30 L101,56 M129,38 L122,60 M56,60 L68,70 M147,58 L134,70" stroke="#fff6c8" stroke-width="2" opacity=".55" stroke-linecap="round"/>
      <polygon points="66,72 80,55 76,69 89,67 69,92 74,76" fill="#15171c"/>
      <path d="M86,64 L94,62 M106,62 L114,64" stroke="#a8862f" stroke-width="2" opacity=".7" stroke-linecap="round"/>`;
    case 'bruno': return `<path d="M58,92 C54,56 78,46 100,46 C122,46 146,56 142,92 C132,70 68,70 58,92 Z" fill="url(#hr${u})"/>
      <path d="M66,68 C80,58 120,58 134,68" fill="none" stroke="#e08a52" stroke-width="2" opacity=".45" stroke-dasharray="2 3"/>
      <path d="M60,104 C60,150 80,164 100,164 C120,164 140,150 140,104 C134,126 120,140 100,140 C80,140 66,126 60,104 Z" fill="url(#hr${u})"/>
      <path d="M68,120 l3,8 M76,132 l2,8 M86,140 l1,8 M100,144 l0,9 M114,140 l-1,8 M124,132 l-2,8 M132,120 l-3,8" stroke="#6e2f10" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <path d="M72,124 l2,7 M92,144 l1,7 M108,144 l-1,7 M128,124 l-2,7" stroke="#e08a52" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>
      <path d="M84,126 Q100,120 116,126 Q108,130 100,129 Q92,130 84,126 Z" fill="url(#hr${u})"/>`;
    case 'mika': return `<path d="M62,94 C56,56 80,44 100,44 C124,44 144,56 138,94 C132,70 112,62 98,64 C84,66 70,74 62,94 Z" fill="url(#hr${u})"/>
      <path d="M100,48 C94,62 80,70 66,86" fill="none" stroke="#3a3150" stroke-width="2.2" opacity=".8"/>
      <path d="M110,50 C122,56 132,66 136,82" fill="none" stroke="#fff" stroke-width="2" opacity=".18" stroke-linecap="round"/>
      <path d="M70,80 C66,90 66,100 68,108" fill="none" stroke="url(#hr${u})" stroke-width="4" stroke-linecap="round"/>`;
    case 'cass': return `<g fill="url(#hr${u})"><circle cx="74" cy="62" r="16"/><circle cx="100" cy="52" r="18"/><circle cx="126" cy="62" r="16"/><circle cx="62" cy="80" r="11"/><circle cx="138" cy="80" r="11"/><circle cx="87" cy="46" r="10"/><circle cx="114" cy="46" r="10"/></g>
      <g fill="none" stroke="#5a4130" stroke-width="1.6" opacity=".7" stroke-linecap="round"><path d="M68,56 q6,-6 12,0"/><path d="M94,46 q6,-6 12,0"/><path d="M120,56 q6,-6 12,0"/><path d="M58,76 q4,-4 8,0"/><path d="M134,76 q4,-4 8,0"/></g>
      <path d="M58,84 C80,71 120,71 142,84 L142,96 C120,85 80,85 58,96 Z" fill="${L.accent}"/>
      <path d="M58,84 C80,71 120,71 142,84" fill="none" stroke="#ffb27a" stroke-width="2" opacity=".7"/>
      <path d="M58,96 C80,85 120,85 142,96" fill="none" stroke="#000" stroke-width="1.6" opacity=".25"/>
      <path d="M142,88 l14,-6 l-4,10 l8,6 l-16,-2 Z" fill="${L.accent}"/>`;
  }
  return '';
}

function portrait(fid,o){
  o=o||{};
  const L=LOOKS[fid],F=FIGHTERS[fid],u=fid+(o.uid||''),crop=!!o.crop;
  const vb=crop?'24 34 152 152':'0 0 200 240';
  const scale=`translate(100 0) scale(${L.w} 1) translate(-100 0)`;
  const nick=F.nick.toUpperCase();
  const browC=fid==='rafe'?'#9a7430':L.hair;
  const bw=fid==='bruno'?5.4:fid==='mika'?3:4.2;
  const gy=crop?186:178;
  // fence pattern lines
  let fence='';for(let x=-40;x<240;x+=16) fence+=`M${x},0 L${x+120},240 M${x+120},0 L${x},240 `;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Portrait of ${F.name}, ${F.style.toLowerCase()}" class="port">
  <title>${F.name} "${F.nick}"</title>
  <defs>
    <linearGradient id="bg${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L.bg1}"/><stop offset="1" stop-color="${L.bg2}"/></linearGradient>
    <radialGradient id="spot${u}" cx=".5" cy=".18" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
    <radialGradient id="sk${u}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="${L.skin}" stop-opacity="1"/><stop offset=".55" stop-color="${L.skin}"/><stop offset="1" stop-color="${L.shade}"/></radialGradient>
    <linearGradient id="bd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.skin}"/><stop offset="1" stop-color="${L.shade}"/></linearGradient>
    <linearGradient id="hr${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${L.hair}"/><stop offset="1" stop-color="${L.hair}" stop-opacity="1"/><stop offset="1" stop-color="#000"/></linearGradient>
    <radialGradient id="gl${u}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="${L.glove}" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
    <linearGradient id="rim${u}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${L.accent}" stop-opacity=".5"/><stop offset=".2" stop-color="${L.accent}" stop-opacity="0"/></linearGradient>
    <clipPath id="fc${u}"><path d="${L.jaw}"/></clipPath>
  </defs>
  <rect x="0" y="0" width="200" height="240" fill="url(#bg${u})"/>
  <path d="${fence}" stroke="#fff" stroke-width=".8" opacity=".07" fill="none"/>
  <polygon points="70,0 130,0 190,240 10,240" fill="#fff" opacity=".05"/>
  ${EMBLEM[fid](L)}
  <polygon points="0,150 200,110 200,128 0,170" fill="${L.accent}" opacity=".14"/>
  ${hairBack(fid,L,u)}
  <g transform="${scale}">
    <path d="M6,240 L6,214 C6,190 42,178 80,170 L120,170 C158,178 194,190 194,214 L194,240 Z" fill="url(#bd${u})"/>
    <path d="M6,214 C6,190 42,178 80,170 L84,176 C52,184 24,196 18,222 L18,240 L6,240 Z" fill="#000" opacity=".16"/>
    <path d="M194,214 C194,190 158,178 120,170 L118,174 C150,182 182,194 186,218 Z" fill="url(#rim${u})"/>
    <path d="M44,190 C58,184 72,180 86,182 M156,190 C142,184 128,180 114,182" fill="none" stroke="#fff" stroke-width="2.4" opacity=".22" stroke-linecap="round"/>
    <path d="M64,196 C80,208 98,210 100,206 C102,210 120,208 136,196" fill="none" stroke="${L.shade}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M100,206 L100,236" stroke="${L.shade}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
    <path d="M30,206 C40,200 50,198 58,200 M170,206 C160,200 150,198 142,200" fill="none" stroke="${L.shade}" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>
  </g>
  <path d="M82,132 L82,176 Q100,186 118,176 L118,132 Z" fill="url(#bd${u})"/>
  <path d="M82,140 Q100,160 118,140 L118,156 Q100,170 82,156 Z" fill="#000" opacity=".22"/>
  <path d="M86,150 L94,176 M114,150 L106,176" stroke="${L.shade}" stroke-width="2" opacity=".5" stroke-linecap="round"/>
  <g>
    <ellipse cx="61" cy="104" rx="${fid==='bruno'?8:6.4}" ry="${fid==='bruno'?12:10.5}" fill="${L.shade}"/>
    <ellipse cx="139" cy="104" rx="${fid==='bruno'?8:6.4}" ry="${fid==='bruno'?12:10.5}" fill="${L.skin}"/>
    <path d="M137,98 q3,6 0,12 M63,98 q-3,6 0,12" fill="none" stroke="#000" stroke-width="1.6" opacity=".25" stroke-linecap="round"/>
  </g>
  <path d="${L.jaw}" fill="url(#sk${u})"/>
  <g clip-path="url(#fc${u})">
    <rect x="58" y="40" width="90" height="130" fill="url(#rim${u})"/>
    <path d="M58,96 C64,124 80,150 100,154 L58,160 Z" fill="#000" opacity=".14"/>
    <path d="M70,110 C74,120 80,124 88,124" fill="none" stroke="${L.shade}" stroke-width="5" opacity=".35" stroke-linecap="round"/>
    <path d="M130,110 C126,120 120,124 112,124" fill="none" stroke="${L.shade}" stroke-width="5" opacity=".25" stroke-linecap="round"/>
    <ellipse cx="92" cy="74" rx="16" ry="7" fill="#fff" opacity=".16"/>
    ${fid==='rafe'?'<path d="M72,118 l2,4 M78,124 l2,3 M120,124 l-2,3 M126,118 l-2,4 M90,132 l1,3 M110,132 l-1,3" stroke="#6b4a2a" stroke-width="1.2" opacity=".45" stroke-linecap="round"/>':''}
    ${fid==='cass'?'<path d="M118,76 l6,10" stroke="#3a2010" stroke-width="2" opacity=".6" stroke-linecap="round"/>':''}
  </g>
  <path d="M71,95 Q84,88 96,95 Q84,90 71,95 Z" fill="#000" opacity=".18"/>
  <path d="M104,95 Q116,88 129,95 Q116,90 104,95 Z" fill="#000" opacity=".18"/>
  <ellipse cx="84" cy="98.5" rx="7.6" ry="4.6" fill="#f4efe8"/><ellipse cx="116" cy="98.5" rx="7.6" ry="4.6" fill="#f4efe8"/>
  <circle cx="86" cy="98.8" r="3.6" fill="${L.iris}"/><circle cx="118" cy="98.8" r="3.6" fill="${L.iris}"/>
  <circle cx="86" cy="98.8" r="1.7" fill="#0d0a08"/><circle cx="118" cy="98.8" r="1.7" fill="#0d0a08"/>
  <circle cx="87.2" cy="97.4" r=".9" fill="#fff"/><circle cx="119.2" cy="97.4" r=".9" fill="#fff"/>
  <path d="M76,97 Q84,92.6 92.4,97.2 M108,97.2 Q116,92.6 124,97" fill="none" stroke="#1a1410" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M78,101.6 Q84,103.6 90,101.6 M110,101.6 Q116,103.6 122,101.6" fill="none" stroke="${L.shade}" stroke-width="1.2" opacity=".8" stroke-linecap="round"/>
  <path d="M73,${fid==='mika'?89:90} Q84,${fid==='mika'?84:83} 95,${fid==='mika'?88:89} L95,${fid==='mika'?90:91.5} Q84,${fid==='mika'?86.5:86.5} 73,${fid==='mika'?91.5:93} Z" fill="${browC}" stroke="${browC}" stroke-width="${bw-2}" stroke-linejoin="round"/>
  <path d="M105,${fid==='mika'?88:89} Q116,${fid==='mika'?84:83} 127,${fid==='mika'?89:90} L127,${fid==='mika'?91.5:93} Q116,${fid==='mika'?86.5:86.5} 105,${fid==='mika'?90:91.5} Z" fill="${browC}" stroke="${browC}" stroke-width="${bw-2}" stroke-linejoin="round"/>
  <path d="M100,98 C99,106 96,113 95,116" fill="none" stroke="#fff" stroke-width="2" opacity=".2" stroke-linecap="round"/>
  <path d="M101,100 C102,108 106,114 105,118 Q100,121 95,118" fill="none" stroke="${L.shade}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M95.5,118.5 q1.5,1 3,0 M101.5,118.5 q1.5,1 3,0" stroke="#000" stroke-width="1.4" opacity=".35" fill="none" stroke-linecap="round"/>
  <path d="${fid==='mika'?'M88,131 Q94,128.4 100,129.6 Q106,128.4 112,130.6 Q100,133 88,131 Z':fid==='cass'?'M87,133 Q94,130.4 100,131.4 Q106,130.4 113,133 Q100,135 87,133 Z':'M88,132 Q94,129.6 100,130.6 Q106,129.6 112,132 Q100,134 88,132 Z'}" fill="${L.lip}"/>
  <path d="${fid==='mika'?'M89,131.4 Q100,139 111,131':fid==='cass'?'M88,133.4 Q100,140 112,133.4':'M89,132.4 Q100,139 111,132.4'}" fill="${L.lip}" opacity=".85"/>
  <path d="${fid==='mika'?'M88,131 Q100,134 112,130.6':fid==='cass'?'M87,133 Q100,135.6 113,133':'M88,132 Q100,134.6 112,132'}" fill="none" stroke="#2a120c" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M96,135.6 Q100,137 104,135.6" fill="none" stroke="#fff" stroke-width="1.2" opacity=".3" stroke-linecap="round"/>
  ${hairFront(fid,L,u)}
  <g>
    <circle cx="52" cy="${gy}" r="25" fill="${L.glove}"/><circle cx="52" cy="${gy}" r="25" fill="url(#gl${u})"/>
    <path d="M32,${gy-6} Q52,${gy-16} 72,${gy-6}" fill="none" stroke="#000" stroke-width="1.6" opacity=".3"/>
    <rect x="36" y="${gy+12}" width="32" height="11" rx="3" fill="${L.trim}"/><rect x="36" y="${gy+12}" width="32" height="3" rx="1.5" fill="#fff" opacity=".35"/>
    <circle cx="148" cy="${gy}" r="25" fill="${L.glove}"/><circle cx="148" cy="${gy}" r="25" fill="url(#gl${u})"/>
    <path d="M128,${gy-6} Q148,${gy-16} 168,${gy-6}" fill="none" stroke="#000" stroke-width="1.6" opacity=".3"/>
    <rect x="132" y="${gy+12}" width="32" height="11" rx="3" fill="${L.trim}"/><rect x="132" y="${gy+12}" width="32" height="3" rx="1.5" fill="#fff" opacity=".35"/>
    <path d="M40,${gy-12} C44,${gy-20} 56,${gy-22} 64,${gy-18}" fill="none" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>
    <path d="M136,${gy-18} C144,${gy-22} 156,${gy-20} 160,${gy-12}" fill="none" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>
  </g>
  <rect x="0" y="0" width="200" height="240" fill="url(#spot${u})"/>
  ${crop?'':`<polygon points="0,206 200,198 200,236 0,240" fill="${L.accent}"/>
  <polygon points="0,206 200,198 200,201 0,209" fill="#fff" opacity=".28"/>
  <polygon points="0,238 200,233 200,240 0,240" fill="#000" opacity=".22"/>
  <text x="100" y="222" text-anchor="middle" font-family="'Big Shoulders Display','Impact','Arial Narrow',sans-serif" font-weight="900" font-size="26" letter-spacing="1" fill="${L.ink}">${F.short.toUpperCase()}</text>
  <text x="100" y="234" text-anchor="middle" font-family="'Barlow','Arial',sans-serif" font-weight="700" font-size="8.5" letter-spacing="3" fill="${L.ink}">${nick}</text>`}
</svg>`;
}
