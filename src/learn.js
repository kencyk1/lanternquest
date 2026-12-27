/* ================= learning: stroke order, tracing, practice games ================= */
S.traced=S.traced||{};
let HW=null;
function hwMake(el,ch,size){if(!el||typeof HanziWriter==='undefined'||!STROKES[ch])return null;el.innerHTML='';
 try{return HanziWriter.create(el,ch,{width:size,height:size,padding:size*.06,showOutline:true,showCharacter:true,strokeColor:'#3d2618',outlineColor:'#e6d8bf',drawingColor:'#c8302a',highlightColor:'#f3a03a',radicalColor:null,
  drawingWidth:Math.max(14,size*.07),strokeAnimationSpeed:1.1,delayBetweenStrokes:160,charDataLoader:(c,done)=>done(STROKES[c])})}catch(e){return null}}
function hwWatch(){if(!HW)return;HW.cancelQuiz&&HW.cancelQuiz();HW.showCharacter();HW.animateCharacter();setHwMode('watch')}
function hwTrace(ch,onDone){if(!HW)return;HW.hideCharacter();setHwMode('trace');let miss=0;
 HW.quiz({showHintAfterMisses:2,leniency:1.35,highlightOnComplete:true,onMistake:()=>{miss++},
  onComplete:()=>{S.traced[ch]=(S.traced[ch]||0)+1;save();setHwMode('done');const b=document.querySelector('.hwbox');if(b)sparkleAt(b);
   say(miss<2?'寫得好！':'很好！','cmn');toast(miss<2?'Beautiful writing! 寫得好！':'You wrote it! 很好！');if(onDone)onDone()}})}
function setHwMode(m){const b=document.querySelector('.hwbox');if(b)b.dataset.mode=m;const t=$('hwtip');if(t)t.innerHTML=m==='trace'?'<b class="zi">寫寫看</b> Trace each stroke with your finger, in order.':m==='done'?'<b class="zi">寫得好！</b> Great! Watch again or trace it once more.':'<b class="zi">看筆順</b> Watch the stroke order.'}
const hwTools=w=>`<div class="hwtools"><button class="tool" data-act="hwwatch"><span class="zi" lang="zh-Hant">看</span>Watch</button><button class="tool go" data-act="hwtrace"><span class="zi" lang="zh-Hant">寫</span>Trace</button><button class="tool" data-sayw="${w.c}" aria-label="Hear it">${SPK}<span>Hear</span></button></div>`;
function hwMount(w,size){HW=hwMake($('hw'),w.c,size);if(HW){setTimeout(()=>{if(HW)hwWatch()},450)}else{const b=$('hw');if(b)b.innerHTML=tiles(w.c)}}
/* ---------- lesson (one character at a time) ---------- */
function renderLesson(){const ctx=SC.ctx,ws=ctx.words,w=ws[SC.i],last=SC.i===ws.length-1,c=ctx.c,sp=w.ex?w.ex.indexOf(' '):-1;
 const beads=ws.map((x,i)=>`<span class="bead ${i===SC.i?'cur':''} ${S.traced[x.c]?'lit':''}" title="${x.c}">${lanternMini(S.traced[x.c]||i<SC.i?'lit':i===SC.i?'open':'locked')}</span>`).join('');
 $('v-scene').innerHTML=`<div class="lesson">${arena({...sceneOf(ctx),foe:blobOf(c),minion:1,foeName:'Ink Blobs',el:CH[c].el})}
 <div class="paper lpanel"><div class="lhead"><div class="who">包包的字卷 · <span class="zi" lang="zh-Hant">${STZH[ctx.node.name]||''}</span> ${esc(ctx.node.name)}</div><div class="beads" aria-label="Character ${SC.i+1} of ${ws.length}">${beads}</div></div>
 <div class="lcard"><div class="lwrite"><div class="hwbox" id="hw" data-mode="watch"></div><div class="hwtip tag" id="hwtip"></div>${hwTools(w)}</div>
  <div class="linfo">${w.e?`<div class="pic" aria-hidden="true">${w.e}</div>`:''}<div class="en">${esc(w.en)}</div>${romRow(w,'cmn')}${S.mode!=='cmn'?romRow(w,'yue'):''}
   ${sp>0?`<div class="note"><span class="tag">Example 例子</span><button class="wchip" data-sayw="${esc(w.ex.slice(0,sp))}"><span class="zi" lang="zh-Hant">${esc(w.ex.slice(0,sp))}</span></button> <span class="exm">${esc(w.ex.slice(sp+1))}</span></div>`:''}</div></div>
 <div class="navr"><button class="btn alt" data-act="map">◀ <span class="zi" lang="zh-Hant">地圖</span></button>${SC.i?'<button class="btn alt" data-act="tback">Back</button>':''}<button class="btn go" data-act="${last?'practicegame':'tnext'}">${last?'Ready! Practice game ▶':'Got it! Next ▶'}</button></div></div></div>`;
 {const L=innerWidth>innerHeight;hwMount(w,Math.round(L?Math.max(170,Math.min(innerHeight-270,innerWidth*.32,440)):Math.max(150,Math.min(innerWidth*.42,innerHeight*.3,400))))}}
