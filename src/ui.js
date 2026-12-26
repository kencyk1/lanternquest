/* ================= settings sheet ================= */
function openSettings(){const d=$('settings');if(!d)return;d.innerHTML=`<h2>設定 <small style="font:600 18px var(--hd);color:var(--soft)">Settings</small></h2>
 <div class="setrow"><h3>Lesson voice <span class="zi" lang="zh-Hant">聲音</span></h3><div class="setseg" role="group" aria-label="Lesson voice">${[['cmn','國語 Mandarin'],['yue','粵語 Cantonese'],['both','國 + 粵 Both']].map(([k,l])=>`<button data-mode="${k}" aria-pressed="${S.mode===k}">${l}</button>`).join('')}</div><p class="tag" style="margin:0">Battles and quizzes always use Mandarin.</p></div>
 <div class="setrow"><h3>Reading</h3><label class="sw"><input type="checkbox" id="zhfx" ${S.zhf?'checked':''}><span><span class="zi">中文</span> Chinese first: pinyin over characters, English hidden until tapped</span></label>
  <label class="sw"><input type="checkbox" id="hint" ${S.hint?'checked':''}>Pinyin hints in battles</label><label class="sw"><input type="checkbox" id="subt" ${S.sub?'checked':''}><span><span class="zi">中文字幕</span> Chinese subtitles</span></label></div>
 <div class="setrow"><h3>Battles</h3><label class="sw"><input type="checkbox" id="calmx" ${S.calm?'checked':''}><span>No timer when blocking (take all the time you need)</span></label></div>
 <div class="setrow"><h3>Hero</h3><div class="row"><button class="btn alt" data-act="rename">Change name or look</button><button class="btn alt" data-act="reset" id="resetBtn">Start over</button></div></div>
 <div class="navr"><button class="btn go" data-act="closesettings">Done</button></div>`;if(!d.open)d.showModal()}
document.addEventListener('change',e=>{if(e.target.id==='calmx'){S.calm=e.target.checked;save()}if(e.target.id==='zhfx'){S.zhf=e.target.checked;save();location.reload()}});
