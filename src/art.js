/* ---------- shared anime head (portraits + sprites) ---------- */
function look(L){L=L||S.look;const M=MODELS[L.model]||MODELS[0],V=M.v[L.variant]||M.v[0],o=OUTFIT[V.oi],hci=L.hcol!=null&&HAIRC[L.hcol]?L.hcol:V.hc,hc=HAIRC[hci],sk=SKIN[L.skin]||SKIN[1],G=L.gear||S.equip||{};
 return{L,M,V,o,oc:o.c,od:sh(o.c,.7),hc,hd:hci===0?'#6a5555':sh(hc,.7),h:L.hs!=null&&HSTY[L.hs]?L.hs:M.hair,gh:L.hideHead?'':(G.head||''),gb:G.body||'',gf:G.feet||'',sk,skd:sh(sk,.84),ec:EYEC[L.eye]||EYEC[0],tr:o.w==='黃'?'#c8102e':'#f6b800',girl:M.g===1,
  es:L.es!=null?L.es:M.es,ms:L.ms!=null?L.ms:M.ms,ear:(RACES[L.race]||RACES[0]).id}}
const mirH=x=>x+`<g transform="translate(100 0) scale(-1 1)">${x}</g>`;
function eyeSVG(cx,cy,K){const es=K.es,o=cx<50?-1:1,g=K.girl;
 if(es===3)return `<path d="M${cx-6.2} ${cy+1.5}Q${cx} ${cy-6} ${cx+6.2} ${cy+1.5}" stroke="#1a1010" stroke-width="2.6" fill="none" stroke-linecap="round"/>${g?`<path d="M${cx+o*6.2} ${cy+1.5}l${o*2.4} -1.6" stroke="#1a1010" stroke-width="1.8" stroke-linecap="round"/>`:''}`;
 const [inY,outY,ry]=es===1?[-1.6,-6.4,6.6]:es===2?[-5.4,-1.2,7.4]:[-3.2,-3.2,7.9];
 const ix=cx-o*7.2,ox=cx+o*7.6;
 const hl=es===4?`<path d="M${cx-2} ${cy-5}l1 2.4 2.5.5-2 1.6.6 2.5-2.1-1.3-2.1 1.3.6-2.5-2-1.6 2.5-.5z" fill="#fff"/><circle cx="${cx+2.4}" cy="${cy+3.6}" r="1.3" fill="#fff"/><circle cx="${cx+3}" cy="${cy-2}" r=".8" fill="#fff"/>`
  :`<ellipse cx="${cx-2.1}" cy="${cy-2.2}" rx="2.4" ry="2.9" fill="#fff"/><circle cx="${cx+2.4}" cy="${cy+3.8}" r="1.1" fill="#fff"/>`;
 return `<ellipse cx="${cx}" cy="${cy}" rx="6.6" ry="${ry}" fill="#fff"/><ellipse cx="${cx}" cy="${cy+1}" rx="5.2" ry="${Math.min(6.8,ry-.6)}" fill="${K.ec}"/><path d="M${cx-5.2} ${cy+1}a5.2 6.4 0 0 1 10.4 0z" fill="#000" opacity=".22"/><ellipse cx="${cx}" cy="${cy+4.6}" rx="3.5" ry="2.2" fill="#fff" opacity=".38"/><ellipse cx="${cx}" cy="${cy+1.4}" rx="2.2" ry="3.1" fill="#120a0a"/>${hl}
<path d="M${ix} ${cy+inY}Q${cx} ${cy-11.4} ${ox} ${cy+outY}Q${cx} ${cy-8.8} ${ix} ${cy+inY}Z" fill="#1a1010"/>${g?`<path d="M${ox} ${cy+outY}l${o*2.6} -2.4M${ox-o*.6} ${cy+outY+1.6}l${o*2.4} -.6" stroke="#1a1010" stroke-width="1.6" stroke-linecap="round"/>`:''}
<path d="M${cx+o*1} ${cy+8}q${o*3} .8 ${o*5.4} -1.2" stroke="#1a1010" stroke-width=".9" opacity=".5" fill="none"/>`}
function browSVG(K){const old=K.M.x==='beard',c=old?'#e9e6de':K.hd,w=old?3:1.7,es=K.es;
 const l=es===1?'M33.5 42.5L45 45.5':es===2?'M33.5 44Q39 42.6 45 45':'M33.5 44.2Q39 41.4 45 43.6';
 return mirH(`<path d="${l}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`)}
