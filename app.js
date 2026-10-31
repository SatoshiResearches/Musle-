const W=DATA.words;
const MAIN=W.filter(w=>!w.tagi), TAGI=W.filter(w=>w.tagi), JK=DATA.idioms||[], TK=DATA.tk||[];
const POSN={"名":"名詞","形":"形容詞","動":"動詞","副":"副詞"};
const DER=(()=>{const out=[];W.concat(TK).forEach(b=>{if(!b.der)return;const parts=b.der.split(/\s*\/\s*/).map(x=>{const m=/^([A-Za-z][A-Za-z'\-]*)\s*(名|形|動|副)\s*(.*)$/.exec(x.trim());if(!m)return null;let rest=m[3].trim(),note="";rest=rest.replace(/[(（]([^)）]*)[)）]/g,(a,g)=>{note=g;return""}).trim();return {f:m[1],p:m[2],m:rest,note}}).filter(x=>x&&x.f.toLowerCase()!==b.w.toLowerCase());
  parts.forEach(x=>{const same=parts.filter(y=>y.p===x.p).map(y=>y.f.toLowerCase());out.push({id:"d:"+b.id+":"+x.f,w:x.f,pos:POSN[x.p],mean:x.m,note:x.note,ipa:"",ex:"",ja:"",dv:true,base:b,acc:x.m?[x.f.toLowerCase()]:same,st:b.st,grp:b.grp,wr:b.wr,tk:false,tagi:b.tagi})})});return out})();
MAIN.forEach((w,i)=>w.no=i+1); TAGI.forEach((w,i)=>w.no=MAIN.length+i+1);
const GYMEN={1:"FOUNDATION",2:"STRENGTH",3:"POWER"};{const c={};MAIN.forEach(w=>{c[w.st]=(c[w.st]||0)+1;w.set=Math.floor((c[w.st]-1)/20)+1});const st={};MAIN.forEach(w=>{const k=w.st+"-"+w.set;if(!st[k])st[k]=[w.no,w.no];st[k][1]=w.no});MAIN.forEach(w=>{const r=st[w.st+"-"+w.set];w.setr=String(r[0]).padStart(4,"0")+"–"+String(r[1]).padStart(4,"0")})}
const TOPN=Object.fromEntries(DATA.topics.map(([k,j])=>[k,j]));let topic=DATA.topics[0][0];
const TABS=[{id:"list",label:"単語 STAGE 1〜3",n:MAIN.length},{id:"tk",label:"東京阪プラス",n:TK.length},{id:"tagi",label:"多義語",n:TAGI.length},{id:"topic",label:"分野別",n:MAIN.length},{id:"index",label:"索引 A–Z"},{id:"practice",label:"練習"},{id:"jukugo",label:"熟語"},{id:"eisaku",label:"英作文"},{id:"wayaku",label:"和文英訳"}];
const GL=Object.fromEntries(DATA.groups.map(([g,k,l])=>[g,{k,l}]));const STN={1:"最優先",2:"頻出",3:"差がつく語"};
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let prog=store.get("nw41-prog",{});
const lvl=id=>prog[id]||0, mastered=id=>lvl(id)>=3;
function setLvl(id,d){prog[id]=Math.max(0,Math.min(3,lvl(id)+d));store.set("nw41-prog",prog)}
const SET=Object.assign({vol:100,from:"",to:"",fsans:"",flat:"",voice:""},store.get("nw41-set",{}));
const saveSet=()=>store.set("nw41-set",SET);
const FJ={"":["デフォルト",""],
"noto-sans":["Noto Sans JP（ゴシック）",'"Noto Sans JP"'],
"noto-serif":["Noto Serif JP（明朝）",'"Noto Serif JP"'],
"zen-maru":["Zen Maru Gothic（丸ゴシック）",'"Zen Maru Gothic"'],
"mplus-r":["M PLUS Rounded 1c（丸ゴシック）",'"M PLUS Rounded 1c"'],
"kosugi-maru":["Kosugi Maru（丸ゴシック）",'"Kosugi Maru"'],
"biz-ud":["BIZ UDPゴシック（見やすい）",'"BIZ UDPGothic"'],
"shippori":["Shippori Mincho（明朝）",'"Shippori Mincho"'],
"klee":["Klee One（教科書体風）",'"Klee One"'],
"zen-kaku":["Zen Kaku Gothic New（ゴシック）",'"Zen Kaku Gothic New"'],
"sys-gothic":["システム標準ゴシック",'"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic","Meiryo"'],
"sys-mincho":["システム標準明朝",'"Hiragino Mincho ProN","Yu Mincho","MS PMincho"']};
const FL={"":["デフォルト",""],
"lora":["Lora（セリフ）",'"Lora"'],
"noto":["Noto Sans（サンセリフ）",'"Noto Sans"'],
"inter":["Inter（サンセリフ）",'"Inter"'],
"space":["Space Grotesk",'"Space Grotesk"'],
"merri":["Merriweather（セリフ）",'"Merriweather"'],
"slab":["Roboto Slab（スラブ）",'"Roboto Slab"'],
"mono":["Roboto Mono（等幅）",'"Roboto Mono"'],
"georgia":["Georgia（システム）",'"Georgia","Times New Roman"']};
const GFURL={"Noto Sans JP":"Noto+Sans+JP:wght@400;500;700","Noto Serif JP":"Noto+Serif+JP:wght@400;500;700","Zen Maru Gothic":"Zen+Maru+Gothic:wght@400;500;700","M PLUS Rounded 1c":"M+PLUS+Rounded+1c:wght@400;500;700","Kosugi Maru":"Kosugi+Maru","BIZ UDPGothic":"BIZ+UDPGothic:wght@400;700","Shippori Mincho":"Shippori+Mincho:wght@400;500;700","Klee One":"Klee+One:wght@400;600","Zen Kaku Gothic New":"Zen+Kaku+Gothic+New:wght@400;500;700","Lora":"Lora:wght@400;600;700","Noto Sans":"Noto+Sans:wght@400;500;700","Inter":"Inter:wght@400;500;700","Space Grotesk":"Space+Grotesk:wght@400;500;700","Merriweather":"Merriweather:wght@400;700","Roboto Slab":"Roboto+Slab:wght@400;700","Roboto Mono":"Roboto+Mono:wght@400;700"};
function loadGF(stack){try{(stack.match(/"([^"]+)"/g)||[]).forEach(q=>{const n=q.slice(1,-1),k=GFURL[n];if(!k||document.getElementById("gf-"+k))return;const l=document.createElement("link");l.id="gf-"+k;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+k+"&display=swap";document.head.appendChild(l)})}catch(e){}}
function applyFonts(){const r=document.documentElement.style,j=FJ[SET.fsans],l=FL[SET.flat];
  if(j&&j[1]){loadGF(j[1]);r.setProperty("--f-sans",j[1]+',"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif')}else r.removeProperty("--f-sans");
  if(l&&l[1]){loadGF(l[1]);r.setProperty("--f-lat",l[1]+',"Georgia",serif')}else r.removeProperty("--f-lat")}
applyFonts();
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
let VOX=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices().filter(v=>/^en[-_]US/i.test(v.lang));if(!vs.length){VOX=null;return}
  if(SET.voice){const f=vs.find(v=>v.voiceURI===SET.voice);if(f){VOX=f;return}}
  const sc=v=>(v.localService?100:0)+(/Samantha|Alex|Aria|Jenny|Zira|David|Allison|Ava/i.test(v.name)?10:0)-(/Google|Online|Natural/i.test(v.name)&&!v.localService?50:0);
  VOX=vs.slice().sort((a,b)=>sc(b)-sc(a))[0]}catch(e){}}
try{pickVoice();speechSynthesis.addEventListener("voiceschanged",()=>{pickVoice();window.dispatchEvent(new Event("voxready"))});
  const warm=()=>{try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;if(VOX)u.voice=VOX;speechSynthesis.speak(u)}catch(e){}};
  addEventListener("pointerdown",warm,{once:true,capture:true})}catch(e){}
function speak(t){try{const u=new SpeechSynthesisUtterance(t.split(" / ")[0].replace(/\b[AB]\b/g,"").trim());u.lang="en-US";u.rate=.9;u.volume=Math.max(0,Math.min(1,(SET.vol==null?100:SET.vol)/100));if(VOX)u.voice=VOX;if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function stemRx(word){const f=word.split(/[ \/]/)[0].toLowerCase();const a=new Set([f,f+"s",f+"es",f+"d",f+"ed",f+"ing",f+"er",f+"ers",f+"ly",f+f.slice(-1)+"ed",f+f.slice(-1)+"ing"]);if(f.endsWith("y"))["ies","ied","ier"].forEach(x=>a.add(f.slice(0,-1)+x));if(f.endsWith("e"))a.add(f.slice(0,-1)+"ing");const alt=[...a].sort((x,y)=>y.length-x.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|");return new RegExp("\\b("+alt+")\\b","i")}
function exHtml(w){if(w.jk||w.tk)return esc(w.exm).replace(/\[\[(.+?)\]\]/g,"<u>$1</u>");const s=esc(w.ex),m=stemRx(w.w).exec(s);return m?s.slice(0,m.index)+"<u>"+m[1]+"</u>"+s.slice(m.index+m[1].length):s}
function meter(w){const U=[["東","東大"],["京","京大"],["阪","阪大"],["早","早稲田"],["慶","慶應"]];const st=w.stab>=.8?"◎":w.stab>=.5?"○":"△";return U.map(([k,u])=>`<span class="ub"><b>${k}</b><span class="ubar"><i style="width:${Math.min(1,w.share[u]/.6)*100}%"></i></span></span>`).join("")+`<span class="stab" title="帯の確かさ">${st}</span>`}
function cy(a){const y=a.map(Number).sort((p,q)=>p-q),o=[];for(let i=0;i<y.length;){let j=i;while(j+1<y.length&&y[j+1]===y[j]+1)j++;o.push(j-i>=2?`${y[i]}–${y[j]}`:y.slice(i,j+1).join(" "));i=j+1}return o.join(" ")}
function yrs(w){let o="";if(w.T.length)o+=`<span class="t"><b>東</b>${cy(w.T)}</span>`;if(w.K.length)o+=`<span class="k"><b>京</b>${cy(w.K)}</span>`;if(w.O.length)o+=`<span class="o"><b>阪</b>${cy(w.O)}</span>`;if(w.Wa)o+=`<span class="w"><b>早</b>${w.Wa}/${DATA.nx["早稲田"]}</span>`;if(w.Ke)o+=`<span class="w"><b>慶</b>${w.Ke}/${DATA.nx["慶應"]}</span>`;return o?`<div class="yrs">${o}</div>`:""}
function lvDots(id){let h='<div class="lv" title="習得レベル">';for(let i=0;i<3;i++)h+=`<i class="${i<lvl(id)?"on":""}"></i>`;return h+"</div>"}
function nbe(t){return String(t||"").replace(/[A-Za-z~×'\[\]\.\-]+(?: [A-Za-z~×'\[\]\.\-]+)+/g,m=>m.length<=26?m.replace(/ /g,"\u00a0"):m)}
function mf(t){return String(t).split(/(?<=[、/,])|(?=[(〔])/).filter(Boolean).map(u=>{let wd=0;for(const c of u)wd+=c.charCodeAt(0)<0x2000?.55:1;return wd<=13?`<span class="nb">${esc(u)}</span>`:esc(u)}).join("<wbr>")}
function wrm(w){return w.wr==="W"?'<span class="wr w" title="書けるようにしたい語">書</span>':w.wr==="R"?'<span class="wr r" title="意味がわかればよい語">読</span>':""}
function altHtml(w){return (w.alt?`<div class="alt"><b>書くなら</b>${esc(w.alt)}</div>`:"")+(w.sj?`<div class="sjn"><b>英作注意</b>${esc(w.sj)}</div>`:"")}
const CNTL={C:"可算",U:"不可算",CU:"可・不可"};function posHtml(p,c){return p.split("・").map(x=>`<span class="pos">${esc(x)}</span>`+(x==="名"&&c?`<span class="cnt c${c}">${CNTL[c]}</span>`:"")).join("")}
function entry(w){
  const d=w.base?`<div class="base">${posHtml(w.pos,w.cnt)}基本 ${esc(w.base)}</div><div class="mean">${mf(w.mean)}</div>`:`<div>${posHtml(w.pos,w.cnt)}<span class="mean">${mf(w.mean)}</span></div>`;
  return `<div class="entry" data-id="${esc(w.id)}"><div><div class="idx">${String(w.no).padStart(4,"0")}</div>${lvDots(w.id)}</div>
  <div><div class="hw">${esc(w.w)}${wrm(w)}<button class="spk" aria-label="${esc(w.w)} を発音">${SPK}</button></div><div class="ipa">${esc(w.ipa)}<b class="cn2">${(w.r10k||0).toFixed(1)}回</b></div>${true?`<div class="freq">${meter(w)}</div>`:""}${yrs(w)}${w.midtag?`<span class="tg mid">${esc(DATA.midlabel)}でも頻出</span>`:""}${w.theme?`<span class="tg">${esc(w.theme)}</span>`:""}</div>
  <div class="def">${d}${altHtml(w)}${w.core?`<div class="core"><b>CORE</b>${esc(w.core)}</div>`:""}${w.syn?`<div class="syn">≒ <em>${esc(w.syn)}</em></div>`:""}${w.nu?`<div class="go"><b>違い</b>${esc(nbe(w.nu)).replace(/〔(.*?)〕/g,'<i class="nc">($1)</i>')}</div>`:""}${w.memo?`<div class="memo">${esc(w.memo)}</div>`:""}${w.col?`<div class="go"><b>連語</b>${esc(nbe(w.col))}</div>`:""}${w.go?`<div class="go"><b>語法</b>${esc(nbe(w.go))}</div>`:""}${w.der?`<div class="go"><b>派生</b>${esc(nbe(w.der))}</div>`:""}</div>
  <div class="ex"><div class="en">${exHtml(w)}</div><div class="jp">${esc(w.ja)}</div></div></div>`;
}

function tkentry(w){
  return `<div class="entry" data-id="${esc(w.id)}"><div><div class="idx">P${String(w.no).padStart(3,"0")}</div>${lvDots(w.id)}</div>
  <div><div class="hw">${esc(w.w)}${wrm(w)}<button class="spk" aria-label="${esc(w.w)} を発音">${SPK}</button></div><div class="ipa">${esc(w.ipa)}</div>${yrs(w)}</div>
  <div class="def"><div>${posHtml(w.pos,w.cnt)}<span class="mean">${mf(w.mean)}</span></div>${altHtml(w)}</div>
  <div class="ex"><div class="en">${exHtml(w)}</div><div class="jp">${esc(w.ja)}</div></div></div>`;
}
function tentry(w){
  const li=(w.senses||[]).map((s,i)=>`<li class="${s.star?"st":""}"><span class="sn">${i+1}</span><div><div class="m">${posHtml(s.pos,s.cnt)}${mf(s.m)}</div><div class="en">${esc(s.ex).replace(/\[\[(.+?)\]\]/g,"<u>$1</u>")}</div><div class="jp">${esc(s.ja)}</div></div></li>`).join("");
  return `<div class="entry tg2" data-id="${esc(w.id)}"><div><div class="idx">${String(w.no).padStart(4,"0")}</div>${lvDots(w.id)}</div>
  <div><div class="hw">${esc(w.w)}<button class="spk" aria-label="${esc(w.w)} を発音">${SPK}</button></div><div class="ipa">${esc(w.ipa)}</div><div class="bs"><b>基本</b>${esc(w.base)}</div>${w.core?`<div class="core"><b>CORE</b>${esc(w.core)}</div>`:""}${w.der?`<div class="go"><b>派生</b>${esc(nbe(w.der))}</div>`:""}<div class="fq">${(w.r10k||0).toFixed(1)}回・${w.nuu}大学</div></div>
  <ol class="sns">${li}</ol></div>`;
}

/* tabs */
let cur="list";
const TIC={"list": "<path d=\"M4 6h16M4 12h16M4 18h10\"/>", "tk": "<path d=\"M3 21h18M5 21V10l7-5 7 5v11M10 21v-6h4v6\"/>", "tagi": "<circle cx=\"7\" cy=\"7\" r=\"3\"/><circle cx=\"17\" cy=\"7\" r=\"3\"/><circle cx=\"12\" cy=\"17\" r=\"3\"/>", "practice": "<path d=\"M6 9v6M18 9v6M3 11v2M21 11v2M6 12h12\"/>", "more": "<circle cx=\"5\" cy=\"12\" r=\"1.6\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\"/><circle cx=\"19\" cy=\"12\" r=\"1.6\"/>"};const SHORT={list:"単語",tk:"東京阪",tagi:"多義語",practice:"練習"};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${TIC[k]||""}</svg>`;
TABS.forEach(t=>{const b=document.createElement("button");b.className="tab"+(SHORT[t.id]?"":" sec");b.role="tab";b.id="tab-"+t.id;b.innerHTML=icon(t.id)+`<span class="tl">${esc(t.label)}</span><span class="ts">${esc(SHORT[t.id]||t.label)}</span>`+(t.n?`<span class="n">${t.n}</span>`:"");b.onclick=()=>show(t.id);$("#tabrow").appendChild(b)});
{const m=document.createElement("button");m.className="tab more";m.id="tab-more";m.innerHTML=icon("more")+'<span class="ts">資料</span>';$("#tabrow").appendChild(m);
 const menu=document.createElement("div");menu.className="moremenu";menu.hidden=true;menu.innerHTML=TABS.filter(t=>!SHORT[t.id]).map(t=>`<button data-t="${t.id}">${esc(t.label)}</button>`).join("");document.body.appendChild(menu);
 m.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden};menu.querySelectorAll("button").forEach(b=>b.onclick=()=>{menu.hidden=true;show(b.dataset.t)});document.addEventListener("click",()=>menu.hidden=true)}
function show(id){
  if(!TABS.some(t=>t.id===id))id="list"; cur=id;
  document.querySelectorAll(".tab").forEach(b=>b.setAttribute("aria-selected",b.id==="tab-"+id||(b.id==="tab-more"&&!["list","tk","tagi","practice"].includes(id))));
  const LV=["list","tagi","topic","tk"].includes(id);
  $("#p-list").hidden=!LV; $("#p-practice").hidden=id!=="practice"; $("#p-page").hidden=!["jukugo","eisaku","wayaku","index"].includes(id);
  if(LV){rank="all";$("#q").value="";buildRanks();renderList()}
  if(id==="index")renderIndex();
  if(id==="practice"){renderMastery();if(!session)idle()}
  if(["jukugo","eisaku","wayaku"].includes(id)){$("#doc").innerHTML=DATA.pages[id];if(id==="jukugo")addFilter()}
  try{history.replaceState(null,"","#"+id)}catch(e){}
  store.set("nw41-tab",id);
}

/* index */
function renderIndex(){const it=W.map(w=>[w.w,w.no,!!w.tagi]).sort((a,b)=>a[0].toLowerCase().localeCompare(b[0].toLowerCase())||a[1]-b[1]);let h='<h3 class="sec">索引(アルファベット順)</h3><p>語をタップすると、その語の項目を表示します。数字は見出し語の番号(斜体は多義語)。</p><div class="ixw">',L="";
  for(const [w,n,t] of it){const c=w[0].toUpperCase();if(c!==L){h+=`<h5>${c}</h5>`;L=c}h+=`<button class="ixi${t?" t":""}" data-w="${esc(w)}" data-t="${t?1:0}"><span>${esc(w)}</span><b>${String(n).padStart(4,"0")}</b></button>`}
  $("#doc").innerHTML=h+"</div>";$("#doc").querySelectorAll(".ixi").forEach(b=>b.onclick=()=>{show(b.dataset.t==="1"?"tagi":"list");$("#q").value=b.dataset.w;renderList();const r=[...document.querySelectorAll("#rows .entry")].find(x=>x.querySelector(".hw").firstChild.textContent===b.dataset.w);if(r)r.scrollIntoView({block:"center"})})}

/* hero chart & word wall */
$("#bw").textContent=W.length;$("#bi").textContent=JK.length+" IDIOMS";$("#btk").textContent=TK.length;
(function(){const r=MAIN.map(w=>w.r10k||0),mx=Math.sqrt(Math.max(...r)),n=r.length,bw=400/n;let h="";
r.forEach((v,i)=>{const hh=92*Math.sqrt(v)/mx;h+=`<rect x="${(i*bw).toFixed(2)}" y="${(94-hh).toFixed(2)}" width="${(bw*.7).toFixed(2)}" height="${hh.toFixed(2)}"/>`});
const c1=MAIN.filter(w=>w.st===1).length,c2=c1+MAIN.filter(w=>w.st===2).length;
let tk=[c1,c2].map(x=>`<line x1="${x*bw}" y1="0" x2="${x*bw}" y2="98" stroke="currentColor" stroke-width=".5" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/>`).join("");
$("#zstl").innerHTML=[[c1,"STAGE 1"],[c2-c1,"STAGE 2"],[n-c2,"STAGE 3"]].map(([g,t])=>`<span style="flex:${g}">${t}</span>`).join("");
$("#zipf").innerHTML=`<g fill="currentColor">${h}</g>${tk}<line x1="0" y1="94.3" x2="400" y2="94.3" stroke="currentColor" stroke-width=".6" vector-effect="non-scaling-stroke"/>`})();
function renderWall(){const el=$("#wallw");if(cur!=="list"||!["1","2","3"].includes(rank)){el.hidden=true;return}
  el.hidden=false;const ws=MAIN.filter(w=>String(w.st)===rank),rs=ws.map(w=>w.r10k||0),a=Math.min(...rs),b=Math.max(...rs);
  $("#ww").innerHTML=ws.map(w=>`<button data-w="${esc(w.w)}" style="font-size:${(12+11*Math.sqrt(((w.r10k||0)-a)/(b-a||1))).toFixed(1)}px"><i>${w.no}</i>${esc(w.w)}</button>`).join(" ");
  $("#ww").querySelectorAll("button").forEach(x=>x.onclick=()=>{$("#q").value=x.dataset.w;renderList()})}

/* list */
let rank="all";
function buildRanks(){
  if(cur==="topic"){$("#rankseg").hidden=false;$("#rankseg").className="tsel";$("#rankseg").innerHTML=`<select id="tsel" aria-label="分野">${DATA.topics.map(([k,j])=>`<option value="${k}"${k===topic?" selected":""}>${esc(j)}(${MAIN.filter(w=>w.tp===k).length})</option>`).join("")}</select>`;$("#tsel").onchange=e=>{topic=e.target.value;renderList()};return}
  $("#rankseg").className="seg";
  const opts=(cur==="tagi"||cur==="tk")?[]:[["all","すべて"],["1","STAGE 1"],["2","STAGE 2"],["3","STAGE 3"],["w","書く語"],["r","読む語"]];
  $("#rankseg").hidden=!opts.length;
  $("#rankseg").innerHTML=opts.map(([v,l])=>`<button aria-pressed="${v===rank}" data-v="${v}">${l}</button>`).join("");
  $("#rankseg").querySelectorAll("button").forEach(b=>b.onclick=()=>{rank=b.dataset.v;buildRanks();renderList()});
}
function inRange(w){let a=parseInt(SET.from,10),b=parseInt(SET.to,10);if(!isNaN(a)&&!isNaN(b)&&a>b){const t=a;a=b;b=t}const n=w.no||0;return(isNaN(a)||n>=a)&&(isNaN(b)||n<=b)}
function listItems(){
  const q=$("#q").value.trim().toLowerCase();
  return (cur==="tagi"?TAGI:cur==="tk"?TK:MAIN).filter(w=>(cur!=="topic"||w.tp===topic)&&(rank==="all"||String(w.st)===rank||(rank==="w"&&w.wr==="W")||(rank==="r"&&w.wr==="R"))&&(!q||(w.w+" "+w.mean+" "+(w.syn||"")+" "+(w.base||"")).toLowerCase().includes(q))&&!($("#notyet").checked&&mastered(w.id))&&inRange(w));
}
function renderList(){
  renderWall();const items=listItems(); $("#count").textContent=items.length+" 語";
  if(!items.length){$("#rows").innerHTML='<div class="empty">条件に合う語がありません。検索語や絞り込みを変えてください。</div>';return}
  let h="",last=null,lastSet=null,shown=items;
  for(const w of shown){
    const g=cur==="tagi"?"多義語":cur==="topic"?"tp":cur==="tk"?"tk":w.grp;
    if(g==="tk"&&last!=="tk"){h+=`<div class="grp"><span class="tag">PART 2</span><h2><span class="gy">ENDURANCE</span>東大・京大・阪大プラス</h2><small>${items.length}語</small></div><p class="xnote">東大・京大・阪大の過去30回分に出ているのに、25単位の平均頻度では STAGE 1〜3 に入らなかった難単語です。番号順は東京阪での出題回数の多い順(前半が2回以上、後半が1回だけの語)。</p>`;last=g}
    if(g==="tp"&&last!=="tp"){h+=`<div class="grp"><h2>${esc(TOPN[topic])}(出現頻度順)</h2><small>${items.length}語</small></div>`;last=g}
    if(g!==last){const n=items.filter(x=>(cur==="tagi"?"多義語":x.grp)===g).length;h+=`<div class="grp">${cur==="tagi"?`<span class="tag">PART 3</span>`:`<span class="tag">PART 1 ― STAGE ${GL[g].k}</span>`}<h2>${cur==="tagi"?"多義語(出題回数順)":`<span class="gy">${GYMEN[GL[g].k]}</span>`+STN[GL[g].k]+" ― "+GL[g].l}</h2><small>${n}語</small></div>`;last=g}
    if(cur==="list"&&!$("#q").value.trim()){const sk=w.st+"-"+w.set;if(sk!==lastSet){h+=`<div class="setbar"><b>SET ${String(w.set).padStart(2,"0")}</b><span>${w.setr}</span><i></i></div>`;lastSet=sk}}
    h+=w.tk?tkentry(w):w.tagi?tentry(w):entry(w);
  }
  if(cur==="topic"&&!$("#q").value.trim()&&(DATA.xtra||{})[topic]){const xs=DATA.xtra[topic];h+=`<div class="grp xgrp"><span class="tag xt">＋ 冊子外</span><h2>冊子外の重要語</h2><small>${xs.length}語</small></div><p class="xnote">この分野で押さえたい一般的な語です。本書の見出し語(入試頻度順)には入らなかったものの、この分野の英文を読むときに知っておきたい語を集めました。</p><div class="xtl">${xs.map(([w,p,m])=>`<div><span class="xw">${esc(w)}</span><span>${p.split("・").map(x=>`<span class="pos xp">${esc(x)}</span>`).join("")}${esc(m)}</span></div>`).join("")}</div>`}
  $("#rows").innerHTML=h;
}
$("#rows").addEventListener("click",e=>{
  const row=e.target.closest(".entry");if(!row)return;const w=W.concat(TK).find(x=>x.id===row.dataset.id);
  if(e.target.closest(".spk")){speak(w.w);return}
  if(document.body.classList.contains("compact")&&!row.classList.contains("tg2")&&!(document.body.classList.contains("hidemean")&&e.target.closest(".def")&&!row.classList.contains("open"))){row.classList.toggle("open");return}
  if(false);
  else if(e.target.closest(".jp"))e.target.closest(".jp").classList.toggle("show");
  else if(e.target.closest(".def"))e.target.closest(".def").classList.toggle("show");
});
$("#q").addEventListener("input",()=>{renderList()});
$("#notyet").addEventListener("change",()=>{renderList()});
$("#hidejp").addEventListener("change",e=>document.body.classList.toggle("hidejp",e.target.checked));
$("#hidemean").addEventListener("change",e=>document.body.classList.toggle("hidemean",e.target.checked));
$("#detail").checked=store.get("nw41-detail",false);document.body.classList.toggle("compact",!$("#detail").checked);
$("#detail").addEventListener("change",e=>{store.set("nw41-detail",e.target.checked);document.body.classList.toggle("compact",!e.target.checked)});
const toMain=()=>{const m=document.querySelector("main");window.scrollTo({top:m.getBoundingClientRect().top+scrollY-(innerWidth>820?50:8),behavior:"smooth"})};
$("#go-prac").onclick=()=>{show("practice");toMain()};
$("#go-list").onclick=()=>{show("list");toMain()};

/* practice */
const MODES=[{id:"card",t:"暗記カード",d:"めくって自己判定"},{id:"mc",t:"4択 英→日",d:"意味を選ぶ"},{id:"mcr",t:"4択 日→英",d:"単語を選ぶ"},{id:"spell",t:"スペル",d:"意味から書く"},{id:"cloze",t:"例文穴埋め",d:"例文に入る語を書く"},{id:"der",t:"派生語",d:"元の語から形を変えて書く"}];
let mode=store.get("nw41-mode","mc");
function buildModes(){$("#modes").innerHTML=MODES.map(m=>`<button class="mode" aria-pressed="${m.id===mode}" data-v="${m.id}"><b>${m.t}</b><span>${m.d}</span></button>`).join("");$("#modes").querySelectorAll(".mode").forEach(b=>b.onclick=()=>{mode=b.dataset.v;store.set("nw41-mode",mode);buildModes()})}
buildModes();
const RANGES=[["1","STAGE 1(1〜260位)"],["2","STAGE 2"],["12","STAGE 1+2"],["3","STAGE 3"],["wr","書けるようにしたい語(STAGE 1〜3)"],["tk","東大・京大・阪大プラス"],["tagi","多義語"],["jk","熟語・構文(すべて)"],["jkV","熟語:動詞の熟語"],["jkA","熟語:be＋形容詞＋前置詞"],["jkP","熟語:前置詞句・つなぎ"],["jkNC","熟語:名詞の表現・構文"],["weak","苦手な語(これまでに間違えた語)"],["lastmiss","前回の練習で間違えた語"],["all","すべて"]];
$("#range").innerHTML=RANGES.map(([v,l])=>`<option value="${v}">${l}</option>`).join("");
$("#range").value=store.get("nw41-range","1");if(!$("#range").value)$("#range").value="1";
let missed=store.get("nw41-missed",[]);
$("#ord").value=store.get("nw41-ord","rand");
function pool(r){if(mode==="der"){if(r==="weak")return DER.filter(w=>missed.includes(w.id));if(r==="lastmiss")return lastMiss().filter(w=>w.dv);if(r==="jk"||r.startsWith("jk"))return[];const ids=new Set(pool0(r).map(w=>w.id));return DER.filter(d=>ids.has(d.base.id))}
  if(r==="lastmiss")return lastMiss().filter(w=>!w.dv);return pool0(r)}
function pool0(r){
  if(r==="tagi")return TAGI; if(r==="all")return W; if(r==="tk")return TK; if(r==="wr")return MAIN.filter(w=>w.wr==="W"); if(r==="weak")return W.concat(JK,TK).filter(w=>missed.includes(w.id));
  if(r==="jk")return JK; if(r.startsWith("jk"))return JK.filter(w=>r.slice(2).includes(w.sec));
  if(r==="12")return MAIN.filter(w=>w.st<=2); if(r[0]==="s")return MAIN.filter(w=>w.grp===r); return MAIN.filter(w=>String(w.st)===r);
}
function renderReview(){const el=$("#review");if(!el)return;const L=store.get("nw41-lastmiss",null),lm=lastMiss();const wk=missed.length;
  const lmt=L?(lm.length?`前回のミス ${lm.length}語`:"前回はミスなし！"):"前回の記録なし";
  el.innerHTML=`<span class="lbl">復習</span><div class="rvb"><button class="btn" id="rv-last" ${lm.length?"":"disabled"}><b>${lmt}</b><span>もう一回練習</span></button><button class="btn" id="rv-weak" ${wk?"":"disabled"}><b>苦手な語 ${wk}語</b><span>これまで間違えた語</span></button></div>`;
  const a=$("#rv-last");a.onclick=()=>{const qs=lastMiss();if(!qs.length)return;const m=L.mode;if(MODES.some(x=>x.id===m)&&!(m==="cloze"&&qs.some(w=>w.dv))){mode=qs.every(w=>w.dv)?"der":(m==="der"?"mc":m);store.set("nw41-mode",mode);buildModes()}session=newSess(shuffle(qs),true);document.body.classList.add("inquiz");ask();$("#stage").scrollIntoView({block:"start"})};
  $("#rv-weak").onclick=()=>{const it=missed.map(i=>AMAP().get(i)).filter(Boolean),hasD=it.some(w=>w.dv),hasW=it.some(w=>!w.dv);if(mode==="der"&&!hasD||mode!=="der"&&!hasW){mode=mode==="der"?"mc":"der";store.set("nw41-mode",mode);buildModes()}$("#range").value="weak";$("#skipdone").checked=false;$("#start").click()};}
function renderMastery(){renderReview();
  const rows=[1,2,3].map(k=>["S"+k,MAIN.filter(w=>w.st===k)]).concat([["東京阪",TK],["多義",TAGI],["熟語",JK],["派生",DER]]);
  $("#mastery").innerHTML=rows.map(([k,a])=>{const m=a.filter(w=>mastered(w.id)).length;return `<div class="mrow"><b>${k}</b><div class="bar"><i style="width:${a.length?m/a.length*100:0}%"></i></div><span>${m}/${a.length}</span></div>`}).join("");
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let session=null;
const ALLW=()=>W.concat(TK,JK,DER);let _AM=null;const AMAP=()=>_AM||(_AM=new Map(ALLW().map(w=>[w.id,w])));
function lastMiss(){const L=store.get("nw41-lastmiss",null);return L&&L.ids?L.ids.map(i=>AMAP().get(i)).filter(Boolean):[]}
function lastSet(){const L=store.get("nw41-last",null);if(!L||!L.ids)return null;const m=new Map(ALLW().map(w=>[w.id,w]));const qs=L.ids.map(i=>m.get(i)).filter(Boolean);return qs.length?{...L,qs}:null}
function replayLast(){const L=lastSet();if(!L)return;if(MODES.some(x=>x.id===L.mode)){mode=L.mode;store.set("nw41-mode",mode);buildModes()}session=newSess(shuffle(L.qs),L.retry);document.body.classList.add("inquiz");ask();$("#stage").scrollIntoView({block:"start"})}
function idle(){$("#stage").innerHTML=`<div class="qcard"><div class="qk">PRACTICE</div><p class="qmean" style="font-family:var(--f-serif)">モードと範囲を選んで「はじめる」</p><p style="color:var(--sub);font-size:14px;max-width:46ch;margin:8px auto 0">おすすめは、STAGE 1 を4択で1周してから、間違えた語を「苦手な語」で暗記カード→スペルの順に回す方法です。範囲で「熟語・構文」を選ぶと、熟語の4択・例文穴埋め・暗記カードもできます。</p>${(()=>{const L=lastSet();if(!L)return"";const mt=(MODES.find(x=>x.id===L.mode)||{}).t||"";return `<div class="lastbox"><div class="lk">前回の練習</div><div class="lv2">${esc(mt)}・${L.qs.length}問${L.retry?"(間違えた語)":""}</div><button class="btn primary" onclick="replayLast()">前回の練習をもう一回</button></div>`})()}</div>`}
$("#start").onclick=()=>{
  store.set("nw41-range",$("#range").value);
  let p=pool($("#range").value); if($("#skipdone").checked)p=p.filter(w=>!mastered(w.id));
  if(mode==="cloze")p=p.filter(w=>w.jk||w.tk||stemRx(w.w).test(w.ex));
  store.set("nw41-ord",$("#ord").value);const n=+$("#num").value; let qs=$("#ord").value==="seq"?p.slice().sort((a,b)=>(a.no||0)-(b.no||0)):shuffle(p); if(n)qs=qs.slice(0,n);
  if(!qs.length){$("#stage").innerHTML=`<div class="qcard"><p class="qmean">出題できる語がありません</p><p style="color:var(--sub)">この範囲はすべて習得済みです。「習得済みの語は出さない」を外すと、もう一度練習できます。</p></div>`;return}
  session=newSess(qs);document.body.classList.add("inquiz");ask();$("#stage").scrollIntoView({block:"start"});
};
function head(){const s=session;return `<div class="progress"><button class="quit" onclick="quitQuiz()">✕ やめる</button><span>${s.i+1} / ${s.qs.length}</span><span>正解 ${s.ok}</span></div><div class="pbar"><i style="width:${s.i/s.qs.length*100}%"></i></div>`}
function qm(w){let s=String(w.mean||"");s=s.replace(/[(（〔\[][^)）〕\]]*[A-Za-z][^)）〕\]]*[)）〕\]]/g,"").replace(/[A-Za-z][A-Za-z'~〜\- ]*[A-Za-z]/g,"").replace(/[ \u3000]+/g," ").replace(/^[\/、,\s]+|[\/、,\s]+$/g,"").replace(/[\/、]\s*[\/、]/g,"/").trim();return s||String(w.mean||"")}
function distractors(w,key){const SRC=w.jk?JK:w.tk?TK:W;const same=SRC.filter(x=>x.id!==w.id&&x[key]!==w[key]&&(key!=="mean"||qm(x)!==qm(w)));const pref=w.jk?same.filter(x=>x.sec===w.sec):same.filter(x=>x.pos.split("・")[0]===w.pos.split("・")[0]);return shuffle(pref.length>=3?pref:same).slice(0,3)}
function ask(){
  const s=session,w=s.qs[s.i];if(!w)return finish();
  if(mode==="card"){
    $("#stage").innerHTML=head()+`<div class="flip" id="flip" tabindex="0" role="button" aria-label="カードをめくる"><div class="flip-in"><div class="face"><div class="qk">${esc(w.pos)}</div><div class="qword">${esc(w.w)}</div><div class="ipa">${esc(w.ipa)}</div></div><div class="face back"><div class="qword" style="font-size:28px">${esc(w.w)}</div><div class="qmean">${esc(w.mean)}</div>${w.syn?`<div class="syn">≒ <em>${esc(w.syn)}</em></div>`:""}${w.nu?`<div class="go"><b>違い</b>${esc(nbe(w.nu)).replace(/〔(.*?)〕/g,'<i class="nc">($1)</i>')}</div>`:""}<div class="en">${exHtml(w)}</div><div class="jp">${esc(w.ja)}</div>${w.col?`<div class="go"><b>連語</b>${esc(nbe(w.col))}</div>`:""}${w.go?`<div class="go"><b>語法</b>${esc(nbe(w.go))}</div>`:""}${w.der?`<div class="go"><b>派生</b>${esc(nbe(w.der))}</div>`:""}</div></div></div>
    <div class="actions"><button class="btn" id="sp">発音</button><button class="btn ng" id="no">まだ</button><button class="btn ok" id="yes">覚えた</button></div><div class="kbd">スペース: めくる ← まだ → 覚えた</div>`;
    $("#flip").onclick=()=>$("#flip").classList.toggle("on");$("#sp").onclick=()=>speak(w.w);
    $("#yes").onclick=()=>grade(true,true);$("#no").onclick=()=>grade(false,true);return;
  }
  if(mode==="mc"||mode==="mcr"){
    const opts=shuffle([w,...distractors(w,mode==="mc"?"mean":"w")]);
    const q=mode==="mc"?`<div class="qk">意味を選んでください</div><div class="qword">${esc(w.w)}</div><div class="ipa">${esc(w.ipa)}</div>`:`<div class="qk">英語を選んでください</div><div class="qmean">${esc(qm(w))}</div><div class="ipa">${esc(w.pos)}</div>`;
    $("#stage").innerHTML=head()+`<div class="qcard">${q}<div class="opts">${opts.map((o,i)=>`<button class="opt ${mode==="mcr"?"lat":""}" data-id="${esc(o.id)}"><span class="k">${i+1}</span>${(mode==="mc"?esc(qm(o)):esc(o.w))}</button>`).join("")}</div><div id="fb"></div></div><div class="kbd">1〜4キーでも選べます</div>`;
    document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      const good=b.dataset.id===w.id;document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.dataset.id===w.id)x.classList.add("right")});if(!good)b.classList.add("wrong");
      feedback(good,w);
    });return;
  }
  if((w.jk&&(mode==="cloze"||mode==="spell"))||(w.tk&&mode==="cloze")){const segs=[...w.exm.matchAll(/\[\[(.+?)\]\]/g)].map(m=>m[1]);const target=segs.join(" ");let k=0;const sent=esc(w.exm).replace(/\[\[(.+?)\]\]/g,(m,g)=>`<span class="blank">${esc(g[0])}${"\u2009_".repeat(g.length-1)}</span>`);
    $("#stage").innerHTML=head()+`<div class="qcard"><div class="qk">${w.tk?"空所に入る語を書いてください":`空所に入る語句を順に書いてください(${esc(w.w)})`}</div><div class="qsent">${sent}</div><div class="jp" style="color:var(--sub)">${esc(w.ja)}</div><form class="answer" id="af"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="答え"><button class="btn primary">答える</button></form><div id="fb"></div></div>`;
    $("#ans").focus();$("#af").onsubmit=ev=>{ev.preventDefault();if($("#ans").disabled)return;const a=$("#ans").value.trim().toLowerCase().replace(/\s+/g," ");const good=a===target.toLowerCase();$("#ans").disabled=true;feedback(good,w,target)};return}
  if(mode==="der"||w.dv){const b=w.base;
    $("#stage").innerHTML=head()+`<div class="qcard"><div class="qk">派生語を書いてください</div><div class="dbase"><span class="qword" style="font-size:30px">${esc(b.w)}</span><span class="dm">${esc(qm(b))}</span></div><div class="darrow">↓ <b>${esc(w.pos)}</b>にすると？</div>${w.mean?`<div class="qmean" style="font-size:20px">${esc(w.mean)}</div>`:""}<div class="hint">${esc(w.w[0])}${" _".repeat(w.w.length-1)}(${w.w.length}文字)</div><form class="answer" id="af"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="答え"><button class="btn primary">答える</button></form><div id="fb"></div></div>`;
    $("#ans").focus();$("#af").onsubmit=ev=>{ev.preventDefault();if($("#ans").disabled)return;const a=$("#ans").value.trim().toLowerCase();const good=w.acc.includes(a)||a===w.w.toLowerCase();$("#ans").disabled=true;feedback(good,w,good?"":w.w)};return}
  const isCloze=mode==="cloze";let target=w.w.split(" / ")[0].replace(/\s+[AB](\s|$).*$/,"").trim(),sent="";
  if(isCloze){const m=stemRx(w.w).exec(w.ex);target=m[1];sent=esc(w.ex.slice(0,m.index))+`<span class="blank">${esc(target[0])}${"\u2009_".repeat(target.length-1)}</span>`+esc(w.ex.slice(m.index+target.length))}
  const q=isCloze?`<div class="qk">空所に入る語を書いてください</div><div class="qsent">${sent}</div><div class="jp" style="color:var(--sub)">${esc(w.ja)}</div>`:`<div class="qk">英語で書いてください</div><div class="qmean">${esc(qm(w))}</div><div class="ipa">${esc(w.pos)}</div><div class="hint">${esc(target[0])}${" _".repeat(target.length-1)}(${target.length}文字)</div>`;
  $("#stage").innerHTML=head()+`<div class="qcard">${q}<form class="answer" id="af"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="答え"><button class="btn primary">答える</button></form><div id="fb"></div></div>`;
  $("#ans").focus();
  $("#af").onsubmit=ev=>{ev.preventDefault();if($("#ans").disabled)return;const a=$("#ans").value.trim().toLowerCase().replace(/\s+/g," ");const good=a===target.toLowerCase();$("#ans").disabled=true;feedback(good,w,target)};
}
function feedback(good,w,target){
  if(w.dv){const b=w.base,sib=DER.filter(d=>d.base===b);
    $("#fb").innerHTML=`<div class="feedback ${good?"ok":"ng"}"><div class="v">${good?"正解":"不正解"}${!good&&target?` — 正しくは <span style="font-family:var(--f-lat)">${esc(target)}</span>`:""}</div><div><span class="w">${esc(b.w)}</span> ${esc(qm(b))} → <span class="w">${esc(w.w)}</span> <small>${esc(w.pos)}</small> ${esc(w.mean)}${w.note?`(${esc(w.note)})`:""}</div><div class="dfam">${sib.map(d=>`<span${d===w?' class="me"':""}>${esc(d.w)} <i>${esc(d.pos[0])}</i></span>`).join("")}</div></div><div class="actions"><button class="btn" id="sp">発音</button><button class="btn primary" id="next">次へ</button></div>`;
    $("#sp").onclick=()=>speak(w.w);$("#next").onclick=()=>grade(good,false);$("#next").focus();return}
  $("#fb").innerHTML=`<div class="feedback ${good?"ok":"ng"}"><div class="v">${good?"正解":"不正解"}${!good&&target?` — 正しくは <span style="font-family:var(--f-lat)">${esc(target)}</span>`:""}</div><div><span class="w">${esc(w.w)}</span> <span class="ipa">${esc(w.ipa)}</span> ${esc(w.mean)}</div><div class="en">${exHtml(w)}</div><div class="jp">${esc(w.ja)}</div></div><div class="actions"><button class="btn" id="sp">発音</button><button class="btn primary" id="next">次へ</button></div>`;
  $("#sp").onclick=()=>speak(w.w);$("#next").onclick=()=>grade(good,false);$("#next").focus();
}
function grade(good,isCard){
  const s=session,w=s.qs[s.i];
  setLvl(w.id,good?1:-1);
  if(good){s.ok++;s.run++;s.best=Math.max(s.best,s.run)}else{s.run=0;s.miss.push(w);if(!missed.includes(w.id)){missed.push(w.id);store.set("nw41-missed",missed)}}
  if(good&&missed.includes(w.id)&&mastered(w.id)){missed=missed.filter(x=>x!==w.id);store.set("nw41-missed",missed)}
  s.i++;renderMastery();ask();
}
function quitQuiz(){session=null;document.body.classList.remove("inquiz");idle()}
function newSess(qs,retry){store.set("nw41-last",{ids:qs.map(w=>w.id),mode,retry:!!retry,at:Date.now()});return {qs,i:0,ok:0,miss:[],run:0,best:0,t0:Date.now(),m0:qs.filter(w=>mastered(w.id)).length,retry:!!retry,mode}}
const PRAISE={
 p100:["全問正解！|ようできたやん！|ほんま|たいしたもんやで。","パーフェクトやん！|覚えた語が|「使える語」に|なってきてるで。","満点や！|コツコツやってきたのが|ちゃんと結果に|出てるやん。"],
 p80:["ええ感じに|仕上がってきてるやん！|残りの数語|押さえたら、|この範囲は|もう完成やで。","8割超えとるやん、|ようできた！|間違えた語が|次に伸びるとこ|教えてくれてるで。","ここまで答えられるんは、|毎回ちゃんと|向き合ってきた|証拠やで。"],
 p60:["半分以上|できてるやん！|迷った語こそ、|いま頭に|刻まれ始めてるで。","ええ練習やったな！|「あれ、何やったっけ」って|思い出そうとした時間が|いちばん力になるんやで。","合格ライン|見えてきたで！|もう1周したら、|ぐっと定着するわ。"],
 p40:["最後まで|やり切ったんが|いちばん大事やで！|今日出会った語は、|次はもっと|見覚えあるはずや。","筋肉と一緒で、|重いと感じる負荷ほど|伸びしろあるんやで。","間違えた語は|「今日覚えるべき語」が|わかったってことや。|それが練習の価値やで。"],
 p0:["一個でも覚えられたら|成長やで！|最初はみんな|ここからやねん。","チャレンジした分だけ、|ちゃんと前に|進んでるで！|次は間違えた語だけで|ええよ。","知らん語を知った。|それだけで|今日は大きな一歩や！"]};
const nb=s=>s.split("|").map(x=>`<span class="nb">${x}</span>`).join("");
const MODEL={mc:"意味がすぐ浮かぶ語が増えたら、|長文が|ぐっと速よ読めるで。",mcr:"日本語から英語を選べる語は、|英作文で使える|候補になるで。",spell:"スペルまで書けた語は、|本番の英作文でも|武器になるで。",cloze:"文の中で使えるんは、|単語をほんまに|わかってる証拠やで。",card:"自分で「覚えた」って|判断できるんも、|立派な力やで。"};
function finish(){document.body.classList.remove("inquiz");
  const s=session;session=null;const n=s.qs.length,pct=n?Math.round(s.ok/n*100):0;
  const band=pct===100?"p100":pct>=80?"p80":pct>=60?"p60":pct>=40?"p40":"p0";const msg=nb(PRAISE[band][Math.floor(Math.random()*3)]);
  const sec=Math.round((Date.now()-s.t0)/1000),tm=sec>=60?`${Math.floor(sec/60)}分${sec%60}秒`:`${sec}秒`;
  const gain=Math.max(0,s.qs.filter(w=>mastered(w.id)).length-s.m0);
  store.set("nw41-lastmiss",{ids:s.miss.map(w=>w.id),mode:s.mode});renderReview();
  const today=new Date().toISOString().slice(0,10);const log=store.get("nw41-log",{});log[today]=(log[today]||0)+n;store.set("nw41-log",log);
  let days=0;for(let d=new Date();;d.setDate(d.getDate()-1)){if(log[d.toISOString().slice(0,10)])days++;else break}
  const sub=nb(s.miss.length?`間違えた <b>${s.miss.length}語</b> は、|今日いちばん|伸びる語やで。|もう一回だけ|持ち上げとこか！`:(s.retry?"苦手やった語、|全部取り返したやん！|これは|ほんまもんの成長やで。":"この範囲は|もう軽い負荷やな。|次の範囲|いってみよか！"));
  const R=2*Math.PI*44;
  $("#stage").innerHTML=`<div class="result rs-${band}"><div class="qk">RESULT${s.retry?" · 復習":""}</div>
  <div class="rtop"><svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="rb"/><circle cx="50" cy="50" r="44" class="rf" stroke-dasharray="${R}" stroke-dashoffset="${R}" style="--off:${R*(1-pct/100)}"/></svg><div class="rnum"><b>${pct}<small>%</small></b><span>${s.ok} / ${n} 問</span></div></div>
  <p class="praise">${msg}</p><p class="praise2">${sub}</p><p class="sig">by JAKE</p>
  <div class="rstats"><div><b>${tm}</b><span>かかった時間</span></div><div><b>${s.best}</b><span>最高連続正解</span></div><div><b>${gain?"+"+gain:"0"}</b><span>新たに習得</span></div><div><b>${log[today]}</b><span>今日の問題数</span></div></div>
  <p class="rtip">${days>=2?nb(`<b>${days}日連続</b>で練習中やん。|続けてる自分を|ほめたってや。|`):""}${nb(MODEL[s.mode]||"")}</p>
  ${s.miss.length?`<div class="mh">間違えた語(ここが伸びしろ)</div><div class="miss">${s.miss.map(w=>`<div><b>${esc(w.w)}</b><span>${esc(w.mean)}</span></div>`).join("")}</div>`:""}
  <div class="actions ract">${s.miss.length?`<button class="btn primary" id="retry">間違えた ${s.miss.length} 語をもう一度</button>`:""}<button class="btn" id="same">同じ問題をもう一回</button><button class="btn${s.miss.length?"":" primary"}" id="again">新しい問題でもう1セット</button><button class="btn" id="back">設定にもどる</button></div></div>`;
  const r=$("#retry");if(r)r.onclick=()=>{session=newSess(shuffle(s.miss),true);document.body.classList.add("inquiz");ask()};
  $("#again").onclick=()=>$("#start").click();$("#same").onclick=()=>{session=newSess(shuffle(s.qs),s.retry);document.body.classList.add("inquiz");ask()};$("#back").onclick=()=>{idle();(document.querySelector(".panel")||$("#stage")).scrollIntoView({block:"start"})};
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const f=$("#stage .rf");if(f)f.style.strokeDashoffset=f.style.getPropertyValue("--off")}));
  $("#stage").scrollIntoView({block:"start"});
}
document.addEventListener("keydown",e=>{
  if(cur!=="practice"||!session||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(mode==="card"&&$("#flip")){if(e.key===" "){e.preventDefault();$("#flip").classList.toggle("on")}if(e.key==="ArrowRight")$("#yes").click();if(e.key==="ArrowLeft")$("#no").click()}
  if((mode==="mc"||mode==="mcr")&&/^[1-4]$/.test(e.key)){const b=document.querySelectorAll(".opt")[+e.key-1];if(b&&!b.disabled)b.click()}
  if(e.key==="Enter"&&$("#next")){e.preventDefault();$("#next").click()}
});

function addFilter(){const d=document.createElement("div");d.className="filterline";d.innerHTML='<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="jq" type="search" placeholder="熟語を検索(例: take, 考慮)" aria-label="熟語を検索"></label>';$("#doc").prepend(d);const pb=document.createElement("button");pb.className="btn primary";pb.style.margin="0 0 14px";pb.textContent="熟語・構文を練習する(4択・穴埋め・カード)";pb.onclick=()=>{show("practice");$("#range").value="jk";if(mode==="spell"){mode="mc";buildModes()}};d.after(pb);$("#jq").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();$("#doc").querySelectorAll("tbody tr").forEach(r=>r.hidden=!!q&&!r.textContent.toLowerCase().includes(q))})}

const startTab=(location.hash||"").slice(1)||store.get("nw41-tab","list");
show(startTab);
