/* JAKE AI: English composition correction panel. Injected into the app after the login gate decrypts it. */
(function(){
if(window.__jake)return;window.__jake=1;
var STORE='mt_key',MAX=2000;
var ERR={
  unauthorized:'もう一度ログインしてください。',
  empty:'英文を入力してください。',
  too_long:'長すぎます。'+MAX+'文字以内にしてください。',
  rate_limit:'しばらく時間をおいてからもう一度試してください。',
  busy:'混み合っています。少し待ってからもう一度試してください。',
  daily_limit:'今日の利用上限に達しました。',
  ai_failed:'添削できませんでした。少し待ってからもう一度お試しください。',
  server:'サーバーの設定に問題があります。管理者(202305876@edu.nishiyamato.ed.jp)に連絡してください。'
};

var css='\
#jk-fab{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:2147483000;display:flex;align-items:center;gap:8px;height:48px;padding:0 18px 0 14px;border:0;border-radius:999px;background:#20231F;color:#fff;font:800 14px/1 "Montserrat","Noto Sans JP",system-ui,sans-serif;letter-spacing:.02em;box-shadow:0 10px 28px rgba(0,0,0,.28);cursor:pointer;transition:transform .15s,background .2s}\
#jk-fab:hover{background:#ED785B}#jk-fab:active{transform:scale(.96)}#jk-fab svg{width:18px;height:18px}\
#jk-wrap{position:fixed;inset:0;z-index:2147483001;display:none;align-items:flex-end;justify-content:center;background:rgba(20,24,19,.45);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}\
#jk-wrap.on{display:flex}\
#jk{width:100%;max-width:640px;max-height:92dvh;display:flex;flex-direction:column;background:#F6F8F5;color:#20231F;border-radius:22px 22px 0 0;box-shadow:0 -12px 50px rgba(0,0,0,.25);font-family:"Noto Sans JP","Hiragino Sans","Yu Gothic",system-ui,sans-serif;-webkit-font-smoothing:antialiased;animation:jkup .28s cubic-bezier(.2,.8,.2,1)}\
@keyframes jkup{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}\
@media (min-width:700px){#jk-wrap{align-items:center}#jk{border-radius:22px;max-height:88vh}}\
#jk *{box-sizing:border-box}\
#jk-h{display:flex;align-items:center;gap:10px;padding:16px 18px 12px;border-bottom:1px solid rgba(32,35,31,.1)}\
#jk-h b{font:800 20px/1 "Montserrat","Noto Sans JP",system-ui,sans-serif;letter-spacing:-.03em}#jk-h b i{font-style:normal;color:#ED785B}\
#jk-h span{font-size:12.5px;font-weight:700;color:#4b5249}\
#jk-x{margin-left:auto;width:36px;height:36px;border:0;border-radius:50%;background:rgba(32,35,31,.08);color:#20231F;font-size:20px;line-height:1;cursor:pointer}\
#jk-b{overflow:auto;padding:16px 18px 22px;-webkit-overflow-scrolling:touch}\
#jk label{display:block;margin:0 0 6px;font-size:12.5px;font-weight:700;color:#4b5249}\
#jk input,#jk textarea{width:100%;border:1.5px solid rgba(32,35,31,.14);border-radius:14px;background:#fff;padding:11px 14px;font-size:16px;font-weight:500;line-height:1.6;font-family:inherit;color:#20231F;outline:0;resize:vertical}\
#jk input:focus,#jk textarea:focus{border-color:#20231F}\
#jk textarea{min-height:150px}\
#jk-meta{display:flex;justify-content:space-between;margin:6px 4px 0;font-size:12px;color:#7b8378;font-feature-settings:"tnum"}\
#jk-meta.over{color:#c7472b;font-weight:700}\
#jk-go{margin-top:14px;width:100%;height:50px;border:0;border-radius:999px;background:#20231F;color:#fff;font-size:16px;font-weight:800;line-height:1;font-family:inherit;cursor:pointer;transition:background .2s}\
#jk-go:hover{background:#ED785B}#jk-go:disabled{opacity:.55;cursor:default}\
#jk-err{min-height:1.4em;margin:10px 4px 0;font-size:13.5px;font-weight:700;color:#c7472b}\
.jk-card{margin-top:14px;background:#fff;border:1px solid rgba(32,35,31,.1);border-radius:16px;padding:14px 16px}\
.jk-card h4{margin:0 0 8px;font-size:12.5px;font-weight:800;letter-spacing:.04em;color:#4b5249}\
.jk-top{display:flex;align-items:center;gap:12px}\
.jk-stars{font-size:20px;letter-spacing:2px;color:#ED785B;white-space:nowrap}.jk-stars s{text-decoration:none;color:rgba(32,35,31,.18)}\
.jk-cm{font-size:14px;line-height:1.75}\
.jk-txt{font-size:16px;line-height:1.9;white-space:pre-wrap;word-break:break-word}\
.jk-del{background:rgba(237,120,91,.18);color:#b23a1e;text-decoration:line-through;border-radius:4px;padding:0 2px}\
.jk-ins{background:rgba(120,190,100,.28);color:#1f5a13;border-radius:4px;padding:0 2px;font-weight:700}\
.jk-row{display:flex;align-items:center;margin-bottom:8px}.jk-row h4{margin:0}\
.jk-cp{margin-left:auto;border:0;background:none;font-size:12.5px;font-weight:700;font-family:inherit;color:#20231F;text-decoration:underline;text-underline-offset:3px;cursor:pointer}\
.jk-fix{padding:10px 0;border-top:1px solid rgba(32,35,31,.08)}.jk-fix:first-of-type{border-top:0;padding-top:0}\
.jk-fix .a{font-size:15px;line-height:1.7}.jk-fix .a .o{color:#b23a1e;text-decoration:line-through}.jk-fix .a .n{color:#1f5a13;font-weight:700}.jk-fix .r{margin-top:2px;font-size:13.5px;line-height:1.7;color:#4b5249}\
.jk-ok{font-size:14px;font-weight:700;color:#1f5a13}\
.jk-hint{margin:10px 4px 0;font-size:11.5px;color:#7b8378;line-height:1.6}\
';

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function key(){try{var s=JSON.parse(localStorage.getItem(STORE)||'null');return s&&s.k&&s.exp>Date.now()?s.k:null}catch(e){return null}}

/* word-level diff (LCS) between original and corrected text */
function diff(a,b){
  var A=a.match(/\S+/g)||[],B=b.match(/\S+/g)||[],n=A.length,m=B.length;
  if(n*m>160000)return [{t:'ins',w:b}];
  var L=[],i,j;for(i=0;i<=n;i++){L.push(new Uint16Array(m+1))}
  for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  var out=[];i=0;j=0;
  while(i<n&&j<m){
    if(A[i]===B[j]){out.push({t:'eq',w:A[i]});i++;j++}
    else if(L[i+1][j]>=L[i][j+1]){out.push({t:'del',w:A[i]});i++}
    else{out.push({t:'ins',w:B[j]});j++}
  }
  while(i<n)out.push({t:'del',w:A[i++]});while(j<m)out.push({t:'ins',w:B[j++]});
  return out;
}

var wrap,ta,topic,meta,go,err,out;

function build(){
  var st=el('style');st.textContent=css;document.head.appendChild(st);

  var fab=el('button');fab.id='jk-fab';fab.type='button';fab.setAttribute('aria-label','JAKE AI 英作文添削');
  fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/></svg>';
  fab.appendChild(document.createTextNode('JAKE AI'));
  fab.onclick=open;document.body.appendChild(fab);

  wrap=el('div');wrap.id='jk-wrap';
  var box=el('div');box.id='jk';box.setAttribute('role','dialog');box.setAttribute('aria-label','JAKE AI');
  var h=el('div');h.id='jk-h';var t=el('b','','JAKE');t.appendChild(el('i','','.'));t.appendChild(document.createTextNode(' AI'));
  h.appendChild(t);h.appendChild(el('span','','英作文の添削'));
  var x=el('button','','×');x.id='jk-x';x.type='button';x.setAttribute('aria-label','閉じる');x.onclick=close;h.appendChild(x);

  var b=el('div');b.id='jk-b';
  b.appendChild(el('label','','課題や条件（任意）'));
  topic=el('input');topic.id='jk-topic';b.lastElementChild.htmlFor=topic.id;topic.type='text';topic.maxLength=250;topic.placeholder='例：制服は必要か。理由は2つ';b.appendChild(topic);
  var l2=el('label','','英作文');l2.style.marginTop='12px';b.appendChild(l2);
  ta=el('textarea');ta.id='jk-text';l2.htmlFor=ta.id;ta.placeholder='添削したい英文を入力';ta.maxLength=MAX+200;ta.spellcheck=false;ta.setAttribute('autocapitalize','off');b.appendChild(ta);
  meta=el('div');meta.id='jk-meta';meta.appendChild(el('span','','個人情報は入力しないでください'));meta.appendChild(el('span','','0 / '+MAX));b.appendChild(meta);
  go=el('button','','AIに添削を依頼する');go.id='jk-go';go.type='button';go.onclick=run;b.appendChild(go);
  err=el('div');err.id='jk-err';err.setAttribute('role','alert');b.appendChild(err);
  out=el('div');b.appendChild(out);
  b.appendChild(el('p','jk-hint','AIの添削結果は、先生の指導とあわせて活用してください。'));

  box.appendChild(h);box.appendChild(b);wrap.appendChild(box);document.body.appendChild(wrap);
  wrap.addEventListener('mousedown',function(e){if(e.target===wrap)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&wrap.classList.contains('on'))close()});
  ta.addEventListener('input',count);
}
function count(){var n=ta.value.length;meta.lastChild.textContent=n+' / '+MAX;meta.className=n>MAX?'over':''}
function open(){wrap.classList.add('on');setTimeout(function(){ta.focus()},50)}
function close(){wrap.classList.remove('on')}

function copyBtn(getText){
  var c=el('button','jk-cp','コピー');c.type='button';c.setAttribute('aria-live','polite');
  c.onclick=function(){
    var t=getText();
    function notify(text){c.textContent=text;setTimeout(function(){c.textContent='コピー'},1500)}
    function failed(){notify('コピーできませんでした')}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){notify('コピーしました')},failed)}else failed()
  };
  return c;
}