function mouthSVG(ms){
 if(ms===1)return `<path d="M45 66.5q5 7.4 10 0z" fill="#a8323a"/><path d="M47 69.4q3 2 6 0" fill="#ff8a9a"/><path d="M45.6 66.8h8.8" stroke="#fff" stroke-width="1"/>`;
 if(ms===2)return `<path d="M45 66.5q2.5 2.8 5 0q2.5 2.8 5 0" stroke="#7a2a2a" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
 if(ms===3)return `<ellipse cx="50" cy="68" rx="2.1" ry="2.7" fill="#a8323a"/>`;
 if(ms===4)return `<path d="M45.5 67.6q5 2.2 9.4-2.2" stroke="#7a2a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 return `<path d="M45.4 66.4q4.6 4.2 9.2 0" stroke="#7a2a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}
function headSVG(K,part){const{M,hc,hd,sk,skd,tr}=K,h=K.h,hg=K.gh&&ITEMS[K.gh]?K.gh:'',hk=hg?HELM[hg]:'',cover=!!hk&&hk!=='crown';
 const ears=K.ear==='elf'?mirH(`<path d="M28.5 50L7 35L21 60Q25 65 30 62Z" fill="${sk}"/><path d="M26 52L13 41" stroke="${skd}" stroke-width="1.2" fill="none"/>`)
  :mirH(`<path d="M28.5 51q-7-4.5-7 3.2t7 8.4z" fill="${sk}"/><path d="M26.5 53q-2 2 0 5" stroke="${skd}" stroke-width="1" fill="none"/>`);
 const topEars=K.ear==='cat'?mirH(`<path d="M29 28L24 4L46 18Z" fill="${hc}"/><path d="M30.5 22.5L28 10L41 18Z" fill="#ffc6d0"/>`)
  :K.ear==='bunny'?mirH(`<path d="M38 20Q28 2 34 -3Q44 0 45 20Z" fill="#fbf7f4"/><path d="M39.5 16Q33 5 36 1Q42 3 42.4 16Z" fill="#ffc6d0"/>`):'';
 let back=(h===3?`<path d="M20 50C14 80 18 104 26 118H74C82 104 86 80 80 50Z" fill="${hc}"/><path d="M20 50C14 80 18 104 26 118H74C82 104 86 80 80 50Z" fill="url(#hs)"/>`:'')
  +(h===2?mirH(`<path d="M25 42C8 50 5 78 13 100c4-14 9-27 16-40z" fill="${hc}"/><path d="M17 58q-5 16-2 32" stroke="${hd}" stroke-width="1" fill="none"/>`):'')
  +(h===0&&!cover?`<circle cx="50" cy="12" r="9.5" fill="${hc}"/><path d="M44 8q5-4 11-1" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>`:'')
  +(h===5?`<path d="M63 22q30 6 25 46q-4 18-12 28q4-28-8-52z" fill="${hc}"/><path d="M74 38q6 18 1 40" stroke="${hd}" stroke-width="1" fill="none"/>`:'')
  +(h===7&&!cover?mirH(`<circle cx="28" cy="19" r="9.5" fill="${hc}"/><circle cx="28" cy="19" r="9.5" fill="url(#hs)"/><path d="M23 14q5-3 10 0" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M21 26q7 4 14 0" stroke="${tr}" stroke-width="2.6" fill="none"/>`):'')
  +(h===8?`<path d="M21 46C18 66 21 77 29 81H71C79 77 82 66 79 46Z" fill="${hc}"/><path d="M21 46C18 66 21 77 29 81H71C79 77 82 66 79 46Z" fill="url(#hs)"/>`:'')
  +(h===9?braidSVG(hc,hd,tr):'')
  +(h===10?mirH(`<circle cx="22" cy="54" r="9.5" fill="${hc}"/><circle cx="25" cy="67" r="7.5" fill="${hc}"/><path d="M18 52q3-3 6 0M21 66q3-3 6 0" stroke="${hd}" stroke-width="1" fill="none"/>`):'');
 const face='M27 52C27 34 37 24 50 24S73 34 73 52C73 65 65 76 50 82C35 76 27 65 27 52Z';
 const cap=h===6?'':h===10?curlySVG(hc,hd):`<path d="M23 58C19 30 32 13 50 13S81 30 77 58C75 46 71 38 66 34C58 29 42 29 34 34C29 38 25 46 23 58Z" fill="${hc}"/><path d="M23 58C19 30 32 13 50 13S81 30 77 58C75 46 71 38 66 34C58 29 42 29 34 34C29 38 25 46 23 58Z" fill="url(#hs)"/>`;
 const spikes=h===4&&!cover?`<path d="M28 33L27 17L37 21L39 6L47 17L53 3L58 16L66 7L66 21L74 17L72 33Z" fill="${hc}"/><path d="M28 33L27 17L37 21L39 6L47 17L53 3L58 16L66 7L66 21L74 17L72 33Z" fill="url(#hs)"/>`:'';
 const bangs=h===6?mirH(`<path d="M27 46q-5 10-1 22q6-6 7-17z" fill="${hc}"/>`)+`<path d="M36 34q14-7 28 0" stroke="${skd}" stroke-width="1" fill="none" opacity=".6"/><path d="M38 38q12-5 24 0" stroke="${skd}" stroke-width="1" fill="none" opacity=".5"/>`
  :h===8?`<path d="M29 30C38 21 62 21 71 30L73 45Q68 41 62 44Q56 40 50 43Q44 40 38 44Q32 41 27 45Z" fill="${hc}"/><path d="M40 27v13M50 25v15M60 27v13" stroke="${hd}" stroke-width="1" opacity=".7"/>`
  :h===10?[[33,38,6.2],[41,34,6.6],[50,33,6.6],[59,34,6.6],[67,38,6.2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${hc}"/><path d="M${x-2.6} ${y+1}q2.6-3.4 5.2 0" stroke="${hd}" stroke-width="1" fill="none"/>`).join('')
  :h===1?`<path d="M30 30C39 21 63 20 72 31L74 47C68 38 58 34 47 36C39 38 33 42 28 48Z" fill="${hc}"/><path d="M49 25q8 2 16 10M39 31q-5 4-8 10" stroke="${hd}" stroke-width="1.1" fill="none"/>`
  :`<path d="M30 30L28 48L35 37L37 47L43 34L46 45L50 33L54 45L57 34L63 47L65 37L72 48L70 30C62 21 38 21 30 30Z" fill="${hc}"/><path d="M43 27l2 9M57 27l-2 9M50 25v8M36 31l-2 7M64 31l2 7" stroke="${hd}" stroke-width="1.1"/>`;
 const locks=h===8?mirH(`<path d="M22 42C20 58 22 72 30 79L33 47Z" fill="${hc}"/><path d="M25 50q-1 12 3 22" stroke="${hd}" stroke-width=".9" fill="none"/>`):h!==6&&h!==10&&(K.girl||h===2||h===3)?mirH(`<path d="M27 40C22 50 23 58 28 65L31.5 52Z" fill="${hc}"/><path d="M27 46q-1 8 1.6 14" stroke="${hd}" stroke-width=".9" fill="none"/>`):'';
 const ring=h===10?'':h===6?`<ellipse cx="50" cy="30" rx="12" ry="4" fill="#fff" opacity=".25"/>`:`<path d="M33 27Q50 17 67 27" stroke="#fff" stroke-opacity=".4" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="6 3"/>`;
 const bows=h===2?mirH(`<path d="M25 40l-7.5-5.5v11zM25 40l7.5-5.5v11z" fill="${tr}"/><circle cx="25" cy="40" r="2.4" fill="${tr}"/>`):h===5?`<circle cx="65" cy="25" r="3.2" fill="${tr}"/>`:'';
 const L=K.L,a=M.acc;
 const acc=L.hat||hg?'':a==='star'?`<path d="M71 29l2 4 4.5.5-3.3 3 1 4.5-4.2-2.3-4.2 2.3 1-4.5-3.3-3 4.5-.5z" fill="#ffd36b" stroke="#c98f00" stroke-width=".8"/>`
  :a==='feather'?`<path d="M30 33q-10-14-8-22q6 6 10 20z" fill="#fff" stroke="#c9b48a" stroke-width="1"/>`
  :a==='band'?`<path d="M24 40q26-9 52 0" stroke="${tr}" stroke-width="3.8" fill="none"/><path d="M76 40l8 6M76 40l6 9" stroke="${tr}" stroke-width="2.6" stroke-linecap="round"/>`
  :a==='pin'?`<path d="M37 9l26 6" stroke="#f6b800" stroke-width="2" stroke-linecap="round"/><circle cx="63" cy="15" r="2.3" fill="#c8102e"/>`
  :a==='leaf'?`<path d="M31 30q-11-5-10-16q9 3 10 16z" fill="#5aa84a"/><path d="M31 30q-6-7-8-13" stroke="#2f6b2a" stroke-width=".8" fill="none"/>`
  :a==='crown'?[30,37,44,51,58,65,72].map((x,i)=>`<circle cx="${x-1}" cy="${(25-Math.sin(i/6*Math.PI)*6).toFixed(1)}" r="3.3" fill="${['#ff8fb3','#fff','#ffd36b'][i%3]}"/>`).join('')
  :a==='circlet'?`<path d="M28 41q22-8 44 0" stroke="#f6b800" stroke-width="2" fill="none"/><path d="M50 33l3 4-3 4-3-4z" fill="#3f8be0" stroke="#f6b800" stroke-width="1"/>`
  :a==='goggles'?`<path d="M25 38q25-9 50 0" stroke="#5a4a3a" stroke-width="3" fill="none"/>${mirH(`<circle cx="41" cy="34" r="6" fill="#7fc6e8" stroke="#6b5a48" stroke-width="2.4"/><circle cx="39" cy="32" r="1.8" fill="#fff" opacity=".8"/>`)}`:'';
 const extra=M.x==='glasses'?`${mirH(`<circle cx="40" cy="56" r="8.6" fill="#fff" fill-opacity=".14" stroke="#3a2a2a" stroke-width="1.4"/>`)}<path d="M48.6 55q1.4-1 2.8 0" stroke="#3a2a2a" stroke-width="1.3" fill="none"/>`
  :M.x==='freckles'?mirH(`<circle cx="34" cy="62" r=".8" fill="${skd}"/><circle cx="36.5" cy="63.4" r=".8" fill="${skd}"/><circle cx="33" cy="64.6" r=".8" fill="${skd}"/>`)
  :M.x==='beard'?`<path d="M29 63Q31 92 50 100Q69 92 71 63Q63 74 50 74Q37 74 29 63Z" fill="${hc}"/><path d="M29 63Q31 92 50 100Q69 92 71 63Q63 74 50 74Q37 74 29 63Z" fill="url(#hs)"/><path d="M41 69q9-6 18 0q-9 4-18 0z" fill="${hc}"/><path d="M44 80q6 8 12 0M40 86q10 10 20 0" stroke="${hd}" stroke-width="1" fill="none"/>`:'';
 const mouth=M.x==='beard'?'':mouthSVG(K.ms);
 if(part==='back')return back;
 return `${part==='front'?'':back}${ears}<path d="${face}" fill="${sk}"/>${topEars}${spikes}${cap}${bangs}${locks}${ring}${bows}${hg?helmSVG(hg):acc}
${hg?'':`<g transform="translate(-5 -6.6) scale(1.1)">${HATSVG[L.hat]||''}</g>`}${browSVG(K)}<g class="blink">${eyeSVG(40,56,K)}${eyeSVG(60,56,K)}</g>${extra}
<path d="M50.6 61.4l-1 1.7h1.9" stroke="${skd}" stroke-width="1.1" fill="none" stroke-linejoin="round"/>${mouth}
${mirH(`<ellipse cx="35" cy="64" rx="4.6" ry="2.4" fill="#ff7d95" opacity=".4"/><path d="M33 63l-1 2M35.5 63l-1 2M38 63l-1 2" stroke="#ff5f7e" stroke-width=".8" stroke-linecap="round"/>`)}`}
const collarOf=K=>{const t=K.M.type,{oc,tr}=K;
 return t==='armor'?`<path d="M38 80q12-5 24 0l-2 16H40z" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/>${mirH(`<path d="M18 88q8-10 20-8l-2 10q-10 2-18-2z" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/>`)}`
  :t==='robe'?`<path d="M42 77L50 92L58 77" stroke="${tr}" stroke-width="3" fill="none"/>`
  :t==='vest'?`<path d="M40 78q10 7 20 0l3 6q-13 9-26 0z" fill="${tr}"/>${mirH(`<path d="M16 100Q18 86 36 80L44 100Z" fill="${oc}"/>`)}`
  :t==='monk'?`<path d="M41 77l9 13 9-13" stroke="${tr}" stroke-width="3" fill="none"/>`
  :`<path d="M43 76h14v6q-7 3-14 0z" fill="${oc}" stroke="${tr}" stroke-width="1.6"/><path d="M50 82q8 4 14 5" stroke="${tr}" stroke-width="2" fill="none"/>`};
function PORTRAIT(L,crop){const K=look(L),{oc,sk,skd,tr}=K,base=K.M.type==='vest'?'#f3ead8':oc;
 return `<svg viewBox="${crop?'12 5 76 76':'0 2 100 98'}" aria-hidden="true"><g filter="url(#ol2)"><g transform="translate(10 8.4) scale(.8)">${headSVG(K,'back')}</g><path d="M12 100Q14 82 36 77H64Q86 82 88 100Z" fill="${base}"/><path d="M12 100Q14 82 36 77H64Q86 82 88 100Z" fill="url(#cl)"/>${collarOf(K)}${bodyGearP(K.gb)}
<path d="M45 70h10v9q-5 3-10 0z" fill="${sk}"/>
<g transform="translate(10 8.4) scale(.8)">${headSVG(K,'front')}</g></g></svg>`}
const HEROFACE=L=>PORTRAIT(L,true);

/* ---------- full-body sprite (about 2.5 heads tall) ---------- */
const HERO=L=>{const K=look(L),{M,oc,od,sk,skd,tr,girl}=K,t=M.type,wt=L&&L.wt!=null?L.wt:wtier(),hand=(x,y,r)=>M.w==='fist'&&wt?GLOVE(x,y,wt):`<circle cx="${x}" cy="${y}" r="${r}" fill="${sk}"/>`,ln=OUTFIT[K.L.lantern]||OUTFIT[0],elc=ELEM[Object.keys(S.el||{f:1}).sort((a,b)=>(S.el[b]||0)-(S.el[a]||0))[0]||'f'].c;
 const T=(d,f)=>`<path d="${d}" fill="${f||oc}"/><path d="${d}" fill="url(#cl)"/>`;
 const FG=K.gf?feetGear(K.gf):'',BG=K.gb?bodyGear(K.gb):null,boots=c=>FG||mirH(`<path d="M40.5 109h8v8.5q0 2-2 2h-8q-2.6 0-2.6-2.3 0-2 2-2.4z" fill="${c}"/><path d="M40.5 111h8" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>`);
 const legs=c=>mirH(`<path d="M41.6 82h6.6v28h-6.6z" fill="${c}"/>`);
 let back='',body;
 if(t==='robe')back+=`<path d="M33 60Q26 90 29 121H71Q74 90 67 60Z" fill="${od}"/>`;
 if(M.w==='bow')back+=`<path d="M31 60l-5 20h7l3-18z" fill="#8a5a2b"/><path d="M27 60l1.6-5M30 60l1.6-6M33.5 61l1-5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`;
 if(K.ear==='cat')back+=`<path d="M58 86q22 4 20-16q-1-7-6-5" stroke="${K.hc}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
 if(K.ear==='bunny')back+=`<circle cx="60" cy="96" r="4.4" fill="#fbf7f4"/>`;
 if(t==='qipao')body=`${legs(sk)}${boots(ln.w==='紅'&&oc==='#c8102e'?'#2b1d1d':'#c8102e')}${T('M37 58Q50 53 63 58L70 100H30Z')}<path d="M57 86L60 100" stroke="${od}" stroke-width="1.2"/><path d="M50 58q7 4 12 5" stroke="${tr}" stroke-width="2" fill="none"/><path d="M54 62h4M56 66h4" stroke="${tr}" stroke-width="1.6" stroke-linecap="round"/><path d="M31 99h38" stroke="${tr}" stroke-width="2.6"/>${[[41,80],[45,90],[37,93],[61,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="${tr}" opacity=".8"/>`).join('')}`;
 else if(t==='robe')body=`${boots('#2b1d1d')}${T('M37 58Q50 53 63 58L69 119H31Z')}<path d="M44 57L50 66L56 57" stroke="${tr}" stroke-width="2.2" fill="none"/><path d="M50 66V119" stroke="${tr}" stroke-width="2.4"/><path d="M32 117.5h36" stroke="${tr}" stroke-width="2.6"/><path d="M36 76h28" stroke="${od}" stroke-width="4"/><circle cx="50" cy="76" r="2.8" fill="${tr}"/><path d="M40 82l-2 34M60 82l2 34" stroke="${od}" stroke-width="1" opacity=".6"/>`;
 else if(t==='armor')body=`${girl?legs(sk):legs('#3a3550')}${boots('#5a3a22')}${T('M36 58Q50 53 64 58L63 73L62 86H38L37 73Z')}<path d="M40 59q10-4 20 0l-1.4 12q-8.6 3.6-17.2 0z" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/><path d="M50 60v11" stroke="#5d6a82" stroke-width=".9"/>${mirH(`<path d="M31 60q5-6 12-2.5l-1.6 6.5q-6.5 1-10.4-4z" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/>`)}<path d="M36.5 75h27v4h-27z" fill="#6b4a2b"/><rect x="47.4" y="74.5" width="5.2" height="5" rx="1" fill="#f6b800"/>${mirH(`<path d="M37 79h8.5l-1 9h-7.5z" fill="url(#steel)" stroke="#5d6a82" stroke-width=".9"/>`)}${girl?`<path d="M38 82h24l3 8H35z" fill="${od}"/>`:''}`;
 else if(t==='vest')body=`${girl?legs(sk)+`<path d="M37 80h26l3.5 10h-33z" fill="${od}"/>`:legs('#5a4a3a')}${boots('#7a4a24')}${T('M36 58Q50 53 64 58L63 73L62 84H38L37 73Z','#f3ead8')}${mirH(`<path d="M36 58Q42 55 46 56L45 84H38Z" fill="${oc}"/><path d="M36 58Q42 55 46 56L45 84H38Z" fill="url(#cl)"/>`)}<path d="M42 56.5q8 5 16 0l2 4q-10 6-20 0z" fill="${tr}"/><rect x="37" y="78" width="26" height="3.6" fill="#7a4a24"/>`;
 else body=`${mirH(`<path d="M38 82h11.5l-1 26h-10.5z" fill="${od}"/>`)}${boots('#1a1010')}${T('M36 58Q50 53 64 58L63 73L62 84H38L37 73Z')}<path d="M42 56l8 11 8-11" stroke="${tr}" stroke-width="2.6" fill="none"/><rect x="37" y="74" width="26" height="4.6" fill="${tr}"/><path d="M58 78.5l3.5 10M61 78.5l2 11" stroke="${tr}" stroke-width="2.4" stroke-linecap="round"/>`;
 const wide=t==='robe',armC=t==='vest'?'#f3ead8':oc;
 const armL=wide?`<path d="M37 59Q28 68 26 81L34 82Q35 73 40 66Z" fill="${oc}"/><path d="M37 59Q28 68 26 81L34 82Q35 73 40 66Z" fill="url(#cl)"/><path d="M26 81L34 82" stroke="${tr}" stroke-width="1.8"/>`:`<path d="M37 60q-5.5 9-5.5 20" stroke="${armC}" stroke-width="6.6" stroke-linecap="round" fill="none"/>`;
 const armR=wide?`<path d="M63 59Q72 63 77 71L72 75Q67 68 60 66Z" fill="${oc}"/><path d="M77 71L72 75" stroke="${tr}" stroke-width="1.8"/>`:`<path d="M63 60q8 3 11 11" stroke="${armC}" stroke-width="6.6" stroke-linecap="round" fill="none"/>`;
 const hL=wide?[29.5,83.5]:[31.5,83],hR=[75,75],lx=hL[0]+.5,ly=hL[1]+8;
 const lantern=`<path d="M${hL[0]} ${hL[1]+2}L${lx} ${ly-5}" stroke="#6b4a2b" stroke-width="1.2"/><rect x="${lx-3}" y="${ly-5.6}" width="6" height="1.8" rx=".6" fill="#f6b800"/><ellipse cx="${lx}" cy="${ly}" rx="4.8" ry="5.2" fill="${ln.c}" stroke="#f6b800" stroke-width="1.2"/><ellipse cx="${lx}" cy="${ly}" rx="4.8" ry="5.2" fill="url(#gl)"/><rect x="${lx-2.2}" y="${ly+4.6}" width="4.4" height="1.6" rx=".5" fill="#f6b800"/>`;
 const WC={sword:[84,70],staff:[84,58],bow:[89,84],brush:[84,64],fan:[79,74],spear:[84,62],wand:[85,66],axe:[86,72],pipa:[80,72],hammer:[83,72],fist:[77,88.5]}[M.w]||[84,70],aura=wt>=4?`<circle cx="${(75+(WC[0]-77)*.8).toFixed(1)}" cy="${(75+(WC[1]-88.5)*.8).toFixed(1)}" r="${M.w==='fist'?10:16}" fill="url(#aura${wt>=5?5:4})"/>`:'';
 return `<svg viewBox="0 -8 100 136" aria-hidden="true"><ellipse cx="50" cy="122" rx="24" ry="3.6" fill="rgba(0,0,0,.2)"/>${aura}<circle cx="${lx}" cy="${ly}" r="9" fill="#ffd36b" opacity=".33"/><g filter="url(#ol)"><g transform="translate(13 -5) scale(.74)">${headSVG(K,'back')}</g>${back}${body}${t==='robe'&&K.gf?feetGear(K.gf,1):''}${BG?BG.body:''}
${armL}${BG?BG.pad:''}${hand(hL[0],hL[1],3.3)}${lantern}<path d="M46.5 50h7v9h-7z" fill="${sk}"/>
<g transform="translate(13 -5) scale(.74)">${headSVG(K,'front')}</g>
${armR}${BG?`<g transform="translate(100 0) scale(-1 1)">${BG.pad}</g>`:''}<g transform="translate(${hR[0]} ${hR[1]}) scale(.8) translate(-77 -88.5)">${WEAPONT(M.w,oc,tr,elc,wt)}</g>${hand(hR[0],hR[1],3.4)}</g></svg>`};
const elemBadge=el=>`<span class="eb" style="--ec:${ELEM[el].c}" title="${ELEM[el].en}"><span class="zi" lang="zh-Hant">${ELEM[el].zh}</span></span>`;

/* ---------- extra hairstyles ---------- */
function braidSVG(hc,hd,tr){let o=`<path d="M63 25q13 4 11 19" stroke="${hc}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 for(let i=0;i<7;i++){const x=73+i*1.2,y=46+i*8.6,rx=(6.6-i*.4).toFixed(1);o+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="5.6" fill="${hc}"/><path d="M${(x-4.4).toFixed(1)} ${y-1}q4.4 4 8.8 0" stroke="${hd}" stroke-width="1" fill="none"/>`}
 return o+`<path d="M78 103l5 3.6" stroke="${tr}" stroke-width="3.4" stroke-linecap="round"/><path d="M80 106q-3 7 1.4 11q4-4.4 3-11z" fill="${hc}"/>`}
function curlySVG(hc,hd){const base='M23 58C19 30 32 13 50 13S81 30 77 58C75 46 71 38 66 34C58 29 42 29 34 34C29 38 25 46 23 58Z';let o=`<path d="${base}" fill="${hc}"/>`;
 for(let a=180;a<=360;a+=22.5){const r=a*Math.PI/180;o+=`<circle cx="${(50+30*Math.cos(r)).toFixed(1)}" cy="${(47+31*Math.sin(r)).toFixed(1)}" r="9.6" fill="${hc}"/>`}
 return o+`<path d="${base}" fill="url(#hs)"/>`+[[28,28],[50,18],[72,28],[38,21],[62,21]].map(([x,y])=>`<path d="M${x-3} ${y}q3-4 6 0" stroke="${hd}" stroke-width="1" fill="none"/>`).join('')}

/* ---------- gear you can see ---------- */
const HELM={h1:'cap',h2:'cap',h3:'helm',h4:'crown',h5:'ram',h6:'drag'};
function helmSVG(id){const it=ITEMS[id],k=HELM[id];if(!it||!k)return '';const C=it.col,D=it.dk||sh(C,.7);
 if(k==='cap'){const d='M20 44C18 20 33 8 50 8S82 20 80 44Q50 30 20 44Z';return `<path d="${d}" fill="${C}"/><path d="${d}" fill="url(#hs)"/><path d="M20 39Q50 25 80 39L80 44Q50 30 20 44Z" fill="${D}"/><path d="M50 9v22M37 12q-4 9-3 21M63 12q4 9 3 21" stroke="${D}" stroke-width="1" fill="none" opacity=".7"/><circle cx="50" cy="8.5" r="3.2" fill="${D}"/>`}
 if(k==='crown')return `<path d="M33 31L30 13L39 22L44 8L50 20L56 8L61 22L70 13L67 31Q50 25 33 31Z" fill="${C}"/><path d="M33 31L30 13L39 22L44 8L50 20L56 8L61 22L70 13L67 31Q50 25 33 31Z" fill="url(#gl)"/><path d="M33 31Q50 25 67 31L66.4 36Q50 30 33.6 36Z" fill="url(#gold)"/>${[[30,13],[44,8],[56,8],[70,13]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#f6c640"/>`).join('')}<circle cx="50" cy="27" r="2.6" fill="#e0302e"/><circle cx="41" cy="28.6" r="1.5" fill="#fff"/><circle cx="59" cy="28.6" r="1.5" fill="#fff"/>`;
 const dome='M18 47C16 18 32 5 50 5S84 18 82 47L79 47Q50 31 21 47Z';
 const horns=k==='ram'?mirH(`<path d="M23 30q-15-5-19 7q-3 10 6 13q7 2 9-5q-5 2-7-2q-2-5 3-7q5-2 9 1z" fill="${it.hn}"/><path d="M12 31q-4 4-2 10M17 29q-4 3-3 8" stroke="#b8a888" stroke-width="1" fill="none"/>`)
  :k==='drag'?mirH(`<path d="M31 21L19 -5L40 14Z" fill="${it.hn}"/><path d="M24 30L7 21L27 37Z" fill="${it.hn}"/><path d="M28 12L22 0" stroke="#c98f00" stroke-width="1" fill="none"/>`)+`<path d="M45 7l5-9 5 9z" fill="${it.hn}"/>`:'';
 const guards=k==='helm'?mirH(`<path d="M18.5 45l7.5 2 1 15-6 3z" fill="${C}" stroke="${D}" stroke-width=".8"/>`):'';
 return `${horns}${guards}<path d="${dome}" fill="${C}"/><path d="${dome}" fill="url(#hs)"/><path d="M21 42Q50 26 79 42L79 47Q50 31 21 47Z" fill="${D}"/><path d="M50 5.5v25" stroke="${D}" stroke-width="2.6"/>${[[30,40],[40,36],[60,36],[70,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fff" opacity=".7"/>`).join('')}${k==='drag'?`<circle cx="50" cy="22" r="3" fill="#ffd36b"/>`:''}`}
const BODYV={b2:'leather',b3:'iron',b4:'coat',b5:'scale'};
function bodyGear(id){const k=BODYV[id];if(!k)return null;
 const cu='M38 58Q50 54 62 58L61.5 71Q61 77 62 81H38Q39 77 38.5 71Z';
 const pad=(f,s,x)=>`<path d="M30.5 61.5q4.5-8 12.5-4.5l-1.6 6.6q-6.8 1.3-10.9-2.1z" fill="${f}" stroke="${s}" stroke-width=".9"/>${x||''}`;
 const tas=(f,s)=>mirH(`<path d="M38 79h11l-1 9h-9.4z" fill="${f}" stroke="${s}" stroke-width=".9"/>`);
 if(k==='leather')return{body:`<path d="${cu}" fill="#a8744f"/><path d="${cu}" fill="url(#cl)"/><path d="M40 61q10-4 20 0M40 70h20" stroke="#6b4a2b" stroke-width=".8" stroke-dasharray="1.6 1.2" fill="none"/><path d="M48 62l4 4M52 62l-4 4M48 66.5l4 4M52 66.5l-4 4" stroke="#e8d4b0" stroke-width=".8"/><path d="M37.6 74h24.8v4.2H37.6z" fill="#5a3a1a"/><rect x="47.6" y="73.6" width="4.8" height="5" rx="1" fill="#d9a90f"/>`,pad:pad('#8a5a2b','#5a3a1a')};
 if(k==='iron')return{body:`<path d="${cu}" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/><path d="M39 66q11 3 22 0M39 71q11 3 22 0" stroke="#5d6a82" stroke-width=".9" fill="none"/><path d="M50 57v8" stroke="#5d6a82" stroke-width=".8"/><circle cx="50" cy="61.6" r="2.2" fill="#f6b800"/><path d="M37.6 75h24.8v4H37.6z" fill="#4a4a5a"/>${tas('url(#steel)','#5d6a82')}`,pad:pad('url(#steel)','#5d6a82','<path d="M30 65q5.5 3.4 11.6 1.6l-.5 3q-6.4 1.6-11.6-1.4z" fill="url(#steel)" stroke="#5d6a82" stroke-width=".8"/>')};
 if(k==='scale'){let sc='';for(let y=61;y<74;y+=4)for(let x=(y%8===5?39.5:42);x<59;x+=5)sc+=`<path d="M${x} ${y}q2.5 3.2 5 0" stroke="#7a1020" stroke-width=".8" fill="none"/>`;
  return{body:`<path d="${cu}" fill="url(#dragon)"/>${sc}<path d="${cu}" fill="url(#cl)"/><path d="M42 57q8 5 16 0" stroke="#ffd36b" stroke-width="1.8" fill="none"/><path d="M37.6 75h24.8v4H37.6z" fill="#7a1020"/><path d="M50 73.5l3 3-3 3-3-3z" fill="#ffd36b"/>${tas('url(#dragon)','#7a1020')}`,pad:pad('url(#dragon)','#7a1020','<path d="M32.5 59l-3.6-5.6 6.8 3.2z" fill="#ffd36b"/><path d="M37.4 57.2l-1-5.8 4.4 4.4z" fill="#ffd36b"/>')}}
 if(k==='coat')return{body:mirH(`<path d="M36.5 58Q42 55.5 46.5 56L44.5 104H32.5Z" fill="#7a3fd0"/><path d="M36.5 58Q42 55.5 46.5 56L44.5 104H32.5Z" fill="url(#cl)"/><path d="M46.5 56L44.5 104H32.5" stroke="#f6c640" stroke-width="1.8" fill="none"/><path d="M35 84h9.4" stroke="#f6c640" stroke-width="1" opacity=".8"/>`)+`<path d="M41 56.5q9 5 18 0" stroke="#f6c640" stroke-width="2.2" fill="none"/>`,pad:`<path d="M31.5 61q4-6 10.5-4l-.8 4.4q-5.4 1-9.7-.4z" fill="#7a3fd0" stroke="#f6c640" stroke-width="1"/>`};
 return null}
function bodyGearP(id){const k=BODYV[id];if(!k)return '';const ch='M37 79Q50 75 63 79L65 100H35Z';
 const pad=(f,s,x)=>mirH(`<path d="M13 95q2-13 21-17l1.5 9q-12 2-20.5 8z" fill="${f}" stroke="${s}" stroke-width="1"/>${x||''}`);
 if(k==='leather')return `<path d="${ch}" fill="#a8744f"/><path d="${ch}" fill="url(#cl)"/><path d="M47 83l6 6M53 83l-6 6M47 91l6 6M53 91l-6 6" stroke="#e8d4b0" stroke-width="1.1"/>`+pad('#8a5a2b','#5a3a1a');
 if(k==='iron')return `<path d="${ch}" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/><path d="M36 91q14 4 28 0" stroke="#5d6a82" stroke-width="1" fill="none"/><circle cx="50" cy="86" r="3" fill="#f6b800"/>`+pad('url(#steel)','#5d6a82');
 if(k==='scale'){let sc='';for(let y=84;y<100;y+=5)for(let x=(y%10===4?38:41);x<62;x+=6)sc+=`<path d="M${x} ${y}q3 4 6 0" stroke="#7a1020" stroke-width="1" fill="none"/>`;
  return `<path d="${ch}" fill="url(#dragon)"/>${sc}<path d="M40 79q10 6 20 0" stroke="#ffd36b" stroke-width="2.2" fill="none"/>`+pad('url(#dragon)','#7a1020','<path d="M21 84l-4-7 8 4z" fill="#ffd36b"/>')}
 if(k==='coat')return mirH(`<path d="M12 100Q14 82 36 77L45 100Z" fill="#7a3fd0"/><path d="M12 100Q14 82 36 77L45 100Z" fill="url(#cl)"/><path d="M36 77L45 100" stroke="#f6c640" stroke-width="2.2"/>`);
 return ''}
const FEETV={f1:'straw',f2:'cloth',f3:'boot',f4:'frog',f5:'wing',f6:'cloud'};
function feetGear(id,tip){const k=FEETV[id],it=ITEMS[id];if(!k||!it)return '';const C=it.col,D=it.dk||sh(C,.7);let f;
 const low='M40.5 109h8v8.5q0 2-2 2h-8q-2.6 0-2.6-2.3 0-2 2-2.4z',tall='M40.4 99h8.2v18.5q0 2-2 2h-8.2q-2.6 0-2.6-2.3 0-2 2-2.4h.6z';
 if(tip)f=`<path d="M38.5 115.8h9.4v2.4q0 1.6-1.6 1.6h-8.4q-2.4 0-2.4-2 0-1.8 1.8-2z" fill="${C}"/>${k==='cloud'?`<path d="M34.5 120.4q-2.4-2.6 1-3.4q1.4-2 4-1q2-1.6 5 0q3-.6 4.2 1.6q2.4.6 1.2 2.8z" fill="#fff" stroke="${D}" stroke-width=".7"/>`:''}`;
 else if(k==='straw')f=`<path d="${low}" fill="${C}"/><path d="M38.4 113.6l9.2-3.2M38.6 117.2l9.6-2.2" stroke="${D}" stroke-width="1"/>`;
 else if(k==='cloth')f=`<path d="${low}" fill="${C}"/><path d="M40.5 111h8" stroke="#fff" stroke-opacity=".3" stroke-width="1"/><path d="M36.2 118.8h11.6" stroke="#f3ead8" stroke-width="1.3"/>`;
 else{f=`<path d="${tall}" fill="${C}"/><path d="${tall}" fill="url(#cl)"/><path d="M40 99h9v3.2h-9z" fill="${D}"/>`;
  if(k==='frog')f+=`<circle cx="38.8" cy="114.4" r="2.7" fill="${C}"/><circle cx="38.8" cy="114.4" r="1.6" fill="#fff"/><circle cx="38.5" cy="114.6" r=".85" fill="#1d1414"/>`;
  if(k==='wing')f+=`<path d="M40.6 104q-7-2-8.6-7.6q4.4 2.6 8.6 3.4M40.6 107.5q-6.4.4-8.4-3.8q4 1.4 8.4 1.4" fill="#fff" stroke="${D}" stroke-width=".7"/>`;
  if(k==='cloud')f+=`<path d="M34.5 120.4q-2.6-3 1-3.8q1-2.6 4-1.6q2-2 5 0q3-1 4.4 1.6q2.6.6 1.4 3.8z" fill="#fff" stroke="${D}" stroke-width=".7"/>`}
 return mirH(f)}
