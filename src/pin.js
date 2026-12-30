/* ================= side quest: Pinyin Island 拼音島 ================= */
S.pin=S.pin&&S.pin.done?S.pin:{done:{},gift:0,intro:0};
const zE=(z,e)=>`<span class="zhx keepen" lang="zh-Hant">${z}</span> <span class="enx">${e}</span>`;
/* ---- letters: [letter, sound said by itself, example, mouth, tip zh, tip en] ---- */
const PSTOPS=[
{id:'p0',z:'聲調',e:'Tones',l:'ā á ǎ à',k:'tone',cards:[
 ['ā','媽','媽',1,'第一聲：高高平平，像唱歌。','1st tone: high and flat, like singing.'],
 ['á','麻','麻',2,'第二聲：往上走，像在問「啊？」','2nd tone: goes up, like asking “huh?”'],
 ['ǎ','馬','馬',3,'第三聲：先往下，再往上。','3rd tone: dips down, then comes up.'],
 ['à','罵','罵',4,'第四聲：很快往下，像說「不！」','4th tone: drops fast, like “No!”']]},
{id:'p1',z:'六個韻母',e:'Six vowels',l:'a o e i u ü',k:'f',cards:[
 ['a','啊','爸','open','嘴巴張得大大的。','Open your mouth wide.'],
 ['o','喔','婆','round','嘴巴圓圓的，像吹泡泡。','Make your lips round, like blowing a bubble.'],
 ['e','鵝','鵝','mid','嘴巴半開，聲音在喉嚨。','Mouth half open. The sound comes from your throat.'],
 ['i','衣','衣','smile','像微笑。自己一個的時候，寫成 yi。','Smile! When i is alone, it is written yi.'],
 ['u','屋','五','tiny','嘴巴小小圓圓。自己一個的時候，寫成 wu。','Tiny round lips. When u is alone, it is written wu.'],
 ['ü','魚','魚','tiny','舌頭像說 i，嘴巴變圓，跟粵語的「魚」一樣。自己一個的時候，寫成 yu。','Say i, then make your lips round, just like 魚 in Cantonese. Alone, it is written yu.']]},
{id:'p2',z:'嘴唇和舌尖',e:'Lips and tongue tip',l:'b p m f d t n l',k:'i',cards:[
 ['b','玻','八','lips','嘴唇輕輕打開，沒有風。','Lips pop open softly, with no puff of air.'],
 ['p','坡','跑','lips+','跟 b 一樣，可是要吹出一口氣。','Like b, but with a big puff of air.'],
 ['m','摸','貓','lips','閉上嘴巴，嗯——再打開。','Close your lips and hum, then open.'],
 ['f','佛','飛','bite','牙齒輕輕碰下面的嘴唇。','Top teeth touch your bottom lip.'],
 ['d','德','大','tip','舌尖碰上面，輕輕放開，沒有風。','Tongue tip taps the top, with no puff.'],
 ['t','特','兔','tip+','跟 d 一樣，可是要吹出一口氣。','Like d, but with a big puff of air.'],
 ['n','呢','牛','tip','舌尖頂住上面，聲音從鼻子出來。','Tongue tip up. The sound comes out of your nose.'],
 ['l','樂','鹿','tip','舌尖頂住上面，聲音從旁邊出來。不要跟 n 弄錯！','Tongue tip up. The sound slides out the sides. Don’t mix it up with n!']]},
{id:'p3',z:'喉嚨和微笑',e:'Throat and smile',l:'g k h j q x',k:'i',cards:[
 ['g','哥','狗','back','舌頭後面頂一下，沒有風。','The back of your tongue taps, with no puff.'],
 ['k','科','哭','back+','跟 g 一樣，可是要吹出一口氣。','Like g, but with a big puff of air.'],
 ['h','喝','火','back','從喉嚨輕輕吹氣。','Breathe out softly from your throat.'],
 ['j','雞','雞','smile','微笑著說，沒有風。','Smile and say it, with no puff.'],
 ['q','七','七','smile+','跟 j 一樣，可是要吹出一口氣。','Like j, but with a big puff of air.'],
 ['x','西','蝦','smile','微笑著，輕輕吹氣。','Smile and let the air hiss out.']]},
{id:'p4',z:'捲舌和平舌',e:'Curled and flat tongue',l:'zh ch sh r z c s',k:'i',cards:[
 ['zh','知','豬','curl','舌頭捲起來，沒有風。粵語沒有這個音。','Curl your tongue up, with no puff. Cantonese doesn’t have this one.'],
 ['ch','吃','車','curl+','舌頭捲起來，再吹出一口氣。','Curl your tongue up, then puff.'],
 ['sh','詩','書','curl','舌頭捲起來，一直輕輕吹氣，像說「噓」。','Curl your tongue up and say “shh”.'],
 ['r','日','日','curl','舌頭捲起來，喉嚨要動。粵語沒有這個音。','Curl your tongue up and buzz. Cantonese doesn’t have this one.'],
 ['z','資','嘴','flat','舌頭平平的，碰牙齒，沒有風。','Flat tongue behind your teeth, with no puff.'],
 ['c','雌','草','flat+','跟 z 一樣，可是要吹出一口氣。','Like z, but with a big puff of air.'],
 ['s','思','三','flat','舌頭平平的，像小蛇「嘶——」','Flat tongue, like a little snake: “sss”.']]},
{id:'p5',z:'好朋友韻母',e:'Vowel pairs',l:'ai ei ao ou…',k:'f',cards:[
 ['ai','哀','海','open','先說 a，再滑到 i。','Say a, then slide to i.'],
 ['ei','','飛','smile','先說 e，再滑到 i。','Say e, then slide to i.'],
 ['ao','凹','貓','open','先張大，再變圓。','Open wide, then go round.'],
 ['ou','歐','狗','round','先說 o，再滑到 u。','Say o, then slide to u.'],
 ['ie','耶','鞋','smile','先微笑，再打開。','Start with a smile, then open.'],
 ['üe','約','月','tiny','先說 ü，再打開。在 j、q、x、y 後面寫成 ue。','Say ü, then open. After j, q, x and y it is written ue.'],
 ['iu','優','球','round','先微笑，再變圓。','Start with a smile, then go round.'],
 ['ui','威','水','tiny','先圓圓的，再微笑。','Start round, then smile.']]},
{id:'p6',z:'鼻子的音',e:'Nose sounds',l:'an en ang ong…',k:'f',cards:[
 ['an','安','山','tip','最後舌尖頂住上面。','End with your tongue tip up.'],
 ['ang','骯','糖','open','最後嘴巴還是開的，聲音在鼻子。','Your mouth stays open. The end hums in your nose.'],
 ['en','恩','門','tip','先說 e，最後舌尖頂住上面。','Say e, then put your tongue tip up.'],
 ['eng','','燈','mid','先說 e，最後聲音在鼻子。','Say e, then hum in your nose.'],
 ['ong','','龍','round','嘴巴圓圓的，聲音在鼻子。','Round lips. The sound hums in your nose.'],
 ['in','音','心','smile','先微笑，最後舌尖頂住上面。','Smile, then put your tongue tip up.'],
 ['ing','鷹','星','smile','先微笑，最後聲音在鼻子。','Smile, then hum in your nose.'],
 ['ün','暈','雲','tiny','先說 ü，最後舌尖頂住上面。自己一個的時候，寫成 yun。','Say ü, then put your tongue tip up. Alone, it is written yun.']]},
{id:'p7',z:'大鐘',e:'The Great Bell',l:'全部一起',k:'all',cards:[]}];
/* words with a clear picture, used in the games */
const PWORDS='一二三四五六七八九十大小爸媽哥姐弟妹我王貝門椅燈日月星雲風雨雪電山水火田海樹花草葉果冬冷熱冰彩臉眼耳鼻嘴牙手腳心腿聽說走跑跳飛爬游吃喝睡哭笑洗貓狗牛羊豬雞鴨鵝馬兔虎熊象猴鹿狼獅狐鼠蛇鳥魚龍蟲蛙龜蝦蟹鯨鷹蜂蝶蟻蚊蛛蛋紅白黑黃藍綠紫飯菜肉麵包糖茶餅酸辣杯碗刀書筆紙衣鞋帽球傘箱錢愛歌唱車船機路橋鐘樓醫婆看開盤票人信林';
const PEMO={白:'🤍',鵝:'🦢',婆:'👵',麻:'🌿',罵:'😠',媽:'👩'},PXTRA={麻:['má','numb'],罵:['mà','scold']};
/* pictures that are too close to share one question */
const PTWIN=[['爸','王','我'],['鷹','鳥','飛'],['說','唱','歌'],['蛙','龜'],['小','大'],['狼','狐','狗'],['跑','走','跳','鞋'],['冷','冰','雪','冬'],['熱','火','日','辣'],['水','雨','海','魚','鯨'],['田','草','樹','葉','花'],['嘴','吃','笑','臉'],['碗','飯','麵'],['書','紙','筆'],['妹','弟','媽','姐','哥','婆'],['蟻','蟲','蛛','蚊','蜂'],['雞','鴨','鵝','鳥'],['書','字'],['眼','睡','哭'],['車','船','機'],['山','田'],['蛇','龍'],['熊','象'],['樓','門'],['星','月','日'],['醫','我','人','王'],['人','走','爸'],['看','眼'],['林','樹','草','葉','田','花'],['盤','飯','碗'],['開','門'],['信','書','紙'],['婆','媽'],['白','愛'],['吠','狗']];
const PINI=/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/;
const PTM='āáǎà|ōóǒò|ēéěè|īíǐì|ūúǔù|ǖǘǚǜ'.split('|'),PTB='aoeiuü';
const pBare=s=>[...s].map(c=>{const k=PTM.findIndex(g=>g.includes(c));return k<0?c:PTB[k]}).join('');
/* put the tone mark where it belongs: a or e first, then the o of ou, otherwise the last vowel */
function pTone(s,t){if(t<1||t>4)return s;let i=s.search(/[ae]/);if(i<0)i=s.indexOf('ou');if(i<0){for(let k=s.length-1;k>=0;k--)if(PTB.includes(s[k])){i=k;break}}return i<0?s:s.slice(0,i)+PTM[PTB.indexOf(s[i])][t-1]+s.slice(i+1)}
const pParse=p=>{const b=pBare(p),m=b.match(PINI),i=m?m[0]:'';return{i,f:b.slice(i.length),t:toneOf(p),b}};
/* every syllable that really exists, so wrong choices are always real sounds */
const PSYL={b:'a o ai ei ao an en ang eng i ie iao ian in ing u',p:'a o ai ei ao ou an en ang eng i ie iao ian in ing u',m:'a o e ai ei ao ou an en ang eng i ie iao iu ian in ing u',f:'a o ei ou an en ang eng u',d:'a e ai ei ao ou an ang eng ong i ie iao iu ian ing u uo ui uan un',t:'a e ai ao ou an ang eng ong i ie iao ian ing u uo ui uan un',n:'a e ai ei ao an en ang eng ong i ie iao iu ian in iang ing u uo uan ü üe',l:'a e ai ei ao ou an ang eng ong i ie iao iu ian in iang ing u uo uan un ü üe',g:'a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang',k:'a e ai ao ou an en ang eng ong u ua uo uai ui uan un uang',h:'a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang',j:'i ia ie iao iu ian in iang ing iong u ue uan un',q:'i ia ie iao iu ian in iang ing iong u ue uan un',x:'i ia ie iao iu ian in iang ing iong u ue uan un',zh:'a e i ai ao ou an en ang eng ong u ua uo uai ui uan un uang',ch:'a e i ai ao ou an en ang eng ong u uo uai ui uan un uang',sh:'a e i ai ei ao ou an en ang eng u ua uo uai ui uan un uang',r:'e i ao ou an en ang eng ong u uo ui uan un',z:'a e i ai ao ou an en ang eng ong u uo ui uan un',c:'a e i ai ao ou an en ang eng ong u uo ui uan un',s:'a e i ai ao ou an en ang eng ong u uo ui uan un'};
Object.keys(PSYL).forEach(k=>PSYL[k]=PSYL[k].split(' '));
const PICONF={b:'p m d',p:'b t f',m:'n b f',f:'h p b',d:'t b l',t:'d p k',n:'l m d',l:'n r d',g:'k h d',k:'g h t',h:'k f g',j:'q x zh',q:'j x ch',x:'q j sh',zh:'z ch j',ch:'c zh q',sh:'s x ch',r:'l sh n',z:'c zh s',c:'z ch s',s:'sh z c'};
const PFCONF={a:'e ai ao',o:'a u',e:'a u ai',i:'u a ie',u:'i ou e','ü':'u i',ai:'ei a ao',ei:'ai a i',ao:'ou a ai',ou:'ao u uo',ie:'i iao ei',ue:'ie u',iu:'iao ie i',ui:'uo ei u',an:'ang a ai',ang:'an ong ao',en:'an a ang',eng:'ang ong e',ong:'ang ou u',in:'ian i iu',ing:'iang i iao',un:'uan ong u',uo:'u ou a',ia:'ie iao',iao:'iu ao ie',ian:'iang ia ie',iang:'ian ang',uan:'uang un ua',uang:'uan ang',ua:'uo a',iong:'ong iu'};
/* pairs that sound nearly the same in the device voices are never the only difference */
const PSAME=new Set(['in|ing','ing|in','en|eng','eng|en','uan|uang','uang|uan']);
const pw=c=>{const w=LOOK[c],x=PXTRA[c];return w?{c,p:w.p,en:w.en,e:PEMO[c]||w.e}:x?{c,p:x[0],en:x[1],e:PEMO[c]}:null};
let PPOOL=null;const ppool=()=>PPOOL||(PPOOL=[...PWORDS].map(pw).filter(w=>w&&w.e).map(w=>({...w,...pParse(w.p)})));
/* spelled the way the lesson card shows it: ü hides as u after j q x */
const pFin=w=>/^[jqx]$/.test(w.i)&&/^u/.test(w.f)?'ü'+w.f.slice(1):w.i?w.f:({yi:'i',wu:'u',yu:'ü',yue:'üe',yun:'ün',ye:'ie',you:'iu',wei:'ui',yin:'in',ying:'ing',wo:'uo',ya:'ia',yao:'iao',yan:'ian',yang:'iang',wa:'ua',wan:'uan',wang:'uang'})[w.b]||w.b;
function pWordsFor(k){const st=PSTOPS[k],L=st.cards.map(c=>c[0]);
 if(st.k==='i')return ppool().filter(w=>L.includes(w.i));/* the i in 十 and 四 is a different sound from the ee in 雞 */
 if(st.k==='f')return ppool().filter(w=>L.includes(pFin(w))&&!(w.f==='i'&&/^(zh|ch|sh|r|z|c|s)$/.test(w.i)));return ppool()}
