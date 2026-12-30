
const m=document.getElementById('menu');m.onclick=()=>{const o=document.querySelector('nav').classList.toggle('open');m.setAttribute('aria-expanded',o);};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);
 x.target.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n;let t0;const f=t=>{t0=t0||t;const k=Math.min((t-t0)/1100,1);b.textContent=Math.round(n*k).toLocaleString('en-GB');if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);});}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
function tabs(box,fn){box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;box.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.k);});}
