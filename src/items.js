/* ---------- gear & items ---------- */
const RAR=[null,{c:'#8f8f8f',zh:'普通',en:'Common'},{c:'#2e9b4a',zh:'優良',en:'Good'},{c:'#2f6fd8',zh:'稀有',en:'Rare'},{c:'#8a4fd8',zh:'史詩',en:'Epic'},{c:'#d99a00',zh:'傳說',en:'Legend'}];
const SLOTS={head:{zh:'頭',p:'tóu',en:'Head'},body:{zh:'身',p:'shēn',en:'Body'},feet:{zh:'腳',p:'jiǎo',en:'Feet'},wpn:{zh:'武器',p:'wǔ qì',en:'Weapon'},acc1:{zh:'飾品',p:'shì pǐn',en:'Accessory'},acc2:{zh:'飾品',p:'shì pǐn',en:'Accessory'}};
const KINDS={wpn:SLOTS.wpn,head:SLOTS.head,body:SLOTS.body,feet:SLOTS.feet,acc:SLOTS.acc1,use:{zh:'道具',p:'dào jù',en:'Item'}};
const MAT=[['木','mù','Wooden'],['鐵','tiě','Iron'],['玉','yù','Jade'],['金','jīn','Golden'],['龍','lóng','Dragon']];
const WCH={sword:['劍','jiàn','Sword'],staff:['杖','zhàng','Staff'],wand:['杖','zhàng','Wand'],bow:['弓','gōng','Bow'],spear:['槍','qiāng','Spear'],axe:['斧','fǔ','Axe'],hammer:['錘','chuí','Hammer'],fan:['扇','shàn','Fan'],brush:['筆','bǐ','Brush'],pipa:['琵琶','pí pá','Pipa'],fist:['拳套','quán tào','Gloves']};
const ITEMS={
 w1:{slot:'wpn',tier:1,fx:{st:{str:1}},cost:20,land:0},
 w2:{slot:'wpn',tier:2,fx:{st:{str:2}},cost:60,land:2},
 w3:{slot:'wpn',tier:3,fx:{st:{str:3,mag:1}},cost:120,land:4},
 w4:{slot:'wpn',tier:4,fx:{st:{str:4,spd:1}},cost:200,land:6},
 w5:{slot:'wpn',tier:5,fx:{st:{str:5},flash:1}},
 h1:{slot:'head',tier:1,ic:'cap',col:'#d9c7a3',c:'布帽',p:'bù mào',en:'Cloth Cap',fx:{st:{vit:1}},cost:25,land:0},
 h2:{slot:'head',tier:2,ic:'cap',col:'#a8744f',c:'皮帽',p:'pí mào',en:'Leather Cap',fx:{st:{vit:1,mag:1}},cost:50,land:1},
 h3:{slot:'head',tier:3,ic:'helm',col:'url(#steel)',dk:'#5d6a82',c:'鐵盔',p:'tiě kuī',en:'Iron Helmet',fx:{st:{vit:2,tgh:1}},cost:110,land:3},
 h4:{slot:'head',tier:4,ic:'crown',col:'url(#jade)',dk:'#1f6e4a',c:'玉冠',p:'yù guān',en:'Jade Crown',fx:{st:{mag:3,vit:1}},cost:160,land:5},
 h5:{slot:'head',tier:3,ic:'horns',col:'#b98a5a',dk:'#7a5434',hn:'#f4ead2',c:'羊角盔',p:'yáng jiǎo kuī',en:'Ram Horn Helmet',fx:{st:{vit:2,tgh:2}}},
 h6:{slot:'head',tier:5,ic:'horns',col:'url(#dragon)',dk:'#7a1020',hn:'#ffd36b',c:'龍角盔',p:'lóng jiǎo kuī',en:'Dragon Horn Helmet',fx:{st:{vit:3,tgh:2,mag:1}}},
 b1:{slot:'body',tier:1,ic:'shirt',col:'#e8dcc0',c:'布衣',p:'bù yī',en:'Cloth Shirt',fx:{st:{tgh:1}},cost:25,land:0},
 b2:{slot:'body',tier:2,ic:'armor',col:'#a8744f',dk:'#6b4a2b',c:'皮甲',p:'pí jiǎ',en:'Leather Armor',fx:{st:{tgh:2}},cost:60,land:1},
 b3:{slot:'body',tier:3,ic:'armor',col:'url(#steel)',dk:'#5d6a82',c:'鐵甲',p:'tiě jiǎ',en:'Iron Armor',fx:{st:{tgh:3,vit:1}},cost:130,land:3},
 b4:{slot:'body',tier:4,ic:'robe',col:'#7a3fd0',dk:'#4e2590',c:'金絲衣',p:'jīn sī yī',en:'Gold Thread Robe',fx:{st:{tgh:2,mag:2,spd:1}},cost:180,land:5},
 b5:{slot:'body',tier:5,ic:'scale',col:'url(#dragon)',dk:'#7a1020',c:'龍鱗甲',p:'lóng lín jiǎ',en:'Dragon Scale Armor',fx:{st:{tgh:4,vit:2}}},
 f1:{slot:'feet',tier:1,ic:'shoe',col:'#d9c27a',dk:'#9c8640',c:'草鞋',p:'cǎo xié',en:'Straw Sandals',fx:{st:{spd:1}},cost:20,land:0},
 f2:{slot:'feet',tier:2,ic:'shoe',col:'#3d3d50',dk:'#22222e',c:'布鞋',p:'bù xié',en:'Cloth Shoes',fx:{st:{spd:2}},cost:50,land:1},
 f3:{slot:'feet',tier:3,ic:'boot',col:'#8a5a2b',dk:'#5a3a1a',c:'皮靴',p:'pí xuē',en:'Leather Boots',fx:{st:{spd:2,tgh:1}},cost:100,land:3},
 f4:{slot:'feet',tier:3,ic:'frog',col:'#5aa84a',dk:'#3a7a2e',c:'蛙蛙靴',p:'wā wā xuē',en:'Froggy Boots',fx:{st:{spd:3,tgh:1}}},
 f5:{slot:'feet',tier:4,ic:'wing',col:'#9ccf55',dk:'#5e8f2a',c:'風靴',p:'fēng xuē',en:'Wind Boots',fx:{st:{spd:4}},cost:170,land:6},
 f6:{slot:'feet',tier:5,ic:'cloud',col:'#eef3ff',dk:'#8a9ac0',c:'雲靴',p:'yún xuē',en:'Cloud Boots',fx:{st:{spd:5,vit:1}}},
 a1:{slot:'acc',tier:1,ic:'string',col:'#d0202e',c:'紅繩',p:'hóng shéng',en:'Lucky Red String',fx:{dump:2},cost:30,land:0},
 a2:{slot:'acc',tier:2,ic:'pendant',col:'url(#jade)',dk:'#1f6e4a',c:'玉珮',p:'yù pèi',en:'Jade Pendant',fx:{heart:1},cost:80,land:2},
 a3:{slot:'acc',tier:3,ic:'ring',col:'url(#gold)',dk:'#8a5a10',c:'金戒指',p:'jīn jiè zhǐ',en:'Gold Ring',fx:{xp:.1},cost:120,land:4},
 a4:{slot:'acc',tier:3,ic:'charm',el:'e',c:'地符',p:'dì fú',en:'Earth Charm',fx:{charm:'e'}},
 a5:{slot:'acc',tier:3,ic:'charm',el:'w',c:'水符',p:'shuǐ fú',en:'Water Charm',fx:{charm:'w'}},
 a6:{slot:'acc',tier:3,ic:'charm',el:'f',c:'火符',p:'huǒ fú',en:'Fire Charm',fx:{charm:'f'}},
 a7:{slot:'acc',tier:3,ic:'charm',el:'a',c:'風符',p:'fēng fú',en:'Wind Charm',fx:{charm:'a'}},
 a8:{slot:'acc',tier:4,ic:'bag',col:'#d0202e',dk:'#8a1020',c:'福袋',p:'fú dài',en:'Lucky Bag',fx:{wild:.2,dump:3}},
 a9:{slot:'acc',tier:5,ic:'pearl',col:'url(#gold)',dk:'#8a5a10',c:'龍珠',p:'lóng zhū',en:'Dragon Pearl',fx:{heart:1,xp:.1,dump:2}},
 c1:{slot:'use',tier:1,ic:'bun',use:'heart',c:'包子',p:'bāo zi',en:'Steamed Bun',d:'In battle: get 1 heart back.',cost:8,land:0},
 c2:{slot:'use',tier:1,ic:'tea',use:'time',c:'熱茶',p:'rè chá',en:'Hot Tea',d:'In a timed boss battle: +6 seconds.',cost:6,land:1},
 c3:{slot:'use',tier:1,ic:'scroll',use:'hint',c:'提示卷',p:'tí shì juàn',en:'Hint Scroll',d:'In battle: 2 wrong answers fly away.',cost:10,land:0},
 c4:{slot:'use',tier:1,ic:'oil',use:'flash',c:'燈籠油',p:'dēng lóng yóu',en:'Lantern Oil',d:'In battle: your next right answer is a Lantern Flash.',cost:12,land:1},
 c5:{slot:'use',tier:1,ic:'net',use:'net',c:'捕網',p:'bǔ wǎng',en:'Catch Net',d:'When you capture a wild pet: +1 capture.',cost:15,land:0}};