const pTwin=(a,b)=>a.c===b.c||a.p===b.p||a.e===b.e||PTWIN.some(g=>g.includes(a.c)&&g.includes(b.c));
/* wrong answers: same tone, one part swapped for a sound kids mix up with it */
function pWrong(w,part,n){const out=[],add=s=>{if(s&&s!==w.p&&!out.includes(s))out.push(s)};
 if(part==='t')return shuf([1,2,3,4].filter(t=>t!==w.t)).slice(0,n).map(t=>pTone(w.b,t));
 if(w.i){const ini=()=>{(PICONF[w.i]||'').split(' ').filter(i=>PSYL[i]&&PSYL[i].includes(w.f)).forEach(i=>add(i+pTone(w.f,w.t)))},fin=()=>{(PFCONF[w.f]||'').split(' ').filter(f=>PSYL[w.i].includes(f)&&!PSAME.has(w.f+'|'+f)).forEach(f=>add(w.i+pTone(f,w.t)))};
  if(part==='i'){ini();const a=out.splice(0);fin();return shuf(a).concat(shuf(out)).slice(0,n)}
  fin();const a=out.splice(0);ini();return shuf(a).concat(shuf(out)).slice(0,n)}
 shuf(['yi','wu','yu','ya','ye','wo','you','wai','yao','wei','yue','yan','wan','er','e']).filter(b=>b!==w.b&&!(w.b==='yu'&&b==='yue')).forEach(b=>add(pTone(b,w.t)));return out.slice(0,n)}
