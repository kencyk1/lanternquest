/* ---------- speech helpers ---------- */
const sayText=(t,l)=>{l=l||S.mode;if(l==='both'){say(t,'cmn');say(t,'yue',true)}else say(t,l)};
const sayWord=(w,l)=>sayText(w.c,l);
/* ---------- Chinese-first mode: pinyin over characters, English hidden until tapped ---------- */
const HAN=/[\u3400-\u9fff]/,HANR=/[\u3400-\u9fff]+/g;
function pyOfRun(r){const m=PYMAP[r];if(m){const a=m.split(' ');if(a.length===r.length)return a}return [...r].map(c=>CHPY[c]||'')}
const STZH={'First Stones':'起步石','Big Numbers':'大數字','Big and Small':'大和小','Which Way?':'往哪走','Bridge Words':'橋上的字','My Family':'我的家人','Me and You':'我和你','People':'人們','Village Folks':'村裡的人','Village Homes':'村裡的家','The Sky':'天空','The Land':'大地','Trees and Flowers':'樹和花','Seasons':'四季','Forest Paths':'森林小路','My Face':'我的臉','My Body':'我的身體','My Senses':'我的感覺','Moving':'動一動','Doing Things':'做事情','Farm Friends':'農場朋友','Wild Animals':'野生動物','Sky and Sea':'天空和大海','Tiny Creatures':'小小動物','Mountain Trail':'山路','Colors':'顏色','Yummy Food':'好吃的食物','Kitchen':'廚房','Things':'東西','Shopping':'買東西','Kind Words':'好話','Feelings':'心情','School':'學校','Talking':'說話','Good Hearts':'好心腸','Days':'日子','The Clock':'時鐘','When?':'什麼時候','Holidays':'節日','Tick Tock':'滴答滴答',"Let's Ride":'出發囉','Places':'地方','Directions':'方向','Town Helpers':'小鎮幫手','Busy Busy':'忙忙碌碌','Is and Has':'是和有','Want and Can':'要和會','Question Words':'問問題','Linking Words':'連接字','Final Words':'最後的字','Tone Temple':'聲調廟'};
const BTNZH=[['Continue','繼續'],['Next','下一個'],['Back','返回'],['Map','地圖'],['To the Quest Map','回地圖'],['Change stats','改屬性'],['Change skills','改技能'],['Change name','改名字'],['Reset skills','重設技能'],['Yay!','耶！'],['Try to capture','捕捉牠'],['Try again','再試一次'],['Start over','重新開始'],['See my pets','看寵物'],['Practice the characters','練習生字'],['Magic Hint','魔法提示'],['I’m ready! Battle!','準備好了！開戰！'],['Hear its name','聽名字'],['Hatch an egg','孵蛋'],['Fight!','開戰！'],['Buy an egg','買蛋'],['Feed a dumpling','餵餃子'],['Ready! Chase the Ink Blobs','準備好了！去追墨團'],['Got it! Next','懂了！下一個'],['Sniff','嗅一嗅'],['Shop opens it','還沒開放']];
const btnZh=t=>{t=t.replace(/\s+/g,' ').trim();const m=BTNZH.filter(([e])=>t.startsWith(e)).sort((a,b)=>b[0].length-a[0].length)[0];return m?m[1]:/stat points?/.test(t)?'屬性點':/skill points?/.test(t)?'技能點':''};
const ZSKIP='svg,ruby,rt,script,style,textarea,input,select,#toast,.enw,.enx,.lvchip',PYSKIP='.tiles,.opt,.tilebtn,.wchip,.nopy',ENSKIP='.say,.pyo,.r,span.t0,span.t1,span.t2,span.t3,span.t4,span.t5,.wchip,.opt,.keepen,.pn';
function rubyFrag(t){const f=document.createDocumentFragment();let last=0;t.replace(HANR,(run,i)=>{if(i>last)f.appendChild(document.createTextNode(t.slice(last,i)));const ps=pyOfRun(run);[...run].forEach((c,k)=>{const r=document.createElement('ruby');r.textContent=c;const rt=document.createElement('rt');rt.textContent=ps[k]||'';r.appendChild(rt);f.appendChild(r)});last=i+run.length;return run});if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));return f}
function hideQuiet(tn){const t=tn.nodeValue,rem=t.replace(/[A-Za-z][A-Za-z’'\-]*[!?.,:]?/g,'').replace(/\s{2,}/g,' '),sp=document.createElement('span');sp.className='enw';sp.textContent=t;tn.parentNode.insertBefore(sp,tn);tn.nodeValue=/\d/.test(rem)?rem:(/\s$/.test(t)?' ':'')}
function enNode(tn,p){const clk=p.closest('button,a,label,summary');
 if(clk){if(!HAN.test(clk.textContent)&&!clk.dataset.zhd){const z=btnZh(clk.textContent);if(z){clk.dataset.zhd=1;const sp=document.createElement('span');sp.className='zhl';sp.lang='zh-Hant';sp.textContent=z;clk.insertBefore(sp,clk.firstChild);sp.replaceChild(rubyFrag(z),sp.firstChild)}}
  if(HAN.test(clk.textContent))hideQuiet(tn);return}
 const blk=p.closest('p,li,h1,h2,h3,h4,h5,td,div,.tag');if(!blk)return;
 if(HAN.test(blk.textContent)){hideQuiet(tn);return}
 if(!blk.querySelector('button,a,input,select,textarea'))blk.classList.add('enb')}
function zhNode(tn){const p=tn.parentElement,t=tn.nodeValue;if(!p||!t||!t.trim()||p.closest(ZSKIP))return;
 if(HAN.test(t)&&/[A-Za-z]/.test(t)){const parts=t.split(/([\u3400-\u9fff]+)/).filter(Boolean),nodes=parts.map(x=>document.createTextNode(x));nodes.forEach(n=>p.insertBefore(n,tn));tn.remove();nodes.forEach(zhNode);return}
 if(/[A-Za-z]{2,}/.test(t)&&!p.closest(ENSKIP)&&t.trim()!==S.name){enNode(tn,p);return}
 if(HAN.test(t)&&!p.closest(PYSKIP))tn.parentNode.replaceChild(rubyFrag(t),tn)}
function zhRun(root){if(!root)return;biRun(root);if(!S.zhf)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];let n;while((n=w.nextNode()))list.push(n);list.forEach(zhNode)}
function zhStart(){document.documentElement.classList.toggle('zhf',!!S.zhf);zhRun(document.body);
 new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(nd=>{if(!nd.isConnected)return;if(nd.nodeType===3){biNode(nd);if(S.zhf&&nd.isConnected)zhNode(nd)}else if(nd.nodeType===1&&!nd.closest('ruby,.enw,.enx,.zhx .zhx'))zhRun(nd)})}).observe(document.body,{childList:true,subtree:true})}
document.addEventListener('click',e=>{if(!S.zhf)return;const b=e.target.closest('.enb');if(b&&!e.target.closest('button,a')){b.classList.toggle('show');e.stopPropagation();e.preventDefault()}},true);

/* ---------- shared blocks ---------- */
let KN=new Set();
const chip=c=>{const w=LOOK[c];return w?`<button class="wchip" data-sayw="${c}" aria-label="Hear ${esc(w.en)}"><span class="zi" lang="zh-Hant">${c}</span>${S.mode!=='yue'?`<small>${py(w.p)}</small>`:''}</button>`:c};
const fmt=t=>esc(t).replace(/@/g,esc(S.name)).replace(/\{([^}]+)\}/g,(m,c)=>chip(c));
const zhText=z=>z.replace(/@/g,S.name);
const subHTML=z=>{const t=zhText(z),ps={};if(S.zhf)t.replace(/[\u3400-\u9fff]+/g,(run,i)=>{pyOfRun(run).forEach((p,k)=>{ps[i+k]=p});return run});let off=0;return `<span class="sub" lang="zh-Hant">${[...t].map(ch=>{const i=off;off+=ch.length;const r=S.zhf&&ps[i]!=null?`<ruby>${ch}<rt>${ps[i]}</rt></ruby>`:ch;return /[一-鿿]/.test(ch)?(KN.has(ch)?`<b class="kn">${r}</b>`:`<span class="uk">${r}</span>`):esc(ch)}).join('')}</span>`};
const subLine=z=>S.sub&&z?`<div class="subrow">${subHTML(z)}<button class="spk sm" data-sayw="${esc(zhText(z))}" aria-label="Read the Chinese aloud">${SPK}</button></div>`:'';
function setFb(en,zh){const fb=$('fb');if(fb)fb.innerHTML=esc(en)+(S.sub&&zh?`<span class="fbz">${subHTML(zh)}</span>`:'')}
const romRow=(w,l)=>l==='cmn'?`<div class="rom"><div><small>國語 Mandarin · pinyin</small><div class="say">${py(w.p)}</div></div><button class="spk" data-sayw="${w.c}" data-l="cmn" aria-label="Hear it in Mandarin">${SPK}</button></div>`
 :`<div class="rom"><div><small>粵語 Cantonese</small><div class="tag">Tap to listen</div></div><button class="spk" data-sayw="${w.c}" data-l="yue" aria-label="Hear it in Cantonese">${SPK}</button></div>`;
const exLine=ex=>{const sp=ex.indexOf(' '),word=ex.slice(0,sp),mean=ex.slice(sp+1);return `<div class="note">Example: <button class="wchip" data-sayw="${word}" aria-label="Hear the example"><span class="zi" lang="zh-Hant">${word}</span></button> ${esc(mean)}</div>`};
const card=w=>`<div class="card"><button class="tilebtn" data-sayw="${w.c}" aria-label="Hear it">${tiles(w.c)}</button>
 <div>${w.e?`<div class="pic" aria-hidden="true">${w.e}</div>`:''}<div class="en">${esc(w.en)}</div>${romRow(w,'cmn')}${S.mode!=='cmn'?romRow(w,'yue'):''}${w.ex?exLine(w.ex):''}</div></div>`;
const placeOf=c=>`${CH[c].name} <span class="zi" lang="zh-Hant">${CH[c].zh}</span>`;
const blobOf=c=>({n:'Ink Blob',zh:'墨點',t:'blob',c:CH[c].blob});
const sceneOf=ctx=>ctx.kind==='tone'?{c:'tone',sky:TONE.sky,place:`${TONE.name} <span class="zi" lang="zh-Hant">${TONE.zh}</span>`}:{c:ctx.c,sky:CH[ctx.c].sky,place:placeOf(ctx.c)};
const heroEl=()=>['e','w','f','a'].sort((x,y)=>elemPts(y)-elemPts(x))[0];
const heartsHTML=o=>`<div class="hearts" aria-label="${o.hearts} hearts left">${Array.from({length:o.maxHearts},(_,i)=>HEART(i<o.hearts)).join('')}</div>${o.combo>=(o.fa||4)-1?'<span class="combo hot">Lantern Flash ready!</span>':o.combo?`<span class="combo">Combo ${o.combo}</span>`:''}`;
const hpHTML=o=>`<div class="hp ${o.net?'net':''}" aria-label="${o.net?'Capture':'Energy'} ${Math.max(0,o.hp)} of ${o.maxhp}"><i style="width:${(o.net?(o.maxhp-Math.max(0,o.hp)):Math.max(0,o.hp))/o.maxhp*100}%"></i></div>${o.armor?`<div class="armor" aria-label="${o.armor} armor">${'<i></i>'.repeat(o.armor)}</div>`:''}`;
const CHEER=[['Great job!','做得好！'],['Nice one!','好棒！'],['You got it!','答對了！'],['Super!','太好了！']];
const elemRows=()=>`<div class="frame"><h3>屬性 Element <span class="ptsl">${10-elemTotal()} left</span></h3>
 ${['e','w','f','a'].map(x=>{const v=elemPts(x);return `<div class="arow"><button type="button" class="stl" data-sayw="${ELEM[x].zh}屬性"><span class="zi" lang="zh-Hant">${ELEM[x].zh}屬性</span><small>${ELEM[x].en}</small></button><div class="ecells">${Array.from({length:10},(_,i)=>`<i style="${i<v?'background:'+ELEM[x].c:''}"></i>`).join('')}</div><b class="stv">${v}</b><button type="button" class="ar" data-el="${x}" data-d="-1" ${v>0?'':'disabled'} aria-label="Less ${ELEM[x].en}">‹</button><button type="button" class="ar" data-el="${x}" data-d="1" ${canAddEl(x)?'':'disabled'} aria-label="More ${ELEM[x].en}">›</button></div>`}).join('')}
 <p class="tag" style="margin:6px 0 0">一共十點，最多選兩種相鄰的屬性${S.zhf?'：':'。 Share 10 points. Up to two elements, and they must be neighbors: '}地水 · 水火 · 火風 · 風地. ${['e','w','f','a'].map(x=>`${ELEM[x].zh}剋${ELEM[BEATS[x]].zh}`).join(' · ')}</p></div>`;
