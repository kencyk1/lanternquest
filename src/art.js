/* ================= figures: jointed, cel-shaded heroes (3/4 view, facing right) ================= */
let FID=0;
const mx=(a,b,t)=>{const p=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const INK=c=>c&&c[0]==='#'?mx(sh(c,.32),'#3b1a1c',.42):'#453644';
/* cel-shaded shape: outline outside, shading clipped inside */
const cel=(d,f,inner,o)=>{o=o||{};const id='k'+(++FID);return `<path d="${d}" fill="${f}" stroke="${o.k||INK(f)}" stroke-width="${o.w||3.8}" stroke-linejoin="round" paint-order="stroke"/>${inner?`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`:''}`};
const pth=(d,f,a)=>`<path d="${d}" fill="${f}"${a!=null?` opacity="${a}"`:''}/>`;
const lin=(d,c,w,a)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${a!=null?` opacity="${a}"`:''}/>`;
const el=(x,y,rx,ry,f,a)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${a!=null?` opacity="${a}"`:''}/>`;
const n1=v=>+v.toFixed(1);
/* tapered limb outline between two joints */
const limb=(x1,y1,a,x2,y2,b)=>{const t=Math.atan2(y2-y1,x2-x1)+Math.PI/2,c=Math.cos(t),s=Math.sin(t);return `M${n1(x1+c*a)} ${n1(y1+s*a)}L${n1(x2+c*b)} ${n1(y2+s*b)}A${b} ${b} 0 0 0 ${n1(x2-c*b)} ${n1(y2-s*b)}L${n1(x1-c*a)} ${n1(y1-s*a)}A${a} ${a} 0 0 0 ${n1(x1+c*a)} ${n1(y1+s*a)}Z`};
const SHC='#4a1c5a';
/* hides the outline where a lower limb meets the upper one */
const knob=(x,y,r,f)=>el(x,y,n1(r*.96),n1(r*.96),f)+el(n1(x-r*.42),n1(y+r*.1),n1(r*.5),n1(r*.8),SHC,.13);
const limbC=(x1,y1,a,x2,y2,b,f,x)=>cel(limb(x1,y1,a,x2,y2,b),f,`<path d="${limb(x1-a*.75,y1+a*.35,a*.8,x2-b*.75,y2+b*.35,b*.8)}" fill="${SHC}" opacity=".2"/>${lin(`M${n1(x1+a*.45)} ${n1(y1)}L${n1(x2+b*.45)} ${n1(y2)}`,'#fff',a*.4,.2)}${x||''}`);

function look(L){L=L||S.look;const M=MODELS[L.model]||MODELS[0],V=M.v[L.variant]||M.v[0],o=OUTFIT[V.oi],hci=L.hcol!=null&&HAIRC[L.hcol]?L.hcol:V.hc,hc=hci===0?'#3a2c3c':HAIRC[hci],sk=SKIN[L.skin]||SKIN[1],G=L.gear||S.equip||{};
 return{L,M,V,o,oc:o.c,od:sh(o.c,.7),hc,hd:hci===0?'#1f1524':mx(sh(hc,.66),'#5a1c4a',.2),hl:hci===0?'#7d6a94':mx(hc,'#fff0cf',.5),h:L.hs!=null&&HSTY[L.hs]?L.hs:M.hair,gh:L.hideHead?'':(G.head||''),gb:G.body||'',gf:G.feet||'',sk,skd:mx(sk,'#b8452f',.3),ec:EYEC[L.eye]||EYEC[0],tr:o.w==='黃'?'#c8102e':'#f6b800',girl:M.g===1,
  es:L.es!=null?L.es:M.es,ms:L.ms!=null?L.ms:M.ms,ear:(RACES[L.race]||RACES[0]).id}}
/* ---------- eyes ---------- */
const LASH='#2a1420';
function eyeA(cx,cy,w,h,K,near){const es=K.es,g=K.girl,id='k'+(++FID),o=near?-1:1; /* o: outer side */
 if(es===3)return lin(`M${cx-w*.5} ${cy+3}Q${cx} ${cy-h*.42} ${cx+w*.5} ${cy+3}`,LASH,4)+(g?lin(`M${cx+o*w*.5} ${cy+3}l${o*4} -2`,LASH,2.6):'');
 const inY=es===1?-.02:es===2?-.3:-.16,ouY=es===1?-.3:es===2?-.02:-.14,yl=cy+h*(near?ouY:inY),yr=cy+h*(near?inY:ouY),top=cy-h*(es===1?.42:es===2?.46:.52);
 const sc=`M${cx-w*.5} ${n1(yl)}Q${n1(cx-w*.42)} ${n1(top)} ${cx} ${n1(top)}Q${n1(cx+w*.44)} ${n1(top)} ${cx+w*.5} ${n1(yr)}Q${n1(cx+w*.46)} ${n1(cy+h*.5)} ${cx} ${n1(cy+h*.5)}Q${n1(cx-w*.46)} ${n1(cy+h*.5)} ${cx-w*.5} ${n1(yl)}Z`;
 const ix=cx+w*.05,iy=cy+h*.02,rx=w*.41,ry=h*.47,big=es===4;
 return `<clipPath id="${id}"><path d="${sc}"/></clipPath><path d="${sc}" fill="#fffdfb"/><g clip-path="url(#${id})"><g class="iris">${el(ix,iy,rx,ry,sh(K.ec,.5))}${el(ix,iy+.6,rx*.86,ry*.9,K.ec)}${el(ix,iy+ry*.46,rx*.68,ry*.44,lt(K.ec,.5),.85)}${el(ix,iy-ry*.42,rx,ry*.62,'#1c0c1c',.5)}${el(ix,iy-ry*.02,rx*.42,ry*.42,'#180a16')}
${big?`<path d="M${ix-w*.12} ${iy-h*.34}l1.8 4.4 4.7 .9-3.6 3.1 1.1 4.7-4-2.6-4 2.6 1.1-4.7-3.6-3.1 4.7-.9z" fill="#fff"/>${el(ix+w*.2,iy+h*.2,2.2,2.4,'#fff')}${el(ix-w*.14,iy+h*.27,1.4,1.5,'#fff')}`:`${el(n1(ix-w*.15),n1(iy-h*.2),w*.15,h*.15,'#fff')}${el(n1(ix+w*.18),n1(iy+h*.2),w*.075,h*.07,'#fff',.95)}`}</g>${pth(`M${cx-w} ${cy-h}H${cx+w}V${n1(cy-h*.3)}Q${cx} ${n1(cy-h*.46)} ${cx-w} ${n1(cy-h*.3)}Z`,'#5a2a5a',.28)}</g>
<path d="M${n1(cx-w*.58)} ${n1(yl+1.5)}Q${n1(cx-w*.46)} ${n1(top-h*.12)} ${cx} ${n1(top-h*.11)}Q${n1(cx+w*.5)} ${n1(top-h*.12)} ${n1(cx+w*.58)} ${n1(yr+1.5)}Q${n1(cx+w*.4)} ${n1(top+h*.08)} ${cx} ${n1(top+h*.06)}Q${n1(cx-w*.4)} ${n1(top+h*.08)} ${n1(cx-w*.58)} ${n1(yl+1.5)}Z" fill="${LASH}"/>
${g?`<path d="M${n1(cx+o*w*.44)} ${n1((near?yl:yr)-3.4)}Q${n1(cx+o*w*.66)} ${n1((near?yl:yr)-3.6)} ${n1(cx+o*w*.86)} ${n1((near?yl:yr)-7.6)}Q${n1(cx+o*w*.76)} ${n1((near?yl:yr)-1)} ${n1(cx+o*w*.52)} ${n1((near?yl:yr)+1.4)}Z" fill="${LASH}"/>`:''}${lin(`M${n1(cx-w*.22)} ${n1(cy+h*.54)}q${n1(w*.24)} 1.6 ${n1(w*.46)} 0`,LASH,1.3,.55)}`}
const eyesOpen=K=>`<g class="blink e-open">${eyeA(91,95,18,25,K,1)}${eyeA(128.5,95,14.5,24.5,K,0)}</g>`;
const eyesAlt=`<g class="e-hurt">${lin('M83 88l13 7-13 7M136 88l-12 7 12 7',LASH,4)}</g><g class="e-joy">${lin('M81 99Q91 84 101 99M121 99Q129 84 136 99',LASH,4.2)}</g>`;
function mouthA(ms){const d='#7a2430';
 if(ms===1)return `<path d="M106 114.5Q115 117.5 123.5 114Q122.5 125.5 114.8 125.5Q107 125.5 106 114.5Z" fill="#8a2030" stroke="${d}" stroke-width="1.6" stroke-linejoin="round"/><path d="M107 115.6Q115 118 122.8 115.2L122.2 118Q115 120 107.6 118.4Z" fill="#fff"/>${el(115,123.6,4.4,2.2,'#ff8a94')}`;
 if(ms===2)return lin('M106 115.5q4.4 5 8.8 .4q4 4.4 8.2-.6',d,2.4);
 if(ms===3)return `<ellipse cx="115" cy="118.5" rx="3.8" ry="4.8" fill="#8a2030" stroke="${d}" stroke-width="1.4"/>${el(115,121,2.4,1.8,'#ff8a94')}`;
 if(ms===4)return lin('M107 118q9 3.4 15.6-4',d,2.5);
 return lin('M106.5 115.6q8 7 16-.6',d,2.5)}
/* ---------- hair ---------- */
const DOME='C42 66 52 30 96 25C138 22 158 52 151 98';
const BANG={ /* bang edges, drawn from far temple back to the near side */
 a:'C149 88 146 80 141 72Q140 82 135 86Q132 75 126 67Q123 80 112 90Q112 77 106 66Q99 77 85 83Q87 76 87 70Q77 82 73 96Q70 106 66 112Q58 110 50 98Z',
 b:'C150 90 147 82 143 76Q138 82 131 81L129 77L126 82Q118 84 111 82L108 77L105 82Q95 84 87 82L85 77L82 83Q76 86 72 92Q71 108 66 116Q55 112 50 98Z',
 c:'C149 86 146 78 140 68Q138 76 134 79Q133 70 128 62Q110 82 80 86Q84 81 86 76Q74 84 70 96Q66 104 62 108Q54 106 50 98Z',
 d:'Q152 86 143 82Q142 90 133 84Q126 90 119 82Q110 88 103 81Q94 88 87 82Q80 90 74 86Q76 98 68 102Q66 112 58 110Q50 108 50 98Z',
 up:'C149 84 146 74 138 66Q118 56 98 60Q80 64 72 80Q68 94 64 106Q56 104 50 98Z'};
const SPIKE='M50 98C46 90 40 84 32 82Q42 76 45 68Q38 56 28 52Q44 50 52 44Q48 30 42 20Q60 26 70 27Q74 14 84 4Q90 16 98 22Q108 10 122 6Q120 18 124 26Q138 24 150 28Q142 36 146 48Q156 54 162 64Q152 66 151 98';
const hairPart=(d,K,x)=>cel(d,K.hc,`<path d="${d}" fill="url(#fhair)"/>${x||''}`,{k:INK(K.hc)});
const strand=(d,K,w)=>lin(d,K.hd,w||2.2,.65);
function hairBack(K,cover){const h=K.h,hd=K.hd;
 if(h===3)return `<g class="h-tail1">${hairPart('M54 70C36 104 36 150 30 186Q44 184 50 178Q52 190 60 198Q68 190 72 182Q82 194 96 196Q100 186 108 182Q118 190 130 188C140 160 154 130 150 80Z',K,strand('M56 110Q48 150 46 176M70 120Q62 160 62 192M138 116Q134 150 126 182',K,2.6)+pth('M54 70H150V128Q100 150 50 124Z',hd,.55))}</g>`;
 if(h===8)return hairPart('M50 72C40 100 44 122 54 134Q70 142 90 138H128Q146 138 152 124C156 106 154 90 150 72Z',K,pth('M66 90H140V140H66Z',hd,.6)+strand('M56 98Q52 116 60 132M146 100Q150 116 144 130',K));
 if(h===5)return `<g class="h-tail1">${hairPart('M62 44C36 34 14 50 12 82C10 108 20 124 12 148Q26 146 34 134Q36 146 34 156Q50 144 52 118C54 96 62 80 72 66Z',K,strand('M54 50Q28 56 26 88Q26 112 26 134M60 58Q40 68 40 96Q40 124 38 144',K,2.6)+lin('M44 46Q24 56 21 80',K.hl,5,.6))}</g>`+(cover?'':'');
 if(h===2)return `<g class="h-tail2">${hairPart('M140 66C160 62 174 78 172 104C170 124 176 134 172 150Q158 146 154 132Q148 110 146 92Z',K,strand('M154 74Q164 98 164 140',K,2.6))}</g>`;
 if(h===0&&!cover)return hairPart('M70 24C66 6 82 -6 98 -4C114 -4 126 8 120 24C112 36 78 36 70 24Z',K,strand('M80 22Q80 6 96 2M92 28Q106 20 108 4',K)+lin('M82 6Q90 0 100 1',K.hl,4,.7));
 if(h===7&&!cover)return hairPart('M124 34C122 14 138 4 150 10C164 16 164 34 152 42Z',K,strand('M134 34Q134 18 148 16',K));
 if(h===10)return hairPart('M50 60Q34 66 38 82Q28 92 38 104Q32 118 46 124Q50 136 64 132H138Q152 134 154 122Q166 114 158 102Q168 90 156 78Q160 64 148 60Z',K,pth('M66 84H142V136H66Z',hd,.55));
 return ''}
function hairFront(K,cover){const h=K.h,{hc,hd,hl,tr}=K;if(h===6)return pth('M66 82Q66 62 104 52Q134 56 140 80Q104 66 66 82Z',K.sk)+(lin('M84 44Q98 37 116 40','#fff',5,.55)+lin('M90 60Q108 55 124 60M94 67Q108 63 122 67',K.skd,1.8,.7));
 const bk=h===3||h===8||h===7?'b':h===1||h===9?'c':h===10?'d':'a';
 let base=h===4&&!cover?SPIKE+BANG.a:h===10?'M50 98Q36 90 44 78Q34 66 48 56Q46 40 62 40Q66 24 84 28Q96 14 110 24Q126 18 134 32Q150 32 150 48Q162 58 154 70Q162 84 151 98'+BANG.d:'M50 98'+DOME+BANG[bk];
 const lines=bk==='b'?'M106 30Q92 50 88 74M112 30Q112 54 112 78M120 32Q132 50 134 74M96 30Q72 46 64 90M130 36Q144 52 147 80':bk==='c'?'M130 40Q116 62 84 78M124 32Q96 52 70 82M112 28Q76 40 58 88M134 46Q142 58 145 74':bk==='d'?'M60 60q8-10 16 0M84 44q9-10 18 0M112 42q8-9 17 2M134 62q6-8 14 2M54 86q6-8 13 0M96 66q8-8 15 2M72 74q6-7 12 1M122 66q6-7 13 2':'M112 28Q96 46 90 74M116 30Q110 50 111 78M122 32Q130 48 133 74M100 28Q70 44 60 96M132 36Q144 50 147 78';
 const ring=bk==='d'?'':pth('M58 66Q66 46 98 40Q130 38 146 58L141 62L136 54L129 58L121 49L114 55L106 48L98 55L89 50L82 59L74 55L66 68Z',hl,.75);
 let s='';
 if(K.girl||h===2||h===3||h===8)s+=h===6||h===10?'':hairPart('M143 74Q152 90 147 112Q144 120 139 124Q141 110 140 98Q140 84 143 74Z',K,strand('M145 84Q147 102 143 116',K,1.6));
 s+=cel(base,hc,`<path d="${base}" fill="url(#fhair)"/>${ring}${lin(lines,hd,2.2,.6)}${pth('M50 98C44 76 46 60 54 48Q56 76 66 112Z',hd,.4)}`);
 if(h===3||h===8||(K.girl&&h!==10&&h!==4))s+=hairPart(h===3?'M66 66Q48 92 50 122Q50 144 62 160Q71 140 69 116Q68 96 76 80Q74 70 66 66Z':'M66 66Q51 90 54 112Q57 128 67 137Q72 120 70 106Q70 94 76 80Q74 70 66 66Z',K,strand('M66 78Q56 100 62 128',K,1.8)+lin('M69 82Q63 96 64 110',hl,2.4,.5));
 if(h===2)s+=`<g class="h-tail1">${hairPart('M58 62C34 56 18 74 20 102C22 124 14 138 18 158Q32 154 38 140Q40 150 38 160Q54 148 56 120C56 100 58 84 66 76Z',K,strand('M50 68Q32 80 34 108Q34 130 30 148M56 78Q46 94 46 122Q46 138 44 150',K,2.6)+lin('M42 68Q28 78 28 96',hl,5,.55))}</g>${cel('M60 68L46 56Q40 66 45 78ZM60 68L74 58Q79 70 72 80Z',tr,pth('M60 68L46 78 60 80ZM60 68L74 80 60 82Z',SHC,.2))}${el(60,69,4.4,4.8,tr)}${el(59,67.6,1.6,1.6,'#fff',.6)}`;
 if(h===5&&!cover)s+=cel('M56 46Q64 36 74 44Q78 54 70 62Q58 62 56 46Z',tr,pth('M56 52Q64 58 74 54V66H56Z',SHC,.22));
 if(h===0&&!cover)s+=cel('M76 26Q96 34 116 24L118 32Q96 42 74 33Z',tr,pth('M74 32Q96 40 118 29V44H74Z',SHC,.22));
 if(h===7&&!cover)s+=hairPart('M54 44C38 38 34 18 48 10C64 2 80 14 78 28C76 38 66 44 54 44Z',K,strand('M50 36Q46 20 60 14M60 40Q74 32 70 18',K)+lin('M50 16Q56 10 64 11',hl,4,.7))+cel('M50 42Q62 48 78 32L81 38Q68 52 52 49Z',tr);
 if(h===9){s+=`<g class="h-tail1">`;for(let i=0;i<6;i++){const y=112+i*12.6,x=60-Math.sin(i*.5)*5,r=10-i*.7;s+=cel(`M${n1(x-r)} ${y}Q${n1(x)} ${y-8} ${n1(x+r)} ${y}Q${n1(x+r-1)} ${y+9} ${n1(x)} ${y+13}Q${n1(x-r+1)} ${y+9} ${n1(x-r)} ${y}Z`,hc,strand(`M${n1(x)} ${y-4}Q${n1(x+3)} ${y+4} ${n1(x)} ${y+12}`,K,1.8)+lin(`M${n1(x-r*.5)} ${y}l3 4`,hl,2,.6))}s+=cel('M48 184Q55 189 63 184L62 191Q55 194 49 191Z',tr)+hairPart('M50 191Q46 202 55 211Q64 202 61 191Z',K)+`</g>`}
 return s}
/* ---------- headgear ---------- */
const GDOME='M46 84C40 44 58 16 98 14C140 13 160 44 154 84Q128 58 98 60Q66 62 46 84Z';
function helmA(id){const it=ITEMS[id],k=HELM[id];if(!it||!k)return '';const C=it.col,D=it.dk||sh(C,.68),i=INK(D);
 const shd=pth('M46 84C42 58 48 36 64 24Q56 54 74 72Z',SHC,.28)+lin('M82 24Q104 17 124 26','#fff',6,.4);
 if(k==='cap')return cel(GDOME,C,shd+lin('M100 14Q100 40 102 60M78 20Q70 42 70 68M124 20Q136 40 136 66',D,2,.6),{k:i})+cel('M44 84Q66 58 98 56Q132 54 156 84L155 92Q130 67 98 68Q68 70 47 94Z',D,lin('M48 86Q70 62 98 60Q130 58 154 85','#fff',2,.4))+cel('M90 14Q100 2 110 14Q100 20 90 14Z',D);
 if(k==='crown')return cel('M66 54L58 18L78 34L88 8L103 32L121 8L128 34L146 20L142 54Q104 38 66 54Z',C,lin('M70 48L66 28M92 38L90 18','#fff',4,.5),{k:i})+cel('M65 52Q104 36 143 52L142 62Q104 47 67 62Z','#f6c640',lin('M68 55Q104 41 140 55','#fff',2.4,.6))+el(105,48,5,5.4,'#e0302e')+el(103.4,46,1.6,1.7,'#fff',.8)+el(84,52,3,3,'#fff')+el(126,52,3,3,'#fff');
 const hn=it.hn||'#eee',H=k==='ram'?cel('M60 50C36 34 14 50 18 74C20 90 38 94 46 84C50 76 42 70 36 75C32 66 42 58 56 68Z',hn,lin('M44 46q-4 8 0 14M28 54q0 8 7 11M20 70q6 2 13 0M28 88q3-4 6-10',sh(hn,.72),2.4))+cel('M142 46C160 34 178 48 176 68C174 82 162 86 156 78C154 70 160 68 164 71C166 62 158 56 146 62Z',hn,lin('M154 44q4 6 2 12M168 52q-2 7-8 9M175 66q-5 3-10 1',sh(hn,.72),2.2))
  :k==='drag'?cel('M60 40Q44 24 42 -6Q60 4 80 26Z',hn,lin('M50 8q6 0 9-3M54 20q8-1 12-5',sh(hn,.7),2.2))+cel('M136 28Q148 8 164 0Q166 24 150 44Z',hn,lin('M152 12q4 2 8 1M148 22q5 3 10 1',sh(hn,.7),2))+cel('M92 18L103 -8L114 18Z',hn):'';
 return H+cel(GDOME,C,shd+(k==='drag'?lin('M70 34q6 7 12 0M86 26q6 7 12 0M106 24q6 7 12 0M122 32q6 7 12 0M62 50q6 7 12 0M80 44q6 7 12 0M100 42q6 7 12 0M120 46q6 7 12 0','#5a0a1c',2,.5):''),{k:i})+cel('M97 12H107L110 62Q102 58 95 62Z',D,lin('M100 16V54','#fff',2,.35))+cel('M44 84Q66 58 98 56Q132 54 156 84L155 93Q130 68 98 69Q68 71 47 95Z',D,lin('M48 87Q70 63 98 61Q130 59 154 86','#fff',2,.45))+[60,80,124,143].map(x=>el(x,x<70?76:x<90?66:x<130?65:76,2.2,2.2,'#fff',.75)).join('')+(k==='helm'?cel('M46 86Q56 84 64 80L68 112Q60 122 52 116Z',C,pth('M46 86L52 118 58 118 54 84Z',SHC,.22),{k:i}):k==='drag'?cel('M102 36l7 9-7 10-7-10z','#ffd36b',lin('M100 40l-3 5','#fff',2,.8)):'')}
const flower=(x,y,r,c,m)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="${-r}" rx="${n1(r*.72)}" ry="${r}" transform="rotate(${a})" fill="${c}" stroke="${INK(c)}" stroke-width="1.4"/>`).join('')}<circle r="${n1(r*.6)}" fill="${m||'#ffd36b'}"/></g>`;
const HATA=['',flower(70,54,8,'#ff8fb3'),
 cel('M46 80C42 42 60 18 98 16C140 14 158 46 153 80Q128 58 98 60Q68 62 46 80Z','#fffaf2',pth('M46 80C42 56 50 34 68 24Q58 54 74 70Z',SHC,.16))+cel('M50 36C38 28 42 8 58 8C70 8 76 18 74 26Z','#33262e')+cel('M130 24C132 10 148 6 156 16C162 28 154 38 148 38Z','#33262e')+el(84,42,6,7,'#33262e')+el(122,41,6,7,'#33262e')+el(104,50,4,3,'#33262e'),
 cel('M76 34C58 4 62 -22 74 -24C88 -22 92 6 92 30Z','#fffaf6',pth('M80 28C68 4 68 -12 74 -16C82 -10 86 10 86 28Z','#ffb8c8'))+cel('M112 30C112 4 120 -20 132 -20C144 -16 140 8 126 34Z','#fffaf6',pth('M117 28C118 6 124 -10 131 -13C136 -6 132 10 122 29Z','#ffb8c8')),
 cel('M66 44Q52 26 54 4Q74 14 86 34Z','#f6d36b',lin('M58 16q6 0 9-4M62 28q8-1 12-6','#c98f00',2.2))+cel('M126 32Q136 12 154 6Q154 26 142 44Z','#f6d36b',lin('M140 18q5 2 9 1','#c98f00',2)),
 cel('M66 46L62 12L82 28L102 4L122 28L144 14L140 48Q104 34 66 46Z','#ffc93a',lin('M70 42L68 24','#fff',4,.6)+pth('M66 46Q104 34 140 48V40Q104 26 66 38Z','#d98a00',.5))+el(103,26,4.6,5,'#ff4a5a')+el(80,33,3,3,'#5ad0ff')+el(126,33,3,3,'#5ad0ff')];
function accA(K){const a=K.M.acc,{tr}=K;
 return a==='star'?cel('M66 50l4.6 9.4 10.4 1.4-7.6 7.2 2 10.4-9.4-5-9.2 5 1.8-10.4-7.6-7.2 10.4-1.4z','#ffd84a',lin('M64 58l-3 5','#fff',2,.8))
 :a==='feather'?cel('M62 58Q38 40 36 6Q58 16 70 50Z','#fffdf6',lin('M66 56Q50 36 41 14M52 34l-9-1M58 44l-11 0','#c8a86a',1.8))+el(66,56,4,4,tr)
 :a==='band'?cel('M49 82Q68 56 104 54Q138 54 152 78L152 88Q136 66 104 66Q70 68 51 94Z',tr,pth('M49 86Q68 62 104 60Q138 60 152 84V96H49Z',SHC,.18))+`<g class="h-rib">${cel('M52 84Q34 82 18 94Q30 96 34 104Q46 98 54 92Z',tr,pth('M52 88Q36 88 24 96L34 106 54 94Z',SHC,.2))+cel('M53 88Q38 96 32 116Q42 114 48 120Q56 106 56 94Z',tr,pth('M54 90Q46 102 44 118L50 120 58 96Z',SHC,.2))}</g>`
 :a==='pin'?lin('M58 22L142 34','#8a5a10',5)+lin('M58 22L142 34','#ffd15a',2.8)+cel('M138 28q9-2 10 6q-3 7-10 3q-4-5 0-9z','#e0304a')+lin('M146 38v12','#ffd15a',1.6)+el(146,52,2.4,2.8,'#e0304a')
 :a==='leaf'?cel('M66 52Q40 44 40 18Q64 22 66 52Z','#6cbf4e',lin('M62 48Q52 34 45 24','#2f6b2a',1.8))+cel('M68 54Q58 34 68 20Q82 34 68 54Z','#8fd566',lin('M68 48V30','#2f6b2a',1.6))
 :a==='crown'?[[56,62,'#ff9fc0'],[70,48,'#fff'],[88,40,'#ffd36b'],[107,38,'#ff9fc0'],[125,43,'#fff'],[141,56,'#ff9fc0']].map(([x,y,c])=>flower(x,y,6.4,c,c==='#ffd36b'?'#fff':'#ffd36b')).join('')
 :a==='circlet'?lin('M54 80Q72 60 106 58Q138 58 150 76','#8a5a10',5.4)+lin('M54 80Q72 60 106 58Q138 58 150 76','#ffd15a',3)+cel('M112 52l6 8-6 10-6-10z','#4aa0ff',lin('M110 56l-2 4','#fff',2,.9),{k:'#8a5a10'})
 :a==='goggles'?lin('M50 78Q70 56 104 54Q138 54 152 74','#4a3426',7)+[[90,54,13],[122,52,11.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#7fd0ee" stroke="#4a3426" stroke-width="6.4"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c98a3a" stroke-width="3.4"/>${lin(`M${x-6} ${y+3}l8-9`,'#fff',3.4,.8)}`).join(''):''}
const FACE='M62 78C60 100 66 114 82 123C94 130 104 134 113 133C126 130 139 118 143 100C146 88 145 74 140 60C120 44 74 44 62 78Z';
function headA(K){const{M,hc,hd,sk,skd,L}=K,hg=K.gh&&ITEMS[K.gh]?K.gh:'',hk=hg?HELM[hg]:'',hat=!hg&&L.hat?L.hat:0,cover=(!!hk&&hk!=='crown')||hat===2,bald=K.h===6;
 const ear=K.ear==='elf'?cel('M70 90C56 82 38 74 22 72C30 92 48 108 70 110Z',sk,pth('M64 96C52 90 42 84 34 80C42 92 54 100 64 104Z',skd,.7)):cel('M68 88C58 80 49 86 51 97C52 108 61 114 70 109Z',sk,lin('M62 91Q55 92 57 100Q60 104 63 101',skd,2.4));
 const skull=bald?cel('M56 104C44 62 60 30 99 29C138 28 154 60 144 100Z',sk,pth('M56 104C44 62 60 30 82 30Q64 54 68 104Z',skd,.45)):'';
 const te=K.ear==='cat'?cel('M54 48Q44 22 50 2Q74 10 86 32Z',hc,pth('M58 40Q52 22 55 13Q68 18 76 32Z','#ffb8c4')+lin('M54 10L58 34',K.hd,2,.3))+cel('M122 30Q136 10 156 4Q160 28 148 50Z',hc,pth('M130 32Q140 18 150 14Q152 28 144 42Z','#ffb8c4'))
  :K.ear==='bunny'&&!cover?HATA[3]:'';
 const beard=M.x==='beard';
 const face=cel(FACE,sk,pth('M56 40H150V70Q146 92 141 84Q128 74 112 90Q100 78 88 90Q78 82 72 104Q66 112 60 100Z',skd,.42)+pth('M60 82C60 102 66 116 84 126Q100 134 114 134Q92 124 76 96Z',skd,.5)+el(80,111,9,5.4,'#ff6f80',.42)+el(134.5,110,6.4,5,'#ff6f80',.42)+lin('M76 112l2.6-4M81 112l2.6-4M132 111l2-3.4M136 111l1.8-3.4','#e8485e',1.5,.5));
 const x=M.x==='glasses'?`<g fill="#dff4ff" fill-opacity=".25" stroke="#4a2c34" stroke-width="2.6"><circle cx="91" cy="96" r="14.6"/><ellipse cx="129" cy="96" rx="11.4" ry="14.2"/></g>${lin('M105.6 94q6-4 12 0M76.4 94L64 90','#4a2c34',2.6)}${lin('M82 90l6-6M123 89l4-5','#fff',2.4,.8)}`
  :M.x==='freckles'?[[76,107],[82,110],[87,106],[131,107],[136,109]].map(([a,b])=>el(a,b,1.4,1.4,'#b5643a',.8)).join('')
  :beard?cel('M64 102Q66 118 80 128Q74 146 96 164Q112 172 122 162Q142 146 138 120Q142 110 143 98Q136 112 124 111Q115 107 106 111Q86 116 64 102Z',hc,pth('M64 102Q66 118 80 128Q74 146 96 164Q90 140 92 122Q74 118 64 102Z',hd,.4)+lin('M98 124Q96 142 106 160M112 126Q116 144 114 160M126 122Q130 138 122 152',hd,2,.6))+cel('M98 114Q106 106 115 111Q126 106 132 113Q126 121 115 117Q104 122 98 114Z',lt(hc,.4)):'';
 const bc=beard?'#f4f0e8':K.hd,bw=beard?5:3,es=K.es;
 const brow=lin(es===1?'M81 76Q92 75 101 81M120 81Q128 75 136 76':es===2?'M80 78Q89 71 100 74M121 74Q129 71 137 78':'M80 77Q90 70 101 75M121 75Q129 70 137 76',bc,bw,.85);
 const hf=hairFront(K,cover);
 return{back:hairBack(K,cover),front:`${te&&K.ear==='bunny'?te:''}${hat===4||hat===3?HATA[hat]:''}${skull}${ear}${face}${lin('M121.5 105q3 2.4 .4 4.4',skd,2.2)}${beard?'':mouthA(K.ms)}${x&&beard?x:''}${eyesOpen(K)}${eyesAlt}${x&&!beard?x:''}
${K.ear==='cat'?te:''}${hf}<g class="h-brow">${brow}</g>${hg?helmA(hg):hat&&hat!==3&&hat!==4?HATA[hat]:hat?'':bald&&M.acc!=='band'?'':accA(K)}`}}
/* ---------- weapons (grip at 0,0, pointing up) ---------- */
function WPNA(w,t,oc,tr,elc){if(!t)return '';const T=TIERC[t]||TIERC[2],m=T.m,k=T.s,st=T.sh,gl=(d,a)=>lin(d,'#fff',2.4,a||.75),shaft=(y1,y2,r)=>cel(limb(0,y1,r||3,0,y2,r||3),st,lin(`M1 ${y1}V${y2}`,'#fff',1.4,.35));let s='';
 if(w==='sword')s=cel('M-6.4 -9L-7 -62Q-5 -72 0 -80Q5 -72 7 -62L6.4 -9Z',m,pth('M0 -80V-9H7V-62Z','#1c2440',.22)+gl('M-3.4 -60V-16'),{k})+cel('M-16 -11Q-18 -5 -13 -4H13Q18 -5 16 -11Q0 -6 -16 -11Z','#f6b800',gl('M-10 -7H4',.5))+cel('M-3 -4H3V10H-3Z','#7a3a2a',lin('M-3 0l6 2M-3 4l6 2','#ffd98a',1.2))+el(0,13,4.2,4.2,'#f6b800')+el(0,-7,3,3,elc);
 else if(w==='staff')s=shaft(44,-54)+cel('M-4 -52Q-22 -60 -17 -84Q-11 -66 0 -64Q11 -66 17 -84Q22 -60 4 -52Z','#ffcf4a','',{k})+`<g class="h-gem">${el(0,-76,17,17,elc,.25)}${cel('M0 -90A12 12 0 1 1 -.1 -90Z',elc,el(-4,-83,5,4.6,'#fff',.75)+pth('M-12 -74Q0 -62 12 -76V-60H-12Z',SHC,.25))}</g>`;
 else if(w==='wand')s=shaft(20,-44)+cel('M0 -30Q-16 -36 -18 -26Q-8 -20 0 -28ZM0 -22Q14 -30 18 -20Q8 -12 0 -20Z','#7ac25a',lin('M-14 -27L0 -27','#2f6b2a',1.2))+`<g class="h-gem">${el(0,-56,18,18,'#ffd0e4',.35)}${flower(0,-56,9.5,t>=3?lt(['','','','#4fd8a0','#ffd34a','#ff6a4a'][t],.3):'#ff9ec4')}</g>`;
 else if(w==='bow')s=lin('M4 -52L-14 0L4 52','#fff6e0',1.6)+cel('M4 -56Q22 -30 12 0Q22 30 4 56Q9 30 3 6V-6Q9 -30 4 -56Z',st,lin('M8 -48Q18 -26 10 -4','#fff',1.8,.45))+cel('M1 -8H14V8H1Z',tr)+el(5,-55,3,3,'#f6b800')+el(5,55,3,3,'#f6b800');
 else if(w==='spear')s=shaft(50,-66)+cel('M0 -104Q12 -84 7 -70H-7Q-12 -84 0 -104Z',m,pth('M0 -104V-70H10V-86Z','#1c2440',.22)+gl('M-3 -90V-76'),{k})+cel('M-8 -70H8L6 -63H-6Z','#f6b800')+`<g class="h-tas">${cel('M-6 -62Q-16 -50 -12 -38Q-6 -42 -3 -38Q2 -42 6 -38Q14 -50 6 -62Z','#e0303a',lin('M-4 -60Q-8 -50 -6 -42M3 -60Q6 -50 3 -42','#8a1020',1.6))}</g>`;
 else if(w==='axe')s=shaft(26,-56,3.6)+cel('M3 -62Q26 -70 34 -44Q34 -28 24 -20Q20 -36 3 -36Z',m,pth('M22 -66Q36 -44 24 -18L40 -18V-66Z','#fff',.45)+gl('M8 -56Q18 -58 24 -50'),{k})+cel('M-3 -58Q-14 -58 -16 -48Q-12 -40 -3 -42Z',m,'',{k})+lin('M-4 14h8M-4 19h8','#ffd98a',2);
 else if(w==='hammer')s=shaft(28,-50,3.6)+cel('M-20 -70H22Q26 -70 26 -66V-46Q26 -42 22 -42H-20Q-24 -42 -24 -46V-66Q-24 -70 -20 -70Z',m,pth('M-24 -54H26V-42H-24Z','#1c2440',.25)+gl('M-18 -64H12'),{k})+cel('M-16 -72H-10V-40H-16ZM12 -72H18V-40H12Z','#f6b800');
 else if(w==='brush')s=shaft(32,-42,3.8)+cel('M-6 -42H6V-54H-6Z','#f6b800',gl('M-3 -44V-52',.5))+`<g class="h-gem">${cel('M-6 -54Q-14 -72 -2 -96Q14 -78 6 -54Z','#33243c',lin('M-4 -60Q-8 -72 -3 -84','#8a78b0',2.6,.8)+pth('M-14 -78Q0 -70 14 -80V-100H-14Z',elc,.55))}</g>`;
 else if(w==='fan'){const p=[...Array(7)].map((_,i)=>{const a=(-60+i*20)*Math.PI/180;return[n1(Math.sin(a)*56),n1(-Math.cos(a)*56)]});s=`<g class="h-gem">${cel(`M0 0L${p[0]}Q${p.map((q,i)=>i?`${n1((p[i-1][0]+q[0])*.56)} ${n1((p[i-1][1]+q[1])*.56)} ${q[0]} ${q[1]}`:'').filter(Boolean).join('Q')}Z`,t>=2?T.p:'#f6e6c8',`<circle r="54" fill="none" stroke="${oc}" stroke-width="12"/><circle r="46" fill="none" stroke="${tr}" stroke-width="2"/>${p.map(q=>lin(`M0 0L${q}`,sh(oc,.6),1.4,.6)).join('')}${flower(4,-34,5,'#ff9ec4')}`,{k:t>=3?k:INK(oc)})}</g>`+el(0,0,4,4,tr)+`<g class="h-tas">${lin('M0 3v14',tr,2.4)+cel('M-4 16H4L5 30H-5Z',tr)}</g>`}
 else if(w==='pipa')s=cel('M-4 -56H4L5 -6Q24 2 22 28Q18 46 0 46Q-18 46 -22 28Q-24 2 -5 -6Z',T.b,pth('M-22 20Q-14 42 6 46H-24Z',SHC,.25)+lin('M-3 -50V30M0 -50V30M3 -50V30','#fff8e0',1)+el(0,16,7,3,sh('#c98a4a',.4))+gl('M-14 12Q-14 4 -8 0',.6)+lin('M-7 32H7','#5a3020',3),{k:t>=3?k:undefined})+cel('M-5 -56Q-10 -70 4 -72Q10 -66 4 -56Z',st)+lin('M-12 -52H-5M-12 -44H-5M5 -48H12M5 -40H12','#f6b800',3.4);
 const pt=WTIP[w]||[0,-60];
 return `${t>=4?`<circle cx="${pt[0]}" cy="${pt[1]*.8}" r="${t>=5?34:28}" fill="url(#aura${t>=5?5:4})"/>`:''}${s}${t>=4?`<g class="h-spk">${STAR(pt[0]+9,pt[1]+4,7,'#fff8d0')}${STAR(pt[0]-10,pt[1]+20,5,'#fff8d0')}</g>`:''}`}
const WTIP={sword:[0,-72],staff:[0,-78],wand:[0,-58],bow:[14,-20],spear:[0,-94],axe:[22,-52],hammer:[8,-62],brush:[0,-84],fan:[0,-50],pipa:[8,10]},WROT={sword:20,staff:9,wand:16,bow:6,spear:11,axe:16,hammer:14,brush:18,fan:24,pipa:24,fist:0};
/* ---------- body ---------- */
const TORSO='M86 132Q102 140 117 132Q129 136 129 149L123 176Q124 188 127 200Q102 208 76 200Q79 188 80 176L73 150Q74 136 86 132Z';
const PANT={armor:'#4a4468',vest:'#6b5442',monk:null};
function footA(x,K,far){const k=FEETV[K.gf],it=ITEMS[K.gf],t=K.M.type;let c=k&&it?it.col:t==='monk'?'#2f2430':t==='qipao'?(K.oc==='#c8102e'?'#3a2230':'#d02040'):t==='robe'?'#4a3040':'#7a4a2c',D=k?it.dk||sh(c,.68):sh(c,.66),tall=k?!/straw|cloth/.test(k):t==='armor'||t==='vest',top=tall?224:238;
 if(far&&c[0]==='#')c=sh(c,.86);
 let s=cel(`M${x-8.5} ${top}H${x+8}L${x+8.5} 246Q${x+20} 246 ${x+20} 254.5Q${x+20} 259 ${x+14} 259H${x-7}Q${x-11} 259 ${x-10} 252Z`,c,pth(`M${x-12} ${top}H${x-3}L${x-2} 252Q${x+8} 256 ${x+22} 254V262H${x-12}Z`,SHC,.24)+lin(`M${x+3} ${top+5}V240`,'#fff',3,.28)+pth(`M${x-12} 255.5H${x+24}V262H${x-12}Z`,D,.9),{k:INK(D)});
 if(tall)s+=cel(`M${x-10} ${top-2}Q${x} ${top+2} ${x+9.5} ${top-2}V${top+5}Q${x} ${top+9} ${x-10} ${top+5}Z`,k?D:lt(c,.25));
 if(k==='straw')s+=lin(`M${x-8} 244l16 6M${x-6} 252l20-6M${x-9} 240H${x+8}`,D,2);
 if(k==='frog')s+=[[x+6,243],[x+15,243]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="5" fill="#fff" stroke="${D}" stroke-width="2"/><circle cx="${a+1}" cy="${b}" r="2.2" fill="#22141c"/>`).join('');
 if(k==='wing')s+=cel(`M${x-6} 236Q${x-24} 232 ${x-28} 218Q${x-14} 222 ${x-5} 226Z`,'#fff',lin(`M${x-8} 232Q${x-18} 228 ${x-23} 222`,D,1.6));
 if(k==='cloud')s+=cel(`M${x-14} 260Q${x-20} 252 ${x-10} 250Q${x-6} 242 ${x+3} 247Q${x+12} 243 ${x+16} 249Q${x+26} 250 ${x+22} 260Z`,'#fff',lin(`M${x-6} 254q5-5 9 0`,D,1.6),{k:D});
 return s}
function legA(n,x,K){const t=K.M.type,far=n==='B',{sk,oc,girl}=K,bare=(girl&&(t==='armor'||t==='vest'))||t==='qipao',c0=t==='monk'?mx(oc,'#2a1a30',.45):t==='robe'?'#efe4d2':bare?sk:PANT[t]||'#5a4a3a',c=far?sh(c0,.88):c0,w=t==='monk'?11.5:8.6;
 return `<g class="h-leg${n}">${limbC(x,194,w,x,220,w*.84,c)}<g class="h-shin${n}">${limbC(x,219,w*.84,x-.5,240,t==='monk'?7.5:6.6,c)}${knob(x,219,w*.84,c)}${footA(x,K,far)}</g></g>`}
const handA=(x,y,K)=>K.M.w==='fist'&&K.wt?(()=>{const T=TIERC[K.wt]||TIERC[1];return cel(`M${x-10} ${y-8}Q${x} ${y-13} ${x+10} ${y-7}Q${x+13} ${y+4} ${x+7} ${y+9}Q${x-4} ${y+12} ${x-10} ${y+6}Z`,T.g,lin(`M${x-5} ${y-5}Q${x+2} ${y-9} ${x+7} ${y-4}`,'#fff',2.4,.6)+lin(`M${x-10} ${y+4}Q${x} ${y+9} ${x+9} ${y+5}`,T.gs,3,.7),{k:T.gs})})():cel(`M${x-6.5} ${y-5}Q${x} ${y-9} ${x+6.4} ${y-4.6}Q${x+8.6} ${y+2} ${x+4} ${y+6.6}Q${x-3} ${y+8.6} ${x-6.8} ${y+4}Z`,K.sk,pth(`M${x-8} ${y+1}Q${x} ${y+5} ${x+8} ${y+1}V${y+10}H${x-8}Z`,K.skd,.45));
function bodyA(K){const{M,oc,od,tr,girl,sk}=K,t=M.type,p=M.en,fold=pth('M73 150Q82 176 76 204H60V140ZM76 200Q90 192 88 170Q84 158 80 148L72 150Z',SHC,.26)+lin('M116 142Q120 158 116 172','#fff',4,.2);
 const neck=cel('M94 122H112V138Q103 144 94 138Z',sk,pth('M92 122H114V134Q102 138 92 130Z',K.skd,.6));
 const steel=(d,x)=>cel(d,'url(#fsteel)',x||'',{k:'#465068'});
 const sash=(c,y)=>cel(`M79 ${y}Q102 ${y+7} 124 ${y}L125 ${y+11}Q102 ${y+18} 78 ${y+11}Z`,c,pth(`M78 ${y+7}Q102 ${y+13} 125 ${y+6}V${y+22}H78Z`,SHC,.2));
 let torso='',skirt='',back='',collar='';
 if(t==='armor'){
  torso=cel(TORSO,oc,fold)+steel('M82 141Q104 150 126 140L122 168Q103 178 83 169Z',pth('M82 141L83 170 96 174 92 145Z',SHC,.24)+lin('M112 149L110 164','#fff',4.4,.75)+lin('M104 146V173','#465068',1.6,.6)+lin('M84 163Q103 171 122 162','#f6b800',2.6))+el(104,156,4.2,4.6,tr)+el(103,154.6,1.5,1.5,'#fff',.8);
  skirt=(girl?cel('M78 182Q102 190 125 182L136 212Q102 224 66 212Z',oc,pth('M66 212L78 182H88L84 220Z',SHC,.26)+lin('M96 188L92 218M112 188L116 217',od,2.4,.7)+lin('M67 208Q102 220 135 208',tr,3.4)):cel('M78 184H125L128 206Q102 213 75 206Z',oc,fold))+steel('M78 184L96 187L93 208L72 203Z',lin('M88 190L85 203','#fff',3,.6))+steel('M126 183L110 187L113 208L131 202Z',lin('M119 188L122 202','#fff',3,.7))+cel('M78 177Q102 184 125 177V186Q102 193 77 186Z','#7a4a2c',lin('M80 181Q102 187 123 181','#d89a5a',1.6,.8))+cel('M98 178h12v12h-12z','#f6b800',pth('M101 181h6v6h-6z','#8a5a10'));
  back=p==='Knight'?`<g class="h-cape">${cel('M82 138Q60 168 50 232Q72 240 88 234Q104 240 124 230L122 140Z',tr==='#f6b800'?oc:tr,pth('M82 138Q60 168 50 232Q60 238 70 236Q74 190 96 150Z',SHC,.3)+lin('M54 226Q86 236 122 224','#ffd15a',4))}</g>`:`<g class="h-cape">${cel('M84 136Q50 140 22 128Q32 142 26 156Q56 158 86 146Z',tr,pth('M84 142Q54 148 28 140L24 158 88 150Z',SHC,.22))}</g>`;
  collar=p==='Knight'?steel('M84 133Q102 143 120 132L122 141Q102 151 82 142Z',lin('M88 138Q102 145 114 139','#fff',2,.7)):cel('M80 134Q102 148 124 132Q128 141 121 146Q102 156 83 148Q76 142 80 134Z',tr,pth('M78 140Q100 152 126 140V158H78Z',SHC,.22));
 }else if(t==='robe'){
  const hem=p==='Healer'?'#fff6ee':oc,panel=p==='Healer'?oc:p==='Sage'?lt(oc,.72):p==='Scholar'?lt(oc,.8):sh(oc,.78);
  back=`<g class="h-skirt">${cel('M80 176L58 246Q102 256 148 244L124 176Z',sh(hem,.68))}</g>`;
  skirt=cel('M79 174Q102 180 124 174Q134 208 144 240Q104 254 60 243Q72 208 79 174Z',hem,pth('M79 174Q72 208 60 243L78 248Q88 210 92 178Z',SHC,.24)+pth('M98 178H114L124 248H94Z',panel)+lin('M98 178L94 248M114 178L124 247',tr,3)+lin('M84 196Q80 222 73 240M130 194Q134 216 137 236',INK(hem),2,.35)+lin('M61 236Q104 247 143 233',tr,5)+lin('M61 243Q104 254 145 240',sh(tr,.75),2)+(p==='Mage'?STAR(109,206,8,'#ffe27a')+STAR(107,226,5,'#ffe27a'):p==='Scholar'?lin('M108 200v18M114 206v16','#c8b89a',2):p==='Healer'?flower(110,212,5,'#fff'):p==='Musician'?lin('M102 206q6-8 12 0t-2 10M104 224q6-6 12 0',tr,2.4):lin('M106 204q5-6 9 0q-4 6-9 0zM107 222q5-6 9 0q-4 6-9 0z',tr,2)));
  torso=cel(TORSO,hem,fold)+pth('M92 137L108 166L118 135Q104 141 92 137Z',panel);
  collar=lin('M88 134L108 168L121 133',INK(tr),6.6)+lin('M88 134L108 168L121 133',tr,4)+sash(p==='Healer'?oc:od,170)+el(107,178,5,5.4,'#ffd15a')+el(105.6,176.4,1.8,1.8,'#fff',.8)+(p==='Mage'||p==='Sage'?cel('M82 133Q102 146 121 132Q139 142 140 160Q126 158 114 150Q108 158 103 152Q86 164 63 160Q66 142 82 133Z',p==='Sage'?lt(oc,.75):od,pth('M82 133Q66 142 63 160Q78 162 88 156Q82 146 90 136Z',SHC,.26)+lin('M64 156Q88 160 103 148Q110 154 114 146Q128 154 139 156',tr,2.8)):p==='Healer'?cel('M86 133Q102 144 118 132L126 144Q104 158 78 146Z','#fff',lin('M82 145Q103 155 123 144','#ff9ec4',2.4)):'');
 }else if(t==='vest'){
  const sm=p==='Blacksmith';
  torso=cel(TORSO,'#fbf1dd',fold)+(sm?cel('M84 146Q102 152 122 146L128 214Q102 222 74 214Z','#8a5a38',pth('M84 146L74 214 88 218 94 150Z',SHC,.26)+lin('M86 151Q102 156 121 151','#e0a868',2)+cel('M94 184H114V200H94Z','#a06c44',lin('M94 188H114','#e0a868',1.6)))+cel('M83 134L90 150M0 0','none'):cel('M86 133Q76 136 73 150L80 176L77 202L94 206Q90 170 92 136Z',oc,pth('M86 133L73 150 77 204 84 205Q84 164 86 136Z',SHC,.28)+lin('M92 138Q90 170 93 204',tr,2.8))+cel('M117 133Q129 136 129 149L123 176L126 202L113 205Q118 172 113 136Z',oc,lin('M113 138Q117 170 114 204',tr,2.8)+lin('M122 142L119 168','#fff',3,.25)));
  skirt=girl&&!sm?cel('M78 184Q102 192 125 184L134 210Q102 222 68 210Z',od,pth('M68 210L78 184H88L84 218Z',SHC,.26)+lin('M97 190L94 217M112 190L115 216',INK(od),2,.5)):'';
  skirt+=cel('M78 177Q102 184 125 177V186Q102 193 77 186Z','#6b4028',lin('M80 181Q102 187 123 181','#d89a5a',1.6,.8))+cel('M96 179h11v11h-11z','#f6c640',pth('M99 182h5v5h-5z','#6b4028'))+cel('M112 184h14q2 9-2 15h-11q-3-7-1-15z','#a8703c',lin('M112 189h14','#5a3420',1.8));
  collar=p==='Hunter'?cel('M80 136Q84 126 92 131Q102 138 112 130Q122 126 126 136Q132 144 123 148Q118 154 110 150Q102 157 95 151Q86 155 82 148Q74 144 80 136Z','#e8d4b0',lin('M86 140l4 5M98 146l3 5M110 143l4 4M119 138l3 5','#a88458',1.8)):cel('M82 133Q102 147 121 132L124 142Q115 150 108 150L104 164L96 151Q86 150 80 143Z',tr,pth('M80 140Q102 152 124 140V166H80Z',SHC,.18));
  back=p==='Archer'?cel('M62 116L78 112L92 172L78 178Z','#8a5630',pth('M62 116L70 114 84 176 78 178Z',SHC,.25)+lin('M66 128L82 124','#f6c640',3))+[[62,96],[68,92],[75,94]].map(([x,y],i)=>lin(`M${x} ${y}L${x+5} 116`,'#d8b888',2.4)+cel(`M${x-4} ${y}l4 -12 5 11 1 8 -8 1z`,['#fff','#ff8a7a','#fff'][i])).join('')+`<g class="h-cape">${cel('M84 136Q62 160 56 200Q74 200 90 190L104 142Z',od,pth('M84 136Q62 160 56 200Q66 200 72 198Q76 164 94 142Z',SHC,.28))}</g>`:'';
 }else if(t==='monk'){
  torso=cel(TORSO,oc,fold)+pth('M94 137L106 158L114 135Q104 140 94 137Z','#fff4e2');
  skirt=cel('M78 180Q102 188 125 180L131 208Q118 214 106 206Q92 216 72 207Z',oc,pth('M78 180L72 207 84 211Q88 194 90 182Z',SHC,.26)+lin('M106 186L106 206',INK(oc),2,.5)+lin('M73 203Q92 212 106 202Q118 210 130 204',tr,3))+sash(tr,170);
  collar=lin('M88 133L112 172M119 132L98 164',INK(tr),6.6)+lin('M119 132L98 164',tr,4)+lin('M88 133L112 172',tr,4);
  back='';skirt+=`<g class="h-sash">${cel('M84 178Q70 192 66 214Q74 212 79 217Q86 200 92 184Z',tr,pth('M84 180Q76 196 74 216L80 218 92 186Z',SHC,.22))+cel('M88 180Q82 200 84 220Q90 216 96 220Q98 200 96 184Z',tr,pth('M88 184Q86 204 88 220H80V184Z',SHC,.22))}</g>`+cel('M82 174q8-4 12 3q0 8-8 9q-7-3-4-12z',tr);
 }else{
  torso=cel(TORSO,oc,fold);
  skirt=cel('M79 174Q102 180 124 174Q134 196 137 222Q104 234 68 222Q72 196 79 174Z',oc,pth('M79 174Q72 196 68 222L82 228Q86 200 92 178Z',SHC,.26)+lin('M116 196L122 228',INK(oc),2.4,.6)+lin('M68 216Q104 228 137 216',tr,5.4)+flower(92,200,5,lt(oc,.55))+flower(110,212,4,lt(oc,.55))+flower(126,198,3.6,lt(oc,.55))+lin('M92 208q-6 6-4 12M110 206q2-8 -2-14',tr,1.8,.8));
  torso+=lin('M112 136Q104 148 118 156',INK(tr),5)+lin('M112 136Q104 148 118 156',tr,3)+lin('M107 146l8 2M112 153l8 1',tr,3.4)+flower(93,160,5,lt(oc,.55));
  collar=cel('M91 128Q103 135 114 127L116 137Q103 144 89 137Z',oc,lin('M90 130Q103 137 115 129',tr,2.6));
  if(p==='Dancer')back=`<g class="h-cape">${cel('M84 150Q40 150 22 184Q34 180 40 188Q54 168 86 164Z',lt(oc,.5),pth('M84 156Q50 158 30 184L42 190 88 166Z',SHC,.14))+cel('M84 156Q52 178 44 218Q54 210 64 216Q66 186 88 168Z',lt(oc,.6),pth('M86 162Q62 186 58 216L66 218 90 170Z',SHC,.14))}</g>`;
 }
 /* worn armor */
 const g=BODYV[K.gb];let pad='';const CU='M80 140Q104 151 127 139L122 176Q102 184 81 176Z';
 if(g&&g!=='coat'){const f=g==='leather'?'#a86c40':g==='iron'?'url(#fsteel)':'url(#dragon)',k=g==='leather'?'#4a2a18':g==='iron'?'#465068':'#6a0c1c';
  torso+=cel(CU,f,pth('M80 140L81 178 94 181 91 145Z',SHC,.26)+(g==='leather'?lin('M98 150l10 9M108 150l-10 9M98 162l10 9M108 162l-10 9','#f0dcb0',1.8)+lin('M84 146Q104 155 123 145','#e0a868',1.6,.8):g==='iron'?lin('M114 148L111 168','#fff',5,.75)+lin('M83 160Q103 168 124 159M82 169Q103 177 123 168','#465068',1.8,.6):lin('M84 150q5 6 10 0q5 6 10 0q5 6 10 0q5 6 10 0M82 160q5 6 10 0q5 6 10 0q5 6 10 0q5 6 10 0M84 170q5 6 10 0q5 6 10 0q5 6 10 0q5 6 10 0','#6a0c1c',1.8,.7)+lin('M84 143Q104 154 124 142','#ffd15a',3)),{k});
  if(g!=='leather')torso+=el(104,154,4.6,5,g==='iron'?'#f6b800':'#ffd84a')+el(102.6,152.4,1.6,1.6,'#fff',.8);
  pad=cel('M66 156Q64 138 80 134Q93 136 92 150Q80 160 66 156Z',f,lin('M72 142Q78 138 85 141','#fff',2.6,.6)+lin('M67 153Q80 157 91 148',g==='leather'?'#e0a868':g==='iron'?'#465068':'#ffd15a',2.2),{k})+(g==='scale'?cel('M72 139L62 124L82 134Z','#ffd36b'):'');
 }else if(g==='coat'){const q='#6a36c4';
  skirt+=cel('M80 174L92 178Q88 214 86 240Q70 242 56 234Q70 204 80 174Z',q,pth('M80 174L56 234 68 238Q78 206 88 178Z',SHC,.28)+lin('M92 178Q88 214 86 238M57 230Q70 237 86 235','#ffd15a',3))+cel('M124 174L112 178Q120 214 124 238Q138 236 148 228Q136 202 124 174Z',q,lin('M112 178Q120 214 124 236M147 224Q137 231 123 233','#ffd15a',3));
  torso+=cel('M86 132Q74 136 73 150L80 178L94 181Q90 156 92 136Z',q,lin('M92 138Q90 160 94 180','#ffd15a',2.8))+cel('M117 132Q129 136 129 149L123 177L112 180Q116 158 113 136Z',q,lin('M113 138Q116 160 112 180','#ffd15a',2.8));
  pad=cel('M66 154Q64 138 80 134Q92 137 91 150Q78 158 66 154Z',q,lin('M67 151Q79 154 90 147','#ffd15a',2.6));
 }else if(t==='armor')pad=steel('M65 157Q62 138 79 134Q94 136 93 151Q80 162 65 157Z',lin('M71 143Q78 138 86 141','#fff',3,.8)+lin('M67 153Q80 158 92 148','#f6b800',2.6));
 return{neck,torso,skirt,back,collar,pad}}
function HERO(L){const K=look(L);K.wt=L&&L.wt!=null?L.wt:wtier();const{M,oc,tr}=K,t=M.type,w=M.w,H=headA(K),Bd=bodyA(K),ln=(OUTFIT[K.L.lantern]||OUTFIT[0]).c,elc=ELEM[Object.keys(S.el||{f:1}).sort((a,b)=>(S.el[b]||0)-(S.el[a]||0))[0]||'f'].c;
 const wide=t==='robe',slv=t==='vest'?'#fbf1dd':M.en==='Healer'?'#fff6ee':oc,cuff=t==='vest'?'#8a5a38':t==='armor'?'#7a4a2c':tr,slvF=K.gb==='b4'?'#6a36c4':slv,far=sh(slvF[0]==='#'?slvF:oc,.88);
 const armF=`<g class="h-armF">${limbC(80,150,9.4,69,170,wide?9:7.6,slvF)}<g class="h-foreF">${wide?cel('M62 166L78 172Q82 186 82 194Q66 200 50 192Q56 178 62 166Z',slvF,pth('M62 166L50 192 62 196 70 170Z',SHC,.25)+lin('M51 188Q66 196 82 190',tr,3.6)):limbC(69,170,7.4,67,186,6.4,slvF)+knob(69,170,7.4,slvF)+cel('M60 181Q67 185 74.5 182L73.6 189Q67 192 60.4 188Z',cuff)}
<g class="h-lan">${lin('M67 196V206','#6b4020',2.2)}<circle cx="67" cy="220" r="25" fill="url(#flant)"/>${cel('M61 206H73V210H61Z','#f6c640')}${cel('M53 220Q53 209 67 209Q81 209 81 220Q81 231 67 231Q53 231 53 220Z',ln,pth('M53 220Q53 231 67 231Q81 231 81 220Q74 228 67 227Q58 227 53 220Z',SHC,.24)+el(68,219,7,8,'#fff2b0',.5)+lin('M60 210Q56 220 60 230M67 209V231M74 210Q78 220 74 230','#ffd15a',1.5,.8))}${cel('M61 230H73V234H61Z','#f6c640')}${lin('M67 235v9','#f6b800',2.4)}</g>${handA(67,194,K)}</g>${Bd.pad}</g>`;
 const wp=w==='fist'?'':`<g transform="translate(157 171) rotate(${WROT[w]||12})">${WPNA(w,K.wt,oc,tr,elc)}</g>`;
 const armB=`<g class="h-armB">${limbC(124,149,8.8,138,165,wide?9:7.2,far)}<g class="h-foreB">${wp}${wide?cel('M132 156L144 174Q152 182 158 182Q160 172 154 163Q144 158 132 156Z',far,lin('M154 164Q160 172 157 181',tr,3.4)):limbC(138,165,7,150,170,6,far)+knob(138,165,7,far)+cel('M146 163L152 165L150 177L143 174Z',cuff)}${handA(157,171,K)}</g></g>`;
 const tail=K.ear==='cat'?`<g class="h-ctail">${lin('M84 196Q46 204 44 172Q44 156 54 156',INK(K.hc),11)}${lin('M84 196Q46 204 44 172Q44 156 54 156',K.hc,7.6)}</g>`:K.ear==='bunny'?cel('M66 196q-10-3-8-11q3-8 11-5q9-3 11 5q1 9-14 11z','#fffaf6'):'';
 return `<svg class="hr w-${w}" viewBox="0 0 200 272" aria-hidden="true"><ellipse class="h-shadow" cx="102" cy="260" rx="46" ry="7" fill="#2a1430" opacity=".22"/><g class="h-all"><g class="h-up"><g class="h-head">${H.back}</g></g>${tail}${Bd.back}${legA('B',113,K)}${legA('F',91,K)}<g class="h-up">${armB}<g class="h-torso">${Bd.neck}${Bd.torso}<g class="h-skirt">${Bd.skirt}</g>${Bd.collar}</g>${armF}<g class="h-head">${H.front}</g></g></g></svg>`}
function PORTRAIT(L,crop){const K=look(L);K.wt=0;const H=headA(K),B0=bodyA(K);
 return `<svg class="hr por" viewBox="${crop?'36 14 130 130':'20 -6 164 162'}" aria-hidden="true"><g class="h-head">${H.back}</g>${B0.back}${limbC(124,149,8.8,138,165,7.2,sh(K.oc,.88))}${B0.neck}${B0.torso}${B0.collar}${limbC(80,150,9.4,69,170,7.6,K.M.type==='vest'?'#fbf1dd':K.oc)}${B0.pad}<g class="h-head">${H.front}</g></svg>`}
const HEROFACE=L=>PORTRAIT(L,true);
const FIGDEFS=`<linearGradient id="fhair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0c40" stop-opacity=".34"/></linearGradient>
<linearGradient id="fsteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#d3dcec"/><stop offset=".62" stop-color="#9fadc6"/><stop offset="1" stop-color="#cfd8ea"/></linearGradient>
<radialGradient id="flant"><stop offset="0" stop-color="#ffe89a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd24a" stop-opacity="0"/></radialGradient>
<radialGradient id="fball" cx=".62" cy=".22" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1050" stop-opacity=".36"/></radialGradient>`;

const elemBadge=el=>`<span class="eb" style="--ec:${ELEM[el].c}" title="${ELEM[el].en}"><span class="zi" lang="zh-Hant">${ELEM[el].zh}</span></span>`;
const HELM={h1:'cap',h2:'cap',h3:'helm',h4:'crown',h5:'ram',h6:'drag'};
const BODYV={b2:'leather',b3:'iron',b4:'coat',b5:'scale'};
const FEETV={f1:'straw',f2:'cloth',f3:'boot',f4:'frog',f5:'wing',f6:'cloud'};
