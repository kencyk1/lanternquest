/* ================= explorable world =================
   World map (painted parchment) and walkable land scenes with lantern posts,
   villagers, hidden word scrolls, wandering wild pets and the boss gate. */
const NPCN=[['王奶奶','wáng nǎi nai','Grandma Wang'],['李叔叔','lǐ shū shu','Uncle Li'],['小美','xiǎo měi','Little Mei'],['陳老師','chén lǎo shī','Teacher Chen'],['張爺爺','zhāng yé ye','Grandpa Zhang'],
 ['林阿姨','lín ā yí','Auntie Lin'],['小龍','xiǎo lóng','Little Long'],['黃伯伯','huáng bó bo','Uncle Huang'],['小花','xiǎo huā','Little Hua'],['周哥哥','zhōu gē ge','Big Brother Zhou'],
 ['吳姐姐','wú jiě jie','Big Sister Wu'],['小虎','xiǎo hǔ','Little Hu'],['趙奶奶','zhào nǎi nai','Grandma Zhao'],['孫叔叔','sūn shū shu','Uncle Sun'],['小文','xiǎo wén','Little Wen'],
 ['鄭老師','zhèng lǎo shī','Teacher Zheng'],['何爺爺','hé yé ye','Grandpa He'],['小雨','xiǎo yǔ','Little Yu'],['馬阿姨','mǎ ā yí','Auntie Ma'],['小明','xiǎo míng','Little Ming']];
NPCN.forEach(n=>{if(!LOOK[n[0]])LOOK[n[0]]={e:'',ex:'',c:n[0],p:n[1],en:n[2]}});
const WPOS=[[150,585],[375,612],[600,578],[830,560],[870,392],[650,402],[425,425],[195,385],[250,235],[600,180]];
const VTOP=110;
S.world=S.world||{};
const W0=c=>{S.world[c]=S.world[c]||{found:[],talked:{},x:null};return S.world[c]};
const landWords=c=>CH[c].stages.flatMap(s=>s.w);
const landLearned=c=>{const K=learned();return landWords(c).filter(w=>K.has(w.c))};
/* ---------- world map ---------- */
function mapVignette(c,x,y){const T=THEMES[c],r=RNG(c*7+3);let g='';
 const isl=`<path d="M${x-92} ${y+8}C${x-100} ${y-40} ${x-40} ${y-74} ${x+10} ${y-66}C${x+70} ${y-62} ${x+104} ${y-30} ${x+92} ${y+12}C${x+80} ${y+44} ${x-60} ${y+50} ${x-92} ${y+8}Z" fill="${mix(T.grass,'#f4ead0',.35)}"/>`;
 switch(T.k){
  case'bridge':g=`<rect x="${x-70}" y="${y-8}" width="140" height="22" rx="10" fill="url(#watr)"/>`+P.bridge(x-46,y+6,92,'#c4b8a6')+P.tree(x-58,y-6,.32,T.tree,r);break;
  case'village':g=P.house(x-60,y+6,50,34,'#f4ead6','#8a3a2e')+P.house(x+4,y+2,56,40,'#f1dcc0','#4f6f8f')+P.tree(x+66,y+6,.34,T.tree,r);break;
  case'forest':g=P.tree(x-40,y+8,.5,'#5f9f52',r)+P.tree(x+10,y+10,.62,'#4f8f48',r)+P.tree(x+56,y+6,.46,'#6faf5a',r);break;
  case'lake':g=`<ellipse cx="${x}" cy="${y}" rx="70" ry="18" fill="url(#watr)"/>`+P.pavilion(x+44,y-6).replace(/(\d+(\.\d+)?)/g,m=>m)+'';g=`<ellipse cx="${x}" cy="${y}" rx="70" ry="18" fill="url(#watr)"/><g transform="translate(${x+40} ${y-6}) scale(.45) translate(${-(x+40)} ${-(y-6)})">${P.pavilion(x+40,y-6)}</g>`;break;
  case'mountain':g=P.mountain(x-24,y+10,120,96,'#a89ccf',true)+P.mountain(x+34,y+12,100,70,'#9a90c4',true)+P.pine(x+66,y+12,.4,'#4f7f5a');break;
  case'market':g=`<g transform="translate(${x-34} ${y+10}) scale(.55) translate(${-(x-34)} ${-(y+10)})">${P.stall(x-34,y+10,'#e8453c','#fff4df',r)}</g><g transform="translate(${x+30} ${y+8}) scale(.55) translate(${-(x+30)} ${-(y+8)})">${P.stall(x+30,y+8,'#2f7fd8','#fff4df',r)}</g>`;break;
  case'gate':g=`<g transform="translate(${x} ${y+12}) scale(.42) translate(${-x} ${-(y+12)})">${P.gate(x,y+12)}</g>`+P.tree(x-66,y+8,.3,'#f2a7bc',r)+P.tree(x+66,y+8,.3,'#f7c3d0',r);break;
  case'clock':g=`<g transform="translate(${x} ${y+12}) scale(.34) translate(${-x} ${-(y+12)})">${P.tower(x,y+12,'#d9c49a',true)}</g>`+P.house(x+26,y+10,40,28,'#efe3cf','#6a5a3a');break;
  case'town':g=`<g transform="translate(${x-60} ${y+12}) scale(.42) translate(${-(x-60)} ${-(y+12)})">${P.building(x-60,y+12,100,170,'#e6d6c0','書','#c8302a')+P.building(x+50,y+12,110,210,'#cfd6dd','茶','#2f5d50')+P.building(x+170,y+12,100,150,'#e8d0c8','',null)}</g>`;break;
  case'ink':g=`<g transform="translate(${x} ${y+14}) scale(.34) translate(${-x} ${-(y+14)})">${P.inktower(x,y+14)}</g>`+P.crooked(x-56,y+14,.3)+P.crooked(x+56,y+14,.26);break}
 return isl+g}