const statRows=()=>{const G=gearFx().st,any=Object.values(G).some(x=>x);return `<div class="frame"><h3>基本資料 Stats <span class="ptsl">${statLeft()} left</span></h3>${STATS.map(s=>{const b=svBase(s.id),g=G[s.id]||0,v=b+g;return `<div class="arow"><button type="button" class="stl" data-sayw="${s.zh}"><span class="zi" lang="zh-Hant">${s.zh}</span><small>${s.en}</small></button><div class="stbar"><i style="width:${Math.min(100,b/20*100)}%"></i>${g?`<i class="gear" style="width:${Math.max(0,Math.min(100-b/20*100,g/20*100))}%"></i>`:''}</div><b class="stv ${g?'gb':''}" ${g?`aria-label="${v}, ${g} from gear"`:''}>${v}</b><button type="button" class="ar" data-stat="${s.id}" data-d="-1" ${b>0?'':'disabled'} aria-label="Less ${s.en}">‹</button><button type="button" class="ar" data-stat="${s.id}" data-d="1" ${statLeft()>0?'':'disabled'} aria-label="More ${s.en}">›</button><small class="std">${s.d}</small></div>`}).join('')}<p class="tag" style="margin:6px 0 0">You get 2 stat points every level. Move them around any time.${any?' <b class="gtag">Green</b> is extra from your gear <span class="zi" lang="zh-Hant">裝備</span>.':''}</p></div>`};
const faceRows=()=>{const r=(k,zh,en,val)=>`<div class="frow"><span class="stl"><span class="zi" lang="zh-Hant">${zh}</span><small>${en}</small></span><button type="button" class="ar" data-face="${k}" data-d="-1" aria-label="Previous ${en}">‹</button><b>${val}</b><button type="button" class="ar" data-face="${k}" data-d="1" aria-label="Next ${en}">›</button></div>`;
 const hs=hsOf(),hci=hcOf();return r('hs','髮型','Hair',`<span class="zi" lang="zh-Hant">${HSTY[hs].zh}</span> ${HSTY[hs].en}`)+r('hcol','髮色','Hair color',`<i class="dot" style="background:${HAIRC[hci]}"></i> <span class="zi" lang="zh-Hant">${HCN[hci][0]}</span> ${HCN[hci][2]}`)+r('es','眼睛','Eyes',EYES[esOf()])+r('ms','嘴巴','Mouth',MOUTHS[msOf()])+r('race','種族','Race',`<span class="zi" lang="zh-Hant">${(RACES[S.look.race]||RACES[0]).zh}</span> ${(RACES[S.look.race]||RACES[0]).en}`)+r('skin','膚色','Skin',`<i class="dot" style="background:${SKIN[S.look.skin]}"></i>`)+r('eye','眼色','Eye color',`<i class="dot" style="background:${EYEC[S.look.eye]}"></i>`)};
const colorArrows=()=>{const V=MODELS[S.look.model].v[S.look.variant];return `<div class="carrow"><button type="button" class="ar" data-vshift="-1" aria-label="Previous color">‹</button><b><span class="zi" lang="zh-Hant">顏色</span> <span class="zi" lang="zh-Hant" style="color:${OUTFIT[V.oi].c}">${OUTFIT[V.oi].w}</span></b><button type="button" class="ar" data-vshift="1" aria-label="Next color">›</button></div>`};
const genderPick=()=>{const g=MODELS[S.look.model].g;return `<div class="gpick" role="group" aria-label="Boy or girl">${[0,1].map(x=>`<button type="button" class="pill ${g===x?'on':''}" data-gender2="${x}" aria-pressed="${g===x}"><span class="zi" lang="zh-Hant">${x?'女孩':'男孩'}</span> ${x?'Girl':'Boy'}</button>`).join('')}</div>`};
const pgrid=()=>{const g=MODELS[S.look.model].g,keepH=!(SC&&SC.kind==='create');return genderPick()+`<div class="pgrid">${MODELS.map((M,i)=>M.g!==g?'':`<button type="button" class="pcell ${S.look.model===i?'on':''}" data-model="${i}" aria-pressed="${S.look.model===i}" aria-label="${M.en}">${PORTRAIT({...S.look,model:i,variant:S.look.model===i?S.look.variant:0,hat:0,es:keepH?esOf():S.look.model===i?S.look.es:null,ms:keepH?msOf():S.look.model===i?S.look.ms:null,hs:keepH?hsOf():S.look.model===i?S.look.hs:null,hcol:keepH?hcOf():S.look.model===i?S.look.hcol:null},true)}<span class="pn" lang="zh-Hant">${M.zh}</span></button>`).join('')}</div>`};

/* ---------- map ---------- */
function renderMap(){const li=lvInfo(),l=li.l,lit=CH.filter(ch=>S.cleared[`c${ch.c}b`]).length,ap=activePet();
 let c=S.mapCh;if(!chOpen(c))c=0;const ns=nodes(c),pat=[2,1,2,3,2,1,2,3];
 const curK=ns.findIndex((n,k)=>nodeOpen(c,k)&&!S.cleared[n.id]),M=MODELS[S.look.model];
 const todo=[points()?`<button class="pts" data-act="skills">${points()} skill point${points()>1?'s':''}</button>`:'',statLeft()?`<button class="pts" data-act="status">${statLeft()} stat point${statLeft()>1?'s':''}</button>`:'',S.eggs?`<a class="pts" href="#pets" style="text-decoration:none">${S.eggs} egg${S.eggs>1?'s':''} to hatch</a>`:''].filter(Boolean).join(' ');
 $('v-map').innerHTML=`<div class="herocard"><div class="hs row" style="gap:0;align-items:end">${HERO()}${ap?`<div class="pet">${PET(ap.def)}</div>`:''}</div><div><h2>${esc(S.name)}</h2><div class="ttl">Level ${l} <span class="zi" lang="zh-Hant">${M.zh}</span> ${M.en} · ${title(l)}</div>
  <div class="xpbar" aria-label="${li.into} of ${li.need} experience points"><i style="width:${li.into/li.need*100}%"></i></div>
  <div class="stats"><span>${li.into} / ${li.need} XP to level ${l+1}</span><span>${S.dump} dumplings</span><span>${learned().size} / ${ALL.length} characters</span><span>${lit} / 10 big lanterns</span></div>
  ${todo?`<div class="row" style="margin-top:8px;gap:6px">${todo}</div>`:''}</div></div>
 <div class="chapters" role="group" aria-label="Lands">${CH.map(ch=>`<button class="pill ${ch.c===c?'on':''}" data-ch="${ch.c}" ${chOpen(ch.c)?'':'disabled'}>${ch.c+1}. ${S.zhf&&ch.zh?`<span class="zi" lang="zh-Hant">${ch.zh}</span> `:''}${ch.name}${S.cleared[`c${ch.c}b`]?' ★':chOpen(ch.c)?'':' · locked'}</button>`).join('')}</div>
 <div class="night">${lit===10?'<div class="banner">You relit every big lantern and saved the Night Market! Replay any stage to earn more stars, XP and dumplings.</div>':''}
  <h2>Land ${c+1}: ${CH[c].name} <span class="zi" lang="zh-Hant">${CH[c].zh}</span> ${elemBadge(CH[c].el)}</h2><p class="lead">Learn 10 characters in each lantern stage and chase off the Ink Blobs. Wild pets may appear! Then face the boss of this land.</p>
  <div class="mapgrid" id="mapgrid"><svg aria-hidden="true"></svg>${ns.map((n,k)=>{const open=nodeOpen(c,k),st=S.cleared[n.id]||0,boss=n.type==='boss';
   return `<button class="node ${k===curK?'cur':''} ${boss?'bossn':''}" style="grid-column:${pat[k]};grid-row:${k+1}" data-node="${k}" ${open?'':'disabled'} aria-label="${esc(n.name)}${open?'':' (locked)'}">
   ${boss?`<span class="lan bossi">${MON(CH[c].boss,st?'happy':'mean')}</span>`:lanternSVG(st?'lit':open?'open':'locked')}<span class="nn">${!boss&&S.zhf&&STZH[n.name]?`<span class="zi" lang="zh-Hant">${STZH[n.name]}</span> `:''}${boss?'Boss: ':''}${esc(n.name)}</span><span class="nz">${boss?`<span lang="zh-Hant">${CH[c].boss.zh}</span> · Recommended level ${REC[c]}`:n.type==='tone'?'Pinyin tones':'10 new characters'}</span>
   <span class="st">${st?'★'.repeat(st)+'☆'.repeat(3-st):k===curK?'<span class="go">Start here</span>':''}</span></button>`}).join('')}</div></div>
 <div class="settings"><label class="sw"><input type="checkbox" id="hint" ${S.hint?'checked':''}>Show pinyin hints in battles</label><label class="sw"><input type="checkbox" id="subt" ${S.sub?'checked':''}>中文字幕 Chinese subtitles</label>
  <button class="btn alt" data-act="rename">Change name</button><button class="btn alt" data-act="reset" id="resetBtn">Start over</button></div>`;
 drawPath()}
let mapRO=null;
function drawPath(){const g=$('mapgrid');if(!g)return;const run=()=>{const r=g.getBoundingClientRect();if(!r.width)return;
  const pts=[...g.querySelectorAll('.lan')].map(e=>{const b=e.getBoundingClientRect();return[b.left-r.left+b.width/2,b.top-r.top+b.height/2]});if(!pts.length)return;
  let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],m=(y0+y1)/2;d+=` C${x0},${m} ${x1},${m} ${x1},${y1}`}
  const svg=g.querySelector('svg');svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);svg.innerHTML=`<path d="${d}"/>`};
 if(mapRO)mapRO.disconnect();mapRO=new ResizeObserver(run);mapRO.observe(g);run()}

/* ---------- hero: status, look, skills ---------- */
function lockInfo(kind,i){if(kind==='lantern'){const c=LANCOST[i];return c&&!S.bought.includes('lantern'+i)?{cost:c}:null}
 if(kind==='hat'){const h=HATS[i];if(h.cost&&!S.bought.includes('hat'+i))return{cost:h.cost};if(h.lv&&level()<h.lv)return{lv:h.lv};if(h.boss!=null&&!S.cleared[`c${h.boss}b`])return{boss:1}}return null}
const lockTxt=f=>f.cost?DUMP+f.cost:f.lv?'Level '+f.lv:'Beat Mo Mo';
const grp=(t,inner)=>`<div class="grpw"><h3>${t}</h3><div class="swr">${inner}</div></div>`;
const roster=()=>MODELS.map((M,i)=>`<button class="model ${S.look.model===i?'on':''}" data-model="${i}" aria-pressed="${S.look.model===i}"><span class="ms">${HERO({...S.look,model:i,variant:S.look.model===i?S.look.variant:0,hat:0})}</span><b class="zi" lang="zh-Hant">${M.zh}</b><small>${M.en} · ${M.g?'女孩 girl':'男孩 boy'}</small></button>`).join('');
const variants=()=>MODELS[S.look.model].v.map((V,i)=>`<button class="model sm ${S.look.variant===i?'on':''}" data-variant="${i}" aria-pressed="${S.look.variant===i}" aria-label="${OUTFIT[V.oi].en}"><span class="ms">${HEROFACE({...S.look,variant:i,hat:0})}</span><b class="zi" lang="zh-Hant">${OUTFIT[V.oi].w}</b></button>`).join('');
const sw=(kind,list)=>list.map((c,i)=>`<button class="swb ${S.look[kind]===i?'on':''}" style="--c:${c}" data-look="${kind}" data-i="${i}" aria-pressed="${S.look[kind]===i}" aria-label="${kind==='skin'?'Skin tone':'Eye color'} ${i+1}"></button>`).join('');
function renderHero(){const L=S.look,ap=activePet(),M=MODELS[L.model],li=lvInfo(),pts=points();
 const cols=OUTFIT.map((o,i)=>{const f=lockInfo('lantern',i);return `<button class="swb col ${L.lantern===i?'on':''}" style="--c:${o.c}" data-look="lantern" data-i="${i}" aria-pressed="${L.lantern===i}" aria-label="${o.en}${f?', locked':''}">${f?`<span class="lockt">${lockTxt(f)}</span>`:''}<span class="zi" lang="zh-Hant">${o.w}</span></button>`}).join('');
 $('v-hero').innerHTML=`<div class="cg" id="status"><div class="cg-title">狀態 <small>Status</small></div>
 <div class="cg-cols"><div><div class="frame"><h3>基本狀態 ${esc(S.name)}</h3><div class="sthead"><div class="pbig">${PORTRAIT()}</div><div><b class="zi" lang="zh-Hant" style="font-size:24px">${M.zh}</b> ${M.en}<br>${li.l}級 · <span class="zi">${nmz(title(li.l))}</span> ${title(li.l)}<div class="xpbar"><i style="width:${li.into/li.need*100}%"></i></div><small>經驗 ${li.into} / ${li.need} · ${DUMP} ${S.dump}</small>${ap?`<div class="row" style="gap:4px;margin-top:4px"><span class="mini-pet">${PET(ap.def)}</span><small>${ap.def.c} ${ap.def.en}</small></div>`:''}</div></div>
  <h4 class="sub-h">臉部編輯 Face</h4>${faceRows()}${S.equip.head?`<button type="button" class="pill hgt ${S.look.hideHead?'':'on'}" data-act="togglehead" aria-pressed="${!S.look.hideHead}"><span class="zi" lang="zh-Hant">顯示帽子</span> Show headgear: <b>${S.look.hideHead?'Off':'On'}</b></button><p class="tag" style="margin:4px 0 0">Turn headgear off to see your hairstyle.</p>`:''}</div>${statRows()}</div>
  <div>${elemRows()}<div class="frame"><h3>選擇角色 Character</h3><div class="cg-mini"><div class="cg-sprite">${HERO()}${colorArrows()}</div></div>${pgrid()}</div></div></div></div>
 <div class="grpw" style="margin-top:18px"><h3>Lantern color</h3><div class="swr">${cols}</div></div>
 ${grp('Hats',HATS.map((h,i)=>{const f=lockInfo('hat',i);return `<button class="pill ${L.hat===i?'on':''}" data-look="hat" data-i="${i}" aria-pressed="${L.hat===i}">${h.n}${f?` <span class="lk">${lockTxt(f)}</span>`:''}</button>`}).join(''))}
 <h2 id="skills">Skill Tree <span class="zi" lang="zh-Hant">技能</span></h2><p class="lead">You earn 1 skill point every level. Bosses get tougher in every land, so pick skills that beat their powers. You can reset for free any time.</p>
 <div class="row" style="margin-bottom:12px"><span class="pts">${pts} point${pts===1?'':'s'} to spend</span><button class="btn alt" data-act="respec">Reset skills</button></div>
 <div class="tree">${SKILLS.map(br=>`<div class="branch"><h3><span class="zi" lang="zh-Hant">${br.zh}</span> ${br.n} <small>${br.d}</small></h3>${br.items.map((it,t)=>{const r=rk(it.id),prev=t===0||rk(br.items[t-1].id)>0,can=r<it.max&&prev&&pts>0;
  return `${t?'<i class="link"></i>':''}<button class="sk ${r?'got':''} ${can?'can':''}" data-skill="${it.id}"><b>${it.n} <span class="zi" lang="zh-Hant">${it.zh}</span></b><span class="rk" aria-label="Level ${r} of ${it.max}">${'●'.repeat(r)}${'○'.repeat(it.max-r)}</span><small>${it.d(r)}</small>${prev?'':'<em>Learn the skill above first</em>'}</button>`}).join('')}</div>`).join('')}</div>`}