/* ---------- practice games ---------- */
function startGame(ctx,kind){kind=kind||(Math.random()<.5?'match':'catch');SC={kind:'game',ctx,g:kind,score:0};render()}
function renderGame(){const ctx=SC.ctx;$('v-scene').innerHTML=`<div class="gamewrap paper">${SC.g==='match'?matchHTML(ctx):catchHTML(ctx)}</div>`;if(SC.g==='match')matchStart();else catchStart()}
function gameDone(msgZh,msgEn){const ctx=SC.ctx;S.dump+=3;save();lvChip();say(msgZh,'cmn');
 const box=document.querySelector('.gamewrap');if(box){const d=document.createElement('div');d.className='gdone';d.innerHTML=`<div class="paper"><div class="bigst">★ ★ ★</div><h2>${msgEn}</h2>${subLine(msgZh)}<p class="lead">+3 ${DUMP} for practicing</p><div class="navr" style="justify-content:center"><button class="btn alt" data-act="practicegame2">Play again</button><button class="btn go" data-act="fight">Chase the Ink Blobs! ▶</button></div></div>`;box.appendChild(d);sparkleAt(d.firstChild)}}
/* memory match: character cards pair with picture or pinyin cards */
function matchHTML(ctx){const ws=shuf(ctx.words.filter(w=>w.e).concat(ctx.words.filter(w=>!w.e))).slice(0,6),cards=shuf(ws.flatMap((w,i)=>[{i,t:'c',w},{i,t:w.e?'e':'p',w}]));SC.cards=cards;SC.open=[];SC.got=0;
 return `<div class="ghead"><h2><span class="zi" lang="zh-Hant">配對</span> Memory Match</h2><p class="lead">Flip two cards. Match each character with its picture or its pinyin.</p><button class="btn alt skip" data-act="fight">Skip to battle ▶</button></div>
 <div class="mgrid">${cards.map((k,j)=>`<button class="mcard" data-mc="${j}" aria-label="Card ${j+1}"><span class="mback">${lanternMini('open')}</span><span class="mface">${k.t==='c'?`<span class="zi" lang="zh-Hant">${k.w.c}</span>`:k.t==='e'?`<span class="me">${k.w.e}</span>`:`<span class="mp">${py(k.w.p)}</span>`}</span></button>`).join('')}</div>`}