const PSAY=()=>{const m={};ALL.forEach(w=>{if(!m[w.p])m[w.p]=w.c});return m};let PSAYM=null;
/* say a syllable through a character that has exactly that sound */
const pSpeak=p=>{PSAYM=PSAYM||PSAY();if(PSAYM[p])say(PSAYM[p],'cmn');return !!PSAYM[p]};
/* ---- drawing helpers ---- */
function MOUTH(t){const puff=t.endsWith('+');t=t.replace('+','');const lip='#e4736f',dk='#7a1f2b',tg='#ff9aa0',sk='#ffdcb8',ed='#6b4a30';
 const o={open:[34,30],round:[20,22],mid:[32,15],smile:[42,9],tiny:[9,10],lips:[34,0],bite:[34,8],tip:[34,20],back:[34,20],curl:[28,22],flat:[36,12]}[t]||[30,14],[a,b]=o;
 let m='';if(b){m=`<clipPath id="mo${t}"><ellipse cx="80" cy="70" rx="${a}" ry="${b}"/></clipPath><ellipse cx="80" cy="70" rx="${a+7}" ry="${b+7}" fill="${lip}" stroke="${ed}" stroke-width="2.5"/><ellipse cx="80" cy="70" rx="${a}" ry="${b}" fill="${dk}"/><g clip-path="url(#mo${t})">`;
  if(['open','mid','smile','tip','back','curl','flat','bite'].includes(t))m+=`<rect x="${80-a}" y="${70-b-2}" width="${2*a}" height="${t==='smile'||t==='flat'||t==='bite'?b+2:9}" fill="#fff" stroke="#d8c8b8" stroke-width="1"/><path d="M${80-a*.5} ${70-b}v12M80 ${70-b}v12M${80+a*.5} ${70-b}v12" stroke="#d8c8b8" stroke-width="1.2"/>`;
  if(t==='smile'||t==='flat')m+=`<rect x="${80-a}" y="${70+1}" width="${2*a}" height="${b+2}" fill="#fff"/>`;
  if(t==='flat')m+=`<ellipse cx="80" cy="73" rx="20" ry="5" fill="${tg}"/>`;
  if(t==='open'||t==='mid')m+=`<ellipse cx="80" cy="${70+b}" rx="${a*.72}" ry="${b*.55}" fill="${tg}"/>`;
  if(t==='tip')m+=`<path d="M58 96Q60 60 80 56Q100 60 102 96Z" fill="${tg}" stroke="#d4606c" stroke-width="2"/>`;
  if(t==='back')m+=`<ellipse cx="80" cy="64" rx="22" ry="9" fill="${tg}" stroke="#d4606c" stroke-width="2"/><ellipse cx="80" cy="92" rx="28" ry="12" fill="#f0808a"/>`;
  if(t==='curl')m+=`<path d="M60 96Q56 62 78 58Q98 54 96 66Q94 74 84 70Q88 84 100 96Z" fill="${tg}" stroke="#d4606c" stroke-width="2"/>`;
  m+='</g>';if(t==='bite')m+=`<path d="M${80-a} 78Q80 ${96} ${80+a} 78" fill="${lip}" stroke="${ed}" stroke-width="2.5"/>`}
 else m=`<path d="M42 68Q62 56 80 64Q98 56 118 68Q98 88 80 86Q62 88 42 68Z" fill="${lip}" stroke="${ed}" stroke-width="2.5"/><path d="M42 68Q80 78 118 68" stroke="${ed}" stroke-width="2.5" fill="none"/>`;
 return `<svg class="mouth" viewBox="0 0 160 124" aria-hidden="true"><path d="M14 40Q14 6 80 6Q146 6 146 44Q146 118 80 118Q14 118 14 40Z" fill="${sk}" stroke="${ed}" stroke-width="3"/><path d="M70 26q10 10 20 0" stroke="${ed}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="34" cy="62" r="9" fill="#ff9aa0" opacity=".5"/><circle cx="126" cy="62" r="9" fill="#ff9aa0" opacity=".5"/>${m}${puff?'<g class="puff" stroke="#5aa0c8" stroke-width="4" fill="none" stroke-linecap="round"><path d="M116 88q14 2 24 14"/><path d="M104 98q10 6 14 18"/><path d="M124 76q14-2 28 4"/></g>':''}</svg>`}
