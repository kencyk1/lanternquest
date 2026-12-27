/* ================= painted stage + battle animation ================= */
function arena(o){const ap=activePet(),foe=o.foe,c=o.c==null?5:o.c;
 return `<div class="bstage ${o.night?'night':''}" id="bstage" data-bid="${o.bid||''}">${backdrop(c)}${o.night?'<div class="nightwash"></div>':''}
 <div class="bplace">${o.place||''}</div>
 <div class="bside hs"><div class="hud" id="heroHud">${o.hearts!=null?heartsHTML(o):''}</div><div class="bsp" id="heroSp"><div class="hero">${HERO()}</div>${ap?`<div class="pet">${PET(ap.def)}</div>`:''}<div class="bao">${BAO()}</div></div><div class="nm">${elemBadge(heroEl())}<b>${esc(S.name)}</b> · Lv ${level()}</div></div>
 <div class="bside fs">${foe?`<div class="hud" id="foeHud">${o.hp!=null?hpHTML(o):''}</div><div class="bsp mon ${o.minion?'minion':''} ${o.petFoe?'petfoe':''} ${o.enter?'enter':''}" id="monSp">${o.petFoe?PET(o.petFoe):MON(foe,o.mood||'mean')}</div><div class="nm">${o.el?elemBadge(o.el):''}<b>${o.foeName||foe.n}</b>${foe.zh&&!o.petFoe?` <span class="zi" lang="zh-Hant">${foe.zh}</span>`:''}</div>`:''}</div>
 <canvas class="bcv" id="bcv" aria-hidden="true"></canvas><div class="fx" id="fx" aria-live="polite"></div>${o.exit?'<button class="exit" data-act="map" aria-label="Leave the battle">✕</button>':''}${GEARB}</div>`}