function render(r,original){
  out.textContent='';
  var c1=el('div','jk-card'),top=el('div','jk-top'),st=el('div','jk-stars');
  for(var i=1;i<=5;i++){var s=el(i<=r.score?'span':'s','','★');st.appendChild(s)}
  top.appendChild(st);top.appendChild(el('div','jk-cm',r.comment||''));c1.appendChild(top);out.appendChild(c1);

  if(r.corrected){
    var c2=el('div','jk-card'),row=el('div','jk-row');row.appendChild(el('h4','','修正結果'));
    row.appendChild(copyBtn(function(){return r.corrected}));c2.appendChild(row);
    var p=el('div','jk-txt'),d=diff(original,r.corrected);
    d.forEach(function(k,idx){
      if(idx)p.appendChild(document.createTextNode(' '));
      p.appendChild(k.t==='eq'?document.createTextNode(k.w):el('span',k.t==='del'?'jk-del':'jk-ins',k.w));
    });
    c2.appendChild(p);out.appendChild(c2);
    if(original.replace(/\s+/g,' ').trim()===r.corrected.replace(/\s+/g,' ').trim()){
      c2.appendChild(el('div','jk-ok','✓ 添削による変更はありません。'));
    }
  }
  if(r.corrections.length){
    var c3=el('div','jk-card');c3.appendChild(el('h4','','修正箇所'));
    r.corrections.forEach(function(f){
      var w=el('div','jk-fix'),a=el('div','a');
      if(f.original)a.appendChild(el('span','o',f.original));
      if(f.original&&f.fixed)a.appendChild(document.createTextNode(' → '));
      if(f.fixed)a.appendChild(el('span','n',f.fixed));
      w.appendChild(a);if(f.reason)w.appendChild(el('div','r',f.reason));c3.appendChild(w);
    });
    out.appendChild(c3);
  }
  if(r.natural&&r.natural.trim()!==r.corrected.trim()){
    var c4=el('div','jk-card'),row2=el('div','jk-row');row2.appendChild(el('h4','','より自然な言い方'));
    row2.appendChild(copyBtn(function(){return r.natural}));c4.appendChild(row2);
    c4.appendChild(el('div','jk-txt',r.natural));out.appendChild(c4);
  }
  out.scrollIntoView({behavior:'smooth',block:'start'});
}

async function run(){
  var text=ta.value.trim();err.textContent='';
  if(!text){err.textContent=ERR.empty;return}
  if(text.length>MAX){err.textContent=ERR.too_long;return}
  var k=key();if(!k){err.textContent=ERR.unauthorized;return}
  go.disabled=true;go.textContent='添削中…';
  try{
    var r=await fetch('/api/jake',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+k},body:JSON.stringify({text:text,topic:topic.value.trim()})});
    var j={};try{j=await r.json()}catch(e){}
    if(r.ok&&j.ok&&j.result){render(j.result,text)}
    else{
      err.textContent=ERR[j.error]||'添削結果を取得できませんでした。もう一度お試しください。';
      if(r.status===401){try{localStorage.removeItem(STORE)}catch(e){}setTimeout(function(){location.reload()},2500)}
    }
  }catch(e){err.textContent='添削結果を受け取れませんでした。通信状況を確認して、もう一度お試しください。'}
  go.disabled=false;go.textContent='AIに添削を依頼する';
}

if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