const TPATH={1:'M20 34H180',2:'M20 100Q110 92 180 30',3:'M20 72Q70 128 104 112Q140 96 180 34',4:'M20 26Q90 44 180 112'};
const tpad=(t,cls)=>`<path class="${cls} t${t}" d="${TPATH[t]}" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round"/>`;
const PARROT=(m)=>MON({t:'parrot',c:'#4fae6a'},'happy');
const BELL=(st)=>{const on=st==='lit',lk=st==='locked',g=on?'#ffd34a':lk?'#b8aca0':'#c99a4a',d=on?'#c98a12':lk?'#8a7e74':'#8a5f22';
 return `<svg viewBox="0 0 120 150" class="pbell ${st}" aria-hidden="true">${on?'<circle cx="60" cy="84" r="58" fill="url(#lglow)"/>':''}<path d="M16 148V46h9v102zM95 148V46h9v102z" fill="#b8402f" stroke="#5a2a20" stroke-width="2"/><path d="M2 48Q60 22 118 48L110 28Q60 6 10 28Z" fill="#3f7a6a" stroke="#234a40" stroke-width="2.5"/><path d="M22 54H98V62H22Z" fill="#b8402f"/><g class="bswing"><path d="M56 60h8v10h-8z" fill="${d}"/><path d="M60 68Q82 70 84 100Q86 116 94 122H26Q34 116 36 100Q38 70 60 68Z" fill="${g}" stroke="${d}" stroke-width="3"/><path d="M48 80Q44 92 44 106" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity="${lk?.25:.65}"/><path d="M34 108H86" stroke="${d}" stroke-width="2.5"/><circle cx="60" cy="128" r="6.5" fill="${d}"/></g>${lk?'<g transform="translate(60 98)"><rect x="-9" y="-2" width="18" height="14" rx="3" fill="#5a4a44"/><path d="M-5 -2v-5a5 5 0 0 1 10 0v5" stroke="#5a4a44" stroke-width="3" fill="none"/></g>':''}</svg>`};
/* a soft bell when a bell lights up */
let PAC=null;function chime(){try{PAC=PAC||new(window.AudioContext||window.webkitAudioContext)();PAC.resume&&PAC.resume();const t=PAC.currentTime;[[523,1],[1046,.5],[1570,.22]].forEach(([f,v])=>{const o=PAC.createOscillator(),g=PAC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16*v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(g);g.connect(PAC.destination);o.start(t);o.stop(t+1.7)})}catch(e){}}
/* ---- state ---- */
const pDone=()=>PSTOPS.filter(s=>S.pin.done[s.id]).length,pOpen=k=>k===0||!!S.pin.done[PSTOPS[k-1].id];
const PINSC={c:3,place:'Pinyin Island 拼音島',foe:{n:'Bobo',zh:'波波',t:'parrot',c:'#4fae6a'},el:'a'};
const PINTRO=[['mon','Squawk! Welcome to Pinyin Island. I’m Bobo! I can copy any sound.','嘎！歡迎來到拼音島。我是波波！什麼聲音我都會學。'],
['mon','But Mo Mo splashed ink on our eight bells. Now nobody can hear the sounds!','可是墨墨把墨水潑在八個鐘上，現在大家都聽不到聲音了！'],
['bao','Pinyin tells you how to say a character. Learn the sounds and you can read any new word out loud!','拼音會告訴你字怎麼念。學會了這些聲音，新的字也念得出來！'],
['mon','Ring all eight bells and I’ll come with you on your adventure!','把八個鐘都敲響，我就跟你一起去冒險！']];
const PEND=[['mon','Gong! All eight bells are ringing! I can hear every sound again.','噹！八個鐘都響了！我又聽得到每個聲音了。'],
['mon','You did it, @! From now on, I’m coming with you. Squawk!','@，你做到了！從現在開始，我要跟你一起去冒險。嘎！']];
function pinGo(){const hub=()=>{SC={kind:'pin',sub:'hub'};render()};stopTimer();B=null;if(!S.pin.intro){S.pin.intro=1;save();story(PINTRO,PINSC,'happy',hub)}else hub()}
function pinStop(k){if(!pOpen(k)){toast('Ring the bell before this one first!','先敲響前一個鐘！');return}
 if(PSTOPS[k].cards.length){SC={kind:'pin',sub:'learn',k,sel:0,seen:{0:1}};render();pinCardSay(k,0)}else pinPlay(k)}
function pinCardSay(k,i){const c=PSTOPS[k].cards[i];if(c[1]&&c[1]!==c[2]){say(c[1],'cmn');say(c[2],'cmn',true)}else say(c[2],'cmn')}
const PLANS={tone:'DHDDHDHD',i:'HBHRBHRB',f:'HRHBRHBR',all:'DHBRHBRDBR'};
function pinPlay(k){const st=PSTOPS[k],base=pWordsFor(k),L=st.cards.map(c=>c[0]);let last=[];
 /* spread the questions over all the letters of this stop */
 const take=(ok,want)=>{let p=base.filter(w=>ok(w)&&!last.includes(w.c));if(want){const q=p.filter(want);if(q.length)p=q}if(!p.length)p=base.filter(ok);const w=pick(p);last.push(w.c);if(last.length>14)last.shift();return w};
 const order=shuf(L).concat(shuf(L));
 const rounds=[...PLANS[st.k]].map((g,i)=>{const lt=order[i%order.length],want=st.k==='i'?w=>w.i===lt:st.k==='f'?w=>pFin(w)===lt:null;
  const single=st.k==='tone'?w=>w.b.length<=3:()=>1;
  let ok=w=>w.t<5&&single(w);if(g==='B')ok=w=>w.t<5&&!!w.i;const w=take(ok,want),part=st.k==='tone'?'t':st.k==='i'?'i':st.k==='f'?'f':pick(w.i?['i','f','t']:['t']);return{g,w,part}});
 SC={kind:'pin',sub:'play',k,rounds,r:0,miss:0,bad:0,lock:0};render();pinAsk()}