const BFX={parts:[],raf:0,delay:0,
 cv(){const c=$('bcv'),st=$('bstage');if(!c||!st)return null;const r=st.getBoundingClientRect();if(c.width!==Math.round(r.width)||c.height!==Math.round(r.height)){c.width=Math.round(r.width);c.height=Math.round(r.height)}return c},
 center(id){const e=$(id),st=$('bstage');if(!e||!st)return[0,0];const a=e.getBoundingClientRect(),b=st.getBoundingClientRect();return[a.left-b.left+a.width/2,a.top-b.top+a.height*.45]},
 loop(){const c=BFX.cv();if(!c){BFX.parts=[];BFX.raf=0;return}const x=c.getContext('2d'),now=performance.now(),dt=Math.min(.05,(now-(BFX.t||now))/1000);BFX.t=now;
  x.clearRect(0,0,c.width,c.height);
  BFX.parts=BFX.parts.filter(p=>{p.life-=dt;if(p.life<=0)return false;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot=(p.rot||0)+(p.vr||0)*dt;const a=Math.min(1,p.life/p.max*1.6);x.globalAlpha=a;x.fillStyle=p.col;x.strokeStyle=p.col;
   if(p.k==='star'){x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.beginPath();for(let i=0;i<8;i++){const r=i%2?p.r*.38:p.r;x.lineTo(Math.cos(i*Math.PI/4)*r,Math.sin(i*Math.PI/4)*r)}x.closePath();x.fill();x.restore()}
   else if(p.k==='ring'){x.lineWidth=p.w*a;x.beginPath();x.arc(p.x,p.y,p.r+(p.max-p.life)*p.grow,0,7);x.stroke()}
   else if(p.k==='petal'){x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.beginPath();x.ellipse(0,0,p.r,p.r*.5,0,0,7);x.fill();x.restore()}
   else{x.beginPath();x.arc(p.x,p.y,p.r*(p.shrink?a:1),0,7);x.fill()}return true});
  x.globalAlpha=1;BFX.raf=BFX.parts.length?requestAnimationFrame(BFX.loop):0;if(!BFX.raf)x.clearRect(0,0,c.width,c.height)},
 go(){if(!BFX.raf){BFX.t=performance.now();BFX.raf=requestAnimationFrame(BFX.loop)}},
 burst(x,y,col,n,o={}){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(o.speed||260)*(.4+Math.random()*.8);BFX.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(o.up||60),g:o.g==null?420:o.g,life:o.life||.8,max:o.life||.8,r:(o.r||6)*(.5+Math.random()),col:Array.isArray(col)?col[i%col.length]:col,k:o.k||'dot',vr:(Math.random()-.5)*10,shrink:1})}BFX.go()},
 ring(x,y,col,o={}){BFX.parts.push({x,y,vx:0,vy:0,life:o.life||.5,max:o.life||.5,r:o.r||10,grow:o.grow||260,w:o.w||8,col,k:'ring'});BFX.go()},
 anim(id,frames,opt){const e=typeof id==='string'?$(id):id;if(e&&e.animate)return e.animate(frames,opt);return null},
 shake(n){const st=$('bstage');if(st&&st.animate)st.animate([{transform:'translate(0,0)'},{transform:`translate(${n}px,${-n/2}px)`},{transform:`translate(${-n}px,${n/2}px)`},{transform:`translate(${n/2}px,0)`},{transform:'translate(0,0)'}],{duration:320})},
 text(txt,side,cls){const f=$('fx');if(!f)return;const d=document.createElement('div');d.className='dmg '+(side||'')+' '+(cls||'');{const z=tr(txt);d.innerHTML=z?(S.zhf?z:`${z}<small>${txt}</small>`):txt}f.appendChild(d);setTimeout(()=>d.remove(),1300)},
 elc(){return ELEM[heroEl()].c},
 /* play a pose on a figure */
 act(sel,cls,ms){const e=typeof sel==='string'?document.querySelector(sel):sel;if(!e)return;e.classList.remove(cls);void e.getBoundingClientRect();e.classList.add(cls);clearTimeout(e['_'+cls]);if(ms)e['_'+cls]=setTimeout(()=>e.classList.remove(cls),ms)},
 /* fly something from a to b, leaving a trail */
 fly(html,a,b,ms,arc,trail,spin){const st=$('bstage');if(!st)return;const o=document.createElement('div');o.className='shot';o.innerHTML=html;st.appendChild(o);const t0=performance.now();
  const step=now=>{const t=Math.min(1,(now-t0)/ms),e=t*t*.4+t*.6,x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e-Math.sin(t*Math.PI)*arc,ang=spin?t*spin:Math.atan2((b[1]-a[1])-Math.cos(t*Math.PI)*Math.PI*arc,b[0]-a[0])*180/Math.PI;
   o.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${ang.toFixed(1)}deg)`;
   if(trail)BFX.parts.push({x,y,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40,g:0,life:.42,max:.42,r:3+Math.random()*5,col:trail[Math.random()*trail.length|0],k:Math.random()<.35?'star':'dot',vr:4,shrink:1});BFX.go();
   if(t<1&&o.isConnected)requestAnimationFrame(step);else o.remove()};requestAnimationFrame(step)},
 /* hero attacks: melee jobs dash in and swing, ranged jobs shoot or cast */
 strike(flash,crit){const h=document.querySelector('#heroSp .hero'),svg=h&&h.querySelector('svg'),st=$('bstage');if(!svg||!st)return;const w=(svg.getAttribute('class').match(/w-(\w+)/)||[])[1],melee=/sword|spear|axe|hammer|fist|fan/.test(w),el=BFX.elc(),col=flash?'#ffd84a':el,[tx,ty]=BFX.center('monSp');
  if(flash)setTimeout(()=>BFX.flash(),120);
  if(melee){BFX.delay=330;BFX.act(svg,w==='spear'?'a-stab':'a-atk',760);const r=h.getBoundingClientRect(),b=st.getBoundingClientRect(),gap=Math.max(20,tx-(r.right-b.left)-r.width*.1);
   BFX.anim(h,[{transform:'translate(0,0)'},{transform:'translate(-16px,0)',offset:.16},{transform:`translate(${gap*.6}px,-26px)`,offset:.3},{transform:`translate(${gap}px,0)`,offset:.42},{transform:`translate(${gap}px,0)`,offset:.62},{transform:`translate(${gap*.4}px,-14px)`,offset:.82},{transform:'translate(0,0)'}],{duration:760,easing:'ease-out'});h.style.zIndex=7;setTimeout(()=>h.style.zIndex='',760);
   const sl=document.createElementNS('http://www.w3.org/2000/svg','svg');sl.setAttribute('class','slash2'+(flash||crit?' big':''));sl.setAttribute('viewBox','0 0 200 200');sl.style.left=tx+'px';sl.style.top=ty+'px';
   sl.innerHTML=w==='spear'?`<path d="M0 104L190 92L200 100L190 108Z" fill="${col}"/><path d="M30 102L186 97L196 100L186 103Z" fill="#fffdf0"/>`:w==='fist'?`<path d="M100 6L116 70L178 40L134 92L196 112L130 122L152 186L100 142L54 190L70 124L4 116L66 92L24 36L84 70Z" fill="${col}"/><path d="M100 44L110 82L146 70L122 98L156 110L118 116L126 150L100 126L74 150L82 116L44 108L80 96L58 66L92 82Z" fill="#fffdf0"/>`:`<path d="M34 14C150 6 206 92 150 190C166 104 126 44 34 14Z" fill="${col}"/><path d="M60 22C146 26 186 96 152 172C160 102 128 48 60 22Z" fill="#fffdf0"/>${flash||crit?`<path d="M176 24C120 100 74 140 12 168C84 156 150 104 176 24Z" fill="${col}" opacity=".85"/>`:''}`;
   setTimeout(()=>{st.appendChild(sl);setTimeout(()=>sl.remove(),420)},290);return}
  BFX.delay=600;BFX.act(svg,w==='bow'?'a-shoot':'a-cast',820);const r=h.getBoundingClientRect(),b=st.getBoundingClientRect(),from=[r.left-b.left+r.width*.86,r.top-b.top+r.height*(w==='bow'?.56:.34)];
  if(w!=='bow'){BFX.ring(from[0],from[1],col,{r:34,grow:-70,w:5,life:.3});BFX.burst(from[0],from[1],[col,'#fffbe6'],8,{r:4,speed:90,g:0,life:.4})}
  const S_=(b,s)=>`<svg viewBox="-30 -30 60 60" width="${s||64}" height="${s||64}">${b}</svg>`,shot=w==='bow'?S_(`<path d="M-26 0H16" stroke="#6b3a1c" stroke-width="5"/><path d="M-26 0H16" stroke="#e0a868" stroke-width="2.4"/><path d="M12 -8L28 0L12 8L16 0Z" fill="#f4f8ff" stroke="#465068" stroke-width="2"/><path d="M-28 -7L-16 -1V1L-28 7L-23 0Z" fill="#ff6a5a" stroke="#7a1a2a" stroke-width="1.6"/>`)
   :w==='pipa'?S_(`<path d="M-8 14V-16L14 -20V8" stroke="${sh(el,.6)}" stroke-width="5" fill="none"/><ellipse cx="-13" cy="15" rx="8" ry="6" fill="${col}" stroke="${sh(el,.5)}" stroke-width="2.4"/><ellipse cx="9" cy="9" rx="8" ry="6" fill="${col}" stroke="${sh(el,.5)}" stroke-width="2.4"/>`)
   :w==='brush'?S_(`<path d="M-26 4Q-12 -16 6 -12Q24 -10 26 0Q20 14 4 12Q-10 10 -26 4Z" fill="#33243c"/><path d="M-10 -2Q4 -8 16 -3" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"/>`)
   :w==='wand'?S_(flower(0,0,13,'#ff9ec4')):S_(`<circle r="22" fill="${col}" opacity=".3"/><circle r="15" fill="${col}"/><circle r="8" fill="#fffbe6"/><circle cx="-4" cy="-5" r="3" fill="#fff"/>`);
  const trail=w==='bow'?null:w==='brush'?['#33243c','#5a4a7a',col]:w==='wand'?['#ff9ec4','#ffd6e6','#fff']:[col,lt(el,.5),'#fffbe6'];
  const n=flash?3:1;for(let i=0;i<n;i++)setTimeout(()=>BFX.fly(shot,from,[tx,ty],300,w==='bow'?14+i*10:34+(i-1)*(n>1?46:0),trail,w==='wand'||w==='pipa'?360:0),290+i*30)},
 flash(){const st=$('bstage');if(!st)return;const f=document.createElement('div');f.className='lflash';st.appendChild(f);setTimeout(()=>f.remove(),900);BFX.shake(10);
  const[x,y]=BFX.center('monSp');BFX.ring(x,y,'#ffe27a',{r:20,grow:520,w:16,life:.6});BFX.burst(x,y,['#fff3b0','#ffd84a','#ff9a3a'],34,{k:'star',r:9,speed:420,life:1})},
 impact(html){const go=()=>{const m=$('monSp');if(m){m.classList.remove('hit');void m.offsetWidth;m.classList.add('hit');clearTimeout(m._h);m._h=setTimeout(()=>m.classList.remove('hit'),560)}const[x,y]=BFX.center('monSp'),col=BFX.elc();
  BFX.burst(x,y,[col,'#fffbe6',lt(col,.4)],18,{r:6,speed:320});BFX.burst(x,y,['#fff3b0','#ffffff'],6,{k:'star',r:9,speed:240,g:0,life:.5});BFX.ring(x,y,'#fffbe6',{r:8,grow:260,w:9,life:.28});BFX.ring(x,y,col,{r:4,grow:200,w:6,life:.4});BFX.shake(5);
  const t=(html||'').replace(/<div class="flash"><\/div>/,'').match(/<div class="dmg[^"]*">([^<]*)<\/div>/);if(t)BFX.text(t[1],'',/Flash|Armor broken/.test(t[1])?'big':'')};
  const d=BFX.delay;BFX.delay=0;d?setTimeout(go,d):go()},
 petShot(){const pe=document.querySelector('#heroSp .pet'),st=$('bstage');if(!pe||!st)return;const t=BFX.center('monSp'),a=pe.getBoundingClientRect(),b=st.getBoundingClientRect(),el=ELEM[B&&B.pet?B.pet.def.el:'w'].c,gap=Math.max(20,t[0]-(a.right-b.left));
  BFX.act(pe.querySelector('svg'),'a-atk',700);pe.style.zIndex=7;setTimeout(()=>pe.style.zIndex='',700);BFX.delay=330;
  BFX.anim(pe,[{transform:'translate(0,0) scale(1,1)'},{transform:'translate(-8px,0) scale(1.12,.84)',offset:.18},{transform:`translate(${gap*.55}px,-70px) scale(.94,1.1) rotate(-8deg)`,offset:.34},{transform:`translate(${gap}px,-16px) rotate(10deg)`,offset:.47},{transform:`translate(${gap*.5}px,-46px) rotate(0)`,offset:.72},{transform:'translate(0,0) scale(1.08,.9)',offset:.92},{transform:'translate(0,0) scale(1,1)'}],{duration:700,easing:'ease-out'});
  setTimeout(()=>{BFX.ring(t[0],t[1],el,{r:12,grow:320,w:10,life:.4});BFX.burst(t[0],t[1],[el,lt(el,.5),'#fffbe6'],16,{k:'star',r:9,speed:300,g:60})},330)},
 hurt(){const[x,y]=BFX.center('heroSp'),m=$('monSp');BFX.act('#monSp svg','a-atk',620);if(m)BFX.anim(m,[{transform:'translateX(0)'},{transform:'translateX(8%) scale(.96,1.04)',offset:.2},{transform:'translateX(-62%) scale(1.08)',offset:.46},{transform:'translateX(-58%) scale(1.04)',offset:.58},{transform:'translateX(0)'}],{duration:620,easing:'ease-in-out'});
  setTimeout(()=>{BFX.ouch();BFX.burst(x,y,['#3d2618','#5a3a6a','#2a1d3d'],14,{r:7,speed:220,g:600});BFX.shake(6)},270)},
 ouch(){const h=$('heroSp');if(!h)return;h.classList.remove('hurt');void h.offsetWidth;h.classList.add('hurt');clearTimeout(h._t);h._t=setTimeout(()=>h.classList.remove('hurt'),620)},
 foeAttack(){const[x,y]=BFX.center('heroSp'),[fx_,fy]=BFX.center('monSp'),st=$('bstage'),m=$('monSp');BFX.act('#monSp svg','a-atk',620);if(m)BFX.anim(m,[{transform:'translateY(0)'},{transform:'translateY(-18px) scale(1.12)',offset:.35},{transform:'translateY(0)'}],{duration:420});
  if(st){for(let i=0;i<5;i++){const o=document.createElement('div');o.className='ink';o.style.left=fx_+'px';o.style.top=fy+'px';st.appendChild(o);o.animate([{transform:'translate(-50%,-50%) scale(.5)'},{transform:`translate(calc(${(x-fx_)*.5}px - 50%),calc(${y-fy-80-i*12}px - 50%)) scale(1)`,offset:.5},{transform:`translate(calc(${x-fx_+(Math.random()-.5)*60}px - 50%),calc(${y-fy+(Math.random()-.5)*40}px - 50%)) scale(1.2)`}],{duration:520+i*40,easing:'ease-in'}).onfinish=()=>o.remove()}
   setTimeout(()=>{const sp=document.createElement('div');sp.className='splat';st.appendChild(sp);setTimeout(()=>sp.remove(),1400)},520)}},
 block(){const h=$('heroSp');if(!h)return;BFX.act('#heroSp .hero svg','a-guard',800);const s=document.createElement('div');s.className='shield';h.appendChild(s);setTimeout(()=>s.remove(),900)},
 heal(){const[x,y]=BFX.center('monSp');for(let i=0;i<12;i++)BFX.parts.push({x:x+(Math.random()-.5)*80,y:y+30,vx:0,vy:-60-Math.random()*60,g:0,life:1,max:1,r:5,col:'#7fd08a',k:'star',vr:2});BFX.go()},
 pop(){const[x,y]=BFX.center('monSp'),m=$('monSp');if(m)m.classList.add('pop');BFX.burst(x,y,[B&&B.foes?B.foes[B.fi].m.c:'#4f9fc4','#3d2618'],26,{r:8,speed:320});setTimeout(()=>BFX.burst(x,y-40,['#fff3b0','#ffd84a'],14,{k:'star',r:7,g:-80,speed:160,life:1.1}),250)},
 confetti(){setTimeout(()=>{BFX.act('#heroSp .hero svg','a-win');BFX.act('#heroSp .pet svg','a-joy');BFX.act('#heroSp .bao svg','a-joy');const c=BFX.cv();if(!c)return;for(let i=0;i<60;i++)BFX.parts.push({x:Math.random()*c.width,y:-10-Math.random()*60,vx:(Math.random()-.5)*60,vy:80+Math.random()*120,g:60,life:2.6,max:2.6,r:5+Math.random()*4,col:['#ff6a5a','#ffd84a','#7fd08a','#6fb2e6','#f7b6c8'][i%5],k:'petal',vr:(Math.random()-.5)*8});BFX.go()},250)}};
function fx(html,cls,el){if(cls==='hit'&&el==='monSp')return BFX.impact(html);if(cls==='hurt'&&el==='heroSp'){BFX.hurt();if(html){const t=html.match(/>([^<]*)</);if(t)BFX.text(t[1],'left')}return}
 if(html){const t=html.match(/>([^<]*)</);if(t)BFX.text(t[1],el==='heroSp'?'left':'')}}
function drawHud(){if(!B)return;const f=B.foes[B.fi],h=$('heroHud'),m=$('foeHud');
 if(h&&B.ctx.kind!=='capture')h.innerHTML=heartsHTML({hearts:B.hearts,maxHearts:B.maxHearts,combo:B.combo,fa:B.flashAt});if(m)m.innerHTML=hpHTML({hp:f.hp,maxhp:f.max,armor:B.armor,net:B.ctx.kind==='capture'});
 const ms=$('monSp');if(ms&&B.ctx.kind==='boss'){ms.classList.toggle('rage',!!B.raged);ms.classList.toggle('armored',B.armor>0)}
 const st=$('bstage');if(st)st.classList.toggle('comboOn',B.combo>=B.flashAt-1&&B.ctx.kind!=='capture')}