function renderWorldMap(){const li=lvInfo(),l=li.l,lit=CH.filter(ch=>S.cleared[`c${ch.c}b`]).length,ap=activePet(),M=MODELS[S.look.model];
 let cur=0;for(let c=0;c<10;c++)if(chOpen(c))cur=c;if(S.world.last!=null&&chOpen(S.world.last))cur=S.world.last;
 const road=WPOS.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(''),todo=[points()?`<button class="chipb hot" data-act="skills">${points()} skill point${points()>1?'s':''}</button>`:'',statLeft()?`<button class="chipb hot" data-act="status">${statLeft()} stat point${statLeft()>1?'s':''}</button>`:'',S.eggs?`<a class="chipb hot" href="#pets">${S.eggs} egg${S.eggs>1?'s':''} to hatch</a>`:''].filter(Boolean).join('');
 let lands='';
 for(let c=0;c<10;c++){const[x,y]=WPOS[c],open=chOpen(c),done=!!S.cleared[`c${c}b`],st=CH[c].stages.filter(s=>S.cleared[s.id]).length;
  lands+=`<g class="wland ${open?'':'locked'} ${c===cur?'cur':''}" data-land="${c}" role="button" tabindex="0" aria-label="Land ${c+1}: ${esc(CH[c].name)}${open?'':' (locked)'}">
  <g filter="url(#wc)">${mapVignette(c,x,y)}</g>${open?'':`<g class="fog"><ellipse cx="${x}" cy="${y-8}" rx="104" ry="58" fill="#efe6d4" opacity=".82"/><path d="M${x-8} ${y-14}h16v14h-16z" fill="#8a7a6a"/><path d="M${x-5} ${y-14}v-5a5 5 0 0 1 10 0v5" stroke="#8a7a6a" stroke-width="2.6" fill="none"/></g>`}
  <g class="wlab" transform="translate(${x} ${y+46})"><rect x="-74" y="-17" width="148" height="34" rx="8" fill="#fff7e6" stroke="#6b4a30" stroke-width="2"/><text y="7" text-anchor="middle" class="wlt">${c+1}. ${CH[c].zh}</text></g>
  <g transform="translate(${x+78} ${y-52})"><circle r="17" fill="${done?'url(#lglow)':'none'}"/>${lanternMini(done?'lit':open?'open':'locked')}</g>
  ${open?`<text x="${x}" y="${y+80}" text-anchor="middle" class="wst">${'●'.repeat(st)}${'○'.repeat(5-st)}</text>`:''}</g>`}
 const[hx,hy]=WPOS[cur];
 $('v-map').innerHTML=`<div class="wtop"><div class="herocard"><div class="hcav">${HEROFACE()}</div><div class="hcinfo"><h2>${esc(S.name)}</h2><div class="ttl">${l}級 · <span class="zi" lang="zh-Hant">${M.zh}</span> ${M.en} · <span class="zi">${nmz(title(l))}</span> <small class="tten">${title(l)}</small></div>
  <div class="xpbar" aria-label="${li.into} of ${li.need} XP"><i style="width:${li.into/li.need*100}%"></i></div><div class="hstats"><span>${DUMP} ${S.dump}</span><span><span class="zi">字</span> ${learned().size}/${ALL.length}</span><span>${lanternMini('lit')} ${lit}/10</span></div>
  ${todo?`<div class="row todo">${todo}</div>`:''}</div><button class="btn go big" data-land="${cur}">${S.cleared.c0s0?'Continue':'Start'} <span class="zi" lang="zh-Hant">出發</span> ▶</button></div></div>
 <div class="wmap"><svg viewBox="0 0 1000 700" role="group" aria-label="World map">
  <rect width="1000" height="700" fill="#e9dcc0"/><g filter="url(#wcs)"><path d="M40 660C10 520 60 420 20 300C0 160 120 60 300 70C480 40 700 60 860 110C990 160 990 330 970 470C960 600 880 680 700 690C520 700 200 705 40 660Z" fill="#f3e7c9"/></g>
  <g opacity=".5" stroke="#9cc1c9" stroke-width="2" fill="none">${[...Array(14)].map((_,i)=>`<path d="M${30+i*70} ${30+(i%3)*10}q10 -6 20 0t20 0"/>`).join('')}${[...Array(6)].map((_,i)=>`<path d="M${950+(i%2)*14} ${200+i*80}q10 -6 20 0t20 0"/>`).join('')}</g>
  <path d="${road}" stroke="#a8744f" stroke-width="6" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/>
  ${lands}
  <g transform="translate(${hx-60} ${hy-92})"><g class="whero"><circle cx="22" cy="24" r="30" fill="url(#lglow)"/><circle cx="22" cy="24" r="22" fill="#fff6e2" stroke="#6b4a30" stroke-width="2.5"/>${HEROFACE().replace('<svg ','<svg x="0" y="2" width="44" height="44" ')}</g></g>
  <g transform="translate(905 615)" opacity=".8"><circle r="34" fill="#f8efd8" stroke="#6b4a30" stroke-width="2"/><path d="M0 -30L7 0L0 30L-7 0Z" fill="#c8302a"/><path d="M-30 0L0 -6L30 0L0 6Z" fill="#6b4a30"/><text y="-38" text-anchor="middle" class="wlt" style="font-size:18px">北</text></g>
  ${pinIsle(868,168)}
  <g transform="translate(24 22)"><path d="M0 0h230l-14 22l14 22h-230l14 -22z" fill="#c8302a"/><text x="115" y="31" text-anchor="middle" class="wtitle">燈籠王國</text></g>
 </svg></div>
 <div class="wtip tag">Tap a land to walk in. Light all five lanterns in a land to open the boss gate.</div>`;
 lvChip()}