function pinAsk(){const q=SC.rounds[SC.r];if(q.g!=='R')setTimeout(()=>{if(SC&&SC.sub==='play'&&SC.rounds[SC.r]===q&&!SC.lock)say(q.w.c,'cmn')},350)}
/* ---- rendering ---- */
const pinTop=(z,e,extra)=>`<div class="phead"><button class="btn alt hudb" data-pin="${SC.sub==='hub'?'leave':'hub'}">◀ <span class="zi" lang="zh-Hant">${SC.sub==='hub'?'地圖':'拼音島'}</span></button><h2 class="bi">${zE(z,e)}</h2><div class="pright">${extra||''}${GEARB}</div></div>`;
function renderPin(){const v=$('v-scene');if(SC.sub==='hub')return pinHub(v);if(SC.sub==='learn')return pinLearn(v);if(SC.sub==='done')return pinDone(v);return pinRound(v)}
/* land: 1200x780, portrait: 800x1060 */
const PPOS={l:[[165,560],[330,430],[500,585],[655,440],[830,590],[985,455],[840,300],[515,235]],p:[[190,850],[430,890],[620,760],[390,690],[180,590],[420,500],[620,390],[340,300]]};
function pinArt(m){const W=m==='l'?1200:800,H=m==='l'?780:1060,r=RNG(77),P0=PPOS[m],hz=m==='l'?250:300;
 const isl=m==='l'?'M60 600C20 470 170 340 340 330C420 200 560 160 700 180C860 180 960 220 1040 330C1170 400 1190 560 1080 640C940 740 640 720 480 716C300 730 110 720 60 600Z':'M90 880C40 760 80 600 90 520C130 330 260 220 420 230C600 230 730 330 720 500C760 640 740 800 700 880C620 980 200 990 90 880Z';
 const road=P0.map(([x,y],i)=>{if(!i)return `M${x} ${y+8}`;const[a,b]=P0[i-1];return `Q${(a+x)/2+(i%2?-26:26)} ${(b+y)/2+30} ${x} ${y+8}`}).join('');
 let sea='';for(let i=0;i<W*H/9000;i++){const x=r()*W,y=hz+20+r()*(H-hz-20);sea+=`<path d="M${F1(x)} ${F1(y)}q10 -5 20 0t20 0" stroke="#fffdf6" stroke-width="2.4" fill="none" opacity=".5"/>`}
 const palm=(x,y,s)=>`<path d="M${x-5*s} ${y}Q${x+8*s} ${y-50*s} ${x+2*s} ${y-96*s}h${9*s}Q${x+20*s} ${y-50*s} ${x+8*s} ${y}Z" fill="#a8744f"/>${[[-52,-8],[-40,-34],[-6,-46],[34,-38],[56,-12],[30,6],[-26,8]].map(([dx,dy],i)=>`<path d="M${x+6*s} ${y-96*s}Q${x+(dx*.5+6)*s} ${y+(-96+dy-14)*s} ${x+(dx+6)*s} ${y+(-90+dy*.5)*s}Q${x+(dx*.5+6)*s} ${y+(-90+dy*.6)*s} ${x+6*s} ${y-90*s}Z" fill="${i%2?'#5f9f52':'#79b45c'}"/>`).join('')}<circle cx="${x+2*s}" cy="${y-88*s}" r="${6*s}" fill="#8a5a2b"/><circle cx="${x+13*s}" cy="${y-86*s}" r="${6*s}" fill="#7a4a22"/>`;
 const D=m==='l'?[[palm,110,520,1],[palm,1105,560,1],[palm,420,350,.8],[palm,930,690,.95],[palm,700,300,.7]]:[[palm,110,800,.95],[palm,700,900,.95],[palm,240,480,.8],[palm,690,640,.8],[palm,560,310,.7]];
 const huts=m==='l'?P.house(225,700,70,46,'#f4ead6','#c8602e')+P.house(1010,360,60,42,'#f1dcc0','#4f6f8f')+P.house(650,690,64,42,'#f4ead6','#3f7a6a'):P.house(520,940,70,46,'#f4ead6','#c8602e')+P.house(150,430,60,42,'#f1dcc0','#4f6f8f')+P.house(560,600,60,40,'#f4ead6','#3f7a6a');
 let bits='';for(let i=0;i<16;i++){const[x,y]=P0[i%8];bits+=P.flowers(F1(x+(i<8?70:-76)),F1(y+30+r()*16),5,['#f7b6c8','#fff4b0','#ffffff','#f3a03a','#e8453c'],r)}
 for(let i=0;i<14;i++){const a=r()*6.28;bits+=P.bush(F1(W/2+Math.cos(a)*W*.36),F1((m==='l'?470:620)+Math.sin(a)*(m==='l'?200:290)),.7,'#7fb05c')}
 return `<rect width="${W}" height="${H}" fill="#bfe3ea"/><rect width="${W}" height="${hz}" fill="#fdeccb"/><rect y="${hz-90}" width="${W}" height="90" fill="#fff6e0" opacity=".7"/><g>${P.cloud(W*.16,96,1)}${P.cloud(W*.8,120,1.1)}${P.cloud(W*.55,70,.7)}</g>
 <g filter="url(#wcs)"><rect y="${hz}" width="${W}" height="${H-hz}" fill="#7fc0d0"/><rect y="${hz+(H-hz)*.45}" width="${W}" height="${(H-hz)*.6}" fill="#5aa6bd" opacity=".55"/></g>${sea}${P.boat(m==='l'?95:90,m==='l'?330:400,'#c8602e')}${P.boat(m==='l'?1120:720,m==='l'?300:240,'#8a5a2b')}
 <g filter="url(#wcs)"><path d="${isl}" fill="#f3dfae" stroke="#fff6da" stroke-width="16"/><g transform="translate(${W*.045} ${H*.045}) scale(.91)"><path d="${isl}" fill="#a9cc7a"/></g><path d="${isl}" transform="translate(${W*.12} ${H*.1}) scale(.76)" fill="#bcd98a" opacity=".8"/></g>
 <path d="${road}" stroke="#e8cf95" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${road}" stroke="#b98a55" stroke-width="4" stroke-dasharray="3 15" fill="none" stroke-linecap="round" opacity=".8"/>
 <g filter="url(#wc)">${huts}${D.map(d=>d[0](d[1],d[2],d[3])).join('')}${bits}</g>`}
