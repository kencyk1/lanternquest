/* ================= command-card battles: the characters are the controls =================
   Your move: read the picture, play one or more character cards. More cards, or a bigger number card, hit harder.
   Its move: the monster shouts a word in Mandarin. Tap that character in time to block; a fast block hits back. */
const usesCards=ctx=>(ctx.kind==='minion'||ctx.kind==='boss');
const NUMV={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10},NUMC='零一二三四五六七八九十';
const CW=c=>LOOK[c],rnd=n=>Math.random()*n|0;
const powOf=n=>n>=8?2:n>=4?1:0;
const CRULE={
 num:['Match the bubbles! Adding cards together hits harder.','湊出一樣多的泡泡！加起來更厲害。'],
 build:['Build this number! Tap the cards in order.','用字卡排出這個，照順序點！'],
 size:['Make the blob change! A big number card hits harder.','讓墨點變身！加數字卡更厲害。'],
 aim:['Where is the blob? A big number card hits harder.','墨點在哪邊？加數字卡更厲害。'],
 act:['Make this happen! A big number card hits harder.','變成這樣！加數字卡更厲害。'],
 dir:['Where does the red arrow point? A big number card hits harder.','紅箭頭指哪邊？加數字卡更厲害。']};
/* Chinese line without a speaker button: battles speak only the Mandarin words themselves */
const cSub=z=>S.sub?`<div class="subrow csub">${subHTML(z)}</div>`:'',FBOX='<div class="fb" id="fb" aria-live="polite"></div>';
const CKIND=['num','build','size','aim','act'];
/* in Chinese-first mode the feedback is the Chinese line alone */
const cFb=(en,zh)=>setFb(S.zhf&&S.sub?'':en,zh);
/* ---------- picture clues ---------- */
const CB=(x,y,w,h)=>MON({t:'blob',c:CH[0].blob},'mean').replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" `);
const PIC=(inner,label)=>`<svg class="cpic" viewBox="0 0 200 130" role="img" aria-label="${label||'Picture clue'}"><rect x="2" y="2" width="196" height="126" rx="16" fill="#eef4dc" stroke="#6b4a30" stroke-width="3"/><path d="M4 104Q100 94 196 104V112Q196 126 182 126H18Q4 126 4 112Z" fill="#cfe0a8"/>${inner}</svg>`;
const ARW='<span class="carw" aria-hidden="true">➜</span>';
const CRATE=(x,y,w,h)=>`<g stroke="#5a3826" stroke-width="3" stroke-linejoin="round"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#c98a4a"/><path d="M${x} ${y+h*.3}H${x+w}M${x} ${y+h*.7}H${x+w}M${x+6} ${y+h-4}L${x+w-6} ${y+4}" fill="none" stroke-width="2.4"/></g>`;
const SZ={大:()=>CB(38,2,124,124),小:()=>CB(78,74,46,46),多:()=>[[12,26],[74,14],[136,28],[40,74],[106,74]].map(p=>CB(p[0],p[1],50,50)).join(''),少:()=>CB(46,56,50,50)+CB(108,62,50,50),
 長:()=>`<path d="M62 92H188" stroke="#5a3826" stroke-width="13" stroke-linecap="round"/><path d="M62 92H188" stroke="#7fbf6a" stroke-width="8" stroke-linecap="round"/>${CB(14,48,74,74)}`,短:()=>`<path d="M72 92H104" stroke="#5a3826" stroke-width="13" stroke-linecap="round"/><path d="M72 92H104" stroke="#7fbf6a" stroke-width="8" stroke-linecap="round"/>${CB(14,48,74,74)}`,
 高:()=>CB(68,0,64,126),矮:()=>CB(68,72,64,52),胖:()=>CB(16,36,168,88),瘦:()=>CB(82,36,36,88)};