/* ---------- pets ---------- */
function renderPets(){const ap=activePet(),ownedZ=PETS.filter(x=>S.pets[x.id]),canHatch=S.eggs>0&&ownedZ.length<PETS.length;let pz='';
 if(HATCH){const def=petDef(HATCH.id);
  pz+=HATCH.stage?`<div class="hatch"><div class="petstage"><div class="pet happy">${PET(def)}</div></div><h2>You hatched a ${def.en}! <span class="zi" lang="zh-Hant">${def.c}</span> ${elemBadge(def.el)}</h2>${S.mode!=='yue'?`<div class="say">${py(def.p)}</div>`:''}
   <div class="row"><button class="btn alt" data-sayw="${def.c}">Hear its name</button><button class="btn go" data-act="hatchdone">Yay!</button></div></div>`
  :`<div class="hatch"><div class="egg wob">${EGG}</div><p class="line">Crack… crack… something is wiggling!</p></div>`}
 if(ap&&!HATCH){const{def,lv,st}=ap,need=lv*3,pp=ppoints(ap);
  pz+=`<div class="petcard"><button class="petstage" data-act="pat" aria-label="Pat your ${def.en}">${backdrop(2)}<div class="pet" id="petbig">${PET(def)}</div><div class="fx" id="petfx"></div><span class="hintp">Tap to pat</span></button>
  <div><div class="pethead">${tiles(def.c)}<div><div class="en" style="margin:0">${def.en} ${elemBadge(def.el)}</div><div class="ttl">On your quest · Level ${lv}</div></div></div>
  ${S.mode!=='yue'?romRow(def,'cmn'):''}${S.mode!=='cmn'?romRow(def,'yue'):''}
  <div class="tag" style="margin-top:6px">${lv<PETMAX?`Snacks: ${st.bond} / ${need} to reach level ${lv+1} (winning a battle counts too)`:'Max level!'}</div><div class="bond"><i style="width:${lv<PETMAX?st.bond/need*100:100}%"></i></div>
  <button class="btn go" data-act="feed" ${lv>=PETMAX?'disabled':''}>Feed a dumpling · 3 ${DUMP}</button></div></div>
  <div class="grpw"><h3>${def.en}’s stats <span class="pts" style="margin-left:6px">${pp} to spend</span></h3><p class="tag" style="margin:0 0 6px">2 points every pet level. Your pet attacks on its own in every battle. ${ELEM[def.el].zh} ${ELEM[def.el].en} pets hit ${ELEM[BEATS[def.el]].zh} ${ELEM[BEATS[def.el]].en} monsters harder.</p>
  ${PSTATS.map(s=>{const v=pstat(ap,s.id);return `<div class="strow"><button class="stl" data-sayw="${s.zh}"><span class="zi" lang="zh-Hant">${s.zh}</span><small>${s.en}</small></button><div class="stbar"><i style="width:${Math.min(100,v/16*100)}%"></i></div><b class="stv">${v}</b><button class="mini" data-pstat="${s.id}" data-d="-1" ${st.pts[s.id]>0?'':'disabled'} aria-label="Less ${s.en}">−</button><button class="mini" data-pstat="${s.id}" data-d="1" ${pp>0?'':'disabled'} aria-label="More ${s.en}">+</button><small class="std">${s.d}</small></div>`}).join('')}
  <p class="tag" style="margin:8px 0 0">In battle: attacks every ${petEvery(ap)} right answers · ${Math.floor(pstat(ap,'def')/4)} Guard · ${Math.floor(pstat(ap,'mag')/4)} Sniff</p></div>`}
 else if(!HATCH)pz+=`<p class="lead">No pets yet. Hatch a Lantern Egg to meet your first one!</p>`;
 const slot=id=>{const o=S.pets[id],def=petDef(id);return o?`<button class="slot ${S.activePet===id?'on':''}" data-pet="${id}" aria-label="${def.en}">${PET(def)}<span class="zi" lang="zh-Hant">${def.c}</span><small>${elemBadge(def.el)} ${S.activePet===id?'冒險中':o.lv+'級'}</small></button>`:`<div class="slot lock" aria-label="Not found yet">${def.kind!=='zodiac'?'<span class="q">?</span>':`<span class="egg">${EGG}</span>`}<small>${def.kind!=='zodiac'?elemBadge(def.el):'?'}</small></div>`};
 $('v-pets').innerHTML=`<div class="bookhead"><div><h2>Pets <span class="zi" lang="zh-Hant">寵物</span></h2><p class="lead" style="margin:0">Every pet has an element and stats. Your pet on quest fights beside you.</p></div><button class="btn go" data-act="map">To the Quest Map</button></div>${pz}
 <div class="eggs">${S.eggs?`<span class="egg">${EGG}</span>`:''}<div style="margin-right:auto"><b>${S.eggs} Lantern Egg${S.eggs===1?'':'s'}</b><br><small>Eggs hatch zodiac pets. Find them in stage 3 of every land and from every boss.</small></div>
  <button class="btn go" data-act="hatch" ${canHatch?'':'disabled'}>Hatch an egg</button><button class="btn alt" data-act="buyegg" ${ownedZ.length+S.eggs<PETS.length?'':'disabled'}>Buy an egg · 40 ${DUMP}</button></div>
 <p class="grp">Zodiac pets <span class="zi" lang="zh-Hant">生肖</span><small>${ownedZ.length} / 12 · from eggs</small></p><div class="petgrid">${PETS.map(x=>slot(x.id)).join('')}</div>
 <p class="grp" style="margin-top:22px">Wild pets <span class="zi" lang="zh-Hant">野生寵物</span><small>${WILD.flatMap(w=>[w.id,w.id+'_g']).filter(id=>S.pets[id]).length} / 8 · capture them after lantern stages</small></p><div class="petgrid">${WILD.flatMap(w=>[w.id,w.id+'_g']).map(slot).join('')}</div>
 <p class="grp" style="margin-top:22px"><span class="bi">${zE('拼音島的朋友','Friend from Pinyin Island')}</span><small class="bi">${S.pets.parrot?'1 / 1':zE('敲響八個鐘就會跟你走','ring all eight bells')}</small></p><div class="petgrid">${slot('parrot')}</div>`}
const petEvery=a=>Math.max(2,6-Math.floor(pstat(a,'agi')/3));
function petFx(){const f=$('petfx');if(f){for(let i=0;i<3;i++)f.insertAdjacentHTML('beforeend',`<span class="heartfx" style="--x:${30+Math.random()*40}%;animation-delay:${i*.15}s">♥</span>`);setTimeout(()=>{if(f)f.innerHTML=''},1500)}
 const p=$('petbig');if(p){p.classList.remove('happy');void p.offsetWidth;p.classList.add('happy')}BFX.act('#petbig svg','a-joy',1300);}
function confirmBuy(key,cost){if(S.dump<cost){toast(`You need ${cost} dumplings. Win battles to earn more!`);return false}
 if(buyArmed!==key){buyArmed=key;toast(`Tap again to buy it for ${cost} dumplings.`);setTimeout(()=>{if(buyArmed===key)buyArmed=''},4000);return false}
 buyArmed='';S.dump-=cost;return true}

/* ---------- word book & sounds ---------- */
function renderBook(){const have=learned();if(!S.bookSel||!have.has(S.bookSel))S.bookSel=[...have][0]||'';const sel=S.bookSel?LOOK[S.bookSel]:null;
 $('v-book').innerHTML=`<div class="bookhead"><div><h2>Word Book <span class="zi" lang="zh-Hant">字書</span></h2><p class="lead" style="margin:0">Every character you learn goes here. Tap one to see it again.</p></div><b>${have.size} / ${ALL.length} characters</b></div>
 ${sel?`<div class="bookcard paper"><div class="lcard"><div class="lwrite"><div class="hwbox" id="hw" data-mode="watch"></div><div class="hwtip tag" id="hwtip"></div>${hwTools(sel)}</div><div class="linfo">${sel.e?`<div class="pic" aria-hidden="true">${sel.e}</div>`:''}<div class="en">${esc(sel.en)}</div>${romRow(sel,'cmn')}${S.mode!=='cmn'?romRow(sel,'yue'):''}${S.traced[sel.c]?`<p class="tag">✍️ Traced ${S.traced[sel.c]} time${S.traced[sel.c]>1?'s':''}</p>`:''}</div></div></div>`:'<div class="bookcard"><p class="lead" style="margin:0">No characters yet. Clear your first lantern stage on the Quest Map!</p></div>'}
 ${CH.map(ch=>{const ws=ch.stages.flatMap(s=>s.w),n=ws.filter(w=>have.has(w.c)).length;
  return `<p class="grp">Land ${ch.c+1}: ${ch.name} <span class="zi" lang="zh-Hant">${ch.zh}</span><small>${n} / ${ws.length}</small></p>${n?`<div class="shelf">${ws.map(w=>have.has(w.c)?`<button data-book="${w.c}" aria-current="${w.c===S.bookSel}" lang="zh-Hant" aria-label="${esc(w.en)}">${w.c}</button>`:`<button class="lock" disabled aria-label="Not learned yet">?</button>`).join('')}</div>`:`<p class="lead">Not discovered yet.</p>`}`}).join('')}`;if(sel)hwMount(sel,Math.min(280,Math.max(190,Math.floor(innerWidth*.3))))}
const toneCards=()=>MT.map((t,i)=>`<button class="tone t${i+1}" data-say="${t.c}" data-sl="cmn">${contour(t.k)}<span class="bg"><span class="zi" lang="zh-Hant">${t.c}</span><b class="keepen">${t.p}</b></span>${S.zhf?`<small class="zi" lang="zh-Hant">${['一聲：高高平平','二聲：往上揚','三聲：先降再升','四聲：很快往下','輕聲：短短輕輕'][i]}</small>`:`<span style="color:var(--ink)">${t.e}</span><small>${t.d}</small>`}</button>`).join('');
function renderSounds(){
 $('v-sounds').innerHTML=`<button class="pinban" data-pin="island"><span class="pbimg">${PARROT()}</span><span class="pbtx"><b class="bi">${zE('拼音島','Pinyin Island')}</b><small class="bi">${zE('支線任務：敲響八個鐘，學會拼音！','Side quest: ring eight bells and learn pinyin!')}</small></span><span class="pcount">🔔 ${pDone()}/8</span></button><div class="blk"><h2>Mandarin has 4 tones, plus a light one</h2>
 <p class="lead">Pinyin is the ABCs of Mandarin. The little mark over the vowel tells your voice where to go. Same sound, different tone, different word. Tap each card to hear it.</p>
 <div class="tones">${toneCards()}</div>
 <div class="tip"><p><b>Where does the mark go?</b> On <b>a</b> or <b>e</b> if there is one. In <b>ou</b>, it goes on the <b>o</b>. Otherwise, on the last vowel: <span class="t3">shuǐ</span>, <span class="t4">liù</span>.</p>
 <p><b>Tone colors</b> in this game: <span class="t1">1st</span> · <span class="t2">2nd</span> · <span class="t3">3rd</span> · <span class="t4">4th</span> · <span class="t5">light</span></p></div></div>
 <div class="blk"><h2>Tricky letters</h2><p class="lead">Most pinyin letters sound close to English. These ones are different. Tap to hear the example.</p>
 <div class="letters">${LET.map(l=>`<button class="letter" data-say="${l[2]}" data-sl="cmn"><span class="L">${l[0]}</span><span class="how">${l[1]}</span><span class="ex"><span class="zi" lang="zh-Hant">${l[2]}</span> ${py(l[3])} · ${l[4]}</span></button>`).join('')}</div>
 <div class="tip"><p>After <b>j, q, x</b> and <b>y</b>, the ü loses its dots but keeps its sound: 魚 is written <span class="t2">yú</span>.</p></div></div>
 <div class="blk"><h2>What about Cantonese?</h2><p class="lead">Cantonese uses the same characters but sounds different, and it has even more tones. Tap the 粵語 speaker on any word to hear it in Cantonese, or switch to 粵語 at the top to hear every word in Cantonese.</p></div>`}