const BOSSDROP=[['a6'],['a7'],['a4','c2'],['f4'],['h5','a5'],['a8'],['b5'],['f6'],['h6'],['w5','a9']];
const ICAP=9;
let GEARNEW=0;
function itemOf(id){const it=ITEMS[id];if(!it)return null;if(it.slot!=='wpn')return{id,...it};
 const w=(MODELS[S.look.model]||MODELS[0]).w,m=w==='fist'&&it.tier===1?['布','bù','Cloth']:MAT[it.tier-1],k=WCH[w]||WCH.sword;
 return{id,...it,ic:'wpn',w,c:m[0]+k[0],p:m[1]+' '+k[1],en:m[2]+' '+k[2]}}
const icnt=id=>(S.items&&S.items[id])||0;
const nEq=id=>Object.values(S.equip||{}).filter(x=>x===id).length;
const avail=id=>icnt(id)-nEq(id);
const sellPrice=id=>{const it=ITEMS[id];return it.cost?Math.max(1,Math.floor(it.cost/2)):it.tier*20};
const wtier=()=>{const id=S.equip&&S.equip.wpn;return id&&ITEMS[id]?ITEMS[id].tier:0};
const slotsFor=id=>{const s=ITEMS[id].slot;return s==='acc'?['acc1','acc2']:s==='use'?[]:[s]};
function addItem(id,n){n=n||1;const have=icnt(id),put=Math.min(n,Math.max(0,ICAP-have)),over=n-put;S.items[id]=have+put;if(over>0)S.dump+=over*sellPrice(id);return over*sellPrice(id)}
function equipItem(id,slot){if(avail(id)<1)return false;const ss=slotsFor(id);if(!ss.length)return false;slot=slot&&ss.includes(slot)?slot:(ss.find(s=>!S.equip[s])||ss[0]);S.equip[slot]=id;return slot}
function gearFx(){const r={st:{},heart:0,xp:0,dump:0,wild:0,flash:0,charm:{}};
 Object.values(S.equip||{}).forEach(id=>{const it=ITEMS[id];if(!it||!it.fx)return;const f=it.fx;
  Object.entries(f.st||{}).forEach(([k,v])=>{r.st[k]=(r.st[k]||0)+v});['heart','xp','dump','wild','flash'].forEach(k=>{if(f[k])r[k]+=f[k]});if(f.charm)r.charm[f.charm]=(r.charm[f.charm]||0)+3});
 return r}