const SOPP={大:'小',小:'大',多:'少',少:'多',長:'短',短:'長',高:'矮',矮:'高',胖:'瘦',瘦:'胖'};
const SEXC={大:'高胖多',小:'矮瘦短少',多:'大',少:'小',長:'高大',短:'矮小',高:'大長',矮:'小短',胖:'大多',瘦:'小'};
const SHAPE={大:'scale(1.3)',小:'scale(.6)',高:'scale(.8,1.35)',矮:'scale(1,.6)',胖:'scale(1.4,.95)',瘦:'scale(.6,1)'};
const AIMP={上:[74,0],下:[74,82],左:[8,42],右:[142,42],左上:[8,0],右上:[142,0],左下:[8,82],右下:[142,82]};
const AMOVE={上:'translateY(-46px)',左:'translateX(-46px)',右:'translateX(26px)',左上:'translate(-46px,-40px)',右上:'translate(26px,-40px)',左下:'translateX(-46px)',右下:'translateX(26px)'};
function aimPic(t){if(AIMP[t])return PIC(CRATE(72,44,56,42)+CB(AIMP[t][0],AIMP[t][1],50,46));
 if(t==='裡')return PIC(`<rect x="46" y="22" width="108" height="92" rx="6" fill="#7a4e2c" stroke="#5a3826" stroke-width="4"/><rect x="58" y="34" width="84" height="70" rx="4" fill="#4a2e1c"/>${CB(68,40,64,64)}`);
 if(t==='前')return PIC(CRATE(52,18,96,72)+CB(64,46,76,76));
 if(t==='後')return PIC(CB(64,8,76,76)+CRATE(52,50,96,64));
 return PIC(CRATE(10,62,46,42)+CRATE(144,62,46,42)+CB(68,40,64,68))} /* 中 */
function compass(t){const a={北:0,東:90,南:180,西:270}[t];return PIC(`<circle cx="100" cy="65" r="56" fill="#fff8e6" stroke="#6b4a30" stroke-width="4"/><path d="M100 14v10M100 106v10M49 65h10M141 65h10" stroke="#6b4a30" stroke-width="4"/><path d="M100 26l10 39H90z" fill="#b9a68a" opacity=".55" transform="rotate(${a+180} 100 65)"/><path d="M100 20l13 45H87z" fill="#d92e2e" stroke="#7a1a1a" stroke-width="2.4" transform="rotate(${a} 100 65)"/><circle cx="100" cy="65" r="6" fill="#6b4a30"/><text x="152" y="24" font-size="18" font-weight="800" fill="#6b4a30">N ↑</text>`,'Compass')}
const HOUSE=(x,op,inn)=>`<path d="M${x-8} 48L${x+42} 14L${x+92} 48Z" fill="#c8402e" stroke="#5a3826" stroke-width="3.4" stroke-linejoin="round"/><rect x="${x}" y="46" width="84" height="62" fill="#fff1d6" stroke="#5a3826" stroke-width="3.4"/><rect x="${x+20}" y="54" width="44" height="54" fill="${op?'#4a2e1c':'#a8703c'}" stroke="#5a3826" stroke-width="3"/>${op?`${inn?CB(x+20,62,44,46):''}<path d="M${x+64} 54l20 -7v66l-20 -5z" fill="#a8703c" stroke="#5a3826" stroke-width="3" stroke-linejoin="round"/>`:`<circle cx="${x+56}" cy="84" r="3.6" fill="#ffd34a" stroke="#5a3826" stroke-width="1.6"/>`}`;
const FACEP=()=>HEROFACE().replace('<svg ','<svg x="2" y="40" width="72" height="72" ');
const ACT={
 開:{a:()=>HOUSE(58,0),b:()=>HOUSE(58,1),sol:['開'],x:'關'},關:{a:()=>HOUSE(58,1),b:()=>HOUSE(58,0),sol:['關'],x:'開'},
 出:{a:()=>HOUSE(14,1,1),b:()=>HOUSE(14,1)+CB(124,46,62,62),sol:['出','出來','出去'],x:'入來',no:'去回',two:'來'},
 入:{a:()=>HOUSE(14,1)+CB(124,46,62,62),b:()=>HOUSE(14,1,1),sol:['入'],x:'出',no:'回來去'},
 來:{a:()=>FACEP()+CB(158,70,34,34),b:()=>FACEP()+CB(78,34,82,82),sol:['來'],x:'去',no:'入回出'},
 去:{a:()=>FACEP()+CB(78,34,82,82),b:()=>FACEP()+CB(158,70,34,34),sol:['去'],x:'來',no:'出回入'},
 回:{one:()=>HOUSE(10,1)+CB(142,56,50,50)+'<path d="M160 50Q150 14 118 30Q104 38 92 70" fill="none" stroke="#d92e2e" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 10"/><path d="M80 66l8 20 14-16z" fill="#d92e2e"/>',sol:['回','回去','回來'],x:'關',no:'入去來',two:'去'}};