function pinIsle(x,y){const n=pDone();return `<g class="wland pinisle ${n<8?'fresh':''}" data-pin="island" role="button" tabindex="0" aria-label="Side quest: Pinyin Island, ${n} of 8 bells"><path d="M640 176Q720 214 ${x-92} ${y+22}" stroke="#5f9fb6" stroke-width="5" fill="none" stroke-dasharray="2 13" stroke-linecap="round"/><ellipse cx="${x}" cy="${y+8}" rx="112" ry="56" fill="#9fd0da" opacity=".75"/><g filter="url(#wc)"><ellipse cx="${x}" cy="${y+8}" rx="86" ry="36" fill="#f3dfae"/><ellipse cx="${x}" cy="${y+2}" rx="72" ry="27" fill="#a9cc7a"/>${P.tree(x-52,y+4,.36,'#6faf5a',RNG(4))}${P.tree(x+56,y+4,.3,'#5f9f52',RNG(9))}</g><svg x="${x-36}" y="${y-86}" width="72" height="90" viewBox="0 0 120 150">${BELL(n===8?'lit':'open').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><g class="wlab" transform="translate(${x} ${y+46})"><rect x="-74" y="-17" width="148" height="34" rx="8" fill="#e8f6ee" stroke="#3f7a6a" stroke-width="2.5"/><text y="7" text-anchor="middle" class="wlt">拼音島 ${n}/8</text></g><g transform="translate(${x} ${y-100})"><rect x="-42" y="-13" width="84" height="26" rx="13" fill="#3f7a6a"/><text y="6" text-anchor="middle" class="wlt" style="font-size:16px;fill:#fff">支線任務</text></g></g>`}
function lanternMini(st){const body=st==='lit'?'#ff5a68':st==='open'?'#b3152f':'#8a7a8a',trim=st==='locked'?'#b0a0a8':'#f6b800';
 return `<svg class="lmini" x="-11" y="-14" width="22" height="28" viewBox="0 0 40 48" aria-hidden="true"><rect x="14" y="2" width="12" height="5" rx="1.5" fill="${trim}"/><ellipse cx="20" cy="23.5" rx="15" ry="14" fill="${body}" stroke="${trim}" stroke-width="2.5"/><path d="M20 10v27M13 12q-5 11 0 23M27 12q5 11 0 23" stroke="${trim}" stroke-width="1.6" fill="none"/><rect x="14" y="37" width="12" height="4" rx="1.5" fill="${trim}"/></svg>`}
/* ---------- land scene ---------- */
let LAND=null;
const STEP=430,LX0=430;
function landLayout(c){const ns=nodes(c),W=LX0+ns.length*STEP+240,pois=[],r=RNG(c*991+5);
 ns.forEach((n,k)=>pois.push({t:n.type==='boss'?'boss':n.type==='tone'?'tone':'post',k,x:LX0+k*STEP+(n.type==='boss'?60:0),n}));
 const gaps=ns.length-1,npcAt=[0,Math.min(2,gaps-1),Math.max(1,gaps-2)].slice(0,2);
 npcAt.forEach((g,i)=>pois.push({t:'npc',i,x:LX0+g*STEP+STEP*.52,id:(c*2+i)%NPCN.length}));
 [0,1,2].forEach(i=>{const g=[1,2,3][i]%gaps;pois.push({t:'scroll',i,x:LX0+g*STEP+STEP*(i===1?.78:.28)+r()*30,kind:['bush','rock','pot'][i]})});
 pois.push({t:'sign',x:150});
 return{W,pois}}
function enterLand(c,x){if(!chOpen(c))return;SC={kind:'land',c,x};S.world.last=c;save();render();window.scrollTo(0,0)}
function npcLook(id){const r=RNG(id*17+11),m=Math.floor(r()*MODELS.length);return{model:m,variant:Math.floor(r()*MODELS[m].v.length),skin:Math.floor(r()*4),eye:Math.floor(r()*4),hat:0,lantern:0,race:0,es:null,ms:null,hs:Math.floor(r()*HSTY.length),hcol:Math.floor(r()*12),gear:{},wt:0,hideHead:true}}
function postSVG(state,big){const g=state==='lit';
 return `<svg viewBox="0 0 120 260" class="post ${state}" aria-hidden="true">${g?'<circle cx="60" cy="70" r="58" fill="url(#lglow)" class="pglow"/>':''}
 <g filter="url(#ol2)"><path d="M56 258V48h8v210z" fill="#6b4a30"/><path d="M40 254h40v6H40z" fill="#5a3826"/><path d="M60 48h30v6H60z" fill="#6b4a30"/><path d="M84 54v10" stroke="#5a3826" stroke-width="2"/>
 <g transform="translate(84 64)" class="plan"><rect x="-9" y="0" width="18" height="6" rx="2" fill="${state==='locked'?'#b0a0a8':'#f6b800'}"/><ellipse cx="0" cy="28" rx="22" ry="22" fill="${g?'#ff6a5a':state==='open'?'#c8302a':'#9a8a96'}"/><path d="M0 7v42M-11 10q-8 18 0 36M11 10q8 18 0 36" stroke="${state==='locked'?'#b0a0a8':'#f6b800'}" stroke-width="2" fill="none"/><rect x="-9" y="48" width="18" height="5" rx="2" fill="${state==='locked'?'#b0a0a8':'#f6b800'}"/>${g?'<ellipse cx="-6" cy="20" rx="6" ry="9" fill="#fff3b0" opacity=".7"/>':''}</g></g>
 ${state==='locked'?'<g transform="translate(84 92)"><path d="M-7 -2h14v12h-14z" fill="#6b5a6a"/><path d="M-4 -2v-4a4 4 0 0 1 8 0v4" stroke="#6b5a6a" stroke-width="2.4" fill="none"/></g>':''}</svg>`}