/* ---------- scenes ---------- */
function story(lines,sc,mood,then,keep){SC={kind:'story',lines,i:0,sc,mood,then,keep:!!keep};render()}
const NIGHT={c:5,night:1,sky:['#3a1d44','#7a2d4f'],place:'The Lantern Night Market'};
function renderCreate(){const st=SC.step,M=MODELS[S.look.model];
 if(st===0){$('v-scene').innerHTML=`<div class="cg"><div class="cg-title">選擇角色 <small>Choose your hero</small></div>
 <div class="cg-top"><div class="cg-face">${PORTRAIT(null,true)}<div class="cg-name"><b class="zi" lang="zh-Hant">${M.zh}</b><span>${M.en} · ${M.g?'女孩 girl':'男孩 boy'} · ${(RACES[S.look.race]||RACES[0]).en}</span><button type="button" class="ar wide" data-sayw="${M.zh}" aria-label="Hear ${M.zh}">${SPK}</button></div></div>
  <div class="cg-sprite">${HERO()}${colorArrows()}</div></div>
 <div class="frame">${pgrid()}</div>
 <div class="navr"><span class="tag" style="margin-right:auto">Tap a face, then pick a color.</span><button class="btn go" data-act="cnext">確定 Next</button></div></div>`;return}
 $('v-scene').innerHTML=`<div class="cg"><div class="cg-title">創造角色 <small>Create your hero</small></div>
 <div class="cg-cols"><div><div class="frame"><h3>基本狀態</h3>
  <form id="nameform" class="nameform"><label for="nm" class="stl"><span class="zi" lang="zh-Hant">名字</span><small>Name</small></label><input id="nm" maxlength="16" autocomplete="off" value="${esc(S.name)}" placeholder="Type your name"></form>
  <h4 class="sub-h">臉部編輯 Face</h4><div class="sthead facebox"><div class="pbig">${PORTRAIT()}</div><div>${faceRows()}</div></div></div>${statRows()}</div>
  <div>${elemRows()}<div class="frame cg-mini"><div class="cg-sprite">${HERO()}${colorArrows()}</div></div></div></div>
 <div class="navr"><button type="button" class="btn alt" data-act="cback">‹ 選擇角色</button><button type="submit" form="nameform" class="btn go">確定 ${S.name&&!SC.fresh?'Save':'Start the adventure'}</button></div></div>`}
function renderScene(){const v=$('v-scene');
 if(SC.kind==='land'){renderLand();return}
 if(SC.kind==='game'){renderGame();return}
 if(SC.kind==='pin'){renderPin();return}
 if(SC.kind==='create'){renderCreate();return}
 if(SC.kind==='story'){const[who,text,zh]=SC.lines[SC.i],last=SC.i===SC.lines.length-1,sc=SC.sc,foe=sc.foe;
  const name=who==='bao'?'Bao 包包':who==='hero'?esc(S.name):who==='mon'?`${foe.n} <span class="zi" lang="zh-Hant">${foe.zh||''}</span>`:'故事 Story';
  const por=who==='bao'?BAO():who==='hero'?HEROFACE():who==='mon'?MON(foe,SC.mood):NAR();
  v.innerHTML=`<div class="scene">${arena({c:sc.c,night:sc.night,sky:sc.sky,place:sc.place,foe,mood:SC.mood,minion:foe&&foe.t==='blob',el:sc.el})}
  <div class="panel"><div class="dlg"><div class="portrait">${por}</div><div><div class="who">${name}</div><p class="line">${fmt(text)}</p>${subLine(zh)}</div></div>
  <div class="navr"><span class="cnt">${SC.i+1} / ${SC.lines.length}</span>${SC.i?'<button class="btn alt" data-act="sback">Back</button>':''}<button class="btn go" data-act="snext">${last?'Continue':'Next'}</button></div></div></div>`;return}
 const ctx=SC.ctx,sc=ctx?sceneOf(ctx):null;
 if(SC.kind==='train'){renderLesson();return}
 if(SC.kind==='tonetrain'){v.innerHTML=`<div class="scene">${arena({...sc,foe:TONE.boss,el:TONE.el})}<div class="panel"><div class="who">Bao’s Word Scroll</div><p class="line" style="margin-bottom:6px">Tap each bell to hear its tone. Listen for the shape your voice makes.</p>${subLine('點一點每個鐘，聽聽它的聲調。')}<div class="tones" style="margin-top:10px">${toneCards()}</div>
   <div class="navr"><button class="btn alt" data-act="map">Map</button><button class="btn go" data-act="fight">I’m ready! Battle!</button></div></div></div>`;return}
 if(SC.kind==='brief'){const c=ctx.c,cf=BOSSCFG[c],m=CH[c].boss,el=CH[c].el,bt=beaterOf(el),pow=[[`Energy ${cf.hp}`,'Each right answer hits it. A Lantern Flash hits harder.']];
  pow[0][1]='Play character cards to hit it. Longer words, combos and bigger numbers hit harder.';pow.push([c===9?'Uses tricks from every land':'Uses every trick in this land',c===0?'Numbers, sizes, directions and actions, all mixed up. You get 3 Peeks.':'All five stages, mixed up. You get 3 Peeks.']);pow.push(['Shouts words at you','Tap the word you hear to block it. A quick block hits back.']);
  if(!cf.rage)pow.push(['Gets angry at half energy','Its attacks come faster. Counter: Calm Mind, 速度 Speed. You can turn the block timer off in Settings.']);
  if(cf.ink)pow.push(['Ink Splash','Hides your pinyin hints. Counter: Clear Eyes.']);
  if(cf.heal)pow.push(['Heals on misses','Each wrong answer gives it 1 energy back. Counter: Seal the Ink, or your pet’s Guard.']);
  if(cf.rage)pow.push(['Gets angry at half energy','Its attacks come faster. Counter: Calm Mind, 速度 Speed. You can turn the block timer off in Settings.']);
  if(cf.armor)pow.push([`Ink Armor (${cf.armor}) at half energy`,'Hits must break the armor first. Big combos crack it fast, and a Lantern Flash smashes it.']);
  const low=level()<REC[c],chm=gearFx().charm[bt]||0,rw=!S.cleared[ctx.node.id]?BOSSDROP[c]:null;
  v.innerHTML=`<div class="scene">${arena({...sc,foe:m,el})}<div class="panel"><h2>Boss Briefing: ${m.n} <span class="zi" lang="zh-Hant">${m.zh}</span></h2>
   <p class="lead" style="margin-bottom:8px">Recommended level ${REC[c]} · You are level ${level()}${points()||statLeft()?` · <b style="color:var(--redt)">You have points to spend!</b>`:''}${low?'<br>This boss may be tough. Replay stages for more XP, or try anyway!':''}</p>
   <div class="tip" style="margin:0 0 10px"><p style="margin:0">${elemBadge(el)} <b>${m.n} is ${ELEM[el].en}.</b> ${elemBadge(bt)} <b>${ELEM[bt].en} beats ${ELEM[el].en}!</b> You have ${elemPts(bt)} ${ELEM[bt].zh} points${chm?` + ${chm} from your ${ELEM[bt].zh}符 charm`:''}, so ${(elemPts(bt)+chm)*6}% of your hits get +1.</p>${subLine(`${m.zh}是${ELEM[el].zh}屬性。${ELEM[bt].zh}剋${ELEM[el].zh}！`)}</div>
   <ul class="brief">${pow.map(p=>`<li><b>${p[0]}.</b> ${p[1]}</li>`).join('')}</ul>${rw?`<div class="rwbox"><b>First win reward <span class="zi" lang="zh-Hant">戰利品</span>:</b><div class="loot">${rw.map(id=>lootChip(id,1)).join('')}</div></div>`:''}
   <div class="navr"><button class="btn alt" data-act="map">Map</button><button class="btn alt" data-act="status">Change stats</button><button class="btn alt" data-act="skills">Change skills</button><button class="btn alt" data-act="bag">Gear <span class="zi" lang="zh-Hant">背包</span></button><button class="btn go" data-act="fight">Fight!</button></div></div></div>`;return}
 if(SC.kind==='battle'){renderBattle();return}
 if(SC.kind==='ko'){const f=B.foes[B.fi];v.innerHTML=`<div class="scene">${arena({...sc,foe:f.m,minion:f.minion,hearts:0,maxHearts:B.maxHearts,hp:f.hp,maxhp:f.max,el:B.foeEl})}<div class="panel center"><h2>Oof! Out of hearts.</h2>${subLine('沒有心了！')}
  <p class="line" style="margin:6px auto">Bao shares a warm dumpling. You feel much better! You keep the <b>+${B.xp} XP</b> and <b>${B.dump} dumplings</b> you earned.</p>${SC.lv?`<div class="lvup">Level up! +1 skill point, +2 stat points</div>`:''}
  <div class="navr" style="justify-content:center">${ctx.kind==='minion'?'<button class="btn alt" data-act="practice">Practice the characters</button>':'<button class="btn alt" data-act="status">Change stats</button><button class="btn alt" data-act="skills">Change skills</button><button class="btn alt" data-act="bag">Gear <span class="zi" lang="zh-Hant">背包</span></button>'}<button class="btn go" data-act="retry">Try again</button><button class="btn alt" data-act="map">Map</button></div></div></div>`;return}
 if(SC.kind==='victory'){const f=B.foes[B.fi],wd=SC.wild?petDef(SC.wild):null;
  v.innerHTML=`<div class="scene">${arena({...sc,foe:f.m,minion:f.minion,mood:'happy',hp:0,maxhp:f.max,el:B.foeEl})}<div class="panel center"><h2>${ctx.kind==='minion'?'Stage clear! The Ink Blobs ran away.':`Victory! The ${f.m.n} is your friend now.`}</h2>${subLine(ctx.kind==='minion'?'墨點都跑走了。':`${f.m.zh}變成你的朋友了。`)}
  <div class="bigst" aria-label="${SC.stars} of 3 stars">${'★'.repeat(SC.stars)}${'☆'.repeat(3-SC.stars)}</div><p class="lead" style="margin:0 auto 6px">+${SC.gain} XP · +${SC.dumps} dumplings${ctx.kind==='minion'&&SC.first?' · 10 new characters in your Word Book':''}</p>
  ${SC.loot&&SC.loot.length?`<div class="rwbox"><b><span class="zi" lang="zh-Hant">戰利品</span> Loot</b><div class="loot">${SC.loot.map(([id,n])=>lootChip(id,n)).join('')}</div>${SC.sold?`<small>Your bag was full, so Bao sold the extras for ${SC.sold} dumplings.</small>`:''}</div>`:''}${SC.egg?`<div class="row" style="justify-content:center"><span class="egg" style="width:40px">${EGG}</span><b>You found a Lantern Egg! Hatch it in Pets.</b></div>`:''}${SC.petUp?`<p><b>${SC.petUp}</b> +2 pet stat points.</p>`:''}
  ${SC.lv?`<div class="lvup">Level up! You are now level ${level()}. +1 skill point, +2 stat points</div>`:''}
  ${wd?`<div class="wild"><span class="wpet">${PET(wd)}</span><div><b>A wild ${wd.en} ${wd.c} is peeking at you!</b> ${elemBadge(wd.el)}${subLine(`野生的${wd.c}在偷看你！`)}<p class="tag" style="margin:4px 0 0">Get 3 right before it runs away to capture it.</p></div></div>`:''}
  <div class="navr" style="justify-content:center">${ctx.kind==='minion'&&!wd&&SC.loot&&SC.loot.length?'<button class="btn alt" data-act="bag">Open bag <span class="zi" lang="zh-Hant">背包</span></button>':''}${wd?'<button class="btn go" data-act="capture">Try to capture!</button><button class="btn alt" data-act="cont">Continue</button>':'<button class="btn go" data-act="cont">Continue</button>'}</div></div></div>`;BFX.confetti();return}
 if(SC.kind==='caught'||SC.kind==='escaped'){const wd=petDef(SC.id),ok=SC.kind==='caught';
  v.innerHTML=`<div class="scene">${arena({...sc,foe:{n:wd.en},petFoe:wd,foeName:`${wd.en} ${wd.c}`,el:wd.el})}<div class="panel center"><h2>${ok?(SC.dup?`You already have a ${wd.en}!`:`You caught a ${wd.en}! ${wd.c}`):`The ${wd.en} got away!`}</h2>${subLine(ok?`抓到${wd.c}了！`:`${wd.c}跑走了！`)}
  <p class="lead" style="margin:6px auto">${ok?(SC.dup?'It gives you 15 dumplings and runs home to its family.':'It joined your pets. Visit Pets to take it on your quest!'):'It will be back. Wild pets appear after lantern stages.'}</p>
  <div class="navr" style="justify-content:center">${ok&&!SC.dup?'<button class="btn alt" data-act="topets">See my pets</button>':''}<button class="btn go" data-act="map">Continue</button></div></div></div>`}}