/* ---------- deal a turn ---------- */
function handOf(need,pool,n){const h=[...new Set(need)],rest=shuf([...new Set(pool)].filter(c=>!h.includes(c)));while(h.length<n&&rest.length)h.push(rest.shift());return shuf(h)}
function dealNum(){const t=3+rnd(8),pairs=[];for(let a=1;a<t/2;a++)pairs.push([a,t-a]);const p=shuf(pairs)[0],need=[NUMC[p[0]],NUMC[p[1]]];if(t<10||Math.random()<.5)need.push(NUMC[t]);
 const dots=Array.from({length:t},(_,i)=>{const r=i/5|0,c=i%5;return `<g transform="translate(${28+c*36} ${t>5?38+r*52:64})"><circle r="16" fill="#58a8dc" stroke="#1f4a7a" stroke-width="3"/><ellipse cx="-5" cy="-6" rx="5" ry="4" fill="#fff" opacity=".85"/></g>`}).join('');
 return{kind:'num',goal:PIC(dots,'Bubbles to count'),hand:handOf(need,[...'一二三四五六七八九十'],6),sols:[need.slice(0,2)],
  check(q){const s=q.reduce((a,c)=>a+NUMV[c],0);return s===t?{ok:1,words:q.length,dmg:Math.min(4,q.length),txt:q.join('＋')+(q.length>1?`＝${NUMC[t]}`:''),say:q.length>1?NUMC[t]:q[0]}:{txt:`That makes ${s}. You need ${t}`,zh:`這是${s}，要${t}才對。`}}}}
function dealBuild(){const d=()=>1+rnd(9),n=1+rnd(9),k=rnd(9);let show,sols,big=1;const D=NUMC[n];
 if(k===0){show=n+'00';sols=[[D,'百']]}else if(k===1){show=n+',000';sols=[[D,'千']]}else if(k===2){show=n+'0,000';sols=[[D,'萬']]}
 else if(k===3){const m=d();show=`${n}0${m}`;sols=[[D,'百','零',NUMC[m]]]}
 else if(k===4){const m=1+rnd(5);show=`<span class="cmed">🏅</span>${m}${['st','nd','rd','th','th'][m-1]}`;sols=[['第',NUMC[m]]]}
 else if(k===5){const m=2+rnd(4);show=`<span class="cmed">${'🥟'.repeat(m)}</span>`;sols=[[m===2?'兩':NUMC[m],'個']]}
 else if(k===6){show='<span class="cmed half">🥮</span><b>½</b>';sols=[['半','個']]}
 else if(k===7){const m=2+rnd(3);show=`<span class="cmed">${'🔔'.repeat(m)}</span><small>響幾次？ How many?</small>`;sols=[[m===2?'兩':NUMC[m],'次']]}
 else{const m=3+rnd(7);show=`${m},${1+rnd(9)}00`;const a=NUMC[m],b=NUMC[+show.split(',')[1][0]];sols=[[a,'千',b,'百']]}
 if(sols[0][0]==='二'&&/[百千萬]/.test(sols[0][1]))sols[0][0]='兩';
 const need=sols[0],dup=need.filter((c,i)=>need.indexOf(c)!==i);if(dup.length)return dealBuild();
 const hand=handOf(need,shuf([...'百千萬個第次半']).slice(0,3).concat([NUMC[d()],NUMC[d()],NUMC[d()]]).filter(c=>!(c==='二'&&need.includes('兩'))),6);
 const key=[need.join('')];if(/^兩[百千萬]/.test(key[0]))key.push('二'+key[0].slice(1)); /* 二百 is fine too */
 return{kind:'build',goal:`<div class="cnum">${show}</div>`,hand,sols,check(q){const s=q.join('');return key.includes(s)?{ok:1,words:q.length,dmg:q.length>2?3:2,txt:s,say:s}:{txt:`You built ${s}`,zh:`你排的是「${s}」。`}}}}
