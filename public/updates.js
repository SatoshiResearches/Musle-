/* お知らせ表示。文章は updates.json を編集する(先頭が最新) */
(function(){
  var KEY='mt-seen-update';
  var css=document.createElement('style');
  css.textContent='.upd{border:1px solid var(--hair);border-radius:16px;padding:22px;width:min(420px,calc(100vw - 32px));max-height:80vh;overflow:auto;background:var(--paper);color:var(--ink)}.upd::backdrop{background:rgba(0,0,0,.55)}.upd h2{margin:0 0 12px;font-size:18px}.upd h3{margin:16px 0 4px;font-size:14px;color:var(--sub)}.upd ul{margin:0;padding-left:1.3em}.upd button,.upd-open{margin-top:18px;width:100%;padding:11px;border-radius:10px;border:1px solid var(--hair);background:var(--tint);color:var(--ink);font:inherit;cursor:pointer}';
  document.head.appendChild(css);
  function el(tag,text,parent){var e=document.createElement(tag);if(text)e.textContent=text;parent.appendChild(e);return e}
  function show(list){
    var d=el('dialog','',document.body);d.className='upd';
    el('h2',list[0].title||'お知らせ',d);
    list.forEach(function(u,i){
      if(i)el('h3',u.title||u.id,d);
      var ul=el('ul','',d);(u.items||[]).forEach(function(t){el('li',t,ul)});
    });
    el('button','閉じる',d).onclick=function(){d.close()};
    d.addEventListener('close',function(){try{localStorage.setItem(KEY,list[0].id)}catch(e){}d.remove()});
    d.addEventListener('keydown',function(e){e.stopPropagation()});
    d.showModal();
  }
  fetch('/updates.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(list){
    if(!list.length)return;
    var card=document.querySelector('.sxm-card');
    if(card){var b=el('button','お知らせを見る',card);b.type='button';b.className='upd-open';b.onclick=function(){document.getElementById('sx-close').click();show(list)}}
    var seen=null;try{seen=localStorage.getItem(KEY)}catch(e){}
    if(seen!==list[0].id)show([list[0]]);
  }).catch(function(e){console.warn('updates.json を読み込めません',e)});
})();