function propSVG(kind,found){if(kind==='bush')return `<svg viewBox="0 0 120 70" aria-hidden="true"><g filter="url(#ol2)">${P.bush(60,68,1.3,'#6f9f52')}</g>${found?'':'<circle cx="92" cy="20" r="5" fill="#fff6c4" class="spark"/>'}</svg>`;
 if(kind==='rock')return `<svg viewBox="0 0 120 70" aria-hidden="true"><g filter="url(#ol2)">${P.rock(60,68,1.5,'#b5ab9a')}</g>${found?'':'<circle cx="86" cy="26" r="5" fill="#fff6c4" class="spark"/>'}</svg>`;
 return `<svg viewBox="0 0 120 90" aria-hidden="true"><g filter="url(#ol2)"><path d="M36 40h48l-6 48H42z" fill="#c9915a"/><path d="M32 34h56v10H32z" fill="#a8744f"/>${P.flowers(60,34,8,['#f7b6c8','#fff4b0','#e8453c'],RNG(3))}</g>${found?'':'<circle cx="88" cy="20" r="5" fill="#fff6c4" class="spark"/>'}</svg>`}
function renderLand(){const c=SC.c,L=landLayout(c),w=W0(c),paint=paintLand(c,L.W),ns=nodes(c),ap=activePet();
 let hx=SC.x!=null?SC.x:w.x!=null?w.x:200;hx=Math.max(120,Math.min(L.W-120,hx));
 /* a wandering wild pet appears sometimes once a stage here is cleared */
 if(SC.wild===undefined){SC.wild=null;if(ns.some(n=>n.type==='learn'&&S.cleared[n.id])&&Math.random()<.4){const sp=WILD.find(x=>x.el===CH[c].el);if(sp)SC.wild={id:sp.id+(Math.random()<.08?'_g':''),x:LX0+STEP*(1.5+Math.floor(Math.random()*Math.max(1,ns.length-3)))}}}
 let acts='';
 L.pois.forEach((p,i)=>{let inner='',lab='',st='';
  if(p.t==='post'||p.t==='tone'){const open=nodeOpen(c,p.k),done=S.cleared[p.n.id]||0;st=done?'lit':open?'open':'locked';
   inner=p.t==='tone'?`<svg viewBox="0 0 160 200" aria-hidden="true"><g filter="url(#ol2)">${P.pavilion(80,196)}<path d="M80 96v20" stroke="#5a3826" stroke-width="3"/><path d="M66 116h28l4 34H62z" fill="#d9a03a"/><ellipse cx="80" cy="150" rx="18" ry="4" fill="#a8741a"/></g></svg>`:postSVG(st);
   lab=`<span class="ptag ${st}"><b class="zi" lang="zh-Hant">${p.t==='tone'?'聲調廟':(STZH[p.n.name]||'')}</b><small>${esc(p.n.name)}</small><i>${done?'★'.repeat(done)+'☆'.repeat(3-done):st==='open'?'NEW':''}</i></span>`}
  else if(p.t==='boss'){const open=nodeOpen(c,p.k),done=S.cleared[p.n.id];st=done?'lit':open?'open':'locked';
   inner=`<div class="bgate"><svg viewBox="0 0 260 240" aria-hidden="true"><g filter="url(#ol2)"><rect x="18" y="40" width="20" height="200" fill="#8a3a2e"/><rect x="222" y="40" width="20" height="200" fill="#8a3a2e"/><path d="M0 44Q130 10 260 44L250 22Q130 -8 10 22Z" fill="#3d2a40"/><rect x="30" y="50" width="200" height="16" fill="#8a3a2e"/></g>
   ${st==='locked'?'<path d="M38 66h184v174H38z" fill="#4a3a5a" opacity=".55"/><g transform="translate(130 150)"><path d="M-14 -4h28v24h-28z" fill="#e8dcc8"/><path d="M-8 -4v-8a8 8 0 0 1 16 0v8" stroke="#e8dcc8" stroke-width="4" fill="none"/></g>':''}</svg><div class="bmon ${done?'happy':''}">${MON(CH[c].boss,done?'happy':'mean')}</div></div>`;
   lab=`<span class="ptag boss ${st}"><b class="zi" lang="zh-Hant">${CH[c].boss.zh}</b><small>Boss · Lv ${REC[c]}</small><i>${done?'★'.repeat(done):st==='open'?'Ready!':`${CH[c].stages.filter(s=>S.cleared[s.id]).length}/${CH[c].stages.length} lanterns`}</i></span>`}
  else if(p.t==='npc'){const n=NPCN[p.id],talked=w.talked[p.id];inner=`<div class="npc">${HERO(npcLook(p.id))}</div>${talked?'':'<span class="bang">!</span>'}`;lab=`<span class="ptag npc"><b class="zi" lang="zh-Hant">${n[0]}</b><small>${n[2]}</small></span>`}
  else if(p.t==='scroll'){const f=w.found.includes(p.i);inner=propSVG(p.kind,f);st=f?'found':''}
  else if(p.t==='sign'){inner=`<svg viewBox="0 0 120 140" aria-hidden="true"><g filter="url(#ol2)">${P.sign(60,138,CH[c].zh.slice(0,4))}</g></svg>`}
  acts+=`<button class="poi poi-${p.t} ${st}" data-poi="${i}" style="--x:${p.x}" aria-label="${esc(poiLabel(c,p))}">${inner}${lab}</button>`});
 if(SC.wild){const d=petDef(SC.wild.id);acts+=`<button class="poi poi-wild" data-poi="wild" style="--x:${SC.wild.x}" aria-label="A wild ${esc(d.en)}! Tap to try to catch it."><div class="wpet">${PET(d)}</div><span class="ptag npc"><b class="zi" lang="zh-Hant">野生${d.c}</b><small>Wild pet!</small></span></button>`}
 const lit=CH[c].stages.filter(s=>S.cleared[s.id]).length;
 $('v-scene').innerHTML=`<div class="land raw" id="land" style="--W:${L.W};background:linear-gradient(${(c==='tone'?TONE_THEME:THEMES[c]).sky[0]},${(c==='tone'?TONE_THEME:THEMES[c]).sky[0]} 40%,#e9dcc0)">
  <div class="lv lfar"><svg viewBox="0 0 ${L.W} 600" preserveAspectRatio="none" aria-hidden="true">${paint.far}</svg></div>
  <div class="lv lmain"><svg viewBox="0 0 ${L.W} 600" preserveAspectRatio="none" aria-hidden="true"><g filter="url(#wc)">${paint.mid}</g><g filter="url(#wc)">${paint.near}</g></svg></div>
  <div class="lv lact" id="lact">${acts}<div class="actor hero" id="lhero"><div class="hin">${HERO()}</div><span class="shadow"></span></div>${ap?`<div class="actor pet" id="lpet"><div class="hin">${PET(ap.def)}</div><span class="shadow"></span></div>`:''}<div class="actor bao" id="lbao"><div class="hin">${BAO()}</div></div></div>
  <div class="lv lfg"><svg viewBox="0 0 ${L.W} 600" preserveAspectRatio="none" aria-hidden="true">${paint.fg}</svg></div>
  <canvas class="lfx" id="lfx" aria-hidden="true"></canvas>
  <div class="lhud"><button class="btn alt hudb" data-act="world" aria-label="World map">◀ <span class="zi" lang="zh-Hant">地圖</span></button>
   <div class="lname"><b class="zi" lang="zh-Hant">${CH[c].zh}</b><small>${c+1}. ${esc(CH[c].name)}</small>${elemBadge(CH[c].el)}</div>
   <div class="lprog"><span title="Lanterns lit">${lanternMini('lit')} ${lit}/${CH[c].stages.length}</span><span title="Word scrolls found">📜 ${w.found.length}/3</span><span>${DUMP} <b id="ldump">${S.dump}</b></span></div>
   <a class="btn alt hudb" href="#bag" aria-label="Bag"><span class="zi" lang="zh-Hant">包</span></a></div>
  <div class="lact-bubble" id="lbub" hidden></div>
  <div class="lwalk"><button class="wbtn" id="wl" aria-label="Walk left">◀</button><button class="wbtn" id="wr" aria-label="Walk right">▶</button></div>
  <div class="ldlg" id="ldlg" hidden></div></div>`;
 startLand(c,L,hx);bakeLand(c,L.W,paint)}