const PBAKE={};
function pinHub(v){const n=pDone(),nxt=PSTOPS.findIndex((s,k)=>pOpen(k)&&!S.pin.done[s.id]);
 v.innerHTML=`<div class="pinhub"><div class="pisl" id="pisl"><div class="pbg" id="pbg"></div>${PSTOPS.map((s,k)=>{const d=S.pin.done[s.id]||0,st=d?'lit':pOpen(k)?'open':'locked';return `<button class="pstop ${st} ${k===7?'great':''} ${k===nxt?'next':''}" data-pin="stop" data-k="${k}" aria-label="${s.e}${st==='locked'?', locked':''}">${BELL(st)}<span class="ptag ${st}"><b class="zi" lang="zh-Hant">${s.z}</b><small class="keepen pyl" lang="zh-Latn">${k===7?'<span class="zi" lang="zh-Hant">全部</span>':s.l}</small>${d?`<i>${'★'.repeat(d)}${'☆'.repeat(3-d)}</i>`:k===nxt?'<i class="zi">來這裡！</i>':''}</span></button>`}).join('')}
  <button class="pguide" data-pin="guide" id="pguide" aria-label="Bobo the parrot">${PARROT()}</button></div>
  <div class="ptopbar">${pinTop('拼音島','Pinyin Island',`<span class="pcount">🔔 ${n}/8</span>`)}</div>
  <div class="pbub bi" id="pbub">${n===8?zE('八個鐘都響了！想練習哪一個？','All eight bells are ringing! Which one do you want to practice?'):n===0?zE('先敲第一個鐘吧！','Let’s ring the first bell!'):zE(`還有 ${8-n} 個鐘，加油！`,`${8-n} bell${n===7?'':'s'} to go. You can do it!`)}</div></div>`;
 const place=()=>{const h=v.querySelector('.pinhub'),el=$('pisl');if(!h||!el)return;const r={w:h.clientWidth,h:h.clientHeight},m=r.w>r.h?'l':'p',W=m==='l'?1200:800,H=m==='l'?780:1060,k=Math.max(r.w/W,r.h/H),ox=(r.w-W*k)/2,oy=(r.h-H*k)/2;
  /* keep every bell on screen: squeeze positions toward the middle if the picture is cropped */
  const bw=Math.max(r.w<500?70:84,Math.min(132,118*k)),mx=bw*.62,top=Math.max(64,bw*1.0)+44,bot=r.h-Math.max(30,bw*.35);
  el.querySelectorAll('.pstop').forEach((b,i)=>{const[x,y]=PPOS[m][i];b.style.left=Math.max(mx,Math.min(r.w-mx,ox+x*k))+'px';b.style.top=Math.max(i===7?bw*.92+(S.zhf?136:112):top,Math.min(bot,oy+y*k))+'px';b.style.setProperty('--bw',(i===7?bw*1.25:bw)+'px')});
  const gi=nxt<0?7:nxt,gb=el.querySelectorAll('.pstop')[gi],gx=parseFloat(gb.style.left),gy=parseFloat(gb.style.top),g=$('pguide');const left=gx>r.w*.5;g.style.left=Math.max(bw*.5,Math.min(r.w-bw*.5,gx+(left?-1:1)*bw*1.02))+'px';g.style.top=gy+'px';g.style.setProperty('--bw',bw*.95+'px');g.classList.toggle('flip',!left);
  const bg=$('pbg');if(bg.dataset.m!==m){bg.dataset.m=m;if(PBAKE[m])bg.innerHTML=`<img src="${PBAKE[m]}" alt="">`;else{const inner=pinArt(m);bg.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;bake(inner,0,0,W,H,1.6).then(c=>{PBAKE[m]=c.toDataURL('image/jpeg',.9);const b=$('pbg');if(b&&b.dataset.m===m)b.innerHTML=`<img src="${PBAKE[m]}" alt="">`}).catch(()=>{})}}};
 place();const ro=new ResizeObserver(()=>{if($('pisl'))place();else ro.disconnect()});ro.observe(v.querySelector('.pinhub'))}
/* show a syllable with one part picked out */
const pMark=(w,part)=>{const s=w.p,i=w.i;if(part==='i'&&i)return `<span class="t${w.t}"><u>${i}</u>${s.slice(i.length)}</span>`;if(part==='f'&&i)return `<span class="t${w.t}">${i}<u>${s.slice(i.length)}</u></span>`;return `<span class="t${w.t}">${s}</span>`};
function pinLearn(v){const st=PSTOPS[SC.k],c=st.cards[SC.sel],w=pw(c[2]),pp={...w,...pParse(w.p)},tone=st.k==='tone',all=Object.keys(SC.seen).length>=st.cards.length;
 v.innerHTML=`<div class="gamewrap paper pinw">${pinTop(st.z,st.e)}
 <div class="plearn"><div class="pcard"><div class="pbigl keepen ${tone?'t'+c[3]:''}" lang="zh-Latn">${c[0]}</div>
   ${tone?`<svg class="pton t${c[3]}" viewBox="0 0 200 140" aria-hidden="true"><path d="M8 20H192M8 53H192M8 86H192M8 120H192" stroke="#e2cfae" stroke-width="2"/>${tpad(c[3],'tdraw')}</svg>`:MOUTH(c[3])}
   <p class="ptip bi">${zE(c[4],c[5])}</p>
   <button class="pex" data-pin="hear" aria-label="Hear it again"><span class="pe">${w.e}</span><span class="zi nopy" lang="zh-Hant">${w.c}</span><span class="keepen pp">${pMark(pp,tone?'t':st.k)}</span>${SPK}</button></div>
  <div class="pgrid n${st.cards.length}">${st.cards.map((x,i)=>`<button class="pkey ${i===SC.sel?'on':''} ${SC.seen[i]?'seen':''}" data-pin="card" data-i="${i}" aria-label="Sound ${x[0]}"><b class="keepen ${tone?'t'+x[3]:''}" lang="zh-Latn">${x[0]}</b><small>${pw(x[2]).e} <span class="zi" lang="zh-Hant">${x[2]}</span></small></button>`).join('')}</div></div>
 <div class="navr"><p class="tag bi" style="margin:0 auto 0 0">${zE(all?'都聽過了，去敲鐘吧！':'點每一個，聽聽看，跟著念。',all?'You heard them all. Go ring the bell!':'Tap each one, listen, and say it too.')}</p><button class="btn ${all?'go':'alt'} bi" data-pin="play">${zE('去敲鐘','Ring the bell')} ▶</button></div></div>`}