/* clue + optional number card for extra power */
function withPow(o){const hi=NUMC[7+rnd(3)],lo=NUMC[1+rnd(3)];o.hand=shuf([...o.hand,hi,lo]);o.pow=1;
 o.check=q=>{const nums=q.filter(c=>NUMV[c]),ws=q.filter(c=>!NUMV[c]),s=ws.join(''),r=o.loose?ws.slice().reverse().join(''):s,m=o.keys.includes(s)?s:o.keys.includes(r)?r:'';
  if(m&&nums.length<2){const n=nums[0],p=n?powOf(NUMV[n]):0;return{ok:1,words:q.length,dmg:Math.min(4,1+(ws.length>1?1:0)+p),txt:m+(n?` × ${n}`:''),say:m,n}}
  return{bad:s,txt:!ws.length?'A number card needs a word card with it':nums.length>1?'Only one number card at a time':`“${s}” doesn’t fit the picture`,zh:!ws.length?'數字卡要跟別的字一起用。':nums.length>1?'一次只能用一張數字卡。':`「${s}」不對。`}};return o}
function dealSize(){const w=pick(Object.keys(SOPP)),o=SOPP[w];return withPow({kind:'size',goal:PIC(SZ[o]())+ARW+PIC(SZ[w]()),shape:SHAPE[o],after:SHAPE[w],hand:handOf([w,o],Object.keys(SOPP).filter(c=>!SEXC[w].includes(c)),4),keys:[w],sols:[[w]]})}
function dealAim(){const t=pick(['上','下','左','右','裡','前','後','中','左上','右上','左下','右下','左上','右下']),ex={後:'上中',上:'後',前:'中下',裡:'中',中:'裡前',右:'東外',左:'外',下:'前'}[t]||'';
 if(Math.random()<.08)return dealDir('東');
 return withPow({kind:'aim',goal:aimPic(t),shape:AMOVE[t],hand:handOf([...t],[...'上下左右前後裡'].filter(c=>!ex.includes(c)&&!(t.length>1&&'前後裡'.includes(c))),4),keys:[t],loose:1,sols:[[...t]]})}
function dealDir(t){const all=B.ctx.kind==='minion'&&B.ctx.node.st.i===3?['東','左','上','下']:['東','西','南','北'];t=t||pick(all);return withPow({kind:'dir',goal:compass(t),hand:all.slice(),keys:[t],sols:[[t]]})}
function dealAct(){if(Math.random()<.34)return dealDir();const k=pick(Object.keys(ACT)),a=ACT[k],need=[k,...(a.two?[a.two]:[]),a.x[0]];
 return withPow({kind:'act',goal:a.one?PIC(a.one()):PIC(a.a())+ARW+PIC(a.b()),one:!!a.one,hand:handOf(need,[...'開關出入回北南'].filter(c=>!(a.no||'').includes(c)),4),keys:a.sol,sols:[a.two?[k,a.two]:[k]]})}
