/* ================= painted stage + battle animation ================= */
function arena(o){const ap=activePet(),foe=o.foe,c=o.c==null?5:o.c;
 return `<div class="bstage ${o.night?'night':''}" id="bstage" data-bid="${o.bid||''}">${backdrop(c)}${o.night?'<div class="nightwash"></div>':''}
 <div class="bplace">${o.place||''}</div>
 <div class="bside hs"><div class="hud" id="heroHud">${o.hearts!=null?heartsHTML(o):''}</div><div class="bsp" id="heroSp"><div class="hero">${HERO()}</div>${ap?`<div class="pet">${PET(ap.def)}</div>`:''}<div class="bao">${BAO()}</div></div><div class="nm">${elemBadge(heroEl())}<b>${esc(S.name)}</b> · Lv ${level()}</div></div>
 <div class="bside fs">${foe?`<div class="hud" id="foeHud">${o.hp!=null?hpHTML(o):''}</div><div class="bsp mon ${o.minion?'minion':''} ${o.petFoe?'petfoe':''} ${o.enter?'enter':''}" id="monSp">${o.petFoe?PET(o.petFoe):MON(foe,o.mood||'mean')}</div><div class="nm">${o.el?elemBadge(o.el):''}<b>${o.foeName||foe.n}</b>${foe.zh&&!o.petFoe?` <span class="zi" lang="zh-Hant">${foe.zh}</span>`:''}</div>`:''}</div>
 <canvas class="bcv" id="bcv" aria-hidden="true"></canvas><div class="fx" id="fx" aria-live="polite"></div>${o.exit?'<button class="exit" data-act="map" aria-label="Leave the battle">✕</button>':''}</div>`}