const PQ={D:['聽一聽，用手指畫出聲調。','Listen. Draw the tone with your finger.'],Ht:['你聽到哪一個聲調？','Which tone do you hear?'],H:['你聽到哪一個？','Which one do you hear?'],B:['聽一聽，把聲音拼起來。','Listen, then put the sound together.'],R:['念念看，是哪一個？','Read it out loud. Which one is it?']};
function pinRound(v){const q=SC.rounds[SC.r],w=q.w,g=q.g,st=PSTOPS[SC.k];
 if(!q.opts){if(g==='H')q.opts=shuf([w.p,...pWrong(w,q.part,3)]);
  if(g==='R'){const pool=shuf(ppool().filter(x=>!pTwin(x,w))),near=pool.filter(x=>x.i===w.i||x.f===w.f),o=[w];[...near.slice(0,2),...pool].forEach(x=>{if(o.length<4&&!o.some(y=>pTwin(x,y)))o.push(x)});q.opts=shuf(o)}
  if(g==='B'){const okI=(PICONF[w.i]||'').split(' ').slice(0,3),all=Object.keys(PFCONF),conf=(PFCONF[w.f]||'').split(' ').filter(f=>!PSAME.has(w.f+'|'+f)&&f),fs=[...new Set(conf.concat(shuf(['a','ao','i','u','an','e'])))].filter(f=>f!==w.f).slice(0,3);
   q.is=shuf([w.i,...okI.slice(0,3)]);q.fs=shuf([w.f,...fs]).map(f=>pTone(f,w.t));q.pi=q.pf=null}}
 const Q=g==='H'&&q.part==='t'?PQ.Ht:PQ[g],word=`<div class="pword"><span class="pe">${w.e}</span><span class="zi nopy" lang="zh-Hant">${w.c}</span></div>`;
 const hear=`<button class="play" data-pin="again" aria-label="Hear it again">${SPK}</button>`;let mid='',opt='';
 if(g==='D'){mid=`<div class="pshow">${hear}${word}<div class="psyl keepen" id="psyl">${w.b}</div></div>`;
  opt=`<div class="dpadw"><svg class="dpad" id="dpad" viewBox="0 0 200 140" preserveAspectRatio="none" role="img" aria-label="Tone drawing pad"><path d="M0 20H200M0 53H200M0 86H200M0 120H200" stroke="#e2cfae" stroke-width="1.6"/><g id="dghost"></g><path id="dline" d="" fill="none" stroke="#3d2618" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="dhint" id="dhint"><span class="zi" lang="zh-Hant">從左邊畫到右邊</span> ✏️</span></div>
  <div class="tbtns">${[1,2,3,4].map(t=>`<button class="tbtn t${t}" data-pin="tone" data-t="${t}" aria-label="Tone ${t}"><svg viewBox="0 0 200 140" aria-hidden="true">${tpad(t,'')}</svg></button>`).join('')}</div>`}
 else if(g==='H'){mid=`<div class="pshow">${hear}${word}</div>`;opt=`<div class="popts">${q.opts.map(o=>`<button class="pans" data-pin="opt" data-o="${o}"><span class="keepen t${toneOf(o)}" lang="zh-Latn">${o}</span></button>`).join('')}</div>`}
 else if(g==='R'){mid=`<div class="pshow"><div class="psyl big keepen t${w.t}">${w.p}</div></div>`;opt=`<div class="popts pics">${q.opts.map(o=>`<button class="pans" data-pin="pic" data-c="${o.c}" aria-label="${esc(o.en)}"><span class="pe">${o.e}</span></button>`).join('')}</div>`}
 else{mid=`<div class="pshow">${hear}${word}<div class="pslots keepen t${w.t}" id="pslots"><span class="pslot" id="psi">${q.pi||''}</span><i>+</i><span class="pslot" id="psf">${q.pf||''}</span></div></div>`;
  opt=`<div class="ptiles"><div class="ptr">${q.is.map(x=>`<button class="ptile ini" data-pin="ini" data-x="${x}"><span class="keepen">${x}</span></button>`).join('')}</div><div class="ptr">${q.fs.map(x=>`<button class="ptile fin" data-pin="fin" data-x="${x}"><span class="keepen">${x}</span></button>`).join('')}</div></div>`}
 v.innerHTML=`<div class="gamewrap paper pinw">${pinTop(st.z,st.e,`<div class="pbeads" aria-label="Round ${SC.r+1} of ${SC.rounds.length}">${SC.rounds.map((_,i)=>`<i class="${i<SC.r?'lit':i===SC.r?'cur':''}"></i>`).join('')}</div>`)}
 <div class="pround g${g}"><div class="pside"><div class="ppar" id="ppar">${PARROT()}</div><p class="pq bi">${zE(Q[0],Q[1])}</p></div><div class="pmain">${mid}${opt}<div class="pfb" id="pfb" role="status"></div></div></div></div>`;
 if(g==='D')padStart()}
/* ---- answers ---- */
function pinFb(z,e,ok){const f=$('pfb');if(f){f.className='pfb bi '+(ok?'good':'try');f.innerHTML=zE(z,e)}}
function pinRight(){const q=SC.rounds[SC.r],w=q.w,me=SC;SC.lock=1;const pr=document.querySelector('#ppar .bs');if(pr){pr.classList.add('a-joy');setTimeout(()=>pr.classList.remove('a-joy'),1300)}
 const s=document.querySelector('.pshow');if(s){sparkleAt(s);s.innerHTML=`<div class="pword win"><span class="pe">${w.e}</span><span class="zi nopy" lang="zh-Hant">${w.c}</span><span class="psyl keepen">${pMark(w,q.part)}</span></div>`}
 const cur=document.querySelector('.pbeads .cur');if(cur)cur.className='lit';pinFb(pick(['答對了！','好棒！','真厲害！','聽得真清楚！']),`Yes! ${w.p} = ${w.en}`,1);say(w.c,'cmn');
 setTimeout(()=>{if(SC!==me)return;SC.lock=0;SC.bad=0;if(++SC.r>=SC.rounds.length)pinFinish();else{render();pinAsk()}},1900)}
function pinWrong(el,p){if(!SC.bad)SC.miss++;SC.bad++;if(el){el.classList.remove('wob');void el.offsetWidth;el.classList.add('wob','no')}const w=SC.rounds[SC.r].w,me=SC,r=SC.r;
 const said=p&&pSpeak(p);/* in a reading question the answer stays silent until the second miss */
 if(SC.rounds[r].g!=='R'||SC.bad>=2)setTimeout(()=>{if(SC===me&&SC.r===r&&!SC.lock)say(w.c,'cmn')},said?1300:250);
 pinFb(said?'不太一樣，再聽一次。':'再聽一次，試試看！',said?`That one is ${p}. Listen again.`:'Listen again and try once more.')}
function pinHint(sel){if(SC.bad>=2){const e=document.querySelector(sel);if(e)e.classList.add('tip1')}}
function pinTone(t,el){if(SC.lock)return;const q=SC.rounds[SC.r];if(t===q.w.t){const g=$('dghost');if(g)g.innerHTML=tpad(t,'tdraw');const l=$('dline');if(l)l.setAttribute('d','');pinRight()}
 else{const p=pTone(q.w.b,t);pinWrong(el||document.querySelector('.dpadw'),p);const l=$('dline');setTimeout(()=>{if(l)l.setAttribute('d','')},500);if(SC.bad>=2){const g=$('dghost');if(g)g.innerHTML=`<g opacity=".28">${tpad(q.w.t,'')}</g>`;pinHint(`.tbtn[data-t="${q.w.t}"]`)}}}
/* which tone does a drawn line look like? points are 0..1, y grows downward */
function toneShape(pts){const n=pts.length;if(n<4)return 0;const xs=pts.map(p=>p[0]),w=Math.max(...xs)-Math.min(...xs);if(w<.18)return 0;if(pts[n-1][0]<pts[0][0])return -1;
 const h=pts.map((p,i)=>{let s=0,c=0;for(let k=Math.max(0,i-2);k<=Math.min(n-1,i+2);k++){s+=1-pts[k][1];c++}return s/c}),a=h[0],z=h[n-1],lo=Math.min(...h),li=h.indexOf(lo),rel=(pts[li][0]-pts[0][0])/(pts[n-1][0]-pts[0][0]);
 if(rel>.12&&rel<.9&&a-lo>.09&&z-lo>.12)return 3;const d=z-a;if(Math.abs(d)<.17)return 1;return d>0?2:4}