const DEAL={num:dealNum,build:dealBuild,size:dealSize,aim:dealAim,act:dealAct};
function newCards(){B.phase='card';if(B.ctx.c>0){let D,g=0;do D=nextDeck();while(D.goal===B.lastGoal&&g++<4);B.lastGoal=D.goal;D.sel=[];D.gone=[];D.nohint=!!(B.ink&&B.cfg.ink);B.deck=D;const id=B.id;render();foeShape('');if(D.full)setTimeout(()=>{if(cAlive(id)&&B.deck===D&&!B.lock)say(D.full,'cmn')},600);return}
 let k;if(B.ctx.kind==='boss'){if(!B.kq||!B.kq.length)B.kq=shuf(CKIND.slice());k=B.kq.shift()}else k=CKIND[B.ctx.node.st.i];
 let D,g=0;do D=DEAL[k]();while(D.goal===B.lastGoal&&g++<6);B.lastGoal=D.goal;D.sel=[];D.gone=[];B.deck=D;render();foeShape(D.shape||'')}
function foeShape(t){const s=document.querySelector('#monSp>svg');if(s){s.style.transition='transform .45s cubic-bezier(.3,1.5,.6,1)';s.style.transformOrigin='50% 95%';s.style.transform=t||''}}
/* ---------- drawing ---------- */
const cardHTML=(c,i,D)=>{const w=CW(c),h=S.hint&&!D.nohint;return `<button type="button" class="ccard nopy keepen ${NUMV[c]&&D.pow?'pw':''} ${D.gone.includes(i)?'gone':''}" data-card="${i}" style="--i:${i}" aria-label="Card ${c}, ${esc(w.p)}" ${D.gone.includes(i)?'disabled':''}><i class="ord"></i><span class="zi" lang="zh-Hant">${c}</span>${h?`<span class="r">${py(w.p)}</span>`:''}${D.peeked?`<span class="mean">${w.e?w.e+' ':''}${esc(w.en.split(/[;(]/)[0].trim()||w.en.replace(/[()]/g,''))}</span>`:''}</button>`};
function cardBody(){const D=B.deck;if(B.phase==='dodge')return dodgeBody();const R=D.rule||CRULE[D.kind];
 return `<div class="cturn"><div class="cgoal ${D.goal.includes('carw')?'two':''}">${D.goal}</div><div class="crule"><div class="rtx"><p>${B.ctx.kind==='boss'?R[0].replace('the blob','it'):R[0]}</p>${cSub(R[1])}</div>${FBOX}</div></div>
 <div class="chand n${D.hand.length}">${D.hand.map((c,i)=>cardHTML(c,i,D)).join('')}</div>
 <div class="cplay"><button type="button" class="btn alt" data-act="peek" ${B.peek<1||D.peeked?'disabled':''}><span class="zi" lang="zh-Hant">看意思</span> Peek · ${B.peek}</button><div class="cslots nopy" id="cslots" aria-live="polite"></div><button type="button" class="btn go" id="cgo" data-act="cgo" disabled><span class="zi" lang="zh-Hant">攻擊</span> Attack!</button></div>`}
function cardPaint(){const D=B.deck;document.querySelectorAll('.ccard').forEach(b=>{const i=+b.dataset.card,k=D.sel.indexOf(i);b.classList.toggle('sel',k>=0);b.setAttribute('aria-pressed',k>=0);const o=b.querySelector('.ord');if(o)o.textContent=k>=0?k+1:''});
 const s=$('cslots'),g=$('cgo');if(s)s.innerHTML=D.sel.length?D.sel.map(i=>`<span class="zi" lang="zh-Hant">${D.hand[i]}</span>`).join(D.kind==='ch'?'<i>→</i>':D.kind==='num'||D.pow||D.kind==='pt'||D.kind==='color'?'<i>+</i>':''):'<em></em>';if(g){g.disabled=!D.sel.length;g.classList.toggle('ready',!!D.sel.length)}}
function cardTap(i){if(!B||B.lock||B.phase!=='card')return;const D=B.deck,k=D.sel.indexOf(i);if(k>=0)D.sel.splice(k,1);else{D.sel.push(i);say(D.hand[i],'cmn')}cardPaint()}
function cardPeek(){if(!B||B.lock||B.peek<1||B.deck.peeked)return;const D=B.deck,s=D.sel.slice();B.peek--;D.peeked=true;renderBattle();D.sel=s;cardPaint()}
function cardHint(){const D=B.deck,keep=new Set(D.sols[0]);const bad=shuf(D.hand.map((c,i)=>i).filter(i=>!keep.has(D.hand[i])&&!D.gone.includes(i))).slice(0,2);D.gone.push(...bad);D.sel=D.sel.filter(i=>!bad.includes(i));bad.forEach(i=>{const e=document.querySelector(`[data-card="${i}"]`);if(e){e.classList.add('gone');e.disabled=true}});cardPaint()}
/* cards fly from the hero into the monster */
async function throwCards(q){const a=BFX.center('heroSp'),b=BFX.center('monSp');q.forEach((c,i)=>setTimeout(()=>BFX.fly(`<span class="flyc zi" lang="zh-Hant">${c}</span>`,a,b,420,60+i*24,['#ffd84a','#fffbe6','#ff9a3a'],360),i*130));await sleep(300+q.length*130)}
/* ---------- your move ---------- */
const cAlive=id=>B&&B.id===id&&SC&&SC.kind==='battle';
function missed(cs){cs.forEach(c=>{if(LOOK[c])S.miss[c]=(S.miss[c]||0)+1})}
async function loseHeart(){if(B.guard>0){B.guard--;BFX.block();return'pet'}if(B.phase==='dodge'&&B.shieldAtk>0){B.shieldAtk--;BFX.block();return'ink'}if(B.phase==='dodge'&&Math.random()<B.block){BFX.block();return'tough'}
 B.hearts--;BFX.ouch();BFX.text('−1 ♥','left');BFX.shake(6);return''}
async function cardGo(){if(!B||B.lock||B.phase!=='card'||!B.deck.sel.length)return;B.lock=true;const id=B.id,D=B.deck,f=B.foes[B.fi],q=D.sel.map(i=>D.hand[i]),r=D.check(q),bt=beaterOf(B.foeEl);
 document.querySelectorAll('.ccard,#cgo,[data-act="peek"]').forEach(b=>b.disabled=true);
 if(r.ok){document.querySelectorAll('.ccard.sel').forEach(e=>e.classList.add('ok'));B.combo++;B.correct++;const flash=B.combo>=B.flashAt||!!B.oil;let dmg=r.dmg,en='',zh='';if(B.oil&&B.combo<B.flashAt){en='Lantern Oil! ';zh='燈籠油！'}B.oil=0;
  if(flash)dmg+=B.flashDmg-1;if(B.fs&&!B.fsUsed){dmg+=2;B.fsUsed=1;en+='First Strike! ';zh+='先手！'}if(Math.random()<B.crit){dmg++;en+='Critical! ';zh+='爆擊！'}
  if(Math.random()<B.elB){dmg++;en+=`${ELEM[bt].zh} beats ${ELEM[B.foeEl].zh}! `;zh+=`${ELEM[bt].zh}剋${ELEM[B.foeEl].zh}！`}
  B.xp+=(flash?12:8)+4*r.words;B.dump++;say(r.say,'cmn');await throwCards(q);if(!cAlive(id))return;
  BFX.strike(flash,dmg>=3);if(D.after)setTimeout(()=>{if(cAlive(id))foeShape(D.after)},420);{const a0=B.armor;if(a0>0&&!flash){B.armor=Math.max(0,a0-dmg);BFX.impact(`<div class="dmg">${B.armor?`Armor −${a0-B.armor}`:'Armor broken!'}</div>`)}else hitFoe(dmg,flash,'hero')}if(flash)B.combo=B.combo>=B.flashAt?0:B.combo;
  let extra='';const sn=rk('G2')>=2?4:5;if(rk('G2')&&B.correct%sn===0&&B.hearts<B.maxHearts){B.hearts++;extra=' Dumpling Snack: +1 heart!'}
  const lead=r.words>1?['Combo! ','連擊！']:pick(CHEER).map(x=>x+' ');cFb(`${en}${lead[0]}${r.txt}${extra}`,`${zh}${lead[1].trim()}${r.txt.replace(/ × /,'，')}`);
  if(B.petN&&B.correct%B.petN===0&&f.hp>0){await sleep(900);if(!cAlive(id))return;BFX.petShot();hitFoe(1+(Math.random()<B.petCrit?1:0)+(B.petEl?1:0),false,'pet')}
  if(B.ctx.kind==='boss'&&f.hp>0&&f.hp<=f.max/2&&!B.raged){B.raged=true;toast(`${f.m.n} is angry! Its attacks come faster!`)}
  drawHud();await sleep(1500);if(!cAlive(id))return;if(f.hp<=0)return foeDown();return dodge()}
 /* a wrong play: the monster gets a free hit */
 document.querySelectorAll('.ccard.sel').forEach(e=>e.classList.add('no'));B.combo=0;B.lost++;missed(D.sols[0]);let healed=0;if(B.ctx.kind==='boss'&&B.heal&&B.guard<1&&f.hp<f.max){f.hp++;healed=1}if(D.kind==='size'&&r.bad)foeShape((SHAPE[r.bad]||'scale(1.2)'));
 BFX.hurt();await sleep(260);if(!cAlive(id))return;const g=await loseHeart();drawHud();
 D.hand.forEach((c,i)=>{if(D.sols[0].includes(c)){const e=document.querySelector(`[data-card="${i}"]`);if(e)e.classList.add('show')}});
 const sol=D.sols[0].join(D.kind==='num'||D.kind==='pt'?'＋':D.kind==='ch'?' → ':D.kind==='st'?'、':'');cFb(`${g==='pet'?`Your ${B.pet.def.en} guarded you! `:'Ouch! '}${r.txt}. Try ${sol} next time.${healed?` ${f.m.n} healed 1 energy.`:''}`,`${g==='pet'?'寵物保護了你！':''}${r.zh}可以用「${sol}」。`);say(D.full||D.sols[0].join(/st|ch/.test(D.kind)?'，':''),'cmn');
 await sleep(3400);if(!cAlive(id))return;if(B.hearts<=0&&!(await tryWind()))return ko();if(cAlive(id))newQ()}
/* ---------- its move: listen and block ---------- */
function dodge(){const boss=B.ctx.kind==='boss';if(!B.dq||!B.dq.length)B.dq=shuf(B.words.flatMap(w=>Array(1+Math.min(2,S.miss[w.c]||0)).fill(w)));const w=B.dq.shift(),snd=x=>x.p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'');
 const near=shuf(B.words.filter(x=>x.c!==w.c&&x.p!==w.p)),same=near.filter(x=>boss?NUMV[x.c]&&NUMV[w.c]||!NUMV[x.c]&&!NUMV[w.c]:true),opts=shuf([w,...(same.length>=3?same:near).slice(0,3)]);
 B.phase='dodge';B.dg={w,opts,ans:opts.indexOf(w)};B.lock=false;foeShape('');renderBattle();const m=$('monSp');if(m)m.classList.add('windup');
 const id=B.id,dg=B.dg,lim=S.calm?0:(B.raged?7:10)+Math.floor(sv('spd')/2)+2*rk('S1');setTimeout(()=>{if(cAlive(id)&&B.dg===dg&&!B.lock)say(w.c,'cmn')},450);
 stopTimer();dg.t0=Date.now()+1100;dg.lim=lim;tick=setInterval(()=>{if(!cAlive(id)||B.dg!==dg||B.lock){stopTimer();return}const el=(Date.now()-dg.t0)/1000,bar=$('tbar');
  if(S.hint&&el>(lim?lim*.5:5)){const p=$('dgpy');if(p&&p.hidden)p.hidden=false}
  if(!lim)return;if(bar){bar.style.width=Math.max(0,Math.min(1,1-el/lim))*100+'%';bar.parentNode.classList.toggle('low',lim-el<3)}if(el>=lim){stopTimer();dodgePick(-1)}},100)}
