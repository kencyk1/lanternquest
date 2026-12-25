/* ================= storybook painting engine =================
   Everything is drawn in code: watercolor filters, paper grain, and
   procedurally painted landscapes for the 10 lands and the world map. */
const PAINT_DEFS=`
<filter id="ol" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="1" seed="3" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="w"/>
 <feMorphology in="w" operator="dilate" radius=".95" result="d"/><feFlood flood-color="#3d2618"/><feComposite in2="d" operator="in" result="o"/>
 <feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="8" result="t"/><feColorMatrix in="t" type="saturate" values="0" result="tg"/>
 <feComponentTransfer in="tg" result="tg2"><feFuncR type="linear" slope=".38" intercept=".74"/><feFuncG type="linear" slope=".38" intercept=".74"/><feFuncB type="linear" slope=".38" intercept=".74"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer>
 <feBlend in="w" in2="tg2" mode="multiply" result="p"/><feComposite in="p" in2="w" operator="in" result="pc"/>
 <feMorphology in="w" operator="erode" radius="1.1" result="er"/><feComposite in="w" in2="er" operator="out" result="edge"/>
 <feColorMatrix in="edge" type="matrix" values=".55 0 0 0 0 0 .5 0 0 0 0 0 .5 0 0 0 0 0 .45 0" result="ed"/>
 <feMerge><feMergeNode in="o"/><feMergeNode in="pc"/><feMergeNode in="ed"/></feMerge></filter>
<filter id="ol2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="5" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="1" xChannelSelector="R" yChannelSelector="G" result="w"/>
 <feMorphology in="w" operator="dilate" radius=".7" result="d"/><feFlood flood-color="#4a2e1e"/><feComposite in2="d" operator="in" result="o"/>
 <feMerge><feMergeNode in="o"/><feMergeNode in="w"/></feMerge></filter>
<filter id="wc" x="-4%" y="-6%" width="108%" height="112%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="2" result="n"/>
 <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="5" result="t"/><feColorMatrix in="t" type="saturate" values="0" result="tg"/>
 <feComponentTransfer in="tg" result="tg2"><feFuncR type="linear" slope=".5" intercept=".66"/><feFuncG type="linear" slope=".5" intercept=".66"/><feFuncB type="linear" slope=".5" intercept=".66"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer>
 <feBlend in="d" in2="tg2" mode="multiply" result="p"/><feComposite in="p" in2="d" operator="in" result="pc"/>
 <feMorphology in="d" operator="erode" radius="1.8" result="er"/><feComposite in="d" in2="er" operator="out" result="edge"/>
 <feColorMatrix in="edge" type="matrix" values=".6 0 0 0 0 0 .55 0 0 0 0 0 .55 0 0 0 0 0 .5 0" result="ed"/>
 <feMerge><feMergeNode in="pc"/><feMergeNode in="ed"/></feMerge></filter>
<filter id="wcs" x="-4%" y="-6%" width="108%" height="112%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b"/>
 <feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="9" result="n"/>
 <feDisplacementMap in="b" in2="n" scale="14" xChannelSelector="R" yChannelSelector="G" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" result="t"/><feColorMatrix in="t" type="saturate" values="0" result="tg"/>
 <feComponentTransfer in="tg" result="tg2"><feFuncR type="linear" slope=".4" intercept=".74"/><feFuncG type="linear" slope=".4" intercept=".74"/><feFuncB type="linear" slope=".4" intercept=".74"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer>
 <feBlend in="d" in2="tg2" mode="multiply" result="p"/><feComposite in="p" in2="d" operator="in"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<radialGradient id="lglow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".4" stop-color="#ffc94a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
<radialGradient id="vign" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#3d2618" stop-opacity="0"/><stop offset="1" stop-color="#3d2618" stop-opacity=".28"/></radialGradient>
<linearGradient id="watr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ea"/><stop offset="1" stop-color="#6fb2c6"/></linearGradient>
`;
/* --- tiny seeded random --- */
function RNG(seed){let a=seed>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const F1=n=>Math.round(n*10)/10;
/* rolling hills: y = base - sum of sines, closed to bottom */
function hillPath(W,base,amp,seed,H,step){const r=RNG(seed),k=[r()*6,r()*6,r()*6],f=[.0021+r()*.002,.0055+r()*.004,.013+r()*.01];step=step||20;
 let d=`M-20 ${H}L-20 ${F1(base)}`;for(let x=-20;x<=W+20;x+=step){const y=base-amp*(.55*Math.sin(x*f[0]+k[0])+.3*Math.sin(x*f[1]+k[1])+.15*Math.sin(x*f[2]+k[2]));d+=`L${x} ${F1(y)}`}
 return d+`L${W+20} ${H}Z`}
const hillY=(x,base,amp,seed)=>{const r=RNG(seed),k=[r()*6,r()*6,r()*6],f=[.0021+r()*.002,.0055+r()*.004,.013+r()*.01];return base-amp*(.55*Math.sin(x*f[0]+k[0])+.3*Math.sin(x*f[1]+k[1])+.15*Math.sin(x*f[2]+k[2]))};
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
/* --- painted props --- */
const P={
 cloud:(x,y,s,c)=>`<g opacity=".85" fill="${c||'#fffdf6'}"><ellipse cx="${x}" cy="${y}" rx="${60*s}" ry="${20*s}"/><circle cx="${x-25*s}" cy="${y-8*s}" r="${22*s}"/><circle cx="${x+8*s}" cy="${y-16*s}" r="${28*s}"/><circle cx="${x+36*s}" cy="${y-4*s}" r="${18*s}"/></g>`,
 tree:(x,y,s,c,r)=>{const d=mix(c,'#1e3a1e',.35),l=mix(c,'#fffbe6',.3);let o=`<path d="M${x-5*s} ${y}q${3*s} ${-40*s} ${-2*s} ${-70*s}h${14*s}q${-4*s} ${30*s} ${-1*s} ${70*s}z" fill="#7a5638"/>`;
  const pts=[[0,-95,42],[-30,-78,30],[30,-80,32],[-12,-118,30],[18,-112,28]];pts.forEach(([dx,dy,rr],i)=>{o+=`<circle cx="${F1(x+dx*s)}" cy="${F1(y+dy*s)}" r="${F1(rr*s*(.9+r()*.25))}" fill="${i<3?d:c}" opacity=".92"/>`});
  o+=`<circle cx="${F1(x-10*s)}" cy="${F1(y-112*s)}" r="${14*s}" fill="${l}" opacity=".7"/>`;return o},
 pine:(x,y,s,c)=>{const d=mix(c,'#10261a',.4);return `<path d="M${x-3*s} ${y}h${6*s}v${-18*s}h${-6*s}z" fill="#6b4a30"/><path d="M${x} ${y-120*s}L${x+26*s} ${y-60*s}H${x+12*s}L${x+34*s} ${y-18*s}H${x-34*s}L${x-12*s} ${y-60*s}H${x-26*s}Z" fill="${c}"/><path d="M${x} ${y-120*s}L${x+26*s} ${y-60*s}H${x+12*s}L${x+34*s} ${y-18*s}H${x}Z" fill="${d}" opacity=".55"/>`},
 bush:(x,y,s,c)=>`<g fill="${c}"><circle cx="${x-18*s}" cy="${y-12*s}" r="${16*s}"/><circle cx="${x+2*s}" cy="${y-20*s}" r="${20*s}"/><circle cx="${x+22*s}" cy="${y-12*s}" r="${15*s}"/><rect x="${x-34*s}" y="${y-14*s}" width="${70*s}" height="${14*s}" rx="${7*s}"/></g><circle cx="${x-4*s}" cy="${y-28*s}" r="${7*s}" fill="#fffbe6" opacity=".35"/>`,
 rock:(x,y,s,c)=>`<path d="M${x-30*s} ${y}q${-4*s} ${-22*s} ${14*s} ${-30*s}q${22*s} ${-8*s} ${38*s} ${10*s}q${10*s} ${12*s} ${6*s} ${20*s}z" fill="${c||'#a9a196'}"/><path d="M${x-12*s} ${y-26*s}q${14*s} ${-4*s} ${22*s} ${4*s}" stroke="#fffbe6" stroke-width="${3*s}" fill="none" opacity=".5"/>`,
 flowers:(x,y,n,cols,r)=>{let o='';for(let i=0;i<n;i++){const fx=x+(r()-.5)*90,fy=y-r()*14,c=cols[i%cols.length];o+=`<path d="M${F1(fx)} ${F1(fy)}v12" stroke="#5f8a4a" stroke-width="1.6"/><circle cx="${F1(fx)}" cy="${F1(fy)}" r="${F1(3+r()*2.5)}" fill="${c}"/>`}return o},
 grass:(x,y,s,c)=>`<path d="M${x} ${y}q${-3*s} ${-14*s} ${-9*s} ${-20*s}M${x} ${y}q${1*s} ${-16*s} ${2*s} ${-24*s}M${x} ${y}q${4*s} ${-12*s} ${11*s} ${-17*s}" stroke="${c}" stroke-width="${2.4*s}" fill="none" stroke-linecap="round"/>`,
 house:(x,y,w,h,wall,roof)=>{const rd=mix(roof,'#1a1010',.3);return `<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${wall}"/><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="url(#cl)"/>
  <path d="M${x-18} ${y-h+4}Q${x-6} ${y-h-2} ${x+6} ${y-h-26}H${x+w-6}Q${x+w+6} ${y-h-2} ${x+w+18} ${y-h+4}Q${x+w/2} ${y-h-8} ${x-18} ${y-h+4}Z" fill="${roof}"/><path d="M${x+6} ${y-h-26}H${x+w-6}l4 -5H${x+2}z" fill="${rd}"/>
  <rect x="${x+w/2-11}" y="${y-34}" width="22" height="34" rx="11" fill="#5a3826"/><rect x="${x+10}" y="${y-h+16}" width="${Math.min(22,w/4)}" height="20" fill="#fff2cf" stroke="#7a4a2e" stroke-width="2"/><path d="M${x+10} ${y-h+26}h${Math.min(22,w/4)}M${x+10+Math.min(11,w/8)} ${y-h+16}v20" stroke="#7a4a2e" stroke-width="1.5"/>
  <rect x="${x+w-10-Math.min(22,w/4)}" y="${y-h+16}" width="${Math.min(22,w/4)}" height="20" fill="#fff2cf" stroke="#7a4a2e" stroke-width="2"/><path d="M${x+w-10-Math.min(22,w/4)} ${y-h+26}h${Math.min(22,w/4)}" stroke="#7a4a2e" stroke-width="1.5"/>`},
 lanterns:(x0,x1,y,sag,r)=>{let o=`<path d="M${x0} ${y}Q${(x0+x1)/2} ${y+sag} ${x1} ${y}" stroke="#5a3826" stroke-width="1.6" fill="none"/>`;const n=Math.max(2,Math.round((x1-x0)/46));
  for(let i=1;i<n;i++){const t=i/n,lx=x0+(x1-x0)*t,ly=y+sag*4*t*(1-t)*.5*2*.5+sag*(4*t*(1-t))*.5;o+=`<circle cx="${F1(lx)}" cy="${F1(ly+12)}" r="14" fill="url(#lglow)"/><ellipse cx="${F1(lx)}" cy="${F1(ly+12)}" rx="8" ry="9" fill="${['#e8453c','#f3a03a','#e8453c','#d8365a'][i%4]}"/><path d="M${F1(lx)} ${F1(ly+21)}v6" stroke="#f3b23a" stroke-width="2"/>`}return o},
 bridge:(x,y,w,c)=>{const d=mix(c,'#3a2a20',.35),h=w*.34;return `<path d="M${x} ${y}Q${x+w/2} ${y-h*2} ${x+w} ${y}V${y+12}H${x+w*.82}Q${x+w/2} ${y-h*1.3} ${x+w*.18} ${y+12}H${x}Z" fill="${c}"/><path d="M${x} ${y}Q${x+w/2} ${y-h*2} ${x+w} ${y}" stroke="${d}" stroke-width="4" fill="none"/>
  <path d="M${x+6} ${y-14}Q${x+w/2} ${y-h*2-14} ${x+w-6} ${y-14}" stroke="${d}" stroke-width="3" fill="none"/>${[.12,.3,.5,.7,.88].map(t=>{const px=x+w*t,py=y-h*2*2*t*(1-t);return `<path d="M${F1(px)} ${F1(py)}v-14" stroke="${d}" stroke-width="3"/>`}).join('')}`},
 water:(x0,x1,y0,y1,c1,c2,r)=>{let o=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="${c1}"/><rect x="${x0}" y="${(y0+y1)/2}" width="${x1-x0}" height="${(y1-y0)/2}" fill="${c2}" opacity=".5"/>`;
  for(let i=0;i<(x1-x0)/60;i++){const wx=x0+r()*(x1-x0),wy=y0+8+r()*(y1-y0-16);o+=`<path d="M${F1(wx)} ${F1(wy)}q10 -5 20 0t20 0" stroke="#fffdf6" stroke-width="2" fill="none" opacity=".55"/>`}return o},
 boat:(x,y,c)=>`<path d="M${x-40} ${y-14}Q${x} ${y+8} ${x+40} ${y-14}L${x+30} ${y-2}Q${x} ${y+10} ${x-30} ${y-2}Z" fill="${c}"/><path d="M${x} ${y-14}V${y-60}" stroke="#5a3826" stroke-width="3"/><path d="M${x+2} ${y-58}Q${x+30} ${y-40} ${x+2} ${y-18}Z" fill="#fff4df"/>`,
 stall:(x,y,c1,c2,r)=>{let st='';for(let i=0;i<5;i++)st+=`<path d="M${x-50+i*20} ${y-92}h20l-2 22h-16z" fill="${i%2?c1:c2}"/>`;return `<rect x="${x-46}" y="${y-70}" width="92" height="70" fill="#c9915a"/><rect x="${x-46}" y="${y-40}" width="92" height="40" fill="#a8744f"/><path d="M${x-44} ${y-92}V${y}M${x+44} ${y-92}V${y}" stroke="#6b4a30" stroke-width="4"/>${st}
  ${[0,1,2,3,4].map(i=>`<circle cx="${x-34+i*17}" cy="${y-46}" r="7" fill="${['#e8453c','#f3a03a','#7fb04a','#f6d65a','#d8365a'][(i+Math.floor(r()*5))%5]}"/>`).join('')}`},
 gate:(x,y)=>`<rect x="${x-90}" y="${y-170}" width="14" height="170" fill="#c8302a"/><rect x="${x+76}" y="${y-170}" width="14" height="170" fill="#c8302a"/><rect x="${x-34}" y="${y-140}" width="10" height="140" fill="#c8302a"/><rect x="${x+24}" y="${y-140}" width="10" height="140" fill="#c8302a"/>
  <path d="M${x-120} ${y-168}Q${x} ${y-186} ${x+120} ${y-168}L${x+110} ${y-186}Q${x} ${y-206} ${x-110} ${y-186}Z" fill="#2f5d50"/><rect x="${x-96}" y="${y-160}" width="192" height="16" fill="#c8302a"/><rect x="${x-30}" y="${y-150}" width="60" height="26" fill="#f6c640"/><path d="M${x-100} ${y-120}H${x+100}" stroke="#c8302a" stroke-width="8"/>`,
 tower:(x,y,c,face)=>`<rect x="${x-40}" y="${y-260}" width="80" height="260" fill="${c}"/><rect x="${x-40}" y="${y-260}" width="80" height="260" fill="url(#cl)"/><path d="M${x-52} ${y-258}L${x} ${y-320}L${x+52} ${y-258}Z" fill="#7a3a2e"/>
  ${face?`<circle cx="${x}" cy="${y-205}" r="28" fill="#fffbe6" stroke="#6b4a30" stroke-width="4"/><path d="M${x} ${y-205}V${y-224}M${x} ${y-205}L${x+13} ${y-198}" stroke="#3d2618" stroke-width="3" stroke-linecap="round"/>`:''}
  <rect x="${x-12}" y="${y-44}" width="24" height="44" rx="12" fill="#5a3826"/><rect x="${x-26}" y="${y-140}" width="16" height="24" fill="#fff2cf"/><rect x="${x+10}" y="${y-140}" width="16" height="24" fill="#fff2cf"/>`,
 building:(x,y,w,h,c,sign,sc)=>{let win='';for(let yy=y-h+18;yy<y-40;yy+=30)for(let xx=x+10;xx<x+w-18;xx+=24)win+=`<rect x="${xx}" y="${yy}" width="14" height="18" fill="#fff2cf" opacity=".9"/>`;
  return `<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="url(#cl)"/>${win}<rect x="${x-6}" y="${y-h-8}" width="${w+12}" height="10" fill="${mix(c,'#1a1010',.35)}"/>
  ${sign?`<rect x="${x+w/2-16}" y="${y-h+10}" width="32" height="${sign.length*24+8}" fill="${sc||'#c8302a'}" stroke="#f6c640" stroke-width="2"/>${[...sign].map((ch,i)=>`<text x="${x+w/2}" y="${y-h+34+i*24}" text-anchor="middle" font-size="20" fill="#fff4d6" style="font-family:var(--zi)">${ch}</text>`).join('')}`:''}<rect x="${x+w/2-12}" y="${y-36}" width="24" height="36" fill="#5a3826"/>`},
 pavilion:(x,y)=>`<rect x="${x-50}" y="${y-70}" width="8" height="70" fill="#b8342c"/><rect x="${x+42}" y="${y-70}" width="8" height="70" fill="#b8342c"/><path d="M${x-80} ${y-66}Q${x-60} ${y-70} ${x-40} ${y-104}H${x+40}Q${x+60} ${y-70} ${x+80} ${y-66}Q${x} ${y-80} ${x-80} ${y-66}Z" fill="#2f5d50"/><path d="M${x-30} ${y-104}L${x} ${y-128}L${x+30} ${y-104}Z" fill="#2f5d50"/><circle cx="${x}" cy="${y-130}" r="5" fill="#f6c640"/><rect x="${x-56}" y="${y-8}" width="112" height="8" fill="#a89a88"/>`,
 lily:(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="6" fill="#6fae5a"/><path d="M${x} ${y}l10 -4" stroke="#4f8a40" stroke-width="2"/><circle cx="${x-4}" cy="${y-4}" r="4" fill="#f7b6c8"/>`,
 mushroom:(x,y,s,c)=>`<rect x="${x-4*s}" y="${y-14*s}" width="${8*s}" height="${14*s}" rx="${3*s}" fill="#f6ecd8"/><path d="M${x-14*s} ${y-12*s}Q${x} ${y-34*s} ${x+14*s} ${y-12*s}Z" fill="${c}"/><circle cx="${x-4*s}" cy="${y-20*s}" r="${2.4*s}" fill="#fff"/><circle cx="${x+6*s}" cy="${y-17*s}" r="${1.8*s}" fill="#fff"/>`,
 crooked:(x,y,s)=>`<path d="M${x} ${y}q${-10*s} ${-40*s} ${6*s} ${-70*s}q${14*s} ${-24*s} ${-8*s} ${-50*s}M${x+4*s} ${y-74*s}q${24*s} ${-10*s} ${30*s} ${-34*s}M${x-2*s} ${y-100*s}q${-22*s} ${-6*s} ${-30*s} ${-26*s}" stroke="#3a2a40" stroke-width="${7*s}" fill="none" stroke-linecap="round"/>`,
 inktower:(x,y)=>`<path d="M${x-60} ${y}L${x-40} ${y-300}H${x+40}L${x+60} ${y}Z" fill="#3b2a52"/><path d="M${x-60} ${y}L${x-40} ${y-300}H${x}V${y}Z" fill="#2a1d3d" opacity=".6"/><path d="M${x-56} ${y-300}L${x} ${y-370}L${x+56} ${y-300}Z" fill="#241833"/>
  <circle cx="${x}" cy="${y-250}" r="14" fill="#c9a3ff" opacity=".8"/><rect x="${x-14}" y="${y-160}" width="28" height="36" rx="14" fill="#c9a3ff" opacity=".6"/><path d="M${x-40} ${y-300}q-10 30 -2 60M${x+40} ${y-300}q12 40 2 90" stroke="#120a1c" stroke-width="6" fill="none" opacity=".7"/>`,
 mountain:(x,y,w,h,c,snow)=>`<path d="M${x-w/2} ${y}L${x-w*.1} ${y-h}Q${x} ${y-h-10} ${x+w*.08} ${y-h+4}L${x+w/2} ${y}Z" fill="${c}"/><path d="M${x-w*.1} ${y-h}Q${x} ${y-h-10} ${x+w*.08} ${y-h+4}L${x+w/2} ${y}H${x}Z" fill="${mix(c,'#10101a',.25)}" opacity=".5"/>${snow?`<path d="M${x-w*.1} ${y-h}Q${x} ${y-h-10} ${x+w*.08} ${y-h+4}L${x+w*.16} ${y-h*.78}L${x+w*.04} ${y-h*.84}L${x-w*.04} ${y-h*.76}L${x-w*.16} ${y-h*.8}Z" fill="#fffdf6"/>`:''}`,
 sign:(x,y,txt)=>`<path d="M${x} ${y}V${y-60}" stroke="#6b4a30" stroke-width="6"/><rect x="${x-40}" y="${y-86}" width="80" height="34" rx="6" fill="#d9b27a" stroke="#6b4a30" stroke-width="3"/><text x="${x}" y="${y-62}" text-anchor="middle" font-size="20" fill="#3d2618" style="font-family:var(--zi)">${txt}</text>`
};
/* --- land themes --- */
const THEMES=[
 {k:'bridge',sky:['#bfe6ee','#fbf3dc'],far:['#9cc6cf','#b7d8cc'],ground:'#d8c79a',path:'#eadcb4',grass:'#8fbf6a',tree:'#7fb46a'},
 {k:'village',sky:['#ffd9c2','#fff4df'],far:['#d9b49c','#c8c79a'],ground:'#cfc08a',path:'#e8d3a8',grass:'#9cc46a',tree:'#8cbf5a'},
 {k:'forest',sky:['#d4efc6','#f7f6e0'],far:['#8fbf86','#6fa872'],ground:'#a8b87a',path:'#d9c99a',grass:'#5f9a4a',tree:'#5f9f52'},
 {k:'lake',sky:['#c8e0fb','#f4f7ef'],far:['#9fb8d8','#a9c9b6'],ground:'#c4c98f',path:'#e4dbb4',grass:'#86b866',tree:'#78ae64'},
 {k:'mountain',sky:['#ddd4f7','#fbf2e6'],far:['#a89ccf','#8fa8b0'],ground:'#b9b08a',path:'#dccfa8',grass:'#8aa860',tree:'#5f8f62'},
 {k:'market',sky:['#ffd3e2','#fff3e0'],far:['#e2aec4','#d9c0a0'],ground:'#d6b98e',path:'#ecd6b0',grass:'#a6c46a',tree:'#8cbf62'},
 {k:'gate',sky:['#ffcfc0','#fff1de'],far:['#e2a99a','#c9b69a'],ground:'#ccb48a',path:'#e6d2ac',grass:'#9fbf66',tree:'#f2a7bc'},
 {k:'clock',sky:['#ece2c0','#fbf6e6'],far:['#c8b88a','#b8b096'],ground:'#c2b07e',path:'#e0d0a6',grass:'#9fae62',tree:'#9aae5a'},
 {k:'town',sky:['#d3dae8','#f6f3ea'],far:['#a6b0c6','#b8b8b0'],ground:'#b8ae96',path:'#ddd3bc',grass:'#90aa6a',tree:'#7fa866'},
 {k:'ink',sky:['#b7a0cc','#ead9ec'],far:['#8a74a8','#6e5a86'],ground:'#8c7a92',path:'#b9a8b8',grass:'#6a7a5a',tree:'#4f5f4a'}];
const TONE_THEME={k:'temple',sky:['#ffe0a6','#fff6e0'],far:['#e2b884','#cdb78e'],ground:'#d4bc86',path:'#eedcae',grass:'#a8be66',tree:'#c9a04a'};
const GROUND_Y=470,FEET_Y=528;
/* one set piece for a theme at (x,y) and scale s */
function piece(k,x,y,s,T,r,big){const X=F1(x),Y=F1(y);
 const tc=mix(T.tree,big?'#2f5f3a':'#d8e8c8',big?.15:.25);
 switch(k){
  case'bridge':return r()<.55?P.tree(X,Y,s,tc,r):P.house(F1(x-45*s),Y,90*s,62*s,'#f4ead6','#4f7f8f');
  case'village':return r()<.6?P.house(F1(x-55*s),Y,(100+r()*30)*s,(66+r()*18)*s,['#f4ead6','#f1dcc0','#efe3cf'][Math.floor(r()*3)],['#8a3a2e','#4f6f8f','#6a5a3a'][Math.floor(r()*3)]):P.tree(X,Y,s,tc,r);
  case'forest':return P.tree(X,Y,s*(1+r()*.35),mix(tc,big?'#2f5f3a':'#a8d07a',r()*.4),r)+(r()<.5?P.tree(F1(x+70*s),Y,s*.85,mix(tc,'#a8d07a',.3),r):'');
  case'lake':return r()<.35?P.pavilion(X,Y):P.tree(X,Y,s,tc,r);
  case'mountain':return big?P.pine(X,Y,s*1.1,'#4f7f5a')+P.pine(F1(x+60*s),Y,s*.8,'#5f8f62'):P.mountain(X,Y,280+r()*120,170+r()*70,mix(T.far[0],'#6a6090',.3),r()<.7);
  case'market':return P.stall(X,Y,['#e8453c','#2f7fd8','#7fb04a','#f3a03a'][Math.floor(r()*4)],'#fff4df',r);
  case'gate':return P.tree(X,Y,s,['#f2a7bc','#f7c3d0','#e88fa8'][Math.floor(r()*3)],r);
  case'clock':return r()<.6?P.house(F1(x-45*s),Y,90*s,80*s,'#efe3cf','#6a5a3a'):P.tree(X,Y,s,tc,r);
  case'town':return P.building(F1(x),Y,(110+r()*40)*s,(140+r()*90)*s,['#e6d6c0','#d8c4b0','#cfd6dd','#e8d0c8'][Math.floor(r()*4)],['書店','麵店','藥房','茶館','花店','郵局','銀行','超市'][Math.floor(r()*8)],['#c8302a','#2f5d50','#3d4f8a'][Math.floor(r()*3)]);
  case'ink':return P.crooked(X,Y,s*(1+r()*.4));
  default:return r()<.5?P.pavilion(X,Y):P.tree(X,Y,s,tc,r)}}
/* paint a land: returns {far,mid,near,fg} SVG strings for a scene W wide, 600 tall */
function paintLand(c,W){const T=c==='tone'?TONE_THEME:THEMES[c],seed=(c==='tone'?77:c*131+7),r=RNG(seed),H=600,k=T.k;
 let far=`<rect x="-40" y="0" width="${W+80}" height="${H}" fill="url(#sky${c})"/>`;
 far+=`<circle cx="${F1(W*.14+60)}" cy="92" r="42" fill="${c===9?'#f3e6ff':'#fff6d6'}" opacity=".95"/><circle cx="${F1(W*.14+60)}" cy="92" r="96" fill="${c===9?'#e9d6ff':'#fff2c4'}" opacity=".35"/>`;
 for(let i=0;i<Math.ceil(W/380);i++)far+=P.cloud(F1(120+i*380+r()*150),F1(60+r()*90),.6+r()*.7);
 for(let i=0;i<4;i++){const bx=r()*W,by=60+r()*120;far+=`<path d="M${F1(bx)} ${F1(by)}q6 -6 12 0q6 -6 12 0" stroke="#5a4a5a" stroke-width="2" fill="none" opacity=".5"/>`}
 if(k==='mountain'||k==='forest')far+=`<g filter="url(#wcs)">${[...Array(Math.ceil(W/500))].map((_,i)=>P.mountain(F1(200+i*500+r()*200),330,420+r()*160,230+r()*80,mix(T.far[0],'#ffffff',.2),true)).join('')}</g>`;
 far+=`<g filter="url(#wcs)"><path d="${hillPath(W,300,44,seed+1,H)}" fill="${T.far[0]}" opacity=".75"/><path d="${hillPath(W,350,30,seed+2,H)}" fill="${T.far[1]}" opacity=".85"/></g>`;
 let mid='',near='',fg='';
 /* distant row */
 for(let x=40+r()*90;x<W;x+=(k==='town'?150:k==='mountain'?420:k==='temple'?420:190)*(.7+r()*.6))mid+=piece(k,x,392+r()*8,.75,T,r,false);
 if(k==='village'||k==='market')mid+=P.lanterns(F1(W*.3),F1(W*.3+380),300,46,r)+P.lanterns(F1(W*.7),F1(W*.7+320),292,40,r);
 /* water features */
 if(k==='bridge')mid+=P.water(-40,W+40,398,446,'url(#watr)','#5f9fb6',r)+[...Array(Math.ceil(W/700))].map((_,i)=>P.bridge(F1(260+i*700+r()*120),436,240,'#c4b8a6')).join('')+P.boat(F1(W*.42),438,'#a8744f')+P.boat(F1(W*.86),440,'#c9915a');
 if(k==='lake')mid+=`<path d="M-40 402Q${W*.5} 384 ${W+40} 404V452H-40Z" fill="url(#watr)"/>`+[...Array(Math.ceil(W/120))].map((_,i)=>P.lily(F1(i*120+r()*60),F1(414+r()*26))).join('');
 if(k==='ink')mid+=`<ellipse cx="${F1(W*.35)}" cy="430" rx="140" ry="16" fill="#2e2240" opacity=".75"/><ellipse cx="${F1(W*.72)}" cy="432" rx="90" ry="12" fill="#2e2240" opacity=".7"/>`;
 /* landmark */
 const cx=F1(W*.5);
 if(k==='gate'||k==='temple')mid+=P.gate(cx,440);
 if(k==='clock')mid+=P.tower(cx,440,'#d9c49a',true)+P.tower(F1(W*.12),436,'#cdb890',false);
 if(k==='ink')mid+=P.inktower(F1(W-220),440);
 /* grass bank and the walking path */
 near+=`<path d="${hillPath(W,452,7,seed+3,H,30)}" fill="${T.grass}"/><path d="${hillPath(W,470,4,seed+5,H,40)}" fill="${mix(T.grass,T.ground,.45)}"/>`;
 /* big near props standing on the bank, behind the path */
 for(let x=120+r()*200;x<W;x+=(k==='town'?380:330)*(.8+r()*.6)){if(k==='bridge'||k==='temple'||k==='lake'||k==='market'||k==='village'||k==='town'||k==='clock'){near+=k==='village'&&r()<.5?P.house(F1(x-70),476,140+r()*30,92+r()*16,['#f4ead6','#f1dcc0'][Math.floor(r()*2)],['#8a3a2e','#4f6f8f'][Math.floor(r()*2)]):P.tree(F1(x),474,1.25,mix(T.tree,'#2f5f3a',.15),r)}else near+=piece(k,x,474,1.35,T,r,true)}
 near+=`<path d="M-20 ${490}C${W*.25} 484 ${W*.5} 500 ${W+20} 488V${H}H-20Z" fill="${T.ground}"/>`;
 near+=`<path d="M-20 500C${W*.25} 492 ${W*.5} 512 ${W+20} 498V566C${W*.6} 574 ${W*.3} 560 -20 570Z" fill="${T.path}"/>`;
 for(let x=20;x<W;x+=24+r()*30)near+=`<path d="M${F1(x)} ${F1(508+r()*52)}h${F1(6+r()*14)}" stroke="${mix(T.path,'#6b4a30',.28)}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`;
 for(let x=10;x<W;x+=36+r()*50)near+=P.grass(F1(x),F1(486+r()*8),.8+r()*.6,mix(T.grass,'#2f4a20',.25));
 for(let x=80;x<W;x+=170+r()*190){near+=r()<.55?P.flowers(F1(x),490,7,k==='ink'?['#9a7ab8','#6a5a86','#c9a3ff']:['#f7b6c8','#fff4b0','#ffffff','#f3a03a','#e8453c'],r):P.rock(F1(x),494,.55+r()*.35,k==='ink'?'#6e5f78':'#b0a796')}
 if(k==='forest')for(let x=60;x<W;x+=140+r()*150)near+=P.mushroom(F1(x),494,1.3,['#e8453c','#f3a03a'][Math.floor(r()*2)]);
 /* foreground grass clumps and flowers (front parallax layer) */
 for(let x=-20;x<W+60;x+=110+r()*170){const s=.9+r()*.8,g=mix(T.grass,'#2f4a20',.3);let cl='';
  for(let b=0;b<6;b++){const bx=x+b*7*s,h=(26+r()*30)*s,lean=(r()-.5)*22*s;cl+=`<path d="M${F1(bx)} ${H}q${F1(lean*.4)} ${F1(-h*.6)} ${F1(lean)} ${F1(-h)}q${F1(-lean*.2)} ${F1(h*.55)} ${F1(6*s)} ${F1(h)}z" fill="${b%2?g:mix(g,'#c8e0a0',.25)}"/>`}
  if(r()<.4)cl+=`<circle cx="${F1(x+20*s)}" cy="${F1(H-44*s)}" r="${F1(5*s)}" fill="${k==='ink'?'#c9a3ff':['#fff4b0','#f7b6c8','#ffffff'][Math.floor(r()*3)]}"/>`;
  fg+=cl}
 return{far,mid,near,fg,T}}
/* sky gradients (one per land) */
const SKYDEFS=()=>[...THEMES.map((T,i)=>[i,T]),['tone',TONE_THEME]].map(([i,T])=>`<linearGradient id="sky${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.sky[0]}"/><stop offset=".75" stop-color="${T.sky[1]}"/></linearGradient>`).join('');
/* painted backdrop for a battle or story stage (a 1000-wide slice) */
const BACKDROP_CACHE={};
/* The watercolor filters are slow to redraw, so every scene is painted once into a bitmap and reused. */
function bake(inner,x,y,w,h,scale){return new Promise((ok,no)=>{const W=Math.round(w*scale),H=Math.round(h*scale),defs=[...document.querySelectorAll('svg defs')].map(d=>d.innerHTML).join(''),
  src=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"><defs>${defs}</defs>${inner}</svg>`;
  const doc=new DOMParser().parseFromString(src,'text/html').querySelector('svg'),xml=new XMLSerializer().serializeToString(doc),im=new Image();
  im.onload=()=>{try{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);const t=document.createElement('canvas');t.width=t.height=12;const g=t.getContext('2d');g.drawImage(c,0,0,12,12);if(!g.getImageData(0,0,12,12).data.some((v,i)=>i%4===3&&v>8))throw new Error('blank');ok(c)}catch(e){no(e)}};im.onerror=()=>no(new Error('bake'));
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml)})}
const BAKED={};
function backdropInner(c){const L=paintLand(c,1000);return `${L.far}<g filter="url(#wc)">${L.mid}</g><g filter="url(#wc)">${L.near}</g><rect x="0" y="150" width="1000" height="420" fill="url(#vign)"/>`}
function backdrop(c){c=c==null?0:c;if(BAKED[c])return `<img class="backdrop" src="${BAKED[c]}" alt="">`;
 const inner=BACKDROP_CACHE[c]||(BACKDROP_CACHE[c]=backdropInner(c));
 if(!BAKED['_'+c]){BAKED['_'+c]=1;setTimeout(()=>bake(inner,0,150,1000,420,2).then(k=>{BAKED[c]=k.toDataURL('image/jpeg',.9);document.querySelectorAll(`svg.backdrop[data-bd="${c}"]`).forEach(e=>{const im=new Image();im.className='backdrop';im.alt='';im.src=BAKED[c];const go=()=>{if(e.isConnected)e.replaceWith(im)};im.decode?im.decode().then(go,go):(im.onload=go)})}).catch(()=>{}),60)}
 return `<svg class="backdrop raw" data-bd="${c}" viewBox="0 150 1000 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`}
/* swap a land's live layers for painted bitmaps */
const LANDBAKE={};
function bakeLand(c,W,p){const el=$('land');if(!el)return;const parts={lfar:p.far,lmain:`<g filter="url(#wc)">${p.mid}</g><g filter="url(#wc)">${p.near}</g>`,lfg:p.fg};
 const put=(k,cv)=>{const e=el.isConnected&&el.querySelector('.'+k);if(e){e.innerHTML='';cv.className='lbake';e.appendChild(cv)}};
 const have=LANDBAKE[c]||(Object.keys(LANDBAKE).forEach(k=>delete LANDBAKE[k]),LANDBAKE[c]={});
 (async()=>{for(const k of ['lmain','lfar','lfg']){try{if(!have[k]){const s=Math.min((LAND&&LAND.k||1.4)*Math.min(devicePixelRatio||1,2),Math.sqrt((k==='lmain'?9e6:4.5e6)/(W*600)),8000/W);have[k]=await bake(parts[k],0,0,W,600,s)}put(k,have[k])}catch(e){}}})()}