const BFX={parts:[],raf:0,delay:0,
 cv(){const c=$('bcv'),st=$('bstage');if(!c||!st)return null;const r=st.getBoundingClientRect();if(c.width!==Math.round(r.width)){c.width=Math.round(r.width);c.height=Math.round(r.height)}return c},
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
 text(txt,side,cls){const f=$('fx');if(!f)return;const d=document.createElement('div');d.className='dmg '+(side||'')+' '+(cls||'');d.innerHTML=txt;f.appendChild(d);setTimeout(()=>d.remove(),1300)},
 elc(){return ELEM[heroEl()].c},
 /* hero swings at the foe */
 strike(flash,crit){BFX.delay=230;const h=document.querySelector('#heroSp .hero');BFX.anim(h,[{transform:'translateX(0) rotate(0)'},{transform:'translateX(-14px) rotate(-6deg)',offset:.25},{transform:'translateX(46%) rotate(8deg)',offset:.55},{transform:'translateX(0) rotate(0)'}],{duration:520,easing:'ease-out'});
  const st=$('bstage');if(!st)return;const[fx_,fy]=BFX.center('monSp'),sl=document.createElementNS('http://www.w3.org/2000/svg','svg');sl.setAttribute('class','slash');sl.setAttribute('viewBox','0 0 100 100');
  sl.style.left=(fx_-70)+'px';sl.style.top=(fy-70)+'px';const col=flash?'#ffd84a':BFX.elc();sl.innerHTML=`<path d="M12 82Q40 8 92 18" stroke="${col}" stroke-width="${flash?14:9}" fill="none" stroke-linecap="round"/><path d="M18 78Q44 16 88 22" stroke="#fffbe6" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  setTimeout(()=>{st.appendChild(sl);setTimeout(()=>sl.remove(),420)},180);
  if(flash)setTimeout(()=>BFX.flash(),120)},
 flash(){const st=$('bstage');if(!st)return;const f=document.createElement('div');f.className='lflash';st.appendChild(f);setTimeout(()=>f.remove(),900);BFX.shake(10);
  const[x,y]=BFX.center('monSp');BFX.ring(x,y,'#ffe27a',{r:20,grow:520,w:16,life:.6});BFX.burst(x,y,['#fff3b0','#ffd84a','#ff9a3a'],34,{k:'star',r:9,speed:420,life:1})},
 impact(html){const go=()=>{const m=$('monSp');if(m){m.classList.remove('hit');void m.offsetWidth;m.classList.add('hit')}const[x,y]=BFX.center('monSp'),col=BFX.elc();
  BFX.burst(x,y,[col,'#fffbe6','#3d2618'],16,{r:6,speed:280});BFX.ring(x,y,col,{r:8,grow:200,w:6,life:.35});BFX.shake(4);
  const t=(html||'').replace(/<div class="flash"><\/div>/,'').match(/<div class="dmg[^"]*">([^<]*)<\/div>/);if(t)BFX.text(t[1],'',/Flash|Armor broken/.test(t[1])?'big':'')};
  const d=BFX.delay;BFX.delay=0;d?setTimeout(go,d):go()},
 petShot(){const pe=document.querySelector('#heroSp .pet'),st=$('bstage');if(!pe||!st)return;BFX.anim(pe,[{transform:'translateY(0)'},{transform:'translateY(-30px) scale(1.08)',offset:.4},{transform:'translateY(0)'}],{duration:460,easing:'ease-out'});
  const a=pe.getBoundingClientRect(),b=st.getBoundingClientRect(),[tx,ty]=BFX.center('monSp'),sx=a.left-b.left+a.width/2,sy=a.top-b.top+a.height*.4,o=document.createElement('div');o.className='orb';o.style.background=ELEM[B&&B.pet?B.pet.def.el:'w'].c;
  o.style.left=sx+'px';o.style.top=sy+'px';st.appendChild(o);o.animate([{transform:'translate(-50%,-50%) scale(.6)'},{transform:`translate(calc(${tx-sx}px - 50%),calc(${ty-sy}px - 50% - 40px)) scale(1)`,offset:.5},{transform:`translate(calc(${tx-sx}px - 50%),calc(${ty-sy}px - 50%)) scale(1.3)`}],{duration:420,easing:'ease-in'}).onfinish=()=>o.remove();BFX.delay=420},
 hurt(){const[x,y]=BFX.center('heroSp'),m=$('monSp');if(m)BFX.anim(m,[{transform:'translateX(0)'},{transform:'translateX(-38%) scale(1.06)',offset:.45},{transform:'translateX(0)'}],{duration:440,easing:'ease-in-out'});
  setTimeout(()=>{const h=$('heroSp');if(h){h.classList.remove('hurt');void h.offsetWidth;h.classList.add('hurt')}BFX.burst(x,y,['#3d2618','#5a3a6a','#2a1d3d'],14,{r:7,speed:220,g:600});BFX.shake(5)},200)},
 foeAttack(){const[x,y]=BFX.center('heroSp'),[fx_,fy]=BFX.center('monSp'),st=$('bstage'),m=$('monSp');if(m)BFX.anim(m,[{transform:'translateY(0)'},{transform:'translateY(-18px) scale(1.12)',offset:.35},{transform:'translateY(0)'}],{duration:420});
  if(st){for(let i=0;i<5;i++){const o=document.createElement('div');o.className='ink';o.style.left=fx_+'px';o.style.top=fy+'px';st.appendChild(o);o.animate([{transform:'translate(-50%,-50%) scale(.5)'},{transform:`translate(calc(${(x-fx_)*.5}px - 50%),calc(${y-fy-80-i*12}px - 50%)) scale(1)`,offset:.5},{transform:`translate(calc(${x-fx_+(Math.random()-.5)*60}px - 50%),calc(${y-fy+(Math.random()-.5)*40}px - 50%)) scale(1.2)`}],{duration:520+i*40,easing:'ease-in'}).onfinish=()=>o.remove()}
   setTimeout(()=>{const sp=document.createElement('div');sp.className='splat';st.appendChild(sp);setTimeout(()=>sp.remove(),1400)},520)}},
 block(){const h=$('heroSp');if(!h)return;const s=document.createElement('div');s.className='shield';h.appendChild(s);setTimeout(()=>s.remove(),900)},
 heal(){const[x,y]=BFX.center('monSp');for(let i=0;i<12;i++)BFX.parts.push({x:x+(Math.random()-.5)*80,y:y+30,vx:0,vy:-60-Math.random()*60,g:0,life:1,max:1,r:5,col:'#7fd08a',k:'star',vr:2});BFX.go()},
 pop(){const[x,y]=BFX.center('monSp'),m=$('monSp');if(m)m.classList.add('pop');BFX.burst(x,y,[B&&B.foes?B.foes[B.fi].m.c:'#4f9fc4','#3d2618'],26,{r:8,speed:320});setTimeout(()=>BFX.burst(x,y-40,['#fff3b0','#ffd84a'],14,{k:'star',r:7,g:-80,speed:160,life:1.1}),250)},
 confetti(){setTimeout(()=>{const c=BFX.cv();if(!c)return;for(let i=0;i<60;i++)BFX.parts.push({x:Math.random()*c.width,y:-10-Math.random()*60,vx:(Math.random()-.5)*60,vy:80+Math.random()*120,g:60,life:2.6,max:2.6,r:5+Math.random()*4,col:['#ff6a5a','#ffd84a','#7fd08a','#6fb2e6','#f7b6c8'][i%5],k:'petal',vr:(Math.random()-.5)*8});BFX.go()},250)}};
function fx(html,cls,el){if(cls==='hit'&&el==='monSp')return BFX.impact(html);if(cls==='hurt'&&el==='heroSp'){BFX.hurt();if(html){const t=html.match(/>([^<]*)</);if(t)BFX.text(t[1],'left')}return}
 if(html){const t=html.match(/>([^<]*)</);if(t)BFX.text(t[1],el==='heroSp'?'left':'')}}
function drawHud(){if(!B)return;const f=B.foes[B.fi],h=$('heroHud'),m=$('foeHud');
 if(h&&B.ctx.kind!=='capture')h.innerHTML=heartsHTML({hearts:B.hearts,maxHearts:B.maxHearts,combo:B.combo,fa:B.flashAt});if(m)m.innerHTML=hpHTML({hp:f.hp,maxhp:f.max,armor:B.armor,net:B.ctx.kind==='capture'});
 const ms=$('monSp');if(ms&&B.ctx.kind==='boss'){ms.classList.toggle('rage',!!B.raged);ms.classList.toggle('armored',B.armor>0)}
 const st=$('bstage');if(st)st.classList.toggle('comboOn',B.combo>=B.flashAt-1&&B.ctx.kind!=='capture')}