function padStart(){const s=$('dpad');if(!s)return;let pts=null;const at=e=>{const r=s.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]},draw=()=>$('dline').setAttribute('d',pts.map((p,i)=>`${i?'L':'M'}${(p[0]*200).toFixed(1)} ${(p[1]*140).toFixed(1)}`).join(''));
 s.addEventListener('pointerdown',e=>{if(SC.lock)return;e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch(x){}pts=[at(e)];const h=$('dhint');if(h)h.style.opacity=0;draw()});
 s.addEventListener('pointermove',e=>{if(!pts)return;const p=at(e),l=pts[pts.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.012){pts.push(p);draw()}});
 const up=()=>{if(!pts)return;const t=toneShape(pts);pts=null;if(!SC||SC.lock)return;if(t<=0){$('dline').setAttribute('d','');pinFb(t<0?'從左邊畫到右邊喔！':'畫長一點！',t<0?'Draw from left to right!':'Make your line longer!');return}pinTone(t)};
 s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up)}
function pinFinish(){const k=SC.k,st=PSTOPS[k],first=!S.pin.done[st.id],stars=SC.miss<=1?3:SC.miss<=3?2:1,before=level(),gain=first?(k===7?60:25):8,dumps=first?(k===7?30:10):3;
 S.pin.done[st.id]=Math.max(S.pin.done[st.id]||0,stars);S.xp+=gain;S.dump+=dumps;let gift=false;if(k===7&&!S.pets.parrot){S.pets.parrot={lv:1,bond:0,pts:{atk:0,def:0,agi:0,mag:0}};if(!S.activePet)S.activePet='parrot';gift=true}
 save();const show=()=>{SC={kind:'pin',sub:'done',k,stars,gain,dumps,gift,first,lv:level()>before};render();lvChip();chime();say(gift?'波波':'鐘響了','cmn')};
 if(gift)story(PEND,PINSC,'happy',show);else show()}
function pinDone(v){const st=PSTOPS[SC.k],nx=SC.k<7&&!S.pin.done[PSTOPS[SC.k+1].id];
 v.innerHTML=`<div class="gamewrap paper pinw">${pinTop(st.z,st.e)}<div class="pfin"><div class="pfbell">${SC.gift?PET(petDef('parrot')):BELL('lit')}</div><div><h2 class="bi">${SC.gift?zE('波波變成你的寵物了！','Bobo is your pet now!'):zE('鐘響了！','The bell is ringing!')}</h2>
  <div class="bigst" aria-label="${SC.stars} of 3 stars">${'★'.repeat(SC.stars)}${'☆'.repeat(3-SC.stars)}</div><p class="lead bi">${zE(`經驗 +${SC.gain} · 餃子 +${SC.dumps}`,`+${SC.gain} XP · +${SC.dumps} dumplings`)}</p>${SC.lv?`<div class="lvup bi">${zE(`升級了！你現在 ${level()} 級。`,`Level up! You are now level ${level()}.`)}</div>`:''}
  <div class="navr" style="justify-content:center"><button class="btn alt bi" data-pin="replay">${zE('再玩一次','Play again')}</button>${SC.gift?`<button class="btn alt bi" data-pin="pets">${zE('看我的寵物','See my pets')}</button>`:''}<button class="btn go bi" data-pin="${nx?'nextstop':'hub'}">${nx?zE('下一個鐘','Next bell'):zE('回拼音島','Back to the island')} ▶</button></div></div></div></div>`;
 const b=v.querySelector('.pfbell');if(b)sparkleAt(b)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-pin]');if(!t||t.disabled)return;const d=t.dataset,a=d.pin;
 if(a==='island'){pinGo();return}if(!SC||SC.kind!=='pin')return;
 if(a==='leave'){go('map');return}if(a==='hub'){SC={kind:'pin',sub:'hub'};render();return}if(a==='stop'){pinStop(+d.k);return}if(a==='nextstop'){pinStop(SC.k+1);return}if(a==='replay'||a==='play'){pinPlay(SC.k);return}
 if(a==='pets'){S.activePet='parrot';save();go('pets');return}
 if(a==='guide'){const b=t.querySelector('.bs');if(b){b.classList.add('a-joy');setTimeout(()=>b.classList.remove('a-joy'),1200)}say(pick(['你好，我是波波！','跟我一起念！','加油！']),'cmn');return}
 if(a==='card'){SC.sel=+d.i;SC.seen[SC.sel]=1;render();pinCardSay(SC.k,SC.sel);return}if(a==='hear'){pinCardSay(SC.k,SC.sel);return}
 if(SC.sub!=='play'||SC.lock)return;const q=SC.rounds[SC.r],w=q.w;
 if(a==='again'){say(w.c,'cmn');return}if(a==='tone'){pinTone(+d.t,t);return}
 if(a==='opt'){if(d.o===w.p){t.classList.add('yes');pinRight()}else{pinWrong(t,d.o);pinHint(`.pans[data-o="${w.p}"]`)}return}
 if(a==='pic'){if(d.c===w.c){t.classList.add('yes');pinRight()}else{const o=q.opts.find(x=>x.c===d.c);pinWrong(t,o.p);const f=$('pfb');if(f)f.innerHTML=zE(`那是 ${o.p}，再念一次。`,`That one is ${o.p}. Read it again.`);pinHint(`.pans[data-c="${w.c}"]`)}return}
 if(a==='ini'||a==='fin'){const I=a==='ini';q[I?'pi':'pf']=d.x;$(I?'psi':'psf').textContent=d.x;document.querySelectorAll('.ptile.'+a).forEach(b=>b.classList.toggle('on',b===t));
  if(q.pi&&q.pf){const s=q.pi+q.pf;if(s===w.p)pinRight();else{const bi=q.pi!==w.i,bf=pBare(q.pf)!==w.f,real=PSYL[q.pi]&&PSYL[q.pi].includes(pBare(q.pf));setTimeout(()=>{if(q!==SC?.rounds?.[SC.r])return;if(bi){q.pi=null;const e=$('psi');if(e)e.textContent=''}if(bf){q.pf=null;const e=$('psf');if(e)e.textContent=''}document.querySelectorAll('.ptile').forEach(b=>{if(b.classList.contains('ini')?bi:bf)b.classList.remove('on')})},700);
   pinWrong($('pslots'),real?s:null);const f=$('pfb');if(f&&bi!==bf)f.innerHTML=bi?zE('後面對了！前面再聽一次。','The ending is right! Listen to the start again.'):zE('前面對了！後面再聽一次。','The start is right! Listen to the ending again.');if(SC.bad>=2){if(bi)pinHint(`.ini[data-x="${w.i}"]`);if(bf)pinHint(`.fin[data-x="${w.p.slice(w.i.length)}"]`)}}}}});