function poiLabel(c,p){if(p.t==='post')return `Lantern: ${p.n.name}`;if(p.t==='tone')return 'Tone Temple';if(p.t==='boss')return `Boss gate: ${CH[c].boss.n}`;if(p.t==='npc')return `Talk to ${NPCN[p.id][2]}`;if(p.t==='scroll')return 'Something is hidden here';return CH[c].name}
function startLand(c,L,hx){stopLand();const el=$('land');if(!el)return;
 LAND={c,L,x:hx,tx:hx,px:hx-90,face:1,el,k:1,cam:0,keys:{},raf:0,last:0,busy:false,near:-1,parts:[],t:0,walkT:0,wild:SC.wild};
 const fit=()=>{const r=el.getBoundingClientRect();LAND.vw=r.width;LAND.vh=r.height;LAND.k=Math.max(Math.min(r.height/(600-VTOP),r.width/560),r.height/800);LAND.vt=600-r.height/LAND.k;el.style.setProperty('--k',LAND.k);el.style.setProperty('--vt',LAND.vt);
  const cv=$('lfx');if(cv){cv.width=r.width;cv.height=r.height}};
 fit();LAND.ro=new ResizeObserver(fit);LAND.ro.observe(el);
 const toX=e=>{const r=el.getBoundingClientRect();return LAND.cam+(e.clientX-r.left)/LAND.k};
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,.ldlg,.lhud'))return;LAND.tx=Math.max(100,Math.min(L.W-100,toX(e)));LAND.goal=null});
 const hold=(id,d)=>{const b=$(id);if(!b)return;const on=e=>{e.preventDefault();LAND.keys[d]=1;LAND.goal=null},off=()=>{LAND.keys[d]=0;LAND.tx=LAND.x};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)};
 hold('wl',-1);hold('wr',1);
 LAND.kd=e=>{if(!LAND||LAND.busy)return;if(e.key==='ArrowLeft'){LAND.keys[-1]=1;LAND.goal=null}if(e.key==='ArrowRight'){LAND.keys[1]=1;LAND.goal=null}if((e.key==='Enter'||e.key===' ')&&LAND.near>=0&&!e.target.closest('button,input')){e.preventDefault();poiAct(LAND.near)}};
 LAND.ku=e=>{if(!LAND)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){LAND.keys[e.key==='ArrowLeft'?-1:1]=0;LAND.tx=LAND.x}};
 addEventListener('keydown',LAND.kd);addEventListener('keyup',LAND.ku);
 LAND.raf=requestAnimationFrame(landTick)}
function stopLand(){if(!LAND)return;cancelAnimationFrame(LAND.raf);if(LAND.ro)LAND.ro.disconnect();removeEventListener('keydown',LAND.kd);removeEventListener('keyup',LAND.ku);
 W0(LAND.c).x=LAND.x;save();LAND=null}
