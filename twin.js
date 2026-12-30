(function(){
/* Interactive digital twins. Every figure and event here is an illustrative simulation, never live company data. */
const X=window.NTX;if(!X)return;
const T=X.T,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CFG={
cbs:{k:'cbs',model:'cbs',title:'Ntantas-CBS twin',view:[[0,5.6,8.6],.55],layers:[
 {n:'Clients',turn:.35,hs:[['Client workshop','Leaders and consultants work through the problem together, in the room.',-1,.55,.4],['Findings review','Evidence and options are presented, tested and agreed.',1.25,.95,-.7]],
  kpi:[['Active engagements',14,3,'',0],['Workshops this week',6,2,'',0],['Decisions agreed',31,5,'',0]],feed:['Workshop started with a client leadership team','Options paper issued for review','Milestone agreed with a public-sector client','Follow-up session booked']},
 {n:'Partnerships',turn:-.5,hs:[['Partner introduction','Two organisations are introduced, scoped and structured into a working partnership.',.45,.55,1.55],['Partner organisation','A firm in one of the five focus regions joins a project.',-.7,2.65,-2]],
  kpi:[['Introductions in progress',9,3,'',0],['Partner enquiries',23,6,'',0],['Regions involved',4,1,' of 5',0]],feed:['Introduction made between two firms','Term sheet drafted for a partnership','New partner enquiry from the Gulf','Partner call completed']},
 {n:'Research',turn:-1.1,hs:[['Evidence review','Findings are checked against sources before they reach a client.',1.25,.95,-.7],['Industry intelligence','Sector reports across the five focus regions.',.15,2.15,-2.1]],
  kpi:[['Briefs in research',11,3,'',0],['Sources checked today',64,12,'',0],['Reports in review',5,2,'',0]],feed:['Sector brief moved to review','Source list verified','Draft report shared with the client','New research request logged']}]},
eds:{k:'eds',model:'eds',title:'Ntantas-EDS twin',view:[[0,5.6,8.6],.35],layers:[
 {n:'Shop',turn:.2,hs:[['Online storefront','Departments, search and checkout, designed for the way people shop now.',-.5,1,-.9],['Shoppers','Households browsing across fashion, home, electricals and more.',-.9,.7,.1]],
  kpi:[['Baskets open',120,26,'',0],['Orders per hour',64,12,'',0],['Conversion rate',3.2,.4,'%',1]],feed:['New basket started in Home and furniture','Order paid and confirmed','Wishlist shared by a shopper','Promotion went live on Electricals']},
 {n:'Fulfilment',turn:-.55,hs:[['Pick and pack','Orders are picked from shelves and checked before packing.',1.7,.85,-1.1],['Packing line','Parcels move along the line to the dispatch bay.',1.1,.4,.05]],
  kpi:[['Orders being picked',18,5,'',0],['Parcels packed per hour',52,9,'',0],['Stock accuracy',99.2,.3,'%',1]],feed:['Pick list released to the warehouse','Parcel packed and labelled','Stock count matched to the system','Dispatch bay cleared']},
 {n:'Delivery',turn:-1.05,hs:[['Delivery van','Parcels leave the depot and reach the door, with simple returns.',1.4,.45,1.35]],
  kpi:[['Vans out',6,2,'',0],['On-time deliveries',96,2,'%',0],['Open returns',4,2,'',0]],feed:['Van left the depot with 22 parcels','Parcel delivered and signed for','Return collected from a customer','Route updated around traffic']}]},
pam:{k:'pam',model:'pam',title:'Ntantas-PAM twin',view:[[0,5.6,8.8],.6],layers:[
 {n:'Portfolio',turn:.3,hs:[['Managed tower','Offices let, serviced and reported on for the owner.',-1.4,2.3,-1.4],['Residential homes','Tenants and owners with one named property manager.',-1.9,1,.5],['Commercial unit','Shops and business units kept in good order.',0,1.2,-1.75]],
  kpi:[['Units monitored',240,5,'',0],['Occupancy',94,1.5,'%',1],['Rent collected on time',97,1.5,'%',1]],feed:['Quarterly report issued to an owner','Tenant moved in and inspected','Lease renewal agreed','Service charge statement sent']},
 {n:'Maintenance',turn:-.4,hs:[['Site team','Surveyors and inspectors record condition and risks.',1.2,.85,-.35],['Maintenance partner','Repairs are scheduled, carried out and signed off.',.1,.5,1.55]],
  kpi:[['Open jobs',14,4,'',0],['Inspections due',9,3,'',0],['Average response',5.5,1,' hrs',1]],feed:['Repair raised by a tenant','Contractor assigned and booked','Inspection completed on site','Job signed off with photos']},
 {n:'Development',turn:-.95,hs:[['Works in progress','Refurbishment and improvement projects, tracked from start to handover.',1.5,1.4,-1.2],['Tower crane','Heavy lifting scheduled around the works programme.',2.3,2.55,-.5]],
  kpi:[['Works on programme',92,3,'%',0],['Safety checks passed',100,0,'%',0],['Contractors on site',18,4,'',0]],feed:['Concrete pour scheduled','Safety walk completed','Material delivery received','Programme updated for the next phase']}]},
tls:{k:'tls',model:'tls',title:'Ntantas-TLS twin',view:[[0,7.6,8.6],.3],layers:[
 {n:'Sea',turn:.3,hs:[['Cargo ship','Containers arrive by sea and are tracked from the dock.',-.35,.55,1.6],['Quay crane','Containers are lifted to road, rail or the yard.',1.6,1.5,.25]],
  kpi:[['Vessels in port',2,1,'',0],['Containers moved per hour',22,4,'',0],['Berth use',71,6,'%',0]],feed:['Vessel berthed','Container lifted to the yard','Customs hold cleared','Vessel departed on schedule']},
 {n:'Road and rail',turn:-.5,hs:[['Freight train','Long-distance rail moves bulk goods between hubs.',0,.35,-.32],['Trucks and vans','Last-mile and regional road transport for clients and the group store.',0,.35,-.95]],
  kpi:[['Vehicles on route',38,6,'',0],['On-time rate',95,2,'%',0],['Rail wagons moving',12,2,'',0]],feed:['Truck left the depot on schedule','Train arrived at the hub','Van rerouted around an incident','Load handed to the next carrier']},
 {n:'Air',turn:-1.15,hs:[['Air cargo','Time-critical goods move by air, handled from door to door.',1.05,.55,-1.75],['Depot','Goods are received, sorted and consolidated.',-1.2,.75,-1.8]],
  kpi:[['Air shipments today',7,2,'',0],['Customs cleared',94,3,'%',0],['Depot dwell time',3.2,.5,' hrs',1]],feed:['Air shipment booked','Pallet consolidated at the depot','Flight loaded and confirmed','Goods released to the receiver']}]},
hotel:{k:'pam',model:'hotel',title:'Water Front Hotel Project 1 twin',view:[[0,5.4,8.8],.7],layers:[
 {n:'Guest experience',turn:.25,hs:[['Arrival lobby','A glazed entrance opening onto the waterfront promenade.',.1,.35,-.3],['Rooftop pool','A pool deck on the podium roof with views over the water.',.75,.8,-.55],['Guest tower','Rooms stacked above the podium, facing the water.',-.55,2.3,-1.15]],
  kpi:[['Occupancy',78,6,'%',0],['Guest satisfaction',4.6,.1,' / 5',1],['Check-ins today',42,8,'',0]],feed:['Group check-in at the lobby','Rooftop pool at comfortable capacity','Late checkout approved','Table booked at the waterfront restaurant']},
 {n:'Operations',turn:-.6,hs:[['Rooftop plant','Heating, cooling and ventilation plant kept out of sight.',-.75,2.85,-1.1],['Garden wing','A lower wing for suites, meetings and events.',1.4,1.4,-1],['Car drop-off','Arrivals and service access kept apart from the promenade.',2.2,.3,.15]],
  kpi:[['Open tasks',7,3,'',0],['Energy use',410,35,' kWh',0],['Water use',12,2,' m³/h',0]],feed:['Housekeeping finished on level 4','Plant room check logged','Linen delivery received','Maintenance request closed']},
 {n:'Waterfront',turn:.95,hs:[['Pier','A pier for guests, boats and events on the water.',-1.5,.25,1.5],['Boats on the water','Day boats and guest launches moving along the frontage.',.4,.35,1.5],['Promenade','A public walkway that makes the hotel part of the waterfront.',0,.3,0]],
  kpi:[['Boats on the water',3,1,'',0],['Promenade visitors',120,30,'',0],['Events this week',4,1,'',0]],feed:['Guest launch left the pier','Evening event set up on the promenade','Sunset cruise fully booked','Pier inspected and cleared']}]}
};
const clock=()=>new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
function fmt(v,dec){return dec?v.toFixed(dec):Math.round(v).toLocaleString('en-GB')}

function init(root){
 const c=CFG[root.dataset.twin];if(!c)return;
 root.classList.add('twin','k-'+c.k);
 root.innerHTML=`<div class="tw-stage" role="img" aria-label="Interactive 3D model: ${c.title}"></div><aside class="tw-panel"><p class="tw-badge"><span></span>Live digital twin. Illustrative simulation, not company data.</p><div class="tw-layers" role="group" aria-label="Choose a layer">${c.layers.map((l,i)=>`<button type="button" aria-pressed="${i==0}" data-l="${i}">${l.n}</button>`).join('')}</div><div class="tw-kpis" aria-live="off"></div><div class="tw-detail" aria-live="polite"><strong>Select a marker</strong><p>Drag the model to turn it, then select a marker to read about that part.</p></div><ul class="tw-feed" aria-label="Simulated activity feed"></ul></aside>`;
 const el=root.querySelector('.tw-stage'),kp=root.querySelector('.tw-kpis'),det=root.querySelector('.tw-detail'),feed=root.querySelector('.tw-feed'),lb=[...root.querySelectorAll('[data-l]')];
 const o=X.stage(el,{fov:34,cam:c.view[0],look:c.view[1],spin:calm?0:.04});if(!o){return}
 X.cyl(o.root,3,.16,X.C.white,0,-.16,0,6).rotation.y=Math.PI/6;
 X.reset();X.use(c.k);const f=X.build[c.model](o.root);X.use();
 let cur=0,tt=0,hsEls=[];const anchors=[],v=new T.Vector3();
 const layer=()=>c.layers[cur];
 function show(i){cur=i;lb.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  hsEls.forEach(b=>b.remove());anchors.forEach(a=>o.root.remove(a));anchors.length=0;hsEls=[];
  layer().hs.forEach(([name,d,x,y,z])=>{const a=new T.Object3D();a.position.set(x,y,z);o.root.add(a);anchors.push(a);
   const b=document.createElement('button');b.type='button';b.className='hs';b.innerHTML='<i></i><span>'+name+'</span>';b.setAttribute('aria-label',name);
   b.addEventListener('click',()=>{hsEls.forEach(h=>h.setAttribute('aria-pressed',h===b));det.innerHTML='<strong>'+name+'</strong><p>'+d+'</p>'});el.appendChild(b);hsEls.push(b)});
  kp.innerHTML=layer().kpi.map(k=>`<div><small>${k[0]}</small><b data-v></b></div>`).join('');
  const first=hsEls[0];if(first){first.click()}
  feed.innerHTML='';push();push();
  if(calm){o.root.rotation.y=layer().turn;o.draw()}else{o.target=layer().turn;o.spin=0}}
 function push(){const l=layer();let m,tries=0;do{m=l.feed[Math.floor(Math.random()*l.feed.length)]}while(feed.firstChild&&feed.firstChild.textContent.endsWith(m)&&++tries<8);const li=document.createElement('li');li.innerHTML='<time>'+clock()+'</time> '+m;feed.prepend(li);while(feed.children.length>4)feed.lastChild.remove()}
 function kpis(){const vs=kp.querySelectorAll('[data-v]');layer().kpi.forEach((k,i)=>{const val=k[1]+k[2]*(Math.sin(tt*.7+i*1.7)*.6+Math.sin(tt*1.9+i*2.9)*.4);if(vs[i])vs[i].textContent=fmt(val,k[4])+k[3]})}
 lb.forEach(b=>b.addEventListener('click',()=>show(+b.dataset.l)));
 const base=o.tick;o.tick=(t,dt)=>{f&&f(t);tt=t;if(!calm){o.root.rotation.y+=0}};
 o.after=()=>{anchors.forEach((a,i)=>{a.getWorldPosition(v);v.project(o.cam);const b=hsEls[i];if(!b)return;const w=el.clientWidth,h=el.clientHeight;b.style.left=Math.max(10,Math.min(w-10,(v.x+1)/2*w))+'px';b.style.top=((1-v.y)/2*h)+'px';b.style.zIndex=Math.round((1-v.z)*1000)})};
 kpis();setInterval(()=>{if(root.offsetParent!==null&&!document.hidden)kpis()},1200);
 setInterval(()=>{if(root.offsetParent!==null&&!document.hidden)push()},3400);
 show(0);o.draw();
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);init(e.target)}}),{rootMargin:'200px'});
document.querySelectorAll('[data-twin]').forEach(el=>io.observe(el));
})();