/* ---------- battle ---------- */
function play(c,k){const node=nodes(c)[k];
 if(node.type==='learn'){const ctx={kind:'minion',c,node,words:node.st.w},go=()=>{SC={kind:'train',ctx,i:0};render();sayWord(ctx.words[0])};
  if(k===0&&!S.seen['c'+c]){S.seen['c'+c]=1;save();story(c===0?CH[0].intro.slice(1):CH[c].intro,{...sceneOf(ctx),foe:blobOf(c),el:CH[c].el},'mean',go)}else go();return}
 if(node.type==='tone'){const ctx={kind:'tone',c:0,node,words:[]};story(TONE.intro,{...sceneOf(ctx),foe:TONE.boss,el:TONE.el},'mean',()=>{SC={kind:'tonetrain',ctx};render()});return}
 const ctx={kind:'boss',c,node,words:CH[c].stages.flatMap(s=>s.w)},brief=()=>{SC={kind:'brief',ctx};render()};
 if(!S.seen['b'+c]){S.seen['b'+c]=1;save();story(CH[c].bossIntro,{...sceneOf(ctx),foe:CH[c].boss,el:CH[c].el},'mean',brief)}else brief()}
function startBattle(ctx){if(usesCards(ctx)&&!S.seen.cards){S.seen.cards=1;save();story(CARDTUT,{...sceneOf(ctx),foe:ctx.kind==='boss'?CH[ctx.c].boss:blobOf(ctx.c),el:CH[ctx.c].el},'mean',()=>startBattle(ctx));return}
 const ap=activePet(),cfg=ctx.kind==='boss'?BOSSCFG[ctx.c]:{},GF=gearFx(),mh=5+rk('G1')+Math.floor(sv('vit')/3)+GF.heart;
 let foes,foeEl;
 if(ctx.kind==='capture'){const d=petDef(ctx.wild);foes=[{m:{n:d.en,zh:d.c},pet:d,hp:3,max:3}];foeEl=d.el}
 else if(ctx.kind==='minion'){{const h=usesCards(ctx)?5:3;foes=[0,1,2].map(()=>({m:blobOf(ctx.c),hp:h,max:h,minion:1}))};foeEl=CH[ctx.c].el}
 else if(ctx.kind==='tone'){foes=[{m:TONE.boss,hp:6,max:6}];foeEl=TONE.el}
 else{foes=[{m:CH[ctx.c].boss,hp:cfg.hp,max:cfg.hp}];foeEl=CH[ctx.c].el}
 const inStage=new Set(ctx.words.map(w=>w.c)),rev=[...learned()].filter(c=>!inStage.has(c)).map(c=>LOOK[c]),cap=ctx.kind==='capture';
 B={id:Math.random(),ctx,cfg,foes,fi:0,foeEl,words:ctx.words,rev,hearts:mh,maxHearts:mh,combo:0,lost:0,xp:0,dump:0,correct:0,turn:0,queue:[],alt:0,pet:cap?null:ap,
  flashAt:rk('L1')?3:4,flashDmg:2+rk('L2')+GF.flash,owl:rk('S3')+Math.floor(sv('mag')/4),crit:Math.min(.5,sv('str')*.05),block:Math.min(.5,sv('tgh')*.05),elB:(elemPts(beaterOf(foeEl))+(GF.charm[beaterOf(foeEl)]||0))*.06,oil:0,itemUsed:false,
  sniff:ap&&!cap?Math.floor(pstat(ap,'mag')/4):0,guard:ap&&!cap?Math.floor(pstat(ap,'def')/4):0,petN:ap&&!cap?petEvery(ap):0,petCrit:ap?Math.min(.6,pstat(ap,'atk')*.05):0,petEl:ap&&BEATS[ap.def.el]===foeEl,
  cards:usesCards(ctx),peek:3,shieldAtk:rk('G3'),wind:rk('G4')>0,fs:rk('L4')>0,
  tlim:0,atk:0,armor:0,raged:false,armored:false,ink:!!cfg.ink&&!rk('S2'),heal:!!cfg.heal&&!rk('S4')};
 SC={kind:'battle',ctx};newQ();const v=$('v-scene');if(v)v.scrollIntoView({block:'start'})}
const curLimit=()=>Math.max(5,B.tlim-(B.raged&&!rk('S4')?3:0));
function stopTimer(){if(tick){clearInterval(tick);tick=null}}
function startTimer(){stopTimer();const id=B.id;B.t0=Date.now();B.tl=curLimit();
 tick=setInterval(()=>{if(!B||B.id!==id||B.lock||!SC||SC.kind!=='battle'){stopTimer();return}const left=B.tl*1000-(Date.now()-B.t0),el=$('tbar');
  if(el){el.style.width=Math.max(0,left/(B.tl*1000)*100)+'%';el.parentNode.classList.toggle('low',left<3000)}if(left<=0){stopTimer();answer(-1,null)}},100)}
function newQ(){if(!B)return;stopTimer();B.lock=false;B.used=false;B.itemUsed=false;const ctx=B.ctx;if(B.cards){newCards();return}
 if(ctx.kind==='tone'){const set=pick(TS),ti=Math.random()*4|0;B.q={type:'tone',w:{c:set[ti][0],p:set[ti][1],en:set[ti][2]},ans:ti,lang:'cmn'}}
 else{let w;
  if(ctx.kind==='minion'&&B.rev.length&&Math.random()<.2)w=pick(B.rev);
  else{if(!B.queue.length)B.queue=shuf(ctx.kind==='boss'?B.words.flatMap(x=>Array(1+Math.min(2,S.miss[x.c]||0)).fill(x)):B.words);w=B.queue.shift()}
  const src=B.words.length>=6?B.words:ALL,emo=[...new Map([...src,...ALL].filter(x=>x.e&&x.e!==w.e&&x.c!==w.c&&x.en!==w.en).map(x=>[x.e,x])).values()];let types=['mean','char','lis','py'];if(S.zhf){if(!w.e)types=['lis','py','lis','py'];else if(emo.length<3)types=['char','lis','py']}const type=pick(types);let opts,ans;
  if(type==='py'){const set=new Set([w.p]);shuf(toneVariants(w.p)).slice(0,2).forEach(x=>set.add(x));for(const o of shuf(src)){if(set.size>=4)break;set.add(o.p)}opts=shuf([...set].slice(0,4));ans=opts.indexOf(w.p)}
  else{const pool=S.zhf&&type==='mean'?shuf(emo).sort((a,b)=>(src.includes(b)?1:0)-(src.includes(a)?1:0)):shuf(src.filter(x=>x.c!==w.c&&x.en!==w.en));const others=pool.slice(0,3);opts=shuf([w,...others]);ans=opts.indexOf(w)}
  B.q={type,w,opts,ans,lang:'cmn'}}
 render();if(B.tlim)startTimer();setTimeout(()=>{if(B&&!B.lock)hear()},350)}