function landTick(t){if(!LAND||!document.body.contains(LAND.el)){if(LAND){cancelAnimationFrame(LAND.raf);LAND=null}return}
 const Ld=LAND,dt=Math.min(.05,(t-(Ld.last||t))/1000);Ld.last=t;Ld.t+=dt;
 const dir=(Ld.keys[1]?1:0)-(Ld.keys[-1]?1:0);if(dir&&!Ld.busy)Ld.tx=Math.max(100,Math.min(Ld.L.W-100,Ld.x+dir*60));
 const dx=Ld.busy?0:Ld.tx-Ld.x,sp=320,moving=Math.abs(dx)>2;
 if(moving){const step=Math.sign(dx)*Math.min(Math.abs(dx),sp*dt);Ld.x+=step;Ld.face=Math.sign(dx);Ld.walkT+=dt;if(Math.random()<dt*6)dust(Ld.x-Ld.face*18,FEET_Y)}
 else if(Ld.goal!=null){const g=Ld.goal;Ld.goal=null;poiAct(g)}
 if(!Ld.npcEls)Ld.npcEls=[...Ld.el.querySelectorAll('.poi-npc')].map(e=>[e,+e.style.getPropertyValue('--x')]);for(const[e,x]of Ld.npcEls)e.classList.toggle('lookl',Ld.x<x-10);
 /* pet and Bao follow */
 const ptx=Ld.x-Ld.face*95;Ld.px+=(ptx-Ld.px)*Math.min(1,dt*3.2);Ld.bx=(Ld.bx==null?Ld.x-160:Ld.bx);Ld.bx+=(Ld.x-Ld.face*175-Ld.bx)*Math.min(1,dt*2.2);
 /* camera */
 const vis=Ld.vw/Ld.k;Ld.cam=Math.max(0,Math.min(Ld.L.W-vis,Ld.x-vis*.42));
 const k=Ld.k,q=s=>`translate3d(${(-Ld.cam*s*k).toFixed(1)}px,0,0)`;
 Ld.el.querySelector('.lfar').style.transform=q(.35);Ld.el.querySelector('.lmain').style.transform=q(1);Ld.el.querySelector('.lact').style.transform=q(1);Ld.el.querySelector('.lfg').style.transform=q(1.25);
 const H=$('lhero');if(H){H.style.transform=`translate3d(${(Ld.x*k).toFixed(1)}px,0,0)`;H.firstElementChild.style.transform=`scaleX(${Ld.face})`;H.classList.toggle('walk',moving)}
 const Pe=$('lpet');if(Pe){const pm=Math.abs(ptx-Ld.px)>4;Pe.style.transform=`translate3d(${(Ld.px*k).toFixed(1)}px,0,0)`;Pe.classList.toggle('walk',pm);Pe.firstElementChild.style.transform=`translateY(${(pm?Math.abs(Math.sin(Ld.t*13))*-7:0).toFixed(1)}px) scaleX(${Ld.face})`}
 const Bo=$('lbao');if(Bo){Bo.style.transform=`translate3d(${(Ld.bx*k).toFixed(1)}px,0,0)`;Bo.firstElementChild.style.transform=`translateY(${(Math.sin(Ld.t*2.4)*-8-60).toFixed(1)}px)`}
 if(Ld.wild){const w=document.querySelector('.poi-wild');if(w){const wx=Ld.wild.x+Math.sin(Ld.t*.8)*60;w.style.setProperty('--x',wx.toFixed(0));w.firstElementChild.style.transform=`translateY(${(Math.abs(Math.sin(Ld.t*5))*-14).toFixed(1)}px) scaleX(${Math.cos(Ld.t*.8)>0?1:-1})`;Ld.wild.cx=wx}}
 /* nearest point of interest */
 let best=-1,bd=95;Ld.L.pois.forEach((p,i)=>{if(p.t==='sign')return;const d=Math.abs(p.x-Ld.x);if(d<bd){bd=d;best=i}});
 if(Ld.wild&&Ld.wild.cx!=null&&Math.abs(Ld.wild.cx-Ld.x)<bd)best='wild';
 if(best!==Ld.near){Ld.near=best;bubble(best)}
 const bb=$('lbub');if(bb&&!bb.hidden&&best!==-1){const px=best==='wild'?Ld.wild.cx:Ld.L.pois[best].x;bb.style.transform=`translate3d(${((px-Ld.cam)*k).toFixed(1)}px,0,0)`}
 ambient(dt);
 Ld.raf=requestAnimationFrame(landTick)}
function bubble(i){const b=$('lbub');if(!b||!LAND)return;if(i===-1||LAND.busy){b.hidden=true;return}
 const c=LAND.c;let txt;
 if(i==='wild'){txt=`<b class="zi" lang="zh-Hant">抓牠</b> Catch it!`}
 else{const p=LAND.L.pois[i];
  if(p.t==='post'||p.t==='tone'){const open=nodeOpen(c,p.k),done=S.cleared[p.n.id];txt=!open?`<b class="zi" lang="zh-Hant">還沒開</b> Light the lantern before it first`:done?`<b class="zi" lang="zh-Hant">再玩</b> Play again`:`<b class="zi" lang="zh-Hant">點燈</b> Light the lantern!`}
  else if(p.t==='boss'){txt=nodeOpen(c,p.k)?`<b class="zi" lang="zh-Hant">挑戰</b> Face ${esc(CH[c].boss.n)}!`:`<b class="zi" lang="zh-Hant">鎖住了</b> Light every lantern first`}
  else if(p.t==='npc')txt=`<b class="zi" lang="zh-Hant">說話</b> Talk`;
  else if(p.t==='scroll')txt=W0(c).found.includes(p.i)?`<b class="zi" lang="zh-Hant">看看</b> Look again`:`<b class="zi" lang="zh-Hant">找找看</b> Search`}
 b.innerHTML=`<button class="bubbtn" data-poi="${i}">${txt}</button>`;b.hidden=false}
