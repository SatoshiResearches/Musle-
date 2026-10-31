(function(){try{
var head=document.querySelector('header.top .head');if(!head||document.getElementById('sx-open'))return;
var root=document.documentElement,KEY='mt-theme';
try{var s=localStorage.getItem(KEY);if(s==='light'||s==='dark')root.setAttribute('data-theme',s)}catch(e){}
function cur(){var a=root.getAttribute('data-theme');if(a)return a;return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
var b=document.createElement('button');b.type='button';b.id='sx-open';b.className='sxbtn';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Open settings');
b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M10.08 4.85 L10.45 1.62 L13.55 1.62 L13.92 4.85 L15.70 5.59 L18.25 3.56 L20.44 5.75 L18.41 8.30 L19.15 10.08 L22.38 10.45 L22.38 13.55 L19.15 13.92 L18.41 15.70 L20.44 18.25 L18.25 20.44 L15.70 18.41 L13.92 19.15 L13.55 22.38 L10.45 22.38 L10.08 19.15 L8.30 18.41 L5.75 20.44 L3.56 18.25 L5.59 15.70 L4.85 13.92 L1.62 13.55 L1.62 10.45 L4.85 10.08 L5.59 8.30 L3.56 5.75 L5.75 3.56 L8.30 5.59 Z M15.20 12.00 a3.20 3.20 0 1 0 -6.40 0 a3.20 3.20 0 1 0 6.40 0 Z"/></svg><span>Settings</span>';
head.appendChild(b);
var m=document.createElement('div');m.className='sxm';m.hidden=true;
m.innerHTML='<div class="sxm-bd" data-close></div><div class="sxm-card" role="dialog" aria-modal="true" aria-labelledby="sx-title"><div class="sxm-head"><h2 id="sx-title">Settings</h2><button type="button" class="sxm-x" id="sx-close" aria-label="Close settings">✕</button></div><div class="sxm-row"><div class="sxm-lbl">Theme</div><div class="seg" role="radiogroup" aria-label="Theme" id="sx-theme"><button type="button" role="radio" data-v="light">☀️ Light</button><button type="button" role="radio" data-v="dark">🌙 Dark</button></div><p class="sxm-hint">Your choice is saved in this browser.</p></div>'
+'<div class="sxm-row"><div class="sxm-lbl">発音の音量</div><div class="sxm-vol"><input type="range" id="sx-vol" min="0" max="100" step="5" aria-label="発音の音量"><output id="sx-volv"></output><button type="button" class="sxm-mini" id="sx-vtest">🔊 テスト</button></div></div>'
+'<div class="sxm-row"><div class="sxm-lbl">表示する単語の番号</div><div class="sxm-rng"><input type="number" id="sx-from" min="1" inputmode="numeric" placeholder="最初" aria-label="開始番号"><span>〜</span><input type="number" id="sx-to" min="1" inputmode="numeric" placeholder="最後" aria-label="終了番号"></div><div class="sxm-act"><button type="button" class="sxm-mini" id="sx-rreset">全部表示に戻す</button></div><p class="sxm-hint" id="sx-rhint">空欄なら全部表示します。例：1〜100。単語一覧タブに反映されます（東京阪・多義語タブはそれぞれのタブ内の番号）。</p></div>'
+'<div class="sxm-row"><div class="sxm-lbl">発音の音声（遅い時はここで変更）</div><select id="sx-vx" aria-label="発音の音声"></select><p class="sxm-hint">「自動」は端末内蔵の音声を優先し、反応が速くなります。</p></div>'
+'<div class="sxm-row"><div class="sxm-lbl">日本語フォント</div><select id="sx-fj" aria-label="日本語フォント"></select></div>'
+'<div class="sxm-row"><div class="sxm-lbl">英単語フォント</div><select id="sx-fl" aria-label="英単語フォント"></select></div></div>';
document.body.appendChild(m);
var last=null,x=m.querySelector('#sx-close');
function sync(){var c=cur();m.querySelectorAll('#sx-theme button').forEach(function(t){var on=t.getAttribute('data-v')===c;t.setAttribute('aria-checked',on?'true':'false');t.setAttribute('aria-pressed',on?'true':'false')})}
function open(){last=document.activeElement;sync();m.hidden=false;document.body.classList.add('sx-open');x.focus()}
function close(){if(m.hidden)return;m.hidden=true;document.body.classList.remove('sx-open');if(last&&last.focus)last.focus()}
b.addEventListener('click',open);x.addEventListener('click',close);
m.addEventListener('click',function(e){if(e.target.hasAttribute('data-close'))close()});
m.querySelector('#sx-theme').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var v=t.getAttribute('data-v');root.setAttribute('data-theme',v);try{localStorage.setItem(KEY,v)}catch(_){}sync()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
/* extra settings: volume / number range / fonts */
var vol=m.querySelector('#sx-vol'),volv=m.querySelector('#sx-volv'),fr=m.querySelector('#sx-from'),to=m.querySelector('#sx-to'),fj=m.querySelector('#sx-fj'),fl=m.querySelector('#sx-fl');
function opts(sel,map,cur){sel.innerHTML=Object.keys(map).map(function(k){return '<option value="'+k+'"'+(k===cur?' selected':'')+'>'+map[k][0]+'</option>'}).join('')}
opts(fj,FJ,SET.fsans);opts(fl,FL,SET.flat);
var vx=m.querySelector('#sx-vx');
function fillVox(){var vs=[];try{vs=speechSynthesis.getVoices().filter(function(v){return /^en[-_]/i.test(v.lang)})}catch(e){}
vx.innerHTML='<option value="">自動（内蔵音声を優先）</option>'+vs.map(function(v){return '<option value="'+v.voiceURI+'"'+(v.voiceURI===SET.voice?' selected':'')+'>'+v.name+' ('+v.lang+(v.localService?'':'・オンライン')+')</option>'}).join('')}
fillVox();window.addEventListener('voxready',fillVox);
vx.addEventListener('change',function(){SET.voice=vx.value;saveSet();pickVoice();speak('muscle')});
vol.value=SET.vol;volv.textContent=SET.vol+'%';fr.value=SET.from;to.value=SET.to;
vol.addEventListener('input',function(){SET.vol=+vol.value;volv.textContent=SET.vol+'%';saveSet()});
m.querySelector('#sx-vtest').addEventListener('click',function(){speak('muscle')});
function rng(){SET.from=fr.value.trim();SET.to=to.value.trim();saveSet();renderList()}
fr.addEventListener('input',rng);to.addEventListener('input',rng);
m.querySelector('#sx-rreset').addEventListener('click',function(){fr.value='';to.value='';rng()});
fj.addEventListener('change',function(){SET.fsans=fj.value;saveSet();applyFonts()});
fl.addEventListener('change',function(){SET.flat=fl.value;saveSet();applyFonts()});
/* back-to-top button: pops up when the page bottom is reached */
var tt=document.createElement('button');tt.type='button';tt.id='totop';tt.setAttribute('aria-label','トップへ戻る');
tt.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
document.body.appendChild(tt);
function chk(){var d=document.documentElement,h=Math.max(d.scrollHeight,document.body.scrollHeight),y=window.scrollY||d.scrollTop,atBottom=y+window.innerHeight>=h-120;tt.classList.toggle('show',atBottom&&h>window.innerHeight*1.3)}
window.addEventListener('scroll',chk,{passive:true});window.addEventListener('resize',chk);
tt.addEventListener('click',function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:0,behavior:rm?'auto':'smooth'})});
chk();
}catch(e){}})();
