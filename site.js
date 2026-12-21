(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$('nav.main'),burger=$('.burger');
const close=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');$$('.drop').forEach(d=>d.classList.remove('open'))};
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('.drop>button').forEach(b=>b.addEventListener('click',()=>b.parentElement.classList.toggle('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a')){close();document.activeElement.blur()}});
addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.activeElement.blur()}});

const sl=$('.slides');
if(sl){const tabs=$$('[data-go]'),n=$$('.slide').length,play=$('[data-play]'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0,auto=!calm;
 const mark=i=>{cur=i;tabs.forEach(t=>t.setAttribute('aria-current',+t.dataset.go===i));$$('.slide').forEach((s,k)=>s.inert=k!==i)};
 const go=i=>{i=(i+n)%n;sl.scrollTo({left:i*sl.clientWidth,behavior:calm?'instant':'smooth'});mark(i)};
 const stop=()=>{auto=false;play.textContent='Play slides'};
 tabs.forEach(t=>t.addEventListener('click',()=>{stop();go(+t.dataset.go)}));
 $('[data-prev]').addEventListener('click',()=>{stop();go(cur-1)});$('[data-next]').addEventListener('click',()=>{stop();go(cur+1)});
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){stop();go(cur+1)}if(e.key==='ArrowLeft'){stop();go(cur-1)}});
 sl.addEventListener('pointerdown',stop);sl.addEventListener('focusin',stop);
 let tm;sl.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>sl.clientWidth&&mark(Math.round(sl.scrollLeft/sl.clientWidth)),120)});
 play.addEventListener('click',()=>{auto=!auto;play.textContent=auto?'Pause slides':'Play slides'});if(calm)play.textContent='Play slides';
 setInterval(()=>{const r=sl.getBoundingClientRect();if(auto&&!document.hidden&&sl.clientWidth&&r.bottom>200)go(cur+1)},7000);
 mark(0);window.pickCompany=k=>{stop();go(['cbs','eds','pam','tls'].indexOf(k)+1)};
 $$('.tag').forEach(t=>t.addEventListener('click',()=>pickCompany(t.dataset.k)))}

const f=$('#enquiry');
if(f){const out=$('#out'),st=$('#status'),btn=$('button[type=submit]',f);
 const fallback=d=>{const subject=`${d.get('topic')} enquiry from ${d.get('name')}`;
  const body=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nOrganisation: ${d.get('org')||'-'}\nAbout: ${d.get('topic')}\n\n${d.get('message')}`;
  out.hidden=false;$('pre',out).textContent=`To: enquiries@ntantasholdings.com\nSubject: ${subject}\n\n${body}`;
  $('#mailto').href=`mailto:enquiries@ntantasholdings.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;out.scrollIntoView({block:'nearest'})};
 f.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(f);if(d.get('_honey'))return;
  d.set('_subject',`${d.get('topic')} enquiry from ${d.get('name')} (website)`);d.set('_replyto',d.get('email'));
  btn.disabled=true;st.textContent='Sending...';out.hidden=true;
  try{const r=await fetch('https://formsubmit.co/ajax/enquiries@ntantasholdings.com',{method:'POST',headers:{Accept:'application/json'},body:d});const j=await r.json().catch(()=>({}));
   if(r.ok&&(j.success===true||j.success==='true')){f.reset();st.textContent='Thank you. Your enquiry has been sent. We will reply to the email address you gave.'}
   else throw new Error(j.message||'failed')}
  catch(err){st.textContent='Sorry, that did not send. You can email us directly instead.';fallback(d)}
  finally{btn.disabled=false}});
 $('#copy').addEventListener('click',e=>navigator.clipboard?.writeText($('#out pre').textContent).then(()=>e.target.textContent='Copied',()=>e.target.textContent='Select the text above to copy'))}

/* single-file preview routing */
const views=$$('[data-page]');
if(views.length){const show=()=>{let h=location.hash.slice(1)||'home';if(!views.some(v=>v.dataset.page===h)){if(h==='main')return;h='home'}
  views.forEach(v=>v.hidden=v.dataset.page!==h);$$('nav.main a[href^="#"]').forEach(a=>a.toggleAttribute('aria-current',false));$$(`nav.main a[href="#${h}"]:not(.btn)`).forEach(a=>a.setAttribute('aria-current','page'));scrollTo({top:0,behavior:'instant'})};
 addEventListener('hashchange',show);show()}
})();
