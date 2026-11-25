/* Exhibition, timeline, global threat map, knowledge graph, Cyber Command, achievements, library, downloads, references, contact. */
(function(){
'use strict';
const A = App, L = x=>A.L(x), E = s=>A.esc(s), I = (n,c)=>A.icon(n,c), ar = ()=>A.lang==='ar';
const SIMTAG = ()=>`<span class="sim">${I('info')} ${A.t('sim')}</span>`;

/* ================================================= EXHIBITION */
A.route('exhibition', function(app, args){
  const H=DATA.halls; let i=Math.max(0, H.findIndex(h=>h.k===args[0])); let auto=null;
  app.innerHTML = A.head(['المعرض الافتراضي','Virtual Exhibition'], ['ثماني قاعات تتبع مسار التعلّم: من العالم الرقمي إلى المسؤولية الرقمية.','Eight halls following the learning journey: from the digital world to digital responsibility.']) + `<div id="hx"></div>`;
  const draw=()=>{ const h=H[i];
    A.$('#hx').innerHTML=`<div class="hall" id="hall" style="background-image:url(assets/img/${h.img}.jpg)"><div class="info"><span class="tag cyan">${ar()?'القاعة':'Hall'} ${i+1} / ${H.length}</span><h2 style="margin-top:10px">${E(L(h.t))}</h2><p class="lead">${E(L(h.d))}</p>
      <div class="row"><a class="btn primary" href="#/${h.link}">${I('play')} ${ar()?'ادخل النشاط':'Enter the activity'}</a><button class="btn" id="pv">${A.t('prev')}</button><button class="btn" id="nx">${A.t('next')}</button><button class="btn ghost" id="au" aria-pressed="${!!auto}">${I(auto?'pause':'play')} ${ar()?'جولة تلقائية':'Auto tour'}</button></div></div></div>
     <div class="hall-nav">${H.map((x,k)=>`<button class="btn small ${k===i?'primary':''}" data-k="${k}">${k+1}. ${E(L(x.t))}</button>`).join('')}</div>`;
    A.$('#pv').onclick=()=>{ i=(i-1+H.length)%H.length; draw(); }; A.$('#nx').onclick=()=>{ i=(i+1)%H.length; draw(); };
    A.$$('[data-k]').forEach(b=>b.onclick=()=>{ i=+b.dataset.k; draw(); });
    A.$('#au').onclick=()=>{ if(auto){ clearInterval(auto); auto=null; } else { auto=setInterval(()=>{ i=(i+1)%H.length; draw(); }, 6000); A.timers.push(auto);} draw(); };
    const hall=A.$('#hall'); hall.onpointermove=e=>{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; const r=hall.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; hall.style.backgroundPosition=`${50+x*6}% ${50+y*6}%`; };
  };
  document.addEventListener('keydown', kd); A.onLeave(()=>document.removeEventListener('keydown', kd));
  function kd(e){ if(e.target.closest('input,textarea,select')) return; if(e.key==='ArrowRight'){ i=(i+(ar()?-1:1)+H.length)%H.length; draw(); } if(e.key==='ArrowLeft'){ i=(i+(ar()?1:-1)+H.length)%H.length; draw(); } }
  draw();
});

/* ================================================= TIMELINE */
A.route('timeline', function(app){
  let era='all', sel=0;
  app.innerHTML = A.head(['الخط الزمني للأمن السيبراني','Cybersecurity Timeline'], ['من أوائل البرامج ذاتية الانتقال إلى التشفير ما بعد الكمي والذكاء الاصطناعي.','From the first self-moving programs to post-quantum cryptography and AI.']) +
   `<div class="chip-row">${[['all',['كل الحقب','All eras']]].concat(Object.entries(DATA.eras)).map(([k,l])=>`<button class="chip" data-e="${k}" aria-pressed="${k==='all'}">${E(L(l))}</button>`).join('')}</div><div class="tl" id="tl"></div><div id="td"></div>`;
  const draw=()=>{ const items=DATA.timeline.map((x,i)=>({x,i})).filter(o=>era==='all'||o.x.era===era); if(!items.find(o=>o.i===sel)) sel=items.length?items[0].i:0;
    A.$('#tl').innerHTML=items.map(({x,i})=>`<div class="ev2 ${i===sel?'on':''}"><div class="yr">${x.y}</div><button class="box" data-i="${i}" style="text-align:start;color:inherit;font:inherit;width:100%"><b>${E(L(x.t))}</b><br><small class="muted">${E(L(DATA.eras[x.era]))}</small></button></div>`).join('');
    const x=DATA.timeline[sel]; A.$('#td').innerHTML=`<div class="panel"><div class="row"><span class="tag cyan">${x.y}</span><span class="tag">${E(L(DATA.eras[x.era]))}</span></div><h2 style="margin-top:10px">${E(L(x.t))}</h2><p class="lead">${E(L(x.d))}</p></div>`;
    A.$$('[data-i]').forEach(b=>b.onclick=()=>{ sel=+b.dataset.i; draw(); }); };
  A.$$('[data-e]').forEach(b=>b.onclick=()=>{ era=b.dataset.e; A.$$('[data-e]').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); }); draw();
});

/* ================================================= GLOBAL THREAT MAP */
const TCAT = {phishing:['تصيّد','Phishing','#00D9FF'], malware:['برمجيات خبيثة','Malware','#8057FF'], ransomware:['برامج فدية','Ransomware','#FF4D6D'], exposure:['كشف بيانات','Data exposure','#FFB020'], network:['حوادث شبكة','Network incidents','#1677FF'], identity:['مخاطر الهوية','Identity-related risks','#22D3A6']};
A.route('map', function(app){
  const on=new Set(Object.keys(TCAT)); let sel=null, playing=true, speed=1; const log=[];
  app.innerHTML = A.head(['خريطة التهديدات العالمية','Global Threat Map'], ['كرة أرضية تفاعلية ثلاثية الأبعاد تعرض محاكاة تعليمية لأنماط التهديد — وليست هجمات حقيقية مباشرة.','An interactive 3D globe showing an educational simulation of threat patterns — not live, real attacks.']) +
  `<div class="note warn" style="margin-bottom:14px">${I('alert')} <b>${ar()?'وضع المحاكاة التعليمية':'Educational simulation mode'}.</b> ${ar()?'كل الاتصالات والأرقام في هذه الخريطة مولّدة عشوائياً لأغراض تعليمية، ولا تمثل هجمات حقيقية أو إحصاءات دول فعلية.':'All connections and numbers on this map are randomly generated for teaching and do not represent real attacks or real national statistics.'}</div>
  <div class="mapwrap"><div class="panel flat" style="padding:8px"><canvas id="mapcv" aria-label="${ar()?'كرة أرضية — اسحب للتدوير، انقر دولة':'Globe — drag to rotate, click a country'}"></canvas>
    <div class="row" style="padding:8px"><button class="btn small" id="pl">${I('pause')} ${ar()?'إيقاف مؤقت':'Pause'}</button><label class="row" style="gap:6px">${ar()?'السرعة':'Speed'}<input type="range" id="sp" min="0.25" max="3" step="0.25" value="1" style="width:120px"></label><span class="mono" id="clk"></span></div></div>
   <div class="stack"><div class="panel flat"><b>${ar()?'القارات':'Continents'}</b><div class="chip-row" style="margin-top:8px">${Object.entries(DATA.continents).map(([k,c])=>`<button class="chip" data-ct="${k}">${E(ar()?c[0]:c[1])}</button>`).join('')}</div>
     <label class="f" style="margin-top:10px">${ar()?'اختر دولة':'Select a country'}<select id="cs"><option value="">—</option>${DATA.world.countries.slice().sort((a,b)=>(ar()?a.ar.localeCompare(b.ar,'ar'):a.n.localeCompare(b.n))).map(c=>`<option value="${c.n}">${E(ar()?c.ar:c.n)}</option>`).join('')}</select></label></div>
    <div class="panel flat"><b>${ar()?'فئات التهديد ومفتاح الألوان':'Threat categories & legend'}</b><div class="legend" style="margin-top:8px">${Object.entries(TCAT).map(([k,c])=>`<label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" data-f="${k}" checked><i style="background:${c[2]}"></i>${E(ar()?c[0]:c[1])}</label>`).join('')}</div></div>
    <div class="panel flat" id="info"><b>${ar()?'لوحة المعلومات':'Information panel'}</b><p class="muted">${ar()?'انقر دولة على الكرة أو اخترها من القائمة.':'Click a country on the globe or pick one from the list.'}</p></div></div></div>
  <div class="grid g2" style="margin-top:16px"><div class="panel"><h3>${ar()?'سجل الأحداث المحاكاة':'Simulated event log'}</h3><div class="soc-feed" style="height:220px"><table><tbody id="lg"></tbody></table></div></div>
   <div class="panel"><h3>${I('book')} ${ar()?'مصادر البيانات والقيود':'Data sources & limitations'}</h3><ul class="clean">
    <li>${ar()?'حدود الدول ونقاط اليابسة: Natural Earth بمقياس 1:110m (ملكية عامة) عبر حزمة world-atlas. المراكز الجغرافية تقريبية.':'Country shapes and land dots: Natural Earth 1:110m (public domain) via the world-atlas package. Centroids are approximate.'}</li>
    <li>${ar()?'بيانات التهديدات: محاكاة عشوائية محلية في المتصفح. لم تُدمج أي واجهة بيانات حية موثوقة لأن المنصة ثابتة وتعمل دون خادم ودون مفاتيح API.':'Threat data: local random simulation in the browser. No verified live data API is integrated, because the platform is static, with no server and no API keys.'}</li>
    <li>${ar()?'معدل التحديث: حدث محاكى كل 0.5–2 ثانية حسب السرعة المختارة؛ أرقام لوحة الدولة تُولّد بشكل حتمي لكل ساعة.':'Update frequency: one simulated event every 0.5–2 s depending on speed; country panel figures are generated deterministically per hour.'}</li>
    <li>${ar()?'لربط مصدر حقيقي لاحقاً: استخدم فقط مصادر رسمية موثقة وأوضح تاريخ آخر تحديث.':'To connect a real source later: use only documented, official sources and state the last update time.'}</li></ul></div></div>`;
  const C=DATA.world.countries;
  const markers=C.map(c=>({lon:c.lon, lat:c.lat, r:2.2, col:'rgba(255,255,255,.7)', c}));
  const g=new A.Globe(A.$('#mapcv'), {countries:true, markers, spin:.05, onPick:c=>select(c)});
  A.onLeave(()=>g.destroy());
  const hourSeed=c=>{ let h=Math.floor(Date.now()/3600000); for(const ch of c.n) h=(h*31+ch.charCodeAt(0))>>>0; return h; };
  function select(c){ sel=c; markers.forEach(m=>m.sel=m.c===c); A.$('#cs').value=c.n; g.lookAt(c.lon,c.lat); const r=A.rng(hourSeed(c));
    const vals=Object.entries(TCAT).map(([k,t])=>[ar()?t[0]:t[1], Math.round(5+r()*95), 100, t[2]]);
    A.$('#info').innerHTML=`<div class="row" style="justify-content:space-between"><b style="font-size:1.15rem">${E(ar()?c.ar:c.n)}</b>${SIMTAG()}</div><p class="muted">${E(ar()?DATA.continents[c.c][0]:DATA.continents[c.c][1])}</p><p style="font-size:.88rem">${ar()?'مؤشر نشاط محاكى لهذه الساعة (0–100):':'Simulated activity index for this hour (0–100):'}</p>${A.bars(vals)}<p class="muted" style="font-size:.8rem;margin-top:8px">${ar()?'أرقام توضيحية فقط — ليست إحصاءات حقيقية عن هذه الدولة.':'Illustrative numbers only — not real statistics about this country.'}</p>`; }
  A.$('#cs').onchange=e=>{ const c=C.find(x=>x.n===e.target.value); if(c) select(c); };
  A.$$('[data-ct]').forEach(b=>b.onclick=()=>{ const ct=DATA.continents[b.dataset.ct]; g.lookAt(ct[2][0], ct[2][1]); A.$$('[data-ct]').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  A.$$('[data-f]').forEach(cb=>cb.onchange=()=>{ cb.checked?on.add(cb.dataset.f):on.delete(cb.dataset.f); });
  A.$('#pl').onclick=()=>{ playing=!playing; A.$('#pl').innerHTML=playing?`${I('pause')} ${ar()?'إيقاف مؤقت':'Pause'}`:`${I('play')} ${ar()?'تشغيل':'Play'}`; };
  A.$('#sp').oninput=e=>speed=+e.target.value;
  let acc=0;
  A.every(()=>{ const d=new Date(); A.$('#clk').textContent=`UTC ${d.toISOString().slice(11,19)} · ${ar()?'محلي':'Local'} ${d.toLocaleTimeString(ar()?'ar':'en-GB')}`;
    if(!playing||!on.size) return; acc+=speed; if(acc<1) return; acc=0;
    const cats=[...on]; const k=cats[Math.floor(Math.random()*cats.length)]; const a=C[Math.floor(Math.random()*C.length)], b=C[Math.floor(Math.random()*C.length)]; if(a===b) return;
    g.addArc([a.lon,a.lat],[b.lon,b.lat], TCAT[k][2], 2600/Math.max(.5,speed)+1200);
    log.unshift(`<tr><td class="mono">${d.toISOString().slice(11,19)}</td><td><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${TCAT[k][2]}"></i> ${E(ar()?TCAT[k][0]:TCAT[k][1])}</td><td>${E(ar()?a.ar:a.n)} → ${E(ar()?b.ar:b.n)}</td><td><span class="sim" style="padding:0 6px">${ar()?'محاكاة':'SIMULATED'}</span></td></tr>`); log.length=Math.min(log.length,40); A.$('#lg').innerHTML=log.join(''); }, 500);
});

/* ================================================= KNOWLEDGE GRAPH */
const MOD_THREAT={phishing:['phishing'],malware:['malware'],ransomware:['ransomware'],social:['social','insider'],passwords:['passwordrisk'],mfa:['passwordrisk','identity'],network:['dos'],dataprotection:['breach'],cloud:['cloudmis'],mobile:['mobilerisk'],aisec:['aithreat'],iot:['dos'],privacy:['identity'],zerotrust:['insider','supply'],backup:['ransomware'],threats:['emerging','supply'],encryption:['breach']};
const MOD_DEF={encryption:['encryption'],mfa:['mfa'],backup:['backup'],network:['firewall','segmentation'],zerotrust:['zt','access'],incident:['ir'],secops:['monitoring'],cloud:['cloudprot'],privacy:['privacy'],malware:['endpoint','patch'],dataprotection:['encryption','privacy'],fundamentals:['config'],forensics:['ir','monitoring']};
A.route('graph', function(app){
  const nodes=[], links=[]; const idx={};
  const add=(id,type,label,href)=>{ idx[id]=nodes.length; nodes.push({id,type,label,href,x:0,y:0,vx:0,vy:0}); };
  DATA.academy.forEach(m=>add('m:'+m.id,'mod',m.title,'academy/'+m.id)); DATA.threats.forEach(t=>add('t:'+t.id,'thr',t.t,'threats/'+t.id)); DATA.defenses.forEach(d=>add('d:'+d.id,'def',d.t,'defense/'+d.id)); DATA.careers.forEach(c=>add('c:'+c.id,'car',c.t,'careers'));
  const link=(a,b)=>{ if(idx[a]!=null&&idx[b]!=null) links.push([idx[a],idx[b]]); };
  DATA.defenses.forEach(d=>d.stops.forEach(s=>link('d:'+d.id,'t:'+s))); Object.entries(MOD_THREAT).forEach(([m,ts])=>ts.forEach(t=>link('m:'+m,'t:'+t))); Object.entries(MOD_DEF).forEach(([m,ds])=>ds.forEach(d=>link('m:'+m,'d:'+d))); DATA.careers.forEach(c=>c.mods.forEach(m=>link('c:'+c.id,'m:'+m)));
  const COL={mod:'#00D9FF',thr:'#FF4D6D',def:'#1677FF',car:'#8057FF'}; const TN={mod:['وحدة تعليمية','Module'],thr:['تهديد','Threat'],def:['دفاع','Defence'],car:['مهنة','Career']};
  const show=new Set(Object.keys(COL));
  app.innerHTML = A.head(['شبكة المعرفة','Knowledge Graph'], [`${nodes.length} عقدة و${links.length} علاقة تربط الدروس بالتهديدات والدفاعات والمهن. اسحب العقد، ومرّر للتمييز، وانقر للفتح.`,`${nodes.length} nodes and ${links.length} relationships linking lessons, threats, defences and careers. Drag nodes, hover to highlight, click to open.`]) +
   `<div class="row" style="margin-bottom:12px">${Object.entries(TN).map(([k,l])=>`<label class="chip" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" data-ty="${k}" checked><i style="width:10px;height:10px;border-radius:50%;background:${COL[k]}"></i>${E(L(l))}</label>`).join('')}<input type="search" id="gq" placeholder="${ar()?'ابحث عن عقدة':'Find a node'}" aria-label="${ar()?'ابحث عن عقدة':'Find a node'}" style="max-width:220px"></div>
   <div class="grid" style="grid-template-columns:minmax(0,1fr) 300px;gap:16px" id="gg"><div class="graph"><canvas id="gcv"></canvas></div><div class="panel flat" id="gi"><b>${ar()?'تفاصيل العقدة':'Node details'}</b><p class="muted">${ar()?'انقر أي عقدة لترى روابطها.':'Click any node to see its connections.'}</p></div></div>`;
  if(innerWidth<1000) A.$('#gg').style.gridTemplateColumns='1fr';
  const cv=A.$('#gcv'), g=cv.getContext('2d'); let W,H; const dpr=Math.min(devicePixelRatio||1,2);
  const size=()=>{ const r=cv.getBoundingClientRect(); W=r.width; H=r.height; cv.width=W*dpr; cv.height=H*dpr; g.setTransform(dpr,0,0,dpr,0,0); }; size();
  const r=A.rng(3); nodes.forEach(n=>{ n.x=W/2+(r()-.5)*W*.8; n.y=H/2+(r()-.5)*H*.8; });
  const nb=nodes.map(()=>new Set()); links.forEach(([a,b])=>{ nb[a].add(b); nb[b].add(a); });
  let hover=-1, picked=-1, drag=-1, q=''; let alpha=1;
  const vis=i=>show.has(nodes[i].type);
  const tick=()=>{ if(alpha>0.02){ alpha*=0.985;
      for(let i=0;i<nodes.length;i++){ if(!vis(i)) continue; const a=nodes[i]; for(let j=i+1;j<nodes.length;j++){ if(!vis(j)) continue; const b=nodes[j]; let dx=a.x-b.x, dy=a.y-b.y; let d2=dx*dx+dy*dy+.01; if(d2>90000) continue; const f=120/d2*alpha; a.vx+=dx*f; a.vy+=dy*f; b.vx-=dx*f; b.vy-=dy*f; } }
      for(const [i,j] of links){ if(!vis(i)||!vis(j)) continue; const a=nodes[i], b=nodes[j]; const dx=b.x-a.x, dy=b.y-a.y; const d=Math.sqrt(dx*dx+dy*dy)+.01; const f=(d-60)*0.02*alpha; a.vx+=dx/d*f; a.vy+=dy/d*f; b.vx-=dx/d*f; b.vy-=dy/d*f; }
      nodes.forEach((n,i)=>{ if(i===drag) return; n.vx+=(W/2-n.x)*0.006*alpha; n.vy+=(H/2-n.y)*0.006*alpha; n.vx=Math.max(-5,Math.min(5,n.vx)); n.vy=Math.max(-5,Math.min(5,n.vy)); n.x+=n.vx; n.y+=n.vy; n.vx*=.82; n.vy*=.82; n.x=Math.max(40,Math.min(W-40,n.x)); n.y=Math.max(26,Math.min(H-16,n.y)); }); }
    g.clearRect(0,0,W,H); const focus=picked>=0?picked:hover;
    for(const [i,j] of links){ if(!vis(i)||!vis(j)) continue; const hl=focus>=0&&(i===focus||j===focus); g.strokeStyle=hl?'rgba(0,217,255,.8)':'rgba(38,80,138,.45)'; g.lineWidth=hl?1.6:.8; g.beginPath(); g.moveTo(nodes[i].x,nodes[i].y); g.lineTo(nodes[j].x,nodes[j].y); g.stroke(); }
    nodes.forEach((n,i)=>{ if(!vis(i)) return; const dim=focus>=0&&i!==focus&&!nb[focus].has(i); const match=q&&(L(n.label)+' '+n.label.join(' ')).toLowerCase().includes(q);
      g.globalAlpha=dim?.25:1; g.fillStyle=COL[n.type]; g.beginPath(); g.arc(n.x,n.y,i===focus?9:(n.type==='mod'?6:5),0,7); g.fill(); if(match){ g.strokeStyle='#fff'; g.lineWidth=2; g.beginPath(); g.arc(n.x,n.y,11,0,7); g.stroke(); }
      if(!dim&&(focus>=0||match||n.type!=='mod')){ g.fillStyle='#D5E0F0'; g.font='12px Cairo, Inter, sans-serif'; g.textAlign='center'; g.fillText(L(n.label), n.x, n.y-11); } g.globalAlpha=1; }); };
  for(let k=0;k<260;k++){ tick(); } alpha=0.15; let raf; const loop=()=>{ tick(); raf=requestAnimationFrame(loop); }; loop(); A.onLeave(()=>cancelAnimationFrame(raf));
  const at=(e)=>{ const b=cv.getBoundingClientRect(); const x=e.clientX-b.left, y=e.clientY-b.top; let best=-1, bd=196; nodes.forEach((n,i)=>{ if(!vis(i)) return; const d=(n.x-x)**2+(n.y-y)**2; if(d<bd){bd=d;best=i;} }); return [best,x,y]; };
  let moved=false;
  cv.onpointerdown=e=>{ const [i]=at(e); drag=i; moved=false; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove=e=>{ const [i,x,y]=at(e); if(drag>=0){ nodes[drag].x=x; nodes[drag].y=y; moved=true; alpha=Math.max(alpha,.3); } else { hover=i; cv.style.cursor=i>=0?'pointer':'default'; } };
  cv.onpointerup=e=>{ if(drag>=0&&!moved){ picked=drag; info(drag); } drag=-1; };
  const info=i=>{ const n=nodes[i]; A.$('#gi').innerHTML=`<span class="tag" style="border-color:${COL[n.type]};color:${COL[n.type]}">${E(L(TN[n.type]))}</span><h3 style="margin-top:8px">${E(L(n.label))}</h3><a class="btn small primary" href="#/${n.href}">${A.t('open')}</a><h4 style="margin-top:14px">${ar()?'مرتبط بـ':'Connected to'} (${nb[i].size})</h4><div class="chip-row">${[...nb[i]].map(j=>`<button class="chip" data-n="${j}" style="border-color:${COL[nodes[j].type]}">${E(L(nodes[j].label))}</button>`).join('')}</div>`;
    A.$$('[data-n]').forEach(b=>b.onclick=()=>{ picked=+b.dataset.n; info(picked); }); };
  A.$$('[data-ty]').forEach(c=>c.onchange=()=>{ c.checked?show.add(c.dataset.ty):show.delete(c.dataset.ty); alpha=1; });
  A.$('#gq').oninput=e=>{ q=e.target.value.toLowerCase().trim(); const i=nodes.findIndex(n=>q&&(L(n.label)+' '+n.label.join(' ')).toLowerCase().includes(q)); if(i>=0){ picked=i; info(i); } };
  const rs=()=>{ size(); alpha=.5; }; window.addEventListener('resize', rs); A.onLeave(()=>window.removeEventListener('resize', rs));
});

/* ================================================= CYBER COMMAND */
A.route('command', function(app){
  const S=DATA.status, p=A.prog(); const les=Object.keys(p.lessons).length; const acts=Object.keys(p.acts);
  const labs=acts.filter(k=>/^lab\d+$/.test(k)).length; const scen=acts.filter(k=>k.startsWith('scen:')).length; const best=p.quiz.length?Math.max(...p.quiz.map(q=>Math.round(100*q.score/q.n))):null;
  const statusTag=m=>!m.implemented?`<span class="tag warn">${ar()?'قيد التنفيذ':'Pending'}</span>`:m.tested===true?`<span class="tag ok">${ar()?'منفّذ ومُختبر':'Implemented & tested'}</span>`:m.tested===false?`<span class="tag danger">${ar()?'فشل الاختبار':'Test failed'}</span>`:`<span class="tag cyan">${ar()?'منفّذ — لم يُختبر بعد':'Implemented — not yet tested'}</span>`;
  const recs=[]; if(les<24){ const nx=DATA.academy.find(m=>!p.lessons[m.id]); recs.push([`academy/${nx.id}`, [`الدرس التالي: ${nx.title[0]}`,`Next lesson: ${nx.title[1]}`]]); }
  if(labs<10){ for(let i=1;i<=10;i++) if(!p.acts['lab'+i]){ recs.push([`lab/${i}`, [`محطة المختبر ${i}: ${A.labs[i-1].t[0]}`,`Lab station ${i}: ${A.labs[i-1].t[1]}`]]); break; } }
  if(!p.acts.escape) recs.push(['escape',['غرفة الهروب السيبرانية','Cyber Escape Room']]); if(!p.quiz.length) recs.push(['quiz',['خذ أول اختبار','Take your first quiz']]); if(!p.acts.forensics) recs.push(['forensics',['حل قضية التحقيق الجنائي','Solve the forensics case']]);
  const alerts=[['sev-4',['دخول غير معتاد بعد محاولات فاشلة','Unusual sign-in after failed attempts'],'identity'],['sev-3',['عزل ملف خبيث على جهاز مختبر','Malicious file quarantined on a lab PC'],'endpoint'],['sev-2',['رسالة تصيّد مُبلّغ عنها','Reported phishing email'],'email'],['sev-1',['اكتمال النسخ الاحتياطي','Backup completed'],'system']];
  app.innerHTML = A.head(['القيادة السيبرانية — مركز التحكم بالمشروع','Cyber Command — The Project Control Center'], ['البوابة الرئيسية التي تربط كل مكوّنات المنظومة.','The main gateway connecting the whole ecosystem.']) + `
  <section class="block" style="margin-top:0"><h2>${I('command')} ${ar()?'أ. نظرة عامة على النظام':'A. System overview'}</h2>
   <p class="muted">${ar()?'الحالة مأخوذة من آخر فحص آلي فعلي':'Status comes from the latest real automated check'}: <span class="mono">${S.generated?new Date(S.generated).toLocaleString(ar()?'ar':'en-GB'):(ar()?'لم يُشغّل بعد':'not run yet')}</span></p>
   <div class="panel flat"><table><thead><tr><th>${ar()?'المكوّن':'Component'}</th><th>${ar()?'الحالة':'Status'}</th><th>${ar()?'الدليل':'Evidence'}</th></tr></thead><tbody>${S.modules.filter(m=>m.overview).map(m=>`<tr><td>${I(m.icon||'check')} ${E(L(m.name))}</td><td>${statusTag(m)}</td><td class="muted" style="font-size:.85rem">${E(L(m.note||['','']))}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="block"><h2>${I('academy')} ${ar()?'ب. ذكاء التعلّم (من تقدّمك على هذا الجهاز)':'B. Learning intelligence (your progress on this device)'}</h2>
   <div class="grid g4">${[[['الدروس المكتملة','Completed lessons'],`${les}/24`],[['الأنشطة المكتملة','Completed activities'],acts.length],[['أفضل نتيجة اختبار','Best quiz score'],best==null?'—':best+'%'],[['النتيجة الأمنية التعليمية','Educational Security Score'],A.securityScore()]].map(([l,v])=>`<div class="panel kpi"><span>${E(L(l))}</span><b>${v}</b></div>`).join('')}</div>
   <div class="grid g2" style="margin-top:16px"><div class="panel"><h3>${ar()?'تقدّم التعلّم':'Learning progress'}</h3>${A.bars([[ar()?'الأكاديمية':'Academy',les,24],[ar()?'محطات المختبر':'Lab stations',labs,10],[ar()?'السيناريوهات':'Scenarios',scen,10]])}<h4 style="margin-top:14px">${ar()?'الإنجازات':'Achievements'}: ${Object.keys(p.ach).length}/${A.ACH.length}</h4><a href="#/achievements">${ar()?'عرض كل الإنجازات':'View all achievements'}</a></div>
   <div class="panel"><h3>${ar()?'الأنشطة الموصى بها تالياً':'Recommended next activities'}</h3>${recs.length?`<ul class="clean">${recs.slice(0,4).map(([h,l])=>`<li><a href="#/${h}">${E(L(l))}</a></li>`).join('')}</ul>`:`<p>${ar()?'أنجزت كل شيء! جرّب المستوى المتقدم في الاختبار.':'You have done everything! Try the advanced quiz level.'}</p>`}</div></div></section>
  <section class="block"><h2>${I('soc')} ${ar()?'ج. البيئة السيبرانية':'C. Cyber environment'} ${SIMTAG()}</h2>
   <div class="grid g4">${[[['الحالة الدفاعية','Defensive status'],ar()?'مستوى 2: يقظة':'Level 2: Elevated','var(--warn)'],[['صحة الشبكة','Network health'],'94%','var(--ok)'],[['نشاط المراقبة','Monitoring activity'],ar()?'1,284 حدثاً/ساعة':'1,284 events/hr',''],[['حالة الاستجابة','Incident response'],ar()?'حادثة واحدة قيد الاحتواء':'1 incident in containment','var(--cyan)']].map(([l,v,c])=>`<div class="panel kpi"><span>${E(L(l))}</span><b style="font-size:var(--step-2);${c?'color:'+c:''}">${v}</b></div>`).join('')}</div>
   <div class="grid g2" style="margin-top:16px"><div class="panel"><h3>${ar()?'تنبيهات محاكاة':'Simulated alerts'}</h3><table><tbody>${alerts.map(([s,t])=>`<tr><td><span class="sev ${s}">${{'sev-4':'Critical','sev-3':'High','sev-2':'Medium','sev-1':'Low'}[s]}</span></td><td>${E(L(t))}</td></tr>`).join('')}</tbody></table><a class="btn small" href="#/soc" style="margin-top:10px">${ar()?'افتح محاكي SOC':'Open SOC simulator'}</a></div>
   <div class="panel"><h3>${ar()?'فئات التهديد في المحتوى':'Threat categories in the content'}</h3><p class="muted" style="font-size:.85rem">${ar()?'عدد صفحات التهديد في كل فئة داخل المنصة (بيانات حقيقية من المحتوى).':'Number of threat pages per category in the platform (real content counts).'}</p>${(()=>{ const cnt=Object.keys(DATA.threatCats).map(k=>[k,DATA.threats.filter(t=>t.cat===k).length]); const mx=Math.max(1,...cnt.map(c=>c[1])); return A.bars(cnt.map(([k,n])=>[L(DATA.threatCats[k]), n, mx])); })()}</div></div></section>
  <section class="block"><h2>${I('command')} ${ar()?'د. الوصول السريع':'D. Quick access'}</h2><div class="grid g4">${A.NAV.flatMap(g=>g.items).filter(i=>i[0]!=='command').map(([h,ic,l])=>`<a class="card-link" href="#/${h}" style="padding:14px"><div class="row">${I(ic)} <b>${E(L(l))}</b></div></a>`).join('')}</div></section>
  <section class="block"><h2>${I('check')} ${ar()?'هـ. صحة المشروع':'E. Project health'}</h2>
   <div class="grid g4">${[[['الوحدات المنفّذة','Implemented modules'],`${S.modules.filter(m=>m.implemented).length}/${S.modules.length}`],[['الوحدات المُختبرة','Tested modules'],`${S.modules.filter(m=>m.tested===true).length}/${S.modules.length}`],[['الاختبارات الآلية','Automated checks'],S.tests?`${S.tests.passed}/${S.tests.total}`:'—'],[['روابط داخلية معطلة','Broken internal links'],S.links?S.links.broken.length:'—']].map(([l,v])=>`<div class="panel kpi"><span>${E(L(l))}</span><b>${v}</b></div>`).join('')}</div>
   <div class="grid g2" style="margin-top:16px"><div class="panel"><h3>${ar()?'الوثائق المتاحة':'Available documents'}</h3><ul class="clean">${(S.docs||[]).map(d=>`<li>${d.ok?'✓':'✗'} ${d.ok?`<a href="${A.url(d.path)}">${E(L(d.name))}</a>`:E(L(d.name))} <small>${d.size||''}</small></li>`).join('')||'<li>—</li>'}</ul></div>
   <div class="panel"><h3>${ar()?'ميزات معلّقة وحالة التحقق':'Pending features & verification'}</h3><ul class="clean">${(S.pending||[]).concat(A.store.get('admin.pending',[]).map(x=>[x,x])).map(x=>`<li>${E(L(x))}</li>`).join('')||`<li>${ar()?'لا توجد ميزات معلّقة مسجّلة.':'No pending features recorded.'}</li>`}</ul>
    <p class="muted" style="margin-top:8px">${ar()?'الروابط الخارجية':'External links'}: ${Object.keys(DATA.refs).length} — ${A.t('refsVerified')} ${DATA.refsVerified}${S.links&&S.links.broken.length?`<br>${ar()?'معطلة':'Broken'}: ${S.links.broken.map(E).join(', ')}`:''}</p></div></div></section>`;
});

/* ================================================= ACHIEVEMENTS */
A.route('achievements', function(app){ const p=A.prog();
  app.innerHTML = A.head(['إنجازاتي','My Achievements'], ['يُحفظ تقدّمك على هذا الجهاز فقط ولا يُرسل إلى أي خادم.','Your progress is stored on this device only and never sent to a server.']) +
  `<div class="grid g4">${A.ACH.map(a=>{const on=p.ach[a.k]; return `<div class="panel" style="${on?'border-color:var(--ok)':'opacity:.6'}"><div class="row">${I('trophy')} <b>${E(L(a.t))}</b></div><p class="muted" style="margin:6px 0 0">${E(L(a.d))}</p>${on?`<span class="tag ok" style="margin-top:8px">${new Date(on).toLocaleDateString()}</span>`:''}</div>`;}).join('')}</div>
  <div class="panel" style="margin-top:16px"><h3>${ar()?'إدارة التقدّم':'Manage progress'}</h3><div class="row"><button class="btn" id="exp">${I('download')} ${ar()?'تصدير التقدّم (JSON)':'Export progress (JSON)'}</button><button class="btn danger" id="clr">${I('trash')} ${ar()?'مسح تقدّمي':'Clear my progress'}</button></div></div>`;
  A.$('#exp').onclick=()=>A.save('cyber-progress.json', JSON.stringify(A.prog(),null,2));
  A.$('#clr').onclick=async()=>{ if(await A.ask(ar()?'هل تريد مسح كل التقدّم المحفوظ على هذا الجهاز؟':'Clear all progress saved on this device?')){ A.store.del('progress'); A.render(); } };
});

/* ================================================= LIBRARY / DOWNLOADS / REFERENCES / CONTACT */
A.route('library', function(app){
  const done=A.store.get('checklist', {});
  app.innerHTML = A.head(['مكتبة الموارد','Resource Library'], ['مسرد ثنائي اللغة، قائمة تحقق شخصية، وروابط للمراجع والملفات.','A bilingual glossary, a personal checklist and links to references and files.']) +
   `<div class="grid g4" style="margin-bottom:20px">${DATA.resources.map(r=>`<a class="card-link" href="${r.href.startsWith('#/')?A.esc(r.href):'#/library'}" data-jump="${r.href.startsWith('#/')?'':A.esc(r.href.slice(1))}"><h4>${E(L(r.t))}</h4><p>${E(L(r.d))}</p></a>`).join('')}</div>
   <section class="panel" id="checklist"><h2>${I('check')} ${ar()?'قائمة الأمان الشخصي':'Personal security checklist'}</h2><p class="muted">${ar()?'علّم ما طبّقته؛ يُحفظ على جهازك.':'Tick what you have done; saved on your device.'}</p><div id="cl"></div></section>
   <section class="panel" id="glossary" style="margin-top:16px"><h2>${I('lang')} ${ar()?'المسرد ثنائي اللغة':'Bilingual glossary'}</h2><input type="search" id="gs" placeholder="${ar()?'ابحث في المصطلحات':'Search terms'}" aria-label="${ar()?'ابحث في المصطلحات':'Search terms'}" style="max-width:320px;margin-bottom:12px"><table><thead><tr><th>العربية</th><th>English</th><th>${ar()?'التعريف':'Definition'}</th></tr></thead><tbody id="gt"></tbody></table></section>`;
  const drawCl=()=>{ const n=Object.values(done).filter(Boolean).length; A.$('#cl').innerHTML=`<div class="bar" style="margin-bottom:10px"><i style="width:${10*n}%"></i></div>`+DATA.checklist.map((c,i)=>`<label class="switch" style="margin-bottom:6px"><span>${i+1}. ${E(L(c))}</span><input type="checkbox" data-i="${i}" ${done[i]?'checked':''}></label>`).join('');
    A.$$('[data-i]',A.$('#cl')).forEach(c=>c.onchange=()=>{ done[c.dataset.i]=c.checked; A.store.set('checklist', done); drawCl(); }); }; drawCl();
  const drawG=()=>{ const q=A.$('#gs').value.toLowerCase(); A.$('#gt').innerHTML=DATA.glossary.filter(g=>Array.isArray(g)&&g.join(' ').toLowerCase().includes(q)).map(g=>`<tr><td><b>${E(g[0])}</b></td><td lang="en">${E(g[1])}</td><td>${E(ar()?g[2]:g[3])}</td></tr>`).join(''); }; A.$('#gs').oninput=drawG; drawG();
  A.$$('[data-jump]').forEach(a=>{ if(a.dataset.jump) a.onclick=e=>{ e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({behavior:'smooth'}); }; });
});
A.route('downloads', function(app){ const D=(DATA.status.downloads||[]); const BLOB=!!(window.claude&&typeof window.claude.use==='function');
  const groups={}; D.forEach(d=>{ (groups[d.group]=groups[d.group]||[]).push(d); });
  const GN={presentation:['العرض التقديمي','Presentation'],brand:['الهوية البصرية','Brand identity'],docs:['الوثائق','Documentation'],media:['الفيلم التعريفي','Introduction film']};
  app.innerHTML = A.head(['التنزيلات','Downloads'], ['كل ملفات المشروع الجاهزة للتنزيل. الأحجام مأخوذة من الملفات الفعلية.','All project files ready to download. Sizes are taken from the actual files.']) +
   (D.length? Object.entries(groups).map(([g,list])=>`<section class="block" style="margin-top:0"><h2>${E(L(GN[g]||[g,g]))}</h2><div class="grid g3">${list.map(d=>`<a class="card-link" href="${A.url(BLOB&&d.url||d.path)}" data-dl="${A.url(BLOB&&d.url||d.path)}" data-name="${E(d.path.split('/').pop())}"><div class="row" style="justify-content:space-between"><span class="ic">${I(d.icon||'file')}</span><span class="tag">${E(d.type)} · ${E(d.size)}</span></div><h4>${E(L(d.name))}</h4><p>${E(L(d.desc||['','']))}</p></a>`).join('')}</div></section>`).join('') : `<div class="note warn">${ar()?'لم تُضَف ملفات بعد.':'No files have been added yet.'}</div>`) +
   `<div class="note" style="margin-top:16px">${ar()?'تعمل التنزيلات من داخل المنصة. إن لم يظهر مربع الحفظ، افتح المنصة في متصفح على حاسوب.':'Downloads work from inside the platform. If no save prompt appears, open the platform in a browser on a computer.'}</div>`;
  A.$$('[data-dl]').forEach(a=>a.onclick=e=>{ e.preventDefault(); A.save(a.dataset.name, {url:a.dataset.dl}); }); });
A.route('references', function(app){ const by={}; Object.entries(DATA.refs).forEach(([k,r])=>{ (by[r[2]]=by[r[2]]||[]).push([k,r]); });
  app.innerHTML = A.head(['المراجع','References'], [`مصادر رسمية وموثوقة استُخدمت في المحتوى. ${A.t('refsVerified')}: ${DATA.refsVerified}.`,`Official, trusted sources used in the content. ${A.t('refsVerified')}: ${DATA.refsVerified}.`]) +
   `<div class="grid g2">${Object.entries(by).map(([org,list])=>`<div class="panel"><h3>${E(org)}</h3><ul class="clean">${list.map(([k,r])=>`<li><a href="${A.url(r[1])}" target="_blank" rel="noopener">${E(r[0])}</a><br><small class="mono muted">${E(r[1])}</small></li>`).join('')}</ul></div>`).join('')}</div>
   <div class="panel" style="margin-top:16px"><h3>${ar()?'مصادر الأصول المفتوحة':'Open-source assets'}</h3><ul class="clean"><li>Natural Earth (public domain) — world-atlas</li><li>Lucide icons (ISC licence)</li><li>Cairo, IBM Plex Sans Arabic, Inter, Montserrat, JetBrains Mono (SIL Open Font Licence)</li><li>qrcode-generator by Kazuhiko Arase (MIT)</li></ul></div>`; });
A.route('contact', function(app){ const cfg=A.store.get('admin.contact', {email:'', org:['',''] });
  const custom=(A.store.get('admin.content',{})||{}).team;
  app.innerHTML = A.head(['التواصل والفريق','Contact and Team'], ['فريق ZERO TRACE — بلا أثر، صاحب مشروع CYBERNEXUS.','Team ZERO TRACE, the people behind CYBERNEXUS.']) +
   `<div class="grid ${cfg.email?'g2':''}"><div>${A.credits()}
     ${custom&&custom.length?`<div class="panel" style="margin-top:16px"><h3>${I('users')} ${ar()?'الأدوار':'Roles'}</h3><table><tbody>${DATA.team.map(t=>`<tr><th>${E(L(t.r))}</th><td>${E(L(t.n))}</td></tr>`).join('')}</tbody></table></div>`:''}</div>
   ${cfg.email?`<div class="panel"><h3>${I('mail')} ${ar()?'راسلنا':'Write to us'}</h3>
    <form id="cf" class="stack"><label class="f">${ar()?'الاسم':'Name'}<input type="text" id="cn" required maxlength="60"></label><label class="f">${ar()?'الموضوع':'Subject'}<input type="text" id="cs" required maxlength="100"></label><label class="f">${ar()?'الرسالة':'Message'}<textarea id="cm" required maxlength="2000"></textarea></label>
    <button class="btn primary">${I('mail')} ${ar()?'افتح رسالة في تطبيق البريد':'Open in your email app'}</button><p class="muted" style="font-size:.85rem">${ar()?'لا تُرسل الرسالة عبر خادم؛ يفتح الزر تطبيق البريد لديك برسالة جاهزة. إن لم يفتح، راسلنا مباشرة على':'Nothing is sent through a server; the button opens your email app with the message prepared. If it does not open, write to'} <b class="mono">${E(cfg.email)}</b></p></form></div>`:''}</div>`;
  const f=A.$('#cf'); if(f) f.onsubmit=e=>{ e.preventDefault(); location.href=`mailto:${encodeURIComponent(cfg.email)}?subject=${encodeURIComponent(A.$('#cs').value)}&body=${encodeURIComponent(A.$('#cm').value+'\n\n— '+A.$('#cn').value)}`; };
});
})();