function matchStart(){document.querySelectorAll('.mcard').forEach(b=>b.onclick=()=>{const j=+b.dataset.mc;if(SC.lock||b.classList.contains('up'))return;b.classList.add('up');const k=SC.cards[j];if(k.t==='c'||k.t==='p')say(k.w.c,'cmn');SC.open.push(j);
 if(SC.open.length===2){const[a,b2]=SC.open,A=SC.cards[a],Bc=SC.cards[b2];SC.open=[];
  if(A.i===Bc.i&&a!==b2){SC.got++;setTimeout(()=>{document.querySelectorAll(`[data-mc="${a}"],[data-mc="${b2}"]`).forEach(e=>{e.classList.add('got');sparkleAt(e)});say(A.w.c,'cmn')},300);if(SC.got===6)setTimeout(()=>gameDone('全部配對了！','All matched!'),1100)}
  else{SC.lock=1;setTimeout(()=>{document.querySelectorAll(`[data-mc="${a}"],[data-mc="${b2}"]`).forEach(e=>e.classList.remove('up'));SC.lock=0},950)}}})}
/* lantern catch: hear a word, tap its lantern before it floats away */
function catchHTML(ctx){SC.round=0;SC.rounds=6;return `<div class="ghead"><h2><span class="zi" lang="zh-Hant">接燈籠</span> Lantern Catch</h2><p class="lead">Listen. Tap the lantern with the character you hear before it floats away.</p><button class="btn alt skip" data-act="fight">Skip to battle ▶</button></div>
 <div class="csky" id="csky"><div class="ctarget" id="ctarget"></div><div class="cprog" id="cprog"></div></div>`}
function catchStart(){catchRound()}
function catchRound(){const sky=$('csky');if(!sky||!SC||SC.kind!=='game')return;const ctx=SC.ctx,pool=ctx.words,tw=SC.tw&&SC.retry?SC.tw:pick(pool);SC.tw=tw;SC.retry=0;
 const opts=shuf([tw,...shuf(pool.filter(x=>x.c!==tw.c)).slice(0,3)]);sky.querySelectorAll('.clan').forEach(e=>e.remove());
 $('ctarget').innerHTML=`<button class="play" data-sayw="${tw.c}" data-l="cmn" aria-label="Hear it again">${SPK}</button>${tw.e?`<span class="cpic">${tw.e}</span>`:''}`;
 $('cprog').innerHTML=Array.from({length:SC.rounds},(_,i)=>lanternMini(i<SC.round?'lit':'locked')).join('');
 setTimeout(()=>say(tw.c,'cmn'),300);
 opts.forEach((o,i)=>{const b=document.createElement('button');b.className='clan';b.style.left=(8+i*22+Math.random()*6)+'%';const dur=9+Math.random()*3;b.style.animationDuration=dur+'s';b.style.animationDelay=(i*.35)+'s';
  b.innerHTML=`<svg viewBox="0 0 80 110" aria-hidden="true"><path d="M40 0v10" stroke="#6b4a30" stroke-width="2"/><rect x="26" y="8" width="28" height="8" rx="3" fill="#f6b800"/><ellipse cx="40" cy="52" rx="34" ry="36" fill="#e8453c"/><ellipse cx="40" cy="52" rx="34" ry="36" fill="url(#gl)"/><path d="M40 17v70M20 22q-12 30 0 60M60 22q12 30 0 60" stroke="#f6b800" stroke-width="2" fill="none" opacity=".7"/><rect x="26" y="86" width="28" height="7" rx="3" fill="#f6b800"/><path d="M34 93v14M40 93v16M46 93v14" stroke="#f6b800" stroke-width="2"/></svg><span class="zi" lang="zh-Hant">${o.c}</span>`;
  b.setAttribute('aria-label',o.c);
  b.onclick=()=>{if(b.classList.contains('pop'))return;if(o===tw){b.classList.add('pop');sparkleAt(b);say(o.c,'cmn');SC.round++;sky.querySelectorAll('.clan').forEach(e=>{if(e!==b)e.classList.add('fade')});
    setTimeout(()=>{if(SC.round>=SC.rounds)gameDone('燈籠都接到了！','You caught every lantern!');else catchRound()},900)}
   else{b.classList.remove('wob');void b.offsetWidth;b.classList.add('wob');say(o.c,'cmn')}};
  b.addEventListener('animationend',e=>{if(e.animationName==='lrise'&&o===tw&&!b.classList.contains('pop')&&SC&&SC.kind==='game'){SC.retry=1;catchRound()}});
  sky.appendChild(b)})}