function hear(){if(!B||!B.q)return;const q=B.q;if(q.type==='tone')say(q.w.c,'cmn');else if(q.type==='lis')sayText(q.w.c,q.lang)}
const optsChars=(q,hint)=>`<div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-opt="${i}"><span class="zi" lang="zh-Hant" style="font-size:56px">${o.c}</span>${hint?`<span class="r">${py(o.p)}</span>`:''}</button>`).join('')}</div>`;
function renderBattle(){const q=B.q||{w:{}},w=q.w,f=B.foes[B.fi],ctx=B.ctx,sc=sceneOf(ctx),hint=S.hint&&!B.ink&&S.mode!=='yue',cap=ctx.kind==='capture';let body='';
 const P=(en,t)=>`<p>${en}</p>${subLine(PROMPTZH[t])}`;
 if(B.cards)body=cardBody();
 else if(q.type==='mean')body=`<div class="prompt"><button class="tilebtn" data-sayw="${w.c}" data-l="cmn" style="width:min(100%,130px)" aria-label="Hear it in Mandarin">${tiles(w.c)}</button>${hint?`<div class="say">${py(w.p)}</div>`:''}${P('What does it mean?','mean')}</div>
  <div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-opt="${i}" aria-label="${esc(o.en)}">${o.e?`<span class="e" aria-hidden="true">${o.e}</span>`:''}<span class="oen">${esc(o.en)}</span></button>`).join('')}</div>`;
 else if(q.type==='char')body=`<div class="prompt">${w.e?`<span class="big" aria-hidden="true">${w.e}</span>`:''}${P(`Find the character for “${esc(w.en)}”`,'char')}</div>${optsChars(q,hint)}`;
 else if(q.type==='lis')body=`<div class="prompt"><button class="play" data-act="hear" aria-label="Play it again">${SPK}</button><span class="tag">${q.lang==='yue'?'粵語 Cantonese':'國語 Mandarin'}</span>${P('Tap the character you hear.','lis')}</div>${optsChars(q,hint)}`;
 else if(q.type==='py')body=`<div class="prompt"><div style="width:min(100%,130px)">${tiles(w.c)}</div>${P('How do you say it in Mandarin?','py')}</div><div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-opt="${i}"><span class="pyo">${py(o)}</span></button>`).join('')}</div>`;
 else body=`<div class="prompt"><button class="play" data-act="hear" aria-label="Play the sound again">${SPK}</button><span class="tag">國語 Mandarin</span>${P('Which tone did you hear?','tone')}</div>
  <div class="opts">${['1st','2nd','3rd','4th'].map((n,i)=>`<button class="opt t${i+1}" data-opt="${i}">${contour(MT[i].k)}<span>${n} tone · ${['ā','á','ǎ','à'][i]}</span></button>`).join('')}</div>`;
 const helps=(B.owl>0||B.sniff>0)&&!cap&&B.phase!=='dodge'?`<div class="row" style="justify-content:center;margin-top:12px">${B.owl>0?`<button class="btn alt" data-act="owl">Magic Hint · ${B.owl} left</button>`:''}${B.sniff>0&&B.pet?`<button class="btn alt petbtn" data-act="sniff">${PET(B.pet.def)}Sniff · ${B.sniff} left</button>`:''}</div>`:'';
 const st=[];if(cap)st.push([`Capture: ${f.max-f.hp} of 3 · ${6-B.turn} tries left`,1]);
 if(ctx.kind==='boss'){const cf=B.cfg;if(B.tlim)st.push([`Timer ${curLimit()}s`]);if(B.atk)st.push([`Ink attack every ${B.atk} turns`]);if(cf.ink)st.push([B.ink?'Hints hidden':'Clear Eyes: hints on']);if(cf.heal)st.push([B.heal?'Heals on misses':'Healing sealed']);if(B.raged)st.push(['Angry!',1]);if(B.armor)st.push([`Ink Armor ${B.armor}`,1]);if(B.atk&&B.shieldAtk)st.push([`Ink Shield ${B.shieldAtk}`])}
 if(B.oil)st.push(['Lantern Oil ready',1]);if(B.guard)st.push([`Pet Guard ${B.guard}`]);if(B.elB&&!cap)st.push([`${ELEM[beaterOf(B.foeEl)].zh} beats ${ELEM[B.foeEl].zh}: ${Math.round(B.elB*100)}%`]);
 const bid=B.id+'-'+B.fi,panel=`${st.length?`<div class="status">${st.map(s=>`<span class="chip ${s[1]?'hot':''}">${s[0]}</span>`).join('')}</div>`:''}${B.tlim?'<div class="timer"><i id="tbar" style="width:100%"></i></div>':''}${body}<div class="btools">${helps}${B.phase==='dodge'?'':useBar()}</div>${B.cards?'':'<div class="fb" id="fb" aria-live="polite"></div>'}`,old=$('bstage');
 if(old&&old.dataset.bid===bid&&$('bpanel')){const bp=$('bpanel');bp.innerHTML=panel;bp.classList.toggle('inked',!!B.ink&&!!B.cfg.ink);bp.classList.remove('fresh');void bp.offsetWidth;bp.classList.add('fresh');drawHud();if(B.cards&&B.phase==='card')cardPaint();return}
 $('v-scene').innerHTML=`<div class="scene battle ${B.cards?'cardb':''}">${arena({...sc,bid,enter:B.fi>0,foe:f.m,minion:f.minion,petFoe:f.pet,foeName:f.minion?`Ink Blob ${B.fi+1}/${B.foes.length}`:cap?`Wild ${f.m.n} ${f.m.zh}`:f.m.n,hp:f.hp,maxhp:f.max,armor:B.armor,net:cap,hearts:cap?null:B.hearts,maxHearts:B.maxHearts,combo:B.combo,fa:B.flashAt,exit:1,el:B.foeEl})}
 <div class="panel paper ${B.ink&&B.cfg.ink?'inked':''}" id="bpanel">${panel}</div></div>`;drawHud();if(B.cards&&B.phase==='card')cardPaint()}
const label=q=>q.type==='tone'?`${q.w.c} ${q.w.p} (${q.w.en})`:`${q.w.c}${S.mode!=='yue'?' '+q.w.p:''} = ${q.w.en}`;
function speakQ(q){say(q.w.c,'cmn')}
function removeWrong(){if(B.cards){cardHint();return}const q=B.q;shuf([0,1,2,3].filter(k=>k!==q.ans)).slice(0,2).forEach(k=>{const el=document.querySelector(`[data-opt="${k}"]`);if(el){el.classList.add('gone');el.disabled=true}})}
function hitFoe(dmg,flash,src){const f=B.foes[B.fi];let txt;
 if(B.armor>0){if(flash){B.armor=0;txt='Armor broken!'}else if(src==='pet'){B.armor--;txt='Pet attack! −1 armor'}else if(rk('L3')){B.armor=Math.max(0,B.armor-rk('L3'));txt=`Armor −${rk('L3')}`}else txt='Clang! Armor!';
  fx(`${flash?'<div class="flash"></div>':''}<div class="dmg">${txt}</div>`,'hit','monSp');drawHud();return}
 f.hp-=dmg;txt=B.ctx.kind==='capture'?'Lantern net!':flash?`Lantern Flash! −${dmg}`:src==='pet'?`Pet attack! −${dmg}`:`−${dmg}`;
 fx(`${flash?'<div class="flash"></div>':''}<div class="dmg">${txt}</div>`,'hit','monSp');
 if(B.ctx.kind==='boss'&&f.hp>0&&f.hp<=f.max/2){
  if(B.cfg.rage&&!B.raged){B.raged=true;if(B.atk)B.atk=Math.max(2,B.atk-1);toast(`${f.m.n} is angry! Its attacks come faster!`)}
  if(B.cfg.armor&&!B.armored){B.armored=true;B.armor=B.cfg.armor;toast(`${f.m.n} grew Ink Armor! Break it with a Lantern Flash.`)}}
 drawHud()}
async function tryWind(){if(B.wind&&!B.windUsed){B.windUsed=1;B.hearts=2;drawHud();setFb('Second Wind! You get back up with 2 hearts!','再站起來！');await sleep(1500);return true}return false}
async function bossAttack(){const f=B.foes[B.fi];BFX.foeAttack();await sleep(560);
 if(B.shieldAtk>0){B.shieldAtk--;BFX.block();setFb(`${f.m.n} throws ink! Your Ink Shield blocks it.`,`${f.m.zh}丟墨水了！墨水盾擋住了！`)}
 else if(Math.random()<B.block){BFX.block();setFb(`${f.m.n} throws ink! Your Toughness blocks it.`,`${f.m.zh}丟墨水了！你擋住了！`)}
 else{B.hearts--;{BFX.ouch();BFX.text('−1 ♥','left');BFX.shake(6)}setFb(`${f.m.n} throws ink! −1 heart.`,`${f.m.zh}丟墨水了！`)}
 drawHud();await sleep(1400)}
async function answer(i,btn){if(!B||B.lock)return;B.lock=true;stopTimer();const id=B.id,q=B.q,ok=i===q.ans,f=B.foes[B.fi],cap=B.ctx.kind==='capture';
 const alive=()=>B&&B.id===id&&SC&&SC.kind==='battle',right=document.querySelector(`[data-opt="${q.ans}"]`),wc=q.w.c;
 if(ok){btn.classList.add('ok');B.combo++;B.correct++;const oil=!cap&&B.oil&&B.combo<B.flashAt,flash=!cap&&(B.combo>=B.flashAt||!!B.oil);if(flash)B.oil=0;let dmg=flash?B.flashDmg:1,en=oil?'Lantern Oil! ':'',zh=oil?'燈籠油！':'';
  if(!cap){if(B.fs&&!B.fsUsed){dmg=Math.max(dmg,3);B.fsUsed=1;en+='First Strike! ';zh+='先手！'}
   if(Math.random()<B.crit){dmg++;en+='Critical! ';zh+='爆擊！'}
   if(Math.random()<B.elB){dmg++;const bt=beaterOf(B.foeEl);en+=`${ELEM[bt].zh} beats ${ELEM[B.foeEl].zh}! `;zh+=`${ELEM[bt].zh}剋${ELEM[B.foeEl].zh}！`}}
  B.xp+=flash?15:10;B.dump++;const ch=pick(CHEER);if(!cap)BFX.strike(flash);else BFX.delay=120;hitFoe(cap?1:dmg,flash,'hero');
  let extra='';const sn=rk('G2')>=2?4:5;if(!cap&&rk('G2')&&B.combo%sn===0&&B.hearts<B.maxHearts){B.hearts++;extra=' Dumpling Snack: +1 heart!';drawHud()}
  setFb(`${en}${cap?'Lantern net! ':ch[0]+' '}${label(q)}${extra}`,`${zh}${cap?'燈籠網！':ch[1]}${wc}`);speakQ(q);
  if(B.petN&&B.correct%B.petN===0&&f.hp>0){await sleep(700);if(!alive())return;const pd=1+(Math.random()<B.petCrit?1:0)+(B.petEl?1:0);BFX.petShot();hitFoe(pd,false,'pet');
   const pe=document.querySelector('#heroSp .pet');if(pe){pe.classList.remove('happy');void pe.offsetWidth;pe.classList.add('happy')}}
  await sleep(1400)}
 else{if(btn)btn.classList.add('no');if(right)right.classList.add('ok');B.combo=0;B.lost++;
  if(q.type!=='tone'){S.miss[wc]=(S.miss[wc]||0)+1;B.queue.splice(1,0,q.w)}
  let blocked=false,healed=false;
  if(!cap){if(B.guard>0){B.guard--;blocked=true;BFX.block()}else{B.hearts--;fx('<div>−1 ♥</div>','hurt','heroSp')}if(B.heal&&f.hp<f.max){f.hp++;healed=true;setTimeout(()=>BFX.heal(),500)}}
  const lead=cap?'It dodged! ':blocked?`Your ${B.pet.def.en} guarded you! `:'Ouch! ';
  setFb(`${i<0?'Too slow! ':''}${lead}It was ${label(q)}.${healed?' The boss healed a little.':''}`,`${i<0?'太慢了！':''}${cap?'它躲開了！':blocked?'寵物保護了你！':''}答案是「${wc}」。${healed?'魔王補血了。':''}`);
  drawHud();speakQ(q);await sleep(2400)}
 if(!alive())return;
 if(cap){B.turn++;if(f.hp<=0)return caught();if(B.turn>=6)return escaped();return newQ()}
 if(f.hp<=0)return foeDown();
 if(B.hearts<=0&&!(await tryWind()))return ko();
 B.turn++;
 if(B.atk&&B.turn%B.atk===0){await bossAttack();if(!alive())return;if(B.hearts<=0&&!(await tryWind()))return ko()}
 if(!alive())return;newQ()}
async function foeDown(){const id=B.id;
 if(B.fi<B.foes.length-1){setFb('Pop! That Ink Blob ran away. Here comes the next one!','墨點跑走了！下一個來了！');BFX.pop();await sleep(1100);if(!B||B.id!==id)return;B.fi++;newQ()}
 else win()}
function rollLoot(ctx,first){const L=[],c=ctx.c||0;
 if(ctx.kind==='boss'){if(first)L.push(...BOSSDROP[c],'c1','c1');else if(Math.random()<.35)L.push(randGear(c));if(Math.random()<.5)L.push(randUse(c))}
 else if(ctx.kind==='tone'){if(first)L.push('c3','c3','c3');else if(Math.random()<.5)L.push(randUse(0))}
 else if(ctx.kind==='minion'){if(Math.random()<.5)L.push(randUse(c));if(Math.random()<.2)L.push(randGear(c))}
 const g={};L.filter(Boolean).forEach(id=>{g[id]=(g[id]||0)+1});let sold=0;Object.entries(g).forEach(([id,n])=>{sold+=addItem(id,n)});return{loot:Object.entries(g),sold}}
function win(){stopTimer();const ctx=B.ctx,id=ctx.node.id,first=!S.cleared[id],stars=B.lost===0?3:B.lost<=2?2:1,boss=ctx.kind==='boss',GF=gearFx();
 const gain=Math.round((B.xp+(boss?60:30))*(1+GF.xp)),dumps=B.dump+(boss?20:10)+GF.dump,before=level(),LT=rollLoot(ctx,first);
 S.xp+=gain;S.dump+=dumps;S.cleared[id]=Math.max(S.cleared[id]||0,stars);
 let egg=false;if(first&&(boss||(ctx.kind==='minion'&&ctx.node.st.i===2))){S.eggs++;egg=true}
 let petUp='';const a=activePet();if(a&&a.lv<PETMAX){a.st.bond++;if(a.st.bond>=a.lv*3){a.st.lv++;a.st.bond=0;petUp=`Your ${a.def.en} grew to level ${a.st.lv}!`}}
 if(boss&&first&&ctx.c<9)S.mapCh=ctx.c+1;
 let wild=null;if(ctx.kind==='minion'&&Math.random()<.4+GF.wild){const sp=WILD.find(w=>w.el===CH[ctx.c].el);wild=sp.id+(Math.random()<.08?'_g':'')}
 save();SC={kind:'victory',ctx,stars,gain,dumps,egg,petUp,first,wild,loot:LT.loot,sold:LT.sold,lv:level()>before};render();lvChip()}
function ko(){stopTimer();const before=level();S.xp+=B.xp;S.dump+=B.dump;save();SC={kind:'ko',ctx:B.ctx,lv:level()>before};render();lvChip()}
function caught(){stopTimer();const id=B.ctx.wild,dup=!!S.pets[id];if(dup)S.dump+=15;else{S.pets[id]={lv:1,bond:0,pts:{atk:0,def:0,agi:0,mag:0}};if(!S.activePet)S.activePet=id}
 S.xp+=B.xp;save();SC={kind:'caught',ctx:B.ctx,id,dup};render();lvChip();sayText(petDef(id).c)}
function escaped(){stopTimer();S.xp+=B.xp;save();SC={kind:'escaped',ctx:B.ctx,id:B.ctx.wild};render();lvChip()}


/* ---------- bag, equipment & shop ---------- */
let BAGSEL='',BAGF='all',sellArmed='';
const BAGFS=[['all','全部','All'],['wpn','武器','Weapons'],['armor','防具','Armor'],['acc','飾品','Accessories'],['use','道具','Items']];
const inF=(id,f)=>{const k=ITEMS[id].slot;return f==='all'||(f==='armor'?['head','body','feet'].includes(k):k===f)};
const rarTag=it=>it.slot==='use'?`<span class="rar" style="--rc:#b56a28"><span class="zi" lang="zh-Hant">道具</span> Item</span>`:`<span class="rar" style="--rc:${RAR[it.tier].c}"><span class="zi" lang="zh-Hant">${RAR[it.tier].zh}</span> ${RAR[it.tier].en}</span>`;
const lootChip=(id,n)=>{const it=itemOf(id);return `<button type="button" class="lootb r${it.tier}" data-sayw="${it.c}" aria-label="${esc(it.en)}${n>1?' times '+n:''}">${ICON(id)}<span class="zi" lang="zh-Hant">${it.c}</span>${n>1?`<b>×${n}</b>`:''}</button>`};
const nameChip=it=>`<button type="button" class="wchip iname" data-sayw="${it.c}" aria-label="Hear ${esc(it.en)}"><span class="zi" lang="zh-Hant">${it.c}</span>${S.mode!=='yue'?`<small>${py(it.p)}</small>`:''}${SPK}</button>`;
function slotBtn(k){const id=S.equip[k],it=id&&itemOf(id),L=SLOTS[k];
 return `<button type="button" class="eqslot ${it?'r'+it.tier:''} ${it&&BAGSEL===id?'on':''}" data-slot="${k}" aria-label="${L.en}: ${it?esc(it.en):'empty'}"><span class="sl"><span class="zi" lang="zh-Hant">${L.zh}</span> <span class="sle">${L.en}</span></span>${it?ICON(id):'<span class="empty"></span>'}<small class="zi" lang="zh-Hant">${it?it.c:'—'}</small></button>`}
function gearSum(){const G=gearFx(),o=[];STATS.forEach(s=>{if(G.st[s.id])o.push(`<span class="zi" lang="zh-Hant">${s.zh}</span> +${G.st[s.id]}`)});
 if(G.heart)o.push(`+${G.heart} heart`);if(G.flash)o.push(`Flash +${G.flash}`);if(G.xp)o.push(`+${Math.round(G.xp*100)}% XP`);if(G.dump)o.push(`+${G.dump} ${DUMP} per win`);if(G.wild)o.push('more wild pets');
 Object.entries(G.charm).forEach(([e,n])=>o.push(`<span class="zi" lang="zh-Hant">${ELEM[e].zh}</span> +${n}`));
 return o.length?o.map(x=>`<span class="gs">${x}</span>`).join(''):'<span class="tag">No gear bonus yet. Put something on!</span>'}
const tileOf=(id,shop)=>{const it=itemOf(id),n=icnt(id),e=nEq(id),lock=shop&&!chOpen(it.land);
 return `<button type="button" class="itile r${it.tier} ${BAGSEL===id?'on':''} ${lock?'lock':''}" data-item="${id}" aria-label="${esc(it.en)}${shop?(lock?', locked':`, costs ${it.cost} dumplings`):n>1?', '+n:''}">${ICON(id)}<span class="zi" lang="zh-Hant">${it.c}</span>${shop?(lock?`<small class="lk">${S.zhf?`第${it.land+1}地`:`第${it.land+1}地`}</small>`:`<small class="price">${DUMP}${it.cost}</small>`):''}${!shop&&n>1?`<b class="cnt">×${n}</b>`:''}${!shop&&e?'<i class="eqb">裝</i>':''}</button>`};
function itemSheet(){const it=itemOf(BAGSEL);if(!it)return '';const id=it.id,n=icnt(id),e=nEq(id),a=avail(id),gear=it.slot!=='use',ss=slotsFor(id),shop=!!it.cost,open=shop&&chOpen(it.land);
 const cur=gear&&it.slot!=='acc'&&S.equip[ss[0]]&&S.equip[ss[0]]!==id?itemOf(S.equip[ss[0]]):null;let btns='';
 if(gear&&a>0){if(it.slot==='acc'&&S.equip.acc1&&S.equip.acc2)btns+=['acc1','acc2'].map(k=>`<button class="btn go" data-equip="${id}" data-to="${k}">Swap for <span class="zi" lang="zh-Hant">${itemOf(S.equip[k]).c}</span></button>`).join('');
  else btns+=`<button class="btn go" data-equip="${id}"><span class="zi" lang="zh-Hant">裝備</span> Equip</button>`}
 if(gear&&e)btns+=`<button class="btn alt" data-unequip="${id}"><span class="zi" lang="zh-Hant">卸下</span> Take off</button>`;
 if(shop)btns+=open?`<button class="btn ${n?'alt':'go'}" data-buy="${id}" ${n>=ICAP?'disabled':''}><span class="zi" lang="zh-Hant">買</span> ${n>=ICAP?'Bag full':'Buy'} · ${DUMP}${it.cost}</button>`:`<button class="btn alt" disabled>Shop opens it in Land ${it.land+1}</button>`;
 if(a>0)btns+=`<button class="btn alt" data-sell="${id}"><span class="zi" lang="zh-Hant">賣</span> Sell · ${DUMP}${sellPrice(id)}</button>`;
 const k=KINDS[it.slot];
 return `<div class="isheet r${it.tier}" role="dialog" aria-label="${esc(it.en)}"><button class="mini x" data-act="closeitem" aria-label="Close">✕</button>
 <div class="ibig">${ICON(id)}</div><div class="ibody">${nameChip(it)}<div class="ien"><b>${esc(it.en)}</b> ${rarTag(it)} <small><span class="zi" lang="zh-Hant">${k.zh}</span> ${k.en}</small></div>
 <ul class="ifx">${fxLines(it).map(x=>`<li>${x}</li>`).join('')}</ul>${cur?`<p class="tag cmp">Now wearing <span class="zi" lang="zh-Hant">${cur.c}</span>: ${fxLines(cur).join(', ')}</p>`:''}
 <p class="tag own">${n?`You have ${n}${e?` · ${e} equipped`:''}`:"You don't have this yet."}${!gear&&n?' Use it from the item bar in battle.':''}</p><div class="row ibtns">${btns}</div></div></div>`}
function renderBag(){const L=S.look,M=MODELS[L.model],own=Object.keys(ITEMS).filter(id=>icnt(id)>0&&inF(id,BAGF)),shop=Object.keys(ITEMS).filter(id=>ITEMS[id].cost&&inF(id,BAGF));
 if(BAGSEL&&!ITEMS[BAGSEL])BAGSEL='';
 $('v-bag').classList.toggle('sheet',!!BAGSEL);$('toast').classList.toggle('top',!!BAGSEL);
 $('v-bag').innerHTML=`<div class="cg" id="bagwin"><div class="cg-title">背包 <small>Bag</small></div>
 <div class="cg-cols"><div><div class="frame"><h3>裝備 Equipment <span class="ptsl">${DUMP} ${S.dump}</span></h3>
  <div class="eqwin"><div class="eqcol">${slotBtn('head')}${slotBtn('body')}${slotBtn('feet')}</div>
  <div class="eqhero">${HERO()}<b>${esc(S.name)}</b><small><span class="zi" lang="zh-Hant">${M.zh}</span> · ${level()}級</small></div>
  <div class="eqcol">${slotBtn('wpn')}${slotBtn('acc1')}${slotBtn('acc2')}</div></div>
  <div class="gsum"><b>Gear bonus:</b> ${gearSum()}</div>${S.equip.head?`<button type="button" class="pill hgt ${S.look.hideHead?'':'on'}" data-act="togglehead" aria-pressed="${!S.look.hideHead}"><span class="zi" lang="zh-Hant">顯示帽子</span> Show headgear: <b>${S.look.hideHead?'Off':'On'}</b></button>`:''}</div>
