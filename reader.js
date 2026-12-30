(()=>{const me=document.currentScript,PDF=me.dataset.pdf,ROOT=me.src.replace(/reader\.js.*$/,'');
const css=document.createElement('style');css.textContent=`#rbar{position:fixed;left:10px;bottom:12px;z-index:45;display:flex;gap:8px}#rbar button,#rd button{font:700 14px/1 sans-serif;border:0;border-radius:99px;padding:12px 15px;background:#FFC531;color:#10213d;cursor:pointer}
#rd{position:fixed;inset:0;z-index:60;background:#16212f;display:none;flex-direction:column}#rd.on{display:flex}#rdt{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;padding:8px;background:#0b1420;color:#fff;font:600 13px sans-serif}#rdt button{padding:10px 13px}#rdt button[aria-pressed=true]{background:#fff}
#rdb{flex:1;overflow:auto;-webkit-overflow-scrolling:touch}#rdb canvas{display:block;margin:10px auto;background:#fff}#rdx{max-width:760px;margin:10px auto;background:#fff;color:#14203a;padding:20px 18px 60px;font-family:Georgia,serif;line-height:1.65}#rdx h3{font-family:sans-serif;line-height:1.25;margin:1em 0 .4em}#rdx p{margin:0 0 .9em}#rds{color:#fff;text-align:center;padding:30px;font:600 15px sans-serif}`;document.head.appendChild(css);
let doc,page=1,mode='page',zoom=0,fs=19,busy=0,waiting=false,ov,body;
const at=()=>{try{return (typeof flip!=='undefined'?flip.getCurrentPageIndex():i)+1}catch(e){return 1}};
const code=()=>{try{return sessionStorage.getItem('akwa-code')}catch(e){return null}};
const msg=t=>{body.innerHTML='<div id="rds">'+t+'</div>'};
async function load(){if(doc)return;msg('Opening the book. This can take a moment the first time.');if(!window.pdfjsLib)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=ROOT+'pdf.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
 pdfjsLib.GlobalWorkerOptions.workerSrc=ROOT+'pdf.worker.min.js';doc=await pdfjsLib.getDocument({url:PDF,password:code()}).promise}
async function show(){const k=++busy;try{await load()}catch(e){msg('The book could not be opened. Please check your connection and try again.');return}
 page=Math.max(1,Math.min(doc.numPages,page));ov.querySelector('#rdn').textContent=page+' / '+doc.numPages;const p=await doc.getPage(page);if(k!==busy)return;
 if(mode==='page'){const base=p.getViewport({scale:1}),W=body.clientWidth-16;if(!zoom)zoom=W<700?Math.max(1,900/W):Math.min(1,1100/W);const w=W*zoom,v=p.getViewport({scale:w/base.width}),d=Math.min(window.devicePixelRatio||1,3,4096/v.height);
  const c=document.createElement('canvas');c.width=Math.floor(v.width*d);c.height=Math.floor(v.height*d);c.style.width=v.width+'px';c.style.height=v.height+'px';await p.render({canvasContext:c.getContext('2d'),viewport:v,transform:[d,0,0,d,0,0]}).promise;if(k!==busy)return;body.innerHTML='';body.appendChild(c)}
 else{const t=await p.getTextContent();if(k!==busy)return;const L=[],H0=p.view[3];for(const it of t.items){if(!it.str.trim()||it.transform[5]>H0*.935||it.transform[5]<H0*.05)continue;const x=it.transform[4],y=it.transform[5],h=Math.hypot(it.transform[2],it.transform[3]);let l=L[L.length-1];
   if(l&&Math.abs(l.y-y)<h*.5&&x>l.end-h){l.t+=(x-l.end>h*.14&&!/\s$/.test(l.t)?' ':'')+it.str;l.end=x+it.width;l.h=Math.max(l.h,h)}else L.push({t:it.str,x,y,h,end:x+it.width})}
  const hs=L.map(l=>l.h).sort((a,b)=>a-b),med=hs[Math.floor(hs.length/2)]||10,P=[];for(const l of L){const q=P[P.length-1],head=l.h>med*1.3;if(q&&q.head===head&&Math.abs(q.h-l.h)<1.5&&q.y-l.y>0&&q.y-l.y<l.h*2.1&&Math.abs(q.x-l.x)<l.h*3){q.t+=' '+l.t;q.y=l.y}else P.push({t:l.t,x:l.x,y:l.y,h:l.h,head})}
  const box=document.createElement('div');box.id='rdx';box.style.fontSize=fs+'px';for(const q of P){const e=document.createElement(q.head?'h3':'p');e.textContent=q.t;box.appendChild(e)}if(!P.length)box.textContent='This page is a picture. Choose "Page view" to see it.';body.innerHTML='';body.appendChild(box)}
 body.scrollTop=0;body.scrollLeft=0}
function open(m){if(!code()){waiting=m;window.askCode&&askCode();return}mode=m;page=at();ov.classList.add('on');document.body.style.overflow='hidden';set();show()}
function set(){ov.querySelector('#rp').setAttribute('aria-pressed',mode==='page');ov.querySelector('#rt').setAttribute('aria-pressed',mode==='text')}
function build(){const bar=document.createElement('div');bar.id='rbar';bar.innerHTML='<button id="rgo">&#128269; Read clearly</button><button id="rfull">&#9974; Full screen</button>';document.body.appendChild(bar);
 ov=document.createElement('div');ov.id='rd';ov.setAttribute('role','dialog');ov.innerHTML='<div id="rdt"><button id="rc">&#10005; Close</button><button id="rt">Large text</button><button id="rp">Page view</button><button id="rm" aria-label="Smaller">&minus;</button><button id="rl" aria-label="Bigger">+</button><button id="rv" aria-label="Previous page">&#9664;</button><span id="rdn"></span><button id="rn" aria-label="Next page">&#9654;</button></div><div id="rdb"></div>';document.body.appendChild(ov);body=ov.querySelector('#rdb');
 const on=(id,f)=>{document.getElementById(id).onclick=f};on('rgo',()=>open(innerWidth<700?'text':'page'));
 on('rfull',()=>{const e=document.documentElement;if(document.fullscreenElement)document.exitFullscreen();else if(e.requestFullscreen)e.requestFullscreen();else open('page')});
 on('rc',()=>{ov.classList.remove('on');document.body.style.overflow=''});on('rt',()=>{mode='text';set();show()});on('rp',()=>{mode='page';set();show()});
 on('rm',()=>{if(mode==='text')fs=Math.max(15,fs-2);else zoom=Math.max(.6,zoom/1.25);show()});on('rl',()=>{if(mode==='text')fs=Math.min(31,fs+2);else zoom=Math.min(4,zoom*1.25);show()});
 on('rv',()=>{page--;show()});on('rn',()=>{page++;show()});
 document.addEventListener('akwa-open',()=>{if(waiting){const m=waiting;waiting=false;setTimeout(()=>open(m),400)}})}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',build):build()})();