function dodgeBody(){const dg=B.dg,m=B.foes[B.fi].m;return `<div class="cdodge"><button class="play" data-act="dghear" aria-label="Hear it again">${SPK}</button><div class="crule"><div class="rtx"><p><b>${esc(m.n)} attacks!</b> Listen, then tap that word to block.</p>${cSub('小心！聽一聽，點那個字擋住！')}</div><div class="say" id="dgpy" hidden>${py(dg.w.p)}</div>${FBOX}</div></div>
 ${S.calm?'':'<div class="timer"><i id="tbar" style="width:100%"></i></div>'}<div class="chand n4 dg">${dg.opts.map((o,i)=>`<button type="button" class="ccard shieldc nopy keepen" data-block="${i}" style="--i:${i}" aria-label="Block with ${o.c}"><span class="zi" lang="zh-Hant">${o.c}</span></button>`).join('')}</div>`}
async function dodgePick(i){if(!B||B.lock||B.phase!=='dodge')return;B.lock=true;stopTimer();const id=B.id,dg=B.dg,f=B.foes[B.fi],w=dg.w,ok=i===dg.ans,el=(Date.now()-dg.t0)/1000,quick=ok&&el<(S.calm?3:3.5);
 const E=k=>document.querySelector(`[data-block="${k}"]`),m=$('monSp');document.querySelectorAll('[data-block]').forEach(b=>b.disabled=true);if(m)m.classList.remove('windup');if(E(dg.ans))E(dg.ans).classList.add('ok');if(!ok&&E(i))E(i).classList.add('no');
 BFX.foeAttack();await sleep(ok?380:540);if(!cAlive(id))return;const lab=`${w.c} ${w.p} = ${w.en}`;
 if(ok){BFX.block();B.xp+=quick?8:5;if(quick){cFb(`Perfect block! You hit back! ${lab}`,`擋得好！反擊！${w.c}`);await sleep(480);if(!cAlive(id))return;BFX.strike(false);hitFoe(1,false,'hero')}else cFb(`Blocked! ${lab}`,`擋住了！${w.c}`);await sleep(1500)}
 else{B.lost++;missed([w.c]);const g=await loseHeart();cFb(`${i<0?'Too slow! ':''}${g==='pet'?`Your ${B.pet.def.en} guarded you! `:g==='ink'?'Your Ink Shield saved you! ':g==='tough'?'Your Toughness saved you! ':'Splat! '}It was ${lab}`,`${i<0?'太慢了！':''}${g?'沒受傷！':''}答案是「${w.c}」。`);say(w.c,'cmn');drawHud();await sleep(2500)}
 if(!cAlive(id))return;if(f.hp<=0)return foeDown();if(B.hearts<=0&&!(await tryWind()))return ko();if(cAlive(id)){B.turn++;newQ()}}
/* ---------- first time ---------- */
const CARDTUT=[['bao','These battles are different, @! Your characters are your moves. Look at the picture, tap the cards that match, then tap Attack.','@，這裡的打法不一樣！字就是你的招式。看圖、點字卡，再點「攻擊」。'],
 ['bao','One card works, but clever combos hit harder. If you forget a card, tap Peek to see what it means.','一張卡也可以，不過好幾張一起用更厲害。忘記了就點「看意思」。'],
 ['mon','Blub blub! Then it’s MY turn. I’ll shout a word at you!','咕嚕咕嚕！然後就換我了。我會對你大叫一個字！'],
 ['bao','Listen and tap that word to block. Block fast and you’ll hit back!','聽清楚，點那個字就能擋住。擋得快還可以反擊！']];
