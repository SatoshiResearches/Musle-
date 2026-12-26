/* アプリのインストール案内 */
(function(){
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
  var KEY='mt-install-dismissed',prompt_=null,bar=null;
  var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function dismissed(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
  function el(tag,text,parent){var e=document.createElement(tag);if(text)e.textContent=text;parent.appendChild(e);return e}
  var css=el('style','.ins-bar{position:fixed;z-index:60;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);display:flex;gap:6px;align-items:center;padding:6px;border-radius:99px;background:#222620;box-shadow:0 6px 24px rgba(0,0,0,.3);white-space:nowrap}.ins-bar button{border:0;border-radius:99px;padding:9px 14px;font:inherit;font-size:13px;cursor:pointer;background:#fff;color:#222620}.ins-bar button+button{background:transparent;color:#fff}.ins-set{margin-top:12px;width:100%;padding:11px;border-radius:10px;border:1px solid #8886;background:transparent;color:inherit;font:inherit;cursor:pointer}',document.head);
  function install(){
    if(prompt_){prompt_.prompt();prompt_.userChoice.then(hide);prompt_=null;return}
    alert(ios?'画面の共有ボタン →「ホーム画面に追加」を選んでください。':'ブラウザのメニューから「アプリをインストール」または「ホーム画面に追加」を選んでください。');
  }
  function hide(){if(bar){bar.remove();bar=null}}
  function show(){
    if(bar||dismissed())return;
    bar=el('div','',document.body);bar.className='ins-bar';
    el('button','アプリをインストール',bar).onclick=install;
    var x=el('button','✕',bar);x.setAttribute('aria-label','閉じる');
    x.onclick=function(){try{localStorage.setItem(KEY,'1')}catch(e){}hide()};
  }
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();prompt_=e;show()});
  addEventListener('appinstalled',function(){hide();var s=document.querySelector('.ins-set');if(s)s.remove()});
  if(ios)show();
  var card=document.querySelector('.sxm-card');
  if(card){var b=el('button','アプリをインストール',card);b.type='button';b.className='ins-set';b.onclick=install}
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});
})();