</div>
 <div><div class="bagf" role="group" aria-label="Show">${BAGFS.map(([k,zh,en])=>`<button type="button" class="pill ${BAGF===k?'on':''}" data-bagf="${k}" aria-pressed="${BAGF===k}"><span class="zi" lang="zh-Hant">${zh}</span> ${en}</button>`).join('')}</div>
  <div class="frame" id="bagitems"><h3>物品 My items</h3>${own.length?`<div class="igrid">${own.map(id=>tileOf(id)).join('')}</div>`:'<p class="tag" style="margin:0">Nothing here yet.</p>'}</div>
  <div class="frame" id="shop"><h3>商店 Shop <span class="ptsl">${DUMP} ${S.dump}</span></h3>${shop.length?`<div class="igrid">${shop.map(id=>tileOf(id,1)).join('')}</div>`:'<p class="tag" style="margin:0">Nothing for sale here.</p>'}<p class="tag" style="margin:8px 0 0">Tap an item to see what it does. Tap Buy twice to buy it.</p></div><div class="frame"><h3>How to get gear</h3><ul class="brief" style="margin:0"><li>Buy it in the <b>商店 Shop</b> with dumplings. New gear appears as you open new lands.</li><li>Lantern stages sometimes drop <b>戰利品</b> loot.</li><li>Every boss gives a special reward the first time you win.</li><li>Your weapon changes to fit your job: 木 wood → 鐵 iron → 玉 jade → 金 gold → 龍 dragon.</li></ul></div></div></div></div>${itemSheet()}`}
const useOk=(id,cap)=>{const u=ITEMS[id].use;if(cap)return u==='hint'||u==='net';if(u==='net')return false;if(u==='time')return !!B.tlim;return true};
const useBar=()=>{if(!B)return '';const cap=B.ctx.kind==='capture',list=['c1','c2','c3','c4','c5'].filter(id=>icnt(id)>0&&useOk(id,cap));if(!list.length)return '';
 return `<div class="ubar"><span class="ubl"><span class="zi" lang="zh-Hant">道具</span> Items</span>${list.map(id=>{const it=ITEMS[id];return `<button type="button" class="ubtn" data-use="${id}" ${B.itemUsed||B.lock?'disabled':''} aria-label="Use ${it.en}, ${icnt(id)} left">${ICON(id)}<span class="zi" lang="zh-Hant">${it.c}</span><b>×${icnt(id)}</b></button>`}).join('')}</div>`};
function useItem(id){if(!B||B.lock||B.itemUsed||icnt(id)<1)return;const it=ITEMS[id],f=B.foes[B.fi];
 if(it.use==='heart'){if(B.hearts>=B.maxHearts){toast('Your hearts are already full!');return}B.hearts++;drawHud();fx('<div class="dmg left">+1 heart</div>','','heroSp');setFb('Yum! A warm bun. +1 heart.','好吃！包子讓你多一顆心。')}
 else if(it.use==='time'){B.tl+=6;setFb('A sip of hot tea. +6 seconds!','喝一口熱茶，多六秒！')}
 else if(it.use==='hint'){if(B.used){toast('You already used a hint on this question.');return}B.used=true;removeWrong();document.querySelectorAll('[data-act="owl"],[data-act="sniff"]').forEach(b=>b.disabled=true);setFb('Hint Scroll! Two wrong answers fly away.','提示卷！兩個錯的答案飛走了。')}
 else if(it.use==='flash'){if(B.oil){toast('Your lantern is already full of oil!');return}B.oil=1;setFb('Lantern Oil! Your next right answer is a Lantern Flash.','燈籠油！下一個對的答案會發出燈籠閃光。')}
 else if(it.use==='net'){f.hp--;drawHud();fx('<div class="dmg">Catch Net!</div>','hit','monSp');setFb('You threw a Catch Net! +1 capture.','你丟出捕網！')}
 S.items[id]--;B.itemUsed=true;save();sayText(it.c);const bar=document.querySelector('.ubar');if(bar)bar.outerHTML=useBar();
 if(it.use==='net'&&f.hp<=0){B.lock=true;const bid=B.id;setTimeout(()=>{if(B&&B.id===bid)caught()},900)}}

/* ---------- routing ---------- */
const VIEWS=['map','hero','pets','bag','book','sounds'];
function lvChip(){const p=points()+statLeft();$('lvchip').innerHTML=`${level()}級 · ${DUMP}${S.dump}${p?` <span class="pts" style="padding:0 8px">+${p}</span>`:''}`}
function render(){if(!(SC&&SC.kind==='battle'))stopTimer();if(!(SC&&SC.kind==='land'))stopLand();KN=learned();$('toast').classList.remove('top');
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===S.mode));document.querySelectorAll('.zhfb').forEach(b=>b.setAttribute('aria-pressed',!!S.zhf));
 document.querySelectorAll('nav.tabs a').forEach(a=>a.dataset.v===S.view&&!SC?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.body.classList.toggle('mapv',!SC&&S.view==='map');document.body.classList.toggle('immersive',!!SC&&SC.kind!=='create');$('v-scene').hidden=!SC;if(!SC)$('v-scene').innerHTML='';VIEWS.forEach(v=>$('v-'+v).hidden=!!SC||v!==S.view);lvChip();
 if(SC)renderScene();else({map:renderWorldMap,hero:renderHero,pets:renderPets,bag:renderBag,book:renderBook,sounds:renderSounds})[S.view]();if(!SC&&S.view==='map'){const m=document.querySelector('.wmap');if(m&&m.scrollWidth>m.clientWidth+4){const c=(S.world&&S.world.last)||0;m.scrollLeft=WPOS[c][0]/1000*m.scrollWidth-m.clientWidth/2}}}
function route(){const h=location.hash.slice(1);S.view=VIEWS.includes(h)?h:'map';
 if(SC&&SC.kind!=='create'&&!SC.keep){SC=null;B=null}window.scrollTo(0,0);render()}
function backToLand(){const ctx=SC&&SC.ctx;stopTimer();B=null;if(ctx&&typeof ctx.c==='number'&&chOpen(ctx.c))enterLand(ctx.c);else go('map')}
function go(view,anchor){SC=null;B=null;if(location.hash!=='#'+view)location.hash=view;else render();
 setTimeout(()=>{const a=anchor&&$(anchor);if(a)a.scrollIntoView({block:'start'});else window.scrollTo(0,0)},60)}
function begin(){frameStart();if(!S.name){story(PROLOGUE,{...NIGHT,foe:CH[9].boss,el:'w'},'mean',()=>{SC={kind:'create',step:0,fresh:1};render()},true)}
 route();if(GEARNEW&&S.name)setTimeout(()=>toast(GEARNEW>1?'New! Open the 背包 Bag tab. You got starter gear, plus a reward from every boss you already beat!':'New! Open the 背包 Bag tab. You got starter gear and a shop!'),900);if(migrated)setTimeout(()=>toast('Lantern Quest grew to 500 characters and ten lands! Your hero, pets and dumplings came along, and the map starts fresh.'),600)}
function rerenderHere(){const y=window.scrollY;if(SC&&SC.kind==='create')renderCreate();else if(S.view==='hero')renderHero();else if(S.view==='bag')renderBag();lvChip();window.scrollTo(0,y)}

/* ---------- events ---------- */
let resetArmed=false,respecArmed=false;
document.addEventListener('click',e=>{const lg=e.target.closest('g[data-land]');if(lg){if(!lg.classList.contains('locked'))enterLand(+lg.dataset.land);else toast('Beat the boss of the land before it to open this one!');return}
 const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
 if(d.poi!==undefined){walkTo(d.poi==='wild'?'wild':+d.poi);return}
 if(d.land!==undefined){enterLand(+d.land);return}
 if(t.closest('#settings')&&d.act&&!['reset','closesettings'].includes(d.act))$('settings').close();
 if(d.mode){S.mode=d.mode;save();render();if($('settings').open)openSettings();return}
 if(d.model!==undefined){const i=+d.model,M=MODELS[i];if(S.look.model===i)return;const keep=!(SC&&SC.kind==='create'),hs0=hsOf(),hc0=hcOf(),es0=esOf(),ms0=msOf();S.look.model=i;S.look.variant=0;S.look.es=keep?es0:null;S.look.ms=keep?ms0:null;S.look.hs=keep?hs0:null;S.look.hcol=keep?hc0:null;if(SC&&SC.kind==='create'){S.stats={...M.st};S.el={e:0,w:0,f:0,a:0,...M.el}}save();rerenderHere();sayText(M.zh);return}
 if(d.vshift){const n=MODELS[S.look.model].v.length;S.look.variant=(S.look.variant+ +d.vshift+n)%n;save();rerenderHere();sayText(OUTFIT[MODELS[S.look.model].v[S.look.variant].oi].w);return}
 if(d.face){const k=d.face,dd=+d.d,n=k==='es'?EYES.length:k==='ms'?MOUTHS.length:k==='skin'?SKIN.length:k==='race'?RACES.length:k==='hs'?HSTY.length:k==='hcol'?HAIRC.length:EYEC.length,cur=k==='es'?esOf():k==='ms'?msOf():k==='hs'?hsOf():k==='hcol'?hcOf():(S.look[k]||0);S.look[k]=(cur+dd+n)%n;save();rerenderHere();if(k==='race')sayText(RACES[S.look[k]].zh);if(k==='hs')sayText(HSTY[S.look.hs].zh);if(k==='hcol')sayText(HCN[S.look.hcol][0]+'色');return}
 if(d.gender2!==undefined){const g=+d.gender2,M=MODELS[S.look.model];if(M.g===g)return;const keep=!(SC&&SC.kind==='create'),es0=esOf(),ms0=msOf();S.look.model=M.prof*2+g;S.look.es=keep?es0:null;S.look.ms=keep?ms0:null;save();rerenderHere();sayText(g?'女孩':'男孩');return}
 if(d.el){const x=d.el,dd=+d.d;if(dd>0&&!canAddEl(x)){toast(elemTotal()>=10?'All 10 element points are used. Take one away first.':'You can only mix two neighbor elements: 地水, 水火, 火風 or 風地.');return}if(dd<0&&elemPts(x)<1)return;S.el[x]=elemPts(x)+dd;save();rerenderHere();sayText(ELEM[x].zh);return}
 if(d.look){const k=d.look,i=+d.i,f=lockInfo(k,i);
  if(f&&f.cost){if(!confirmBuy(k+i,f.cost))return;S.bought.push(k+i);toast('Unlocked!')}
  else if(f){toast(f.lv?`Reach level ${f.lv} to unlock this.`:'Beat Mo Mo in the Ink Tower to unlock this.');return}
  S.look[k]=i;save();rerenderHere();if(k==='lantern')sayText(OUTFIT[i].w);return}
 if(d.stat){const k=d.stat,dd=+d.d;if(dd>0&&statLeft()<1)return;if(dd<0&&svBase(k)<1)return;S.stats[k]=svBase(k)+dd;save();rerenderHere();return}
 if(d.pstat){const a=activePet(),k=d.pstat,dd=+d.d;if(!a)return;if(dd>0&&ppoints(a)<1){toast(`Feed your ${a.def.en} or win battles to level it up!`);return}if(dd<0&&!(a.st.pts[k]>0))return;a.st.pts[k]=(a.st.pts[k]||0)+dd;save();renderPets();return}
 if(d.pet){S.activePet=d.pet;save();renderPets();sayText(petDef(d.pet).c);return}
 if(d.skill){const br=SKILLS.find(b=>b.items.some(x=>x.id===d.skill)),t2=br.items.findIndex(x=>x.id===d.skill),it=br.items[t2],r=rk(it.id);
  if(r>=it.max){toast(`${it.n} is already at its top level.`);return}if(t2&&!rk(br.items[t2-1].id)){toast(`Learn ${br.items[t2-1].n} first.`);return}
  if(points()<1){toast('Level up to earn more skill points!');return}S.skills[it.id]=r+1;save();renderHero();lvChip();toast(`Learned ${it.n}${it.max>1?' (level '+(r+1)+')':''}!`);sayText(it.zh);return}
 if(d.use){useItem(d.use);return}
 if(d.item){BAGSEL=d.item;sellArmed='';rerenderHere();sayText(itemOf(d.item).c);return}
 if(d.slot){const id=S.equip[d.slot];if(id){BAGSEL=id;sellArmed='';rerenderHere();sayText(itemOf(id).c)}else{BAGF=d.slot.startsWith('acc')?'acc':d.slot==='wpn'?'wpn':'armor';BAGSEL='';rerenderHere();const g=$('bagitems');if(g)g.scrollIntoView({block:'start',behavior:'smooth'})}return}
 if(d.bagf){BAGF=d.bagf;rerenderHere();return}
 if(d.equip){const sl=equipItem(d.equip,d.to);if(sl){save();rerenderHere();const it=itemOf(d.equip);toast(`You put on the ${it.en}!`);sayText(it.c)}return}
 if(d.unequip){const k=Object.keys(S.equip).find(k=>S.equip[k]===d.unequip);if(k){S.equip[k]='';save();rerenderHere()}return}
 if(d.buy){const it=itemOf(d.buy);if(!it||!it.cost||!chOpen(it.land)||icnt(d.buy)>=ICAP)return;if(!confirmBuy('item'+d.buy,it.cost))return;addItem(d.buy);
  let msg=`You bought the ${it.en}!`;if(it.slot!=='use'&&slotsFor(d.buy).some(k=>!S.equip[k])){equipItem(d.buy);msg+=' You are wearing it now.'}save();rerenderHere();toast(msg);sayText(it.c);return}
 if(d.sell){const id=d.sell,it=itemOf(id);if(avail(id)<1)return;if(sellArmed!==id){sellArmed=id;toast(`Tap Sell again to sell the ${it.en} for ${sellPrice(id)} dumplings.`);setTimeout(()=>{if(sellArmed===id)sellArmed=''},4000);return}
  sellArmed='';S.items[id]--;S.dump+=sellPrice(id);if(!icnt(id))BAGSEL='';save();rerenderHere();toast(`Sold! +${sellPrice(id)} dumplings.`);return}
 if(d.sayw){sayText(d.sayw,d.l);return}
 if(d.say){say(d.say,d.sl);return}
 if(d.ch!==undefined){S.mapCh=+d.ch;save();renderMap();return}
 if(d.node!==undefined){play(S.mapCh,+d.node);window.scrollTo(0,0);return}
 if(d.book){S.bookSel=d.book;renderBook();sayWord(LOOK[d.book]);window.scrollTo({top:0,behavior:'smooth'});return}
 if(d.card!==undefined){cardTap(+d.card);return}
 if(d.block!==undefined){dodgePick(+d.block);return}
 if(d.opt!==undefined){answer(+d.opt,t);return}
 switch(d.act){
  case'snext':if(SC.i<SC.lines.length-1){SC.i++;render()}else SC.then();break;
  case'sback':SC.i--;render();break;
  case'cnext':if(SC.step<1){SC.step++;render();window.scrollTo(0,0)}break;
  case'cback':if(SC.step>0){SC.step--;render()}break;
  case'tnext':SC.i++;render();sayWord(SC.ctx.words[SC.i]);break;
  case'tback':SC.i--;render();break;
  case'fight':startBattle(SC.ctx);break;
  case'hear':hear();break;
  case'cgo':cardGo();break;
  case'peek':cardPeek();break;
  case'gphear':if(B&&B.deck&&B.deck.full)say(B.deck.full,'cmn');break;
  case'dghear':if(B&&B.dg)say(B.dg.w.c,'cmn');break;
  case'map':backToLand();break;
  case'settings':openSettings();break;
  case'closesettings':$('settings').close();break;
  case'world':stopLand();go('map');break;
  case'practicegame':startGame(SC.ctx);break;
  case'practicegame2':startGame(SC.ctx,SC.g);break;
  case'hwwatch':hwWatch();break;
  case'hwtrace':{const w=SC&&SC.kind==='train'?SC.ctx.words[SC.i]:LOOK[S.bookSel];if(w)hwTrace(w.c,()=>{if(SC&&SC.kind==='train'){const bd=document.querySelectorAll('.bead')[SC.i];if(bd)bd.classList.add('lit')}});break}
  case'skills':go('hero','skills');break;
  case'status':go('hero','status');break;
  case'topets':go('pets');break;
  case'bag':go('bag');break;
  case'zhf':S.zhf=!S.zhf;save();location.reload();break;
  case'togglehead':S.look.hideHead=!S.look.hideHead;save();rerenderHere();break;
  case'closeitem':BAGSEL='';sellArmed='';rerenderHere();break;
  case'retry':startBattle(SC.ctx);break;
  case'practice':SC={kind:'train',ctx:SC.ctx,i:0};render();sayWord(SC.ctx.words[0]);break;
  case'capture':{const ctx=SC.ctx;startBattle({...ctx,kind:'capture',wild:SC.wild});break}
  case'cont':{const ctx=SC.ctx;if(ctx.kind==='boss')story(CH[ctx.c].win,{...sceneOf(ctx),foe:CH[ctx.c].boss,el:CH[ctx.c].el},'happy',()=>go('map'));else if(ctx.kind==='tone')story(TONE.win,{...sceneOf(ctx),foe:TONE.boss,el:TONE.el},'happy',()=>enterLand(0));else enterLand(ctx.c);break}
  case'owl':if(!B||B.lock||B.used||B.owl<=0)break;B.owl--;B.used=true;removeWrong();t.remove();setFb('Magic Hint! Two wrong answers fly away.','魔法提示！');break;
  case'sniff':if(!B||B.lock||B.used||B.sniff<=0)break;B.sniff--;B.used=true;removeWrong();t.remove();setFb(`Sniff sniff! Your ${B.pet.def.en} found 2 wrong answers.`,'嗅一嗅！');
   {const pe=document.querySelector('#heroSp .pet');if(pe){pe.classList.remove('happy');void pe.offsetWidth;pe.classList.add('happy')}}break;
  case'pat':{const a=activePet();if(a){petFx();sayText(a.def.c)}break}
  case'feed':{const a=activePet();if(!a||a.lv>=PETMAX)break;if(S.dump<3){toast('You need 3 dumplings. Win battles to earn more!');break}
   S.dump-=3;a.st.bond++;let up=false;if(a.st.bond>=a.lv*3){a.st.lv++;a.st.bond=0;up=true}save();renderPets();lvChip();petFx();sayText(a.def.c);
   toast(up?`Your ${a.def.en} grew to level ${a.st.lv}! +2 pet stat points.`:`Yum! Your ${a.def.en} loves dumplings.`);break}
  case'hatch':{const left=PETS.filter(x=>!S.pets[x.id]);if(!S.eggs||!left.length||HATCH)break;const def=pick(left);
   S.eggs--;S.pets[def.id]={lv:1,bond:0,pts:{atk:0,def:0,agi:0,mag:0}};if(!S.activePet)S.activePet=def.id;save();HATCH={id:def.id,stage:0};renderPets();
   {const h=document.querySelector('.hatch');if(h)h.scrollIntoView({block:'center'})}
   setTimeout(()=>{if(HATCH){HATCH.stage=1;if(S.view==='pets'&&!SC){renderPets();const h2=document.querySelector('.hatch');if(h2)h2.scrollIntoView({block:'center'})}sayText(def.c)}},1700);break}
  case'hatchdone':HATCH=null;renderPets();break;
  case'buyegg':if(PETS.filter(x=>S.pets[x.id]).length+S.eggs>=PETS.length)break;if(confirmBuy('egg',40)){S.eggs++;save();renderPets();lvChip();toast('You bought a Lantern Egg!')}break;
  case'respec':if(!respecArmed){respecArmed=true;toast('Tap again to reset all skills. You get every point back.');setTimeout(()=>respecArmed=false,4000)}else{respecArmed=false;S.skills={};save();renderHero();lvChip();toast('Skills reset. Choose again!')}break;
  case'rename':SC={kind:'create',step:1};render();break;
  case'reset':if(!resetArmed){resetArmed=true;t.textContent='Tap again to erase all progress';setTimeout(()=>{resetArmed=false;const b=$('resetBtn');if(b)b.textContent='Start over'},4000)}
   else{resetArmed=false;const M=MODELS[0];Object.assign(S,{xp:0,cleared:{},name:'',look:{...LOOK0},bought:[],dump:0,pets:{},activePet:'',eggs:0,petsInit:false,skills:{},miss:{},mapCh:0,seen:{},stats:{...M.st},el:{e:0,w:0,f:0,a:0,...M.el}});giveStarter();HATCH=null;BAGSEL='';GEARNEW=0;save();begin()}break}});
document.addEventListener('submit',e=>{if(e.target.id!=='nameform')return;e.preventDefault();const v=$('nm').value.trim().slice(0,16);
 if(!v){$('nm').focus();return}const first=!S.name;S.name=v;save();
 if(first){S.eggs=(S.eggs||0)+1;S.petsInit=true;save();story(AFTERCREATE,{...NIGHT,foe:null},'mean',()=>go('pets'),true)}else go('hero')});
document.addEventListener('change',e=>{if(e.target.id==='hint'){S.hint=e.target.checked;save()}if(e.target.id==='subt'){S.sub=e.target.checked;save()}});
document.addEventListener('keydown',e=>{if(!SC||e.target.closest('input'))return;if(SC.kind==='train'){if(e.key==='ArrowRight'&&SC.i<SC.ctx.words.length-1){SC.i++;render();sayWord(SC.ctx.words[SC.i])}if(e.key==='ArrowLeft'&&SC.i>0){SC.i--;render()}}});
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{const lg=e.target.closest&&e.target.closest('g[data-land]');if(lg&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!lg.classList.contains('locked'))enterLand(+lg.dataset.land)}const pg=e.target.closest&&e.target.closest('g[data-pin]');if(pg&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pinGo()}});
zhStart();
begin();
