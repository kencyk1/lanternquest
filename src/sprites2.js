/* ---------- hero (character lineup, shaded sprite style) ---------- */
const sh=(h,f)=>{const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')};
const lt=(h,f)=>{const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(255-v)*f).toString(16).padStart(2,'0')).join('')};
function WEAPON(w,o,tr,el){
 if(w==='sword')return `<path d="M76.5 85L90 46.5L93.5 48L80.5 86.5Z" fill="url(#steel)" stroke="#5d6a82" stroke-width=".9"/><path d="M91 48l1.2-4.2 2.2 5z" fill="#eef2f8" stroke="#5d6a82" stroke-width=".8"/><path d="M71.5 83.5l12.5 5" stroke="#f6b800" stroke-width="3.2" stroke-linecap="round"/><path d="M76.6 88.6l-2.4 6" stroke="#6b4a2b" stroke-width="3.2" stroke-linecap="round"/><circle cx="73.8" cy="95.6" r="2" fill="#f6b800"/>`;
 if(w==='staff')return `<path d="M78 106L85 40" stroke="#7a4a24" stroke-width="3.2" stroke-linecap="round"/><path d="M80 44q5-8 9 0" stroke="#f6b800" stroke-width="2" fill="none"/><circle cx="85" cy="36" r="5.6" fill="${el}"/><circle cx="85" cy="36" r="5.6" fill="url(#gl)"/><circle cx="83" cy="34" r="1.6" fill="#fff"/>`;
 if(w==='bow')return `<path d="M83 56Q99 84 83 112" stroke="#7a4a24" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M83 56L83 112" stroke="#f3ead8" stroke-width=".8"/><path d="M80.5 82h6" stroke="${tr}" stroke-width="2.4"/>`;
 if(w==='brush')return `<path d="M76 94L89 54" stroke="#8a5a2b" stroke-width="3.6" stroke-linecap="round"/><path d="M87.3 59.5l3.4 1.1" stroke="#f6b800" stroke-width="3"/><path d="M89.5 54.5q5-11 2-16q-6 5-5 15z" fill="#1d1414"/><path d="M90.5 42q1.5 3 .5 7" stroke="#fff" stroke-width=".7" opacity=".5"/>`;
 if(w==='fan')return `<path d="M77 88L64 64A26 26 0 0 1 94 66Z" fill="#fff4e0" stroke="${tr}" stroke-width="1.6"/><path d="M77 88L69 63M77 88L75 61M77 88L81 61M77 88L87 63" stroke="${sh(o,.8)}" stroke-width=".8"/><path d="M64.5 64.5A26 26 0 0 1 93.6 66.4" stroke="${o}" stroke-width="3.5" fill="none"/><circle cx="77" cy="88" r="1.6" fill="${tr}"/>`;
 if(w==='spear')return `<path d="M75 110L89 38" stroke="#7a4a24" stroke-width="3" stroke-linecap="round"/><path d="M89 38l-.8-12 5.5 10.5z" fill="url(#steel)" stroke="#5d6a82" stroke-width=".8"/><path d="M87.6 41.5q-5 5-4 11M88.6 41.8q-1 6 1 10M88 41.6q-3 6-1.5 11" stroke="#e0302e" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 if(w==='wand')return `<path d="M78 104L84 46" stroke="#e8d7b0" stroke-width="3" stroke-linecap="round"/>${[0,72,144,216,288].map(a=>`<circle cx="${(84+Math.cos(a*Math.PI/180)*4.2).toFixed(1)}" cy="${(41+Math.sin(a*Math.PI/180)*4.2).toFixed(1)}" r="3.4" fill="#ff9ec0"/>`).join('')}<circle cx="84" cy="41" r="2.6" fill="#ffd36b"/><path d="M80 52q-6-2-7 3q5 2 7-3zM88 52q6-2 7 3q-5 2-7-3z" fill="#5aa84a"/>`;
 if(w==='axe')return `<path d="M76 98L85 54" stroke="#7a4a24" stroke-width="3.4" stroke-linecap="round"/><path d="M83.5 52q13 1 13.5 13q-10.5 3-15.5-5z" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/><path d="M84 54q9 2 11 9" stroke="#fff" stroke-opacity=".55" stroke-width="1" fill="none"/>`;
 if(w==='pipa')return `<path d="M79 78L91 46" stroke="#7a4a24" stroke-width="3" stroke-linecap="round"/><path d="M88 50l5 1.6M89.5 46l5 1.6" stroke="#f6b800" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="76" cy="86" rx="8.5" ry="12" transform="rotate(22 76 86)" fill="#c98a4a" stroke="#7a4a24" stroke-width="1.2"/><ellipse cx="76" cy="86" rx="8.5" ry="12" transform="rotate(22 76 86)" fill="url(#gl)"/><path d="M73 95L83 70M75.5 96L85.5 71" stroke="#f3ead8" stroke-width=".6"/><circle cx="75" cy="90" r="1.6" fill="#5a3a1a"/>`;
 if(w==='hammer')return `<path d="M76 96L84 58" stroke="#7a4a24" stroke-width="3.4" stroke-linecap="round"/><path d="M76 52l16 4-2.4 9-16-4z" fill="url(#steel)" stroke="#5d6a82" stroke-width="1"/><path d="M75 57.5l16 4" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>`;
 return `<path d="M73.5 85.5h6M73.5 88.5h6" stroke="#fff" stroke-width="1.4" opacity=".9"/>`}
/* weapon tiers: 木 wood, 鐵 iron, 玉 jade, 金 gold, 龍 dragon */
const TIERC=[null,
 {m:'url(#wood)',s:'#6b4422',sh:'#7a4a24',sh2:'#8a5a2b',p:'#f6e6c8',b:'#c98a4a',w:'#e8d7b0',g:'#f3ead8',gs:'#b8a888'},
 {m:'url(#steel)',s:'#5d6a82',sh:'#7a4a24',sh2:'#8a5a2b',p:'#fff4e0',b:'#c98a4a',w:'#e8d7b0',g:'url(#steel)',gs:'#5d6a82'},
 {m:'url(#jade)',s:'#1f6e4a',sh:'#2f7a5e',sh2:'#2f7a5e',p:'#e2f8ec',b:'#4fb889',w:'#9fe0c0',g:'url(#jade)',gs:'#1f6e4a'},
 {m:'url(#gold)',s:'#8a5a10',sh:'#b98318',sh2:'#b98318',p:'#fff1b8',b:'#e8b030',w:'#f6d36b',g:'url(#gold)',gs:'#8a5a10'},
 {m:'url(#dragon)',s:'#7a1020',sh:'#8a1a2a',sh2:'#8a1a2a',p:'#ffe0d6',b:'#d0382a',w:'#ff9a7a',g:'url(#dragon)',gs:'#7a1020'}];
const STAR=(x,y,r,c)=>`<path d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z" fill="${c}"/>`;
const WSPK={sword:[[92,52],[86,64]],staff:[[91,30],[79,38]],bow:[[96,72],[93,96]],brush:[[95,44],[85,52]],fan:[[66,62],[92,62]],spear:[[94,30],[84,46]],wand:[[90,36],[78,42]],axe:[[98,56],[90,70]],pipa:[[66,82],[88,72]],hammer:[[93,52],[72,56]]};
function WEAPONT(w,o,tr,el,t){if(!t||w==='fist')return '';const T=TIERC[t]||TIERC[2];
 let s=WEAPON(w,o,tr,el).replace(/url\(#steel\)/g,T.m).replace(/#5d6a82/g,T.s).replace(/#7a4a24/g,T.sh).replace(/#8a5a2b/g,T.sh2).replace(/#fff4e0/g,T.p).replace(/#c98a4a/g,T.b).replace(/#e8d7b0/g,T.w);
 if(t>=4)s+=(WSPK[w]||[]).map(([x,y],i)=>STAR(x,y,i?2.6:3.4,t>=5?'#ffe08a':'#fffbe0')).join('');
 return s}
const GLOVE=(x,y,t)=>{const T=TIERC[t]||TIERC[1];return `<rect x="${x-4.4}" y="${y-4.3}" width="8.8" height="8.6" rx="3.3" fill="${T.g}"/><path d="M${x-3.2} ${y-1.4}h6.4" stroke="${T.gs}" stroke-width=".8" opacity=".8"/><path d="M${x-4} ${y+2.6}h8" stroke="${T.gs}" stroke-width="1.6"/>${t>=4?STAR(x+5.5,y-5,2.2,'#fffbe0'):''}`};
@@ART@@