function walkTo(i){if(!LAND||LAND.busy)return;const x=i==='wild'?(LAND.wild.cx||LAND.wild.x):LAND.L.pois[i].x,side=LAND.x<x?-1:1,tx=x+side*75;
 if(Math.abs(LAND.x-x)<100){poiAct(i);return}LAND.tx=Math.max(100,Math.min(LAND.L.W-100,tx));LAND.goal=i}
function poiAct(i){if(!LAND||LAND.busy)return;const c=LAND.c;
 if(i==='wild'){const id=LAND.wild.id,words=landLearned(c);stopLand();startBattle({kind:'capture',c,wild:id,node:{id:'wild',name:'Wild pet'},words:words.length>=4?words:landWords(c).slice(0,10),fromLand:1});return}
 const p=LAND.L.pois[i];
 if(p.t==='post'||p.t==='tone'||p.t==='boss'){if(!nodeOpen(c,p.k)){const el=document.querySelector(`[data-poi="${i}"]`);if(el){el.classList.remove('nope');void el.offsetWidth;el.classList.add('nope')}toast(p.t==='boss'?'Light every lantern in this land to open the gate!':'Light the lantern before this one first!');return}
  W0(c).x=LAND.x;stopLand();S.mapCh=c;play(c,p.k);return}
 if(p.t==='npc'){npcTalk(p);return}
 if(p.t==='scroll'){findScroll(p)}}
/* ---------- villagers ---------- */
function npcTalk(p){const c=LAND.c,n=NPCN[p.id],w=W0(c),known=landLearned(c),pool=known.length?known:landWords(c).slice(0,10),word=pick(pool),first=!w.talked[p.id];
 const lines=[];lines.push([`你好！我是${n[0]}。`,`Hi! I'm ${n[2]}.`]);
 if(first&&p.i===0)lines.push(['聽說這裡藏著三個字卷，你可以找找看！','I heard three word scrolls are hidden around here. Look for sparkles!']);
 else if(first)lines.push(['燈籠旁邊有墨點，要小心喔！','Watch out! Ink Blobs hide near the dark lanterns.']);
 const quiz=known.length>=3&&word.e;
 LAND.busy=true;bubble(-1);
 const dlg=$('ldlg'),port=`<div class="dport">${HERO(npcLook(p.id))}</div>`;let li=0;
 const show=()=>{const[z,e]=lines[li];dlg.innerHTML=`<div class="dbox">${port}<div class="dtext"><div class="who"><span class="zi" lang="zh-Hant">${n[0]}</span> <small>${n[2]}</small></div><div class="dz">${subHTML(z)}</div><p class="den">${esc(e)}</p></div>
  <div class="dnav"><button class="spk sm" data-sayw="${esc(z)}" aria-label="Hear it">${SPK}</button><button class="btn go" id="dnext">${li<lines.length-1||quiz||word?'Next':'Bye!'} ▶</button></div></div>`;dlg.hidden=false;sayText(z,'cmn');
  $('dnext').onclick=()=>{li++;if(li<lines.length)show();else if(quiz)askQuiz();else teach()}};
 const teach=()=>{dlg.innerHTML=`<div class="dbox">${port}<div class="dtext"><div class="who"><span class="zi" lang="zh-Hant">${n[0]}</span></div><div class="dz">${subHTML(`我最喜歡「${word.c}」。`)}</div><p class="den">My favorite word is “${esc(word.en)}”.</p>
  <button class="wordcard" data-sayw="${word.c}"><span class="zi" lang="zh-Hant">${word.c}</span><small>${py(word.p)}</small>${word.e?`<i>${word.e}</i>`:''}</button></div><div class="dnav"><button class="btn go" id="dnext">Bye! <span class="zi">再見</span></button></div></div>`;sayText(word.c,'cmn');
  $('dnext').onclick=()=>done(0)};
 const askQuiz=()=>{const others=shuf(ALL.filter(x=>x.e&&x.e!==word.e&&x.c!==word.c)).slice(0,2),opts=shuf([word,...others]);
  dlg.innerHTML=`<div class="dbox">${port}<div class="dtext"><div class="who"><span class="zi" lang="zh-Hant">${n[0]}</span></div><div class="dz">${subHTML(`「${word.c}」是哪一個？`)}</div><p class="den">Which picture is “${word.c}”?</p>
  <div class="qopts">${opts.map((o,i)=>`<button class="qopt" data-q="${i}" aria-label="${esc(o.en)}">${o.e}</button>`).join('')}</div></div><div class="dnav"><button class="spk sm" data-sayw="${word.c}" data-l="cmn" aria-label="Hear it">${SPK}</button></div></div>`;sayText(word.c,'cmn');
  dlg.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{const ok=opts[+b.dataset.q]===word;b.classList.add(ok?'ok':'no');
   if(ok){const gift=first?5:1;S.dump+=gift;save();sparkleAt(b);setTimeout(()=>{dlg.innerHTML=`<div class="dbox">${port}<div class="dtext"><div class="dz">${subHTML(first?'答對了！送你五個餃子。':'答對了！')}</div><p class="den">${first?'Right! Here are 5 dumplings.':'Right! Here is a dumpling.'}</p></div><div class="dnav"><button class="btn go" id="dnext">Thanks! <span class="zi">謝謝</span></button></div></div>`;sayText(first?'答對了！送你五個餃子。':'答對了！','cmn');$('dnext').onclick=()=>done(gift)},600)}
   else{sayText(opts[+b.dataset.q].c,'cmn')}})};
 const done=g=>{w.talked[p.id]=1;save();dlg.hidden=true;LAND.busy=false;LAND.near=-2;const bg=document.querySelector(`[data-poi="${LAND.L.pois.indexOf(p)}"] .bang`);if(bg)bg.remove();const ld=$('ldump');if(ld)ld.textContent=S.dump;lvChip()};
 show()}