function fxLines(it){const f=it.fx||{},o=[];
 Object.entries(f.st||{}).forEach(([k,v])=>{const s=STATS.find(x=>x.id===k);o.push(`+${v} <span class="zi" lang="zh-Hant">${s.zh}</span> ${s.en}`)});
 if(f.heart)o.push(`+${f.heart} heart in every battle`);if(f.flash)o.push(`Lantern Flash hits ${f.flash} harder`);if(f.xp)o.push(`+${Math.round(f.xp*100)}% XP from every win`);
 if(f.dump)o.push(`+${f.dump} dumplings from every win`);if(f.wild)o.push('Wild pets show up more often');
 if(f.charm){const e=ELEM[f.charm],b=ELEM[BEATS[f.charm]];o.push(`+3 <span class="zi" lang="zh-Hant">${e.zh}</span> ${e.en} points in battle, so you hit <span class="zi" lang="zh-Hant">${b.zh}</span> ${b.en} monsters harder`)}
 if(it.d)o.push(it.d);return o}
function giveStarter(){S.items={w1:1,b1:1,c1:3,c3:2};S.equip={wpn:'w1',head:'',body:'b1',feet:'',acc1:'',acc2:''};S.gearInit=true}
S.items=S.items||{};S.equip={wpn:'',head:'',body:'',feet:'',acc1:'',acc2:'',...(S.equip||{})};
if(!S.gearInit){const old=!!S.name;giveStarter();if(old){let n=0;CH.forEach((ch,c)=>{if(S.cleared[`c${c}b`]){BOSSDROP[c].forEach(id=>addItem(id));n++}});GEARNEW=n?2:1}save()}
Object.keys(S.equip).forEach(k=>{const id=S.equip[k];if(id&&(!ITEMS[id]||icnt(id)<1))S.equip[k]=''});
const randUse=c=>pick(Object.keys(ITEMS).filter(id=>ITEMS[id].slot==='use'&&ITEMS[id].land<=c));
const randGear=c=>pick(Object.keys(ITEMS).filter(id=>ITEMS[id].slot!=='use'&&ITEMS[id].cost&&ITEMS[id].land<=c&&ITEMS[id].land>=c-2));

