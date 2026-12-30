/* ================= full-screen frame: every play scene fits the screen, no scrolling ================= */
const GEARB='<button class="sgear" data-act="settings" aria-label="設定 Settings"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.4 4.6l1.6 1.2-1.8 3.2-1.9-.7a7.5 7.5 0 0 1-1.7 1l-.3 2H11.7l-.3-2a7.5 7.5 0 0 1-1.7-1l-1.9.7-1.8-3.2 1.6-1.2a7.6 7.6 0 0 1 0-2.2L6 9.7l1.8-3.2 1.9.7a7.5 7.5 0 0 1 1.7-1l.3-2h3.6l.3 2a7.5 7.5 0 0 1 1.7 1l1.9-.7 1.8 3.2-1.6 1.2a7.6 7.6 0 0 1 0 2.2z" fill="currentColor"/></svg></button>';
/* the panel takes the biggest size that fits; the stage gets the rest, and its characters scale to it */
let fitZ=1;
function fitScene(full){const v=$('v-scene'),root=v&&v.firstElementChild;if(!root||!SC||SC.kind==='create'||SC.kind==='land'||SC.kind==='game'||SC.kind==='pin')return;
 const st=root.querySelector('.bstage'),pn=root.querySelector(':scope>.panel,:scope>.lpanel');if(!st||!pn)return;
 const W=root.clientWidth,H=root.clientHeight,land=W>H,lesson=SC.kind==='train',wide=lesson||['brief','victory','ko','caught','escaped','tonetrain'].includes(SC.kind),side=wide&&land&&W>700,phone=W<700;
 root.classList.toggle('side',side);root.classList.toggle('foeside',side&&['brief','caught','escaped','tonetrain'].includes(SC.kind));pn.classList.remove('scrolls');st.style.minHeight='0';
 const need=side?0:Math.round(H*(lesson?(phone?.13:.2):phone?.25:wide?.24:land?.35:.33));
 /* only the stage is measured: what the panel leaves over is the stage's height */
 const over=()=>{if(!side)return st.clientHeight<need-1;root.classList.add('meas');const o=root.scrollHeight>H+1;root.classList.remove('meas');return o};
 if(!lesson){const max=Math.max(1,Math.min(1.35,W/(side?1000:land?900:680))),lo=phone?.6:.66;let z=full?max:Math.min(fitZ,max);for(;;){pn.style.zoom=z;if(!over()||z<=lo)break;z=Math.max(lo,z-.03)}fitZ=z}
 else{pn.style.zoom=1;const hw=$('hw');for(let k=0;k<2&&over()&&hw&&!hw.dataset.shrunk;k++){root.classList.add('meas');const sh0=root.scrollHeight;root.classList.remove('meas');const lack=side?sh0-H:need-st.clientHeight,now=hw.clientHeight,want=Math.max(phone?120:150,now-lack-4);if(want<now-3)hwMount(SC.ctx.words[SC.i],Math.round(want));hw.dataset.shrunk=1}
  if(over()){let z=1;while(over()&&z>.7){z-=.04;pn.style.zoom=z}}}
 if(over()){st.style.minHeight=(side?0:Math.round(H*(phone?.13:.2)))+'px';if(side||st.clientHeight<=Math.round(H*(phone?.13:.2))+1)pn.classList.add('scrolls')}
 const sh=st.clientHeight;st.classList.toggle('tiny',sh<150);const nmEl=st.querySelector('.nm'),hud=st.querySelector('.hearts,.hp')?34:0;let ch=Math.max(40,sh-(nmEl&&!st.classList.contains('tiny')?nmEl.offsetHeight+18:20)-(side?26:0)-hud);
 /* then make sure both name tags really sit inside the stage */
 for(let k=0;k<4;k++){st.style.setProperty('--ch',ch+'px');const b=st.getBoundingClientRect().bottom,lo=Math.max(0,...[...st.querySelectorAll('.nm')].filter(e=>e.offsetWidth).map(e=>e.getBoundingClientRect().bottom-b+7));if(lo<=0||ch<=40)break;ch=Math.max(40,ch-lo)}}
function frameStart(){const v=$('v-scene');if(!v||v._fr)return;v._fr=1;
 new MutationObserver(ms=>{let full=0,hit=0;for(const m of ms){const t=m.target.nodeType===1?m.target:m.target.parentElement;if(!t||t.closest('.bstage,.land,.gamewrap,#hw,#hwtip,.beads'))continue;hit=1;if(t===v||t.id==='bpanel')full=1}
  if(hit)fitScene(full)}).observe(v,{childList:true,subtree:true,characterData:true});
 addEventListener('resize',()=>{const hw=$('hw');if(hw)delete hw.dataset.shrunk;fitScene(1)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitScene(1))}