/* ---------- hidden word scrolls ---------- */
function findScroll(p){const c=LAND.c,w=W0(c),first=!w.found.includes(p.i),pool=landWords(c),word=pool[(p.i*7+c*3)%pool.length],el=document.querySelector(`[data-poi="${LAND.L.pois.indexOf(p)}"]`);
 if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
 LAND.busy=true;bubble(-1);
 setTimeout(()=>{if(!LAND)return;if(first){w.found.push(p.i);S.dump+=3;if(w.found.length===3)S.dump+=10;save();if(el)el.classList.add('found');const sp=el&&el.querySelector('.spark');if(sp)sp.remove()}
  const dlg=$('ldlg');dlg.innerHTML=`<div class="dbox scrollbox"><div class="scroll"><div class="sroll"></div><div class="spaper"><small>${first?'You found a word scroll! 字卷':'Word scroll 字卷'}</small><button class="wordcard big" data-sayw="${word.c}"><span class="zi" lang="zh-Hant">${word.c}</span><small>${py(word.p)}</small>${word.e?`<i>${word.e}</i>`:''}</button><p class="den">${esc(word.en)}</p>
   ${first?`<p class="gift">+3 ${DUMP}${w.found.length===3?` · All 3 scrolls found! +10 ${DUMP}`:''}</p>`:''}</div><div class="sroll"></div></div><div class="dnav"><button class="btn go" id="dnext">Got it!</button></div></div>`;dlg.hidden=false;sayText(word.c,'cmn');
  $('dnext').onclick=()=>{dlg.hidden=true;LAND.busy=false;LAND.near=-2;const ld=$('ldump');if(ld)ld.textContent=S.dump;const pr=document.querySelector('.lprog span:nth-child(2)');if(pr)pr.textContent=`📜 ${w.found.length}/3`;lvChip()}},420)}
function sparkleAt(el){const r=el.getBoundingClientRect();for(let i=0;i<10;i++){const s=document.createElement('i');s.className='spk8';s.style.left=r.left+r.width/2+'px';s.style.top=r.top+r.height/2+'px';s.style.setProperty('--dx',(Math.random()*120-60)+'px');s.style.setProperty('--dy',(Math.random()*-100-20)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),900)}}
/* ---------- ambient particles ---------- */
const AMB={forest:['#fff6a8',.6,'fly'],gate:['#f7b6c8',.5,'petal'],market:['#ffd0a0',.3,'petal'],lake:['#ffffff',.35,'bubble'],mountain:['#ffffff',.6,'snow'],ink:['#c9a3ff',.6,'mote'],village:['#c9e08a',.25,'leaf'],bridge:['#ffffff',.2,'bubble'],clock:['#f6d65a',.25,'mote'],town:['#ffffff',.15,'leaf'],temple:['#ffe08a',.35,'fly']};
function dust(x,y){if(!LAND)return;for(let i=0;i<2;i++)LAND.parts.push({x,y:y-2,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,life:.5,max:.5,r:4+Math.random()*4,col:'rgba(160,130,90,.45)',kind:'dust',world:1})}
function ambient(dt){const Ld=LAND,cv=$('lfx');if(!cv)return;const ctx=cv.getContext('2d'),T=THEMES[Ld.c],a=AMB[T.k]||AMB.village,k=Ld.k;
 if(Math.random()<a[1]*dt*8&&Ld.parts.length<60){const kind=a[2];Ld.parts.push({x:Math.random()*Ld.vw,y:kind==='snow'||kind==='petal'||kind==='leaf'?-10:Math.random()*Ld.vh*.8,vx:kind==='petal'||kind==='leaf'?20+Math.random()*30:(Math.random()-.5)*20,vy:kind==='snow'?30+Math.random()*20:kind==='petal'||kind==='leaf'?40+Math.random()*30:kind==='bubble'?-20:(Math.random()-.5)*16,life:6,max:6,r:kind==='fly'?2.5:kind==='mote'?3:4+Math.random()*3,col:a[0],kind,ph:Math.random()*6})}
 ctx.clearRect(0,0,cv.width,cv.height);
 Ld.parts=Ld.parts.filter(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.kind==='dust')p.vy+=40*dt;if(p.kind==='fly'||p.kind==='mote'){p.vx+=Math.sin(Ld.t*2+p.ph)*10*dt;p.vy+=Math.cos(Ld.t*1.7+p.ph)*10*dt}
  const sx=p.world?(p.x-Ld.cam)*k:p.x,sy=p.world?(p.y-Ld.vt)*k:p.y,al=Math.max(0,Math.min(1,p.life/p.max*2))*(p.kind==='fly'?(.5+.5*Math.sin(Ld.t*6+p.ph)):1);
  ctx.globalAlpha=al;ctx.fillStyle=p.col;ctx.beginPath();
  if(p.kind==='petal'||p.kind==='leaf'){ctx.ellipse(sx,sy,p.r,p.r*.55,Ld.t*2+p.ph,0,7)}else ctx.arc(sx,sy,p.r*(p.world?k:1),0,7);
  ctx.fill();if(p.kind==='fly'||p.kind==='mote'){ctx.globalAlpha=al*.3;ctx.beginPath();ctx.arc(sx,sy,p.r*3,0,7);ctx.fill()}
  return p.life>0&&sy<cv.height+20});ctx.globalAlpha=1}