/* ---------- item icons ---------- */
const WBB={};
function wbox(w){if(WBB[w])return WBB[w];let vb='50 30 70 70';
 try{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('style','position:absolute;left:-9999px;top:0;width:10px;height:10px');
  s.innerHTML=`<g><g transform="rotate(25 84 70)">${WEAPONT(w,'#c8102e','#f6b800','#2f7fd8',2)}</g></g>`;document.body.appendChild(s);const b=s.firstChild.getBBox();s.remove();
  if(b.width>0){const z=Math.max(b.width,b.height)*1.14,cx=b.x+b.width/2,cy=b.y+b.height/2;vb=`${(cx-z/2).toFixed(1)} ${(cy-z/2).toFixed(1)} ${z.toFixed(1)} ${z.toFixed(1)}`;WBB[w]=vb}}catch(e){}
 return vb}
const GL=d=>`<path d="${d}" fill="url(#gl)"/>`;
const ICF={
 cap:(C,D)=>{const p='M8 26q0-15 12-15t12 15z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M5 25h30q1 5-3 5H8q-4 0-3-5z" fill="${D}"/><circle cx="20" cy="10.5" r="2.4" fill="${D}"/>`},
 helm:(C,D)=>{const p='M7 30q-1-21 13-21t13 21l-6 2-2-9H15l-2 9z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M20 9v14" stroke="${D}" stroke-width="2.2"/><path d="M8 24h24" stroke="${D}" stroke-width="1.4" opacity=".6"/>`},
 crown:(C,D)=>{const p='M8 29l-1.5-15 7.5 6.5 6-11 6 11 7.5-6.5L32 29z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M7.5 29h25v5h-25z" fill="${D}"/><circle cx="20" cy="22" r="2.6" fill="#ffd36b"/><circle cx="12.5" cy="25" r="1.6" fill="#fff"/><circle cx="27.5" cy="25" r="1.6" fill="#fff"/>`},
 horns:(C,D,it)=>{const p='M9 32q-1-19 11-19t11 19z',h=it.hn;return `<path d="M11 19q-9-1-8-11q4 7 11 5z" fill="${h}"/><path d="M29 19q9-1 8-11q-4 7-11 5z" fill="${h}"/><path d="${p}" fill="${C}"/>${GL(p)}<path d="M8 30h24v4H8z" fill="${D}"/><path d="M20 13v17" stroke="${D}" stroke-width="2"/>`},
 shirt:(C,D)=>{const p='M14 7l-9 5 3.5 7.5 4-2V34h15V17.5l4 2L35 12l-9-5q-2.5 4-6 4t-6-4z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M14 7q2.5 5 6 5t6-5" stroke="#a89068" stroke-width="1.6" fill="none"/><path d="M20 12v22" stroke="#a89068" stroke-width="1" opacity=".6"/>`},
 armor:(C,D)=>{const p='M12 7h16l6 6-3.5 6.5V34h-21V19.5L6 13z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M15 7q5 5 10 0" stroke="${D}" stroke-width="1.8" fill="none"/><path d="M12 20h16M12 26h16" stroke="${D}" stroke-width="1.6"/><path d="M20 12v22" stroke="${D}" stroke-width="1.3"/><circle cx="20" cy="23" r="2" fill="#f6b800"/>`},
 scale:(C,D)=>{const p='M12 7h16l6 6-3.5 6.5V34h-21V19.5L6 13z';let sc='';for(let y=13;y<34;y+=5)for(let x=y%10===3?12:14.5;x<29;x+=5)sc+=`<path d="M${x} ${y}q2.5 4 5 0" stroke="${D}" stroke-width="1.1" fill="none"/>`;return `<path d="${p}" fill="${C}"/>${sc}${GL(p)}<path d="M15 7q5 5 10 0" stroke="#ffd36b" stroke-width="2" fill="none"/>`},
 robe:(C,D)=>{const p='M14 6l-9 6 3.5 6.5 4.5-2.5L11 35h18l-2-19 4.5 2.5L35 12l-9-6q-2.5 4-6 4t-6-4z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M14 6q2.5 6 6 6t6-6M20 12v23M11.5 33h17" stroke="#f6c640" stroke-width="1.8" fill="none"/><path d="M13 20h14" stroke="#f6c640" stroke-width="2.4"/>`},
 shoe:(C,D)=>{const p='M5 29q0-7 5-9l7-1q3 4 9 4l8 2.5q2.5 5-1 6.5H7q-2 0-2-3z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M5.5 30.5h29" stroke="${D}" stroke-width="2.4"/><path d="M12 20q2 3 6 3.5" stroke="${D}" stroke-width="1.2" fill="none"/>`},
 boot:(C,D)=>{const p='M11 5h12v17q9 1 12 6 1 5-2 5.5H10q-2 0-2-3z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M10 9h14" stroke="${D}" stroke-width="3"/><path d="M8.5 32h26" stroke="${D}" stroke-width="2.4"/>`},
 frog:(C,D)=>ICF.boot(C,D)+`<circle cx="13.5" cy="6" r="3.6" fill="${C}"/><circle cx="21" cy="6" r="3.6" fill="${C}"/><circle cx="13.5" cy="6" r="1.7" fill="#1d1414"/><circle cx="21" cy="6" r="1.7" fill="#1d1414"/><path d="M26 27q3 2 6 0" stroke="#1d1414" stroke-width="1.2" fill="none"/>`,
 wing:(C,D)=>ICF.boot(C,D)+`<path d="M11 14q-9-3-9-10q5 4 9 3M11 19q-8-1-9-6q5 3 9 2" fill="#fff" stroke="${D}" stroke-width="1"/>`,
 cloud:(C,D)=>ICF.boot(C,D)+`<path d="M5 34q-3-4 2-5q1-4 5-2q3-3 7 0q4-2 6 1q4-1 6 2q5 0 3 4z" fill="#fff" stroke="${D}" stroke-width="1"/>`,
 string:(C)=>`<path d="M20 6q-13 3-13 14t13 13q13-2 13-13T20 6" fill="none" stroke="${C}" stroke-width="3.2"/><path d="M16 29h8l-1.5 6h-5z" fill="${C}"/><path d="M17.5 35l-1 4M20 35v4.5M22.5 35l1 4" stroke="${C}" stroke-width="1.6"/><circle cx="20" cy="6" r="2.4" fill="#f6b800"/>`,
 pendant:(C,D)=>`<path d="M20 2v7" stroke="#c8102e" stroke-width="2.2"/><circle cx="20" cy="20" r="11" fill="${C}"/><circle cx="20" cy="20" r="11" fill="url(#gl)"/><circle cx="20" cy="20" r="4" fill="#fff4df" stroke="${D}" stroke-width="1.2"/><path d="M20 31v4" stroke="#c8102e" stroke-width="2.4"/><path d="M18 35l-1 4M20 35v4.5M22 35l1 4" stroke="#c8102e" stroke-width="1.6"/>`,
 ring:(C,D)=>`<circle cx="20" cy="25" r="9.5" fill="none" stroke="${D}" stroke-width="5.4"/><circle cx="20" cy="25" r="9.5" fill="none" stroke="${C}" stroke-width="3.6"/><path d="M14 13l6-7 6 7-6 5z" fill="#e0302e"/><path d="M14 13l6-7 6 7-6 5z" fill="url(#gl)"/>`,
 charm:(C,D,it)=>`<path d="M10 3h20v34H10z" fill="#f6d65a"/><path d="M10 3h20v34H10z" fill="url(#cl)"/><path d="M12.5 6h15v28h-15z" fill="none" stroke="#c8102e" stroke-width="1.2"/><circle cx="20" cy="31" r="2" fill="${ELEM[it.el].c}"/>`,
 bag:(C,D)=>{const p='M14 13q-9 8-9 15 0 8 15 8t15-8q0-7-9-15z';return `<path d="M12 12q8-3 16 0l-2-7q-6 3-12 0z" fill="${C}"/><path d="${p}" fill="${C}"/>${GL(p)}<path d="M12 13h16" stroke="#f6b800" stroke-width="2.6"/><circle cx="20" cy="26" r="6.5" fill="#f6d65a"/>`},
 pearl:(C,D)=>`<path d="M8 34q3-5 7-3M32 34q-3-5-7-3" stroke="#3aa58a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="20" cy="20" r="12" fill="${C}"/><circle cx="20" cy="20" r="12" fill="url(#gl)"/><path d="M14 24q4-10 12-6q-3 6-12 6z" fill="#fff" opacity=".45"/>`,
 bun:()=>{const p='M5 29q1-18 15-18t15 18q-15 6-30 0z';return `<path d="${p}" fill="#fff6e6"/>${GL(p)}<path d="M20 12q-1 5 0 8M14 14q2 4 5 6M26 14q-2 4-5 6" stroke="#d9c4a0" stroke-width="1.4" fill="none"/><ellipse cx="20" cy="30.5" rx="14" ry="2.6" fill="#e8d4b0"/>`},
 tea:()=>`<path d="M8 17h22l-2.4 13q-1 5-8.6 5t-8.6-5z" fill="#f4f7ff"/><path d="M8 17h22l-2.4 13q-1 5-8.6 5t-8.6-5z" fill="url(#cl)"/><path d="M29 20q6 0 5 5t-6 4" stroke="#8a9ac0" stroke-width="2.2" fill="none"/><ellipse cx="19" cy="17" rx="11" ry="2.4" fill="#9cc66a"/><path d="M11 24h16" stroke="#2f7fd8" stroke-width="1.6"/>`,
 scroll:()=>`<path d="M9 9h22v22H9z" fill="#fff4df"/><path d="M7 7h26v4H7zM7 29h26v4H7z" fill="#a8744f"/><path d="M14 15h12M14 19h9M14 23h11" stroke="#c9b48e" stroke-width="1.6"/><circle cx="27" cy="23" r="3" fill="#c8102e"/>`,
 oil:()=>{const p='M14 11h12l4 7v14q0 3-3 3H13q-3 0-3-3V18z';return `<path d="M15 5h10v6H15z" fill="#a8744f"/><path d="${p}" fill="#f2b632"/>${GL(p)}<path d="M20 19q5 6 0 10q-5-4 0-10z" fill="#e0302e"/><path d="M20 23q2 3 0 5q-2-2 0-5z" fill="#ffd36b"/>`},
 net:()=>`<path d="M31 37L22 23" stroke="#8a5a2b" stroke-width="3.4" stroke-linecap="round"/><circle cx="16" cy="15" r="11" fill="rgba(255,255,255,.55)"/><path d="M10.5 5.5v19M16 4v22M21.5 5.5v19M6.5 9.5h19M5 15h22M6.5 20.5h19" stroke="#c9b48e" stroke-width="1"/><circle cx="16" cy="15" r="11" fill="none" stroke="#d9a90f" stroke-width="2.6"/>`,
 glove:(C,D)=>{const p='M8 17q0-6 4.5-6q2-3.5 5.5 0q2-3.5 5.5 0q2-3.5 5.5 0q4 0 4 5v9q0 7-7 7H15q-7 0-7-7z';return `<path d="${p}" fill="${C}"/>${GL(p)}<path d="M13 16v4M18.5 15v4M24 15v4" stroke="${D}" stroke-width="1.2"/><path d="M8 22q6-1 9 3" stroke="${D}" stroke-width="1.6" fill="none"/><path d="M10 30h20v6H10z" fill="${D}"/>`}};
function ICON(id){const it=itemOf(id);if(!it)return '';
 if(it.ic==='wpn'){const K=look(),T=TIERC[it.tier];
  if(it.w==='fist')return `<svg class="icn" viewBox="0 0 40 40" aria-hidden="true"><g filter="url(#ol2)">${ICF.glove(T.g,T.gs)}</g>${it.tier>=4?STAR(33,8,3.4,'#fffbe0'):''}</svg>`;
  const elc=ELEM[heroEl()].c;return `<svg class="icn" viewBox="${wbox(it.w)}" aria-hidden="true"><g filter="url(#ol)"><g transform="rotate(25 84 70)">${WEAPONT(it.w,K.oc,K.tr,elc,it.tier)}</g></g></svg>`}
 const C=it.col||'#ccc',D=it.dk||sh(C.startsWith('#')?C:'#999999',.7);
 const txt=it.ic==='charm'?`<text x="20" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="#c8102e" style="font-family:var(--zi)">${ELEM[it.el].zh}</text>`:it.ic==='bag'?`<text x="20" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c8102e" style="font-family:var(--zi)">福</text>`:'';
 return `<svg class="icn" viewBox="0 0 40 40" aria-hidden="true"><g filter="url(#ol2)">${ICF[it.ic](C,D,it)}</g>${txt}${it.tier>=5?STAR(34,7,3.2,'#fffbe0'):''}</svg>`}
