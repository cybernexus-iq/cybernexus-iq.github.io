/* Operating modes: Visitor (guided tour), Presentation (full-screen deck), Administration (local content management). */
(function(){
'use strict';
const A = App, L = x=>A.L(x), E = s=>A.esc(s), I = (n,c)=>A.icon(n,c), ar = ()=>A.lang==='ar';

/* ================================================= VISITOR MODE — guided tour */
const TOUR=[
 ['home',['مرحباً بك في التجربة','Welcome to the experience'],['هذه المنصة رحلة من ثماني مراحل. الشريط المرقّم تحت الكرة الأرضية يوضح مسارك. سأرشدك في جولة قصيرة.','This platform is an eight-stage journey. The numbered strip below the globe shows your path. Let me guide you on a short tour.']],
 ['exhibition',['المعرض الافتراضي','The virtual exhibition'],['تجوّل بين ثماني قاعات. كل قاعة تقودك إلى نشاط مرتبط بها.','Walk through eight halls. Each hall leads to a related activity.']],
 ['academy',['التعلّم التفاعلي','Interactive learning'],['24 وحدة تعليمية. أكمل أسئلة أي وحدة لتُحسب ضمن تقدّمك.','24 learning modules. Answer a module’s questions to count it in your progress.']],
 ['lab',['أنشطة المختبر','Laboratory activities'],['عشر محطات عملية آمنة. ابدأ بكاشف التصيّد.','Ten safe hands-on stations. Start with the Phishing Detector.']],
 ['escape',['التحديات التعليمية','Educational challenges'],['غرفة الهروب: خمسة ألغاز وشهادة في النهاية.','The escape room: five puzzles and a certificate at the end.']],
 ['quiz',['تقييم المعرفة','Knowledge assessment'],['اختبر معرفتك واحصل على نتيجتك الأمنية التعليمية.','Test your knowledge and get your educational Security Score.']],
 ['achievements',['الإنجازات','Achievements'],['اجمع الإنجازات أثناء تقدّمك.','Collect achievements as you progress.']],
 ['library',['الموارد','Resources'],['المسرد وقائمة التحقق الشخصية والمراجع في مكان واحد. انتهت الجولة — استمتع!','The glossary, personal checklist and references in one place. Tour complete — enjoy!']]
];
A.startTour=function(i){ i=i||0; A.store.set('tour', i); location.hash='#/'+TOUR[i][0]; setTimeout(()=>showTour(i), 80); };
function showTour(i){ document.querySelectorAll('.tour').forEach(x=>x.remove()); const s=TOUR[i]; const d=document.createElement('div'); d.className='tour'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Tour');
  d.innerHTML=`<div class="row" style="justify-content:space-between"><span class="tag cyan">${i+1}/${TOUR.length}</span><button class="btn small ghost" data-x aria-label="close">${I('x')}</button></div><h3 style="margin-top:10px">${E(L(s[1]))}</h3><p>${E(L(s[2]))}</p><div class="row">${i>0?`<button class="btn small" data-p>${A.t('prev')}</button>`:''}${i<TOUR.length-1?`<button class="btn small primary" data-n>${A.t('next')}</button>`:`<button class="btn small primary" data-x>${ar()?'إنهاء':'Finish'}</button>`}</div>`;
  document.body.appendChild(d); d.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{ d.remove(); A.store.del('tour'); });
  const n=d.querySelector('[data-n]'); if(n) n.onclick=()=>A.startTour(i+1); const p=d.querySelector('[data-p]'); if(p) p.onclick=()=>A.startTour(i-1); n&&n.focus(); }

/* ================================================= PRESENTATION MODE */
A.route('present', function(app, args){
  const S=DATA.slides; let i=Math.max(0, Math.min(S.length-1, (+args[0]||1)-1)); let notes=A.store.get('deck.notes', true); let t0=null, acc=A.store.get('deck.time',0), run=false;
  app.innerHTML=`<div class="panel"><h1>${ar()?'وضع العرض':'Presentation mode'}</h1><p>${ar()?'يُفتح العرض في وضع ملء الشاشة. اضغط Esc للخروج.':'The deck opens full screen. Press Esc to exit.'}</p><button class="btn primary" id="reopen">${I('presentation')} ${ar()?'افتح العرض':'Open the deck'}</button></div>`;
  const deck=document.createElement('div'); deck.className='deck'+(notes?' notes-on':''); deck.setAttribute('role','dialog'); deck.setAttribute('aria-label','Presentation');
  const secs=Object.keys(DATA.slideSections);
  const url=()=>DATA.siteURL||location.href.split('#')[0];
  const qrSVG=(sz)=>{ try{ const q=qrcode(0,'M'); q.addData(url()); q.make(); return q.createSvgTag({cellSize:sz||4, margin:2, scalable:true}).replace('<svg ','<svg style="background:#fff;border-radius:8px;width:100%;height:auto" '); }catch(e){ return ''; } };
  const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
  const elapsed=()=>acc+(run?(Date.now()-t0)/1000:0);
  const draw=()=>{ const s=S[i]; const end=s.lay==='end';
    deck.className='deck'+(notes?' notes-on':'');
    deck.innerHTML=`<div class="bar-top"><img src="assets/brand/emblem.svg" width="26" alt=""><b class="hide-sm">CYBERNEXUS</b>
      <select id="dsec" aria-label="section" style="max-width:220px">${secs.map(k=>`<option value="${k}" ${s.sec===k?'selected':''}>${E(L(DATA.slideSections[k]))}</option>`).join('')}</select>
      <div class="grow" style="flex:1"><div class="bar"><i style="width:${100*(i+1)/S.length}%"></i></div></div><span class="mono">${i+1}/${S.length}</span>
      <span class="mono" id="dtime" title="timer">${fmt(elapsed())}</span><button class="btn small" id="dtm">${I(run?'pause':'timer')}</button><button class="btn small ghost" id="dtr" title="reset timer">${I('refresh')}</button>
      <button class="btn small" id="dnt" aria-pressed="${notes}">${I('file')} <span class="hide-sm">${ar()?'الملاحظات':'Notes'}</span></button><button class="btn small" id="dqr">${I('qr')}</button><button class="btn small" id="dfs">${I('external')}</button><button class="btn small ghost" id="dx" aria-label="exit">${I('x')}</button></div>
     <div class="stage"><section class="slide" style="background-image:url(assets/img/${s.img}.jpg)">
       ${end?`<div style="display:grid;grid-template-columns:1fr 240px;gap:40px;align-items:center"><div><img src="assets/brand/emblem.svg" width="96" alt=""><h2>${E(L(s.t))}</h2><p style="font-size:1.5rem;color:var(--cyan)">${E(A.t('slogan'))}</p><p class="deck-credits">${ar()?'إعداد فريق':'By team'} <b lang="en" dir="ltr">ZERO TRACE</b> ${ar()?'— بلا أثر':''}<br>${E(ar()?'المؤسس: ':'Founder: ')}${E(L(DATA.project.founder))} · ${E(ar()?'المشرف: ':'Supervisor: ')}${E(L(DATA.project.supervisor))}<br><span class="muted">${E(ar()?'الطلاب المشاركون: ':'Students: ')}${DATA.project.students.map(x=>E(L(x))).join('، ')}</span></p></div><div>${qrSVG(6)}<p class="muted" style="text-align:center">${ar()?'امسح لزيارة المنصة':'Scan to visit the platform'}</p></div></div>`
       :`<div class="en">${E(ar()?s.t[1]:s.t[0])} · ${i+1}</div><h2>${E(L(s.t))}</h2><ul>${s.b.map(b=>`<li>${E(L(b))}</li>`).join('')}</ul>
       <div class="row" style="margin-top:22px"><button class="btn" id="dact">${I('play')} ${ar()?'افتح النشاط المرتبط':'Open related activity'}</button>${s.n&&s.n.q?`<span class="tag cyan" style="white-space:normal">${I('users')} ${E(s.n.q)}</span>`:''}</div>`}
     </section>${notes?`<aside class="notes" dir="rtl" lang="ar"><b>${ar()?'ملاحظات المقدّم':'Presenter notes'} · ${i+1}</b>${[['o','جملة الافتتاح'],['m','الشرح الرئيسي'],['x','مثال داعم'],['k','الفكرة الأهم'],['q','سؤال للجمهور'],['t','الانتقال للشريحة التالية']].map(([k,l])=>`<h5>${l}</h5><p style="margin:0">${E(s.n[k])}</p>`).join('')}${i<S.length-1?`<h5>${ar()?'التالي':'Next'}</h5><p class="muted" style="margin:0">${E(L(S[i+1].t))}</p>`:''}</aside>`:''}</div>
     <div class="bar-bot"><button class="btn" id="dpv" ${i===0?'disabled':''}>${A.t('prev')}</button><button class="btn primary" id="dnx" ${i===S.length-1?'disabled':''}>${A.t('next')}</button><span class="muted hide-sm" style="margin-inline-start:auto">${ar()?'الأسهم أو المسافة للتنقل · N الملاحظات · F ملء الشاشة · Esc خروج':'Arrows/space to move · N notes · F full screen · Esc exit'}</span></div>`;
    const q=id=>deck.querySelector(id);
    q('#dpv').onclick=()=>go(i-1); q('#dnx').onclick=()=>go(i+1); q('#dx').onclick=close; q('#dnt').onclick=()=>{ notes=!notes; A.store.set('deck.notes',notes); draw(); };
    q('#dsec').onchange=e=>go(S.findIndex(x=>x.sec===e.target.value));
    q('#dtm').onclick=()=>{ if(run){ acc+=(Date.now()-t0)/1000; run=false; A.store.set('deck.time',acc); } else { t0=Date.now(); run=true; } draw(); };
    q('#dtr').onclick=()=>{ acc=0; run=false; A.store.set('deck.time',0); draw(); };
    q('#dfs').onclick=()=>{ if(!document.fullscreenElement) deck.requestFullscreen&&deck.requestFullscreen().catch(()=>{}); else document.exitFullscreen(); };
    q('#dqr').onclick=()=>{ const o=document.createElement('div'); o.className='tour'; o.style.maxWidth='300px'; o.innerHTML=`<b>${ar()?'رمز الوصول إلى الموارد':'Resource QR code'}</b><div style="margin:10px 0">${qrSVG(5)}</div><p class="mono" style="font-size:.7rem;word-break:break-all">${E(url())}</p><button class="btn small" data-x>${ar()?'إغلاق':'Close'}</button>`; deck.appendChild(o); o.querySelector('[data-x]').onclick=()=>o.remove(); };
    const da=q('#dact'); if(da) da.onclick=()=>{ close(); location.hash='#/'+s.act; };
  };
  const go=n=>{ if(n<0||n>=S.length) return; i=n; history.replaceState(null,'','#/present/'+(i+1)); draw(); };
  const key=e=>{ if(e.target.closest('select,input')) return; const fwd=ar()?'ArrowLeft':'ArrowRight', back=ar()?'ArrowRight':'ArrowLeft';
    if(e.key===fwd||e.key===' '||e.key==='PageDown'){ e.preventDefault(); go(i+1); } else if(e.key===back||e.key==='PageUp'){ go(i-1); } else if(e.key==='Home') go(0); else if(e.key==='End') go(S.length-1);
    else if(e.key.toLowerCase()==='n'){ notes=!notes; draw(); } else if(e.key.toLowerCase()==='f'){ deck.querySelector('#dfs').click(); } else if(e.key==='Escape' && !document.fullscreenElement) close(); };
  function close(){ if(run){ acc+=(Date.now()-t0)/1000; A.store.set('deck.time',acc);} deck.remove(); document.removeEventListener('keydown', key); document.body.style.overflow=''; }
  const open=()=>{ document.body.appendChild(deck); document.body.style.overflow='hidden'; document.addEventListener('keydown', key); draw(); };
  A.$('#reopen').onclick=open; A.onLeave(close); A.every(()=>{ const t=deck.querySelector('#dtime'); if(t&&run) t.textContent=fmt(elapsed()); }, 500);
  open();
});

/* ================================================= ADMINISTRATION MODE */
async function hash(s){ const b=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join(''); }
const KDF_ITER=310000;
async function kdf(salt, p){ const k=await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveBits']); const b=await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:new TextEncoder().encode(salt), iterations:KDF_ITER}, k, 256); return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join(''); }
function newSalt(){ return Array.from(crypto.getRandomValues(new Uint8Array(16))).map(x=>x.toString(16).padStart(2,'0')).join(''); }
async function makeAccount(u, role, p){ const salt=newSalt(); return {u, role, salt, alg:'pbkdf2', it:KDF_ITER, h:await kdf(salt,p)}; }
function same(a,b){ if(a.length!==b.length) return false; let r=0; for(let i=0;i<a.length;i++) r|=a.charCodeAt(i)^b.charCodeAt(i); return r===0; }
async function verify(a, p){ if(a.alg==='pbkdf2') return same(a.h, await kdf(a.salt,p));
  if(same(a.h, await hash(a.salt+p))){ const up=await makeAccount(a.u, a.role, p); const ac=(A.store.get('admin.accounts',[])||[]).map(x=>x.u===a.u?up:x); A.store.set('admin.accounts',ac); return true; } return false; }
const accounts=()=>A.store.get('admin.accounts', []);
const session=()=>{ const s=A.store.get('admin.session', null); return s && s.exp>Date.now() ? s : null; };
const overrides=()=>A.store.get('admin.content', {});
const saveO=(o, msg)=>{ A.store.set('admin.content', o); A.toast((msg||(ar()?'تم الحفظ':'Saved'))+' — '+(ar()?'يُعاد التحميل لتطبيق التغييرات':'reloading to apply changes')); setTimeout(()=>location.reload(), 900); };

A.route('admin', function(app, args){
  const s=session();
  if(!s) return loginView(app);
  const isAdmin=s.role==='admin';
  const TABS=[['lessons',['الدروس','Lessons']],['glossary',['المسرد','Glossary']],['quiz',['الأسئلة','Quiz']],['scen',['السيناريوهات','Scenarios']],['refs',['المراجع','References']],['res',['الموارد','Resources']],['halls',['المعرض','Exhibition']],['team',['الفريق والتواصل','Team & contact']]].concat(isAdmin?[['status',['حالة المشروع','Project status']],['acc',['الحسابات','Accounts']],['backup',['النسخ والاستعادة','Backup & restore']]]:[]);
  const tab=TABS.find(t=>t[0]===args[0])?args[0]:'lessons';
  app.innerHTML = A.head(['وضع الإدارة','Administration Mode'], ['إدارة محتوى المنصة محلياً. تُحفظ التعديلات في هذا المتصفح ويمكن تصديرها.','Manage platform content locally. Changes are saved in this browser and can be exported.']) +
   `<div class="row" style="justify-content:space-between;margin:-8px 0 14px"><span class="tag ${isAdmin?'purple':'cyan'}">${I('user')} ${E(s.u)} · ${isAdmin?(ar()?'مسؤول':'Administrator'):(ar()?'محرر':'Editor')}</span><button class="btn small" id="lo">${I('logout')} ${ar()?'تسجيل الخروج':'Sign out'}</button></div>
   <div class="note warn" style="margin-bottom:14px">${ar()?'تنبيه أمني: هذه صلاحيات محلية داخل المتصفح لتنظيم العمل في المعرض، وليست حماية خادمية. أي شخص يملك الجهاز يمكنه مسح بيانات المتصفح. لا تخزّن هنا معلومات سرية.':'Security note: these are local, in-browser permissions to organize exhibition work, not server-side protection. Anyone with the device can clear browser data. Do not store secrets here.'}</div>
   <div class="tabs" role="tablist">${TABS.map(([k,l])=>`<a role="tab" class="btn small ${k===tab?'primary':'ghost'}" style="margin:0 2px 8px 0" href="#/admin/${k}" aria-selected="${k===tab}">${E(L(l))}</a>`).join('')}</div><div id="ad"></div>`;
  A.$('#lo').onclick=()=>{ A.store.del('admin.session'); A.render(); };
  const el=A.$('#ad'); const o=overrides();
  const bi=(id,lab,v,ta)=>`<div class="grid g2"><label class="f">${E(lab)} (AR)${ta?`<textarea id="${id}_ar" dir="rtl">${E(v?v[0]:'')}</textarea>`:`<input type="text" id="${id}_ar" dir="rtl" value="${E(v?v[0]:'')}">`}</label><label class="f">${E(lab)} (EN)${ta?`<textarea id="${id}_en" dir="ltr">${E(v?v[1]:'')}</textarea>`:`<input type="text" id="${id}_en" dir="ltr" value="${E(v?v[1]:'')}">`}</label></div>`;
  const gv=id=>[A.$('#'+id+'_ar').value.trim(), A.$('#'+id+'_en').value.trim()];
  const V={
   lessons(){ el.innerHTML=`<div class="grid g2"><div class="panel admin-list">${DATA.academy.map(m=>`<div class="it"><span>${E(L(m.title))}</span><button class="btn small" data-e="${m.id}">${I('edit')} ${ar()?'تعديل':'Edit'}</button></div>`).join('')}</div><div class="panel" id="ed"><p class="muted">${ar()?'اختر درساً لتعديله، أو أضف درساً جديداً.':'Pick a lesson to edit, or add a new one.'}</p><button class="btn primary" id="nw">${I('plus')} ${ar()?'درس جديد':'New lesson'}</button></div></div>`;
     const form=(m,isNew)=>{ A.$('#ed').innerHTML=`<h3>${isNew?(ar()?'درس جديد':'New lesson'):E(L(m.title))}</h3>${isNew?`<label class="f">ID (latin, no spaces)<input type="text" id="mid" pattern="[a-z0-9-]+"></label>`:''}${bi('t',ar()?'العنوان':'Title',m&&m.title)}${bi('i',ar()?'المقدمة':'Introduction',m&&m.intro,1)}${bi('d',ar()?'التعريف':'Definition',m&&m.def,1)}${bi('s',ar()?'الملخص':'Summary',m&&m.summary,1)}<button class="btn primary" id="sv" style="margin-top:10px">${I('save')} ${ar()?'احفظ':'Save'}</button>`;
       A.$('#sv').onclick=()=>{ const t=gv('t'); if(!t[0]||!t[1]){ A.toast(ar()?'العنوان مطلوب باللغتين.':'Title is required in both languages.'); return; }
         if(isNew){ const id=A.$('#mid').value.trim().toLowerCase(); if(!/^[a-z0-9-]{2,}$/.test(id)||DATA.academy.find(x=>x.id===id)){ A.toast(ar()?'معرّف غير صالح أو مستخدم.':'Invalid or existing ID.'); return; }
           o.academyNew=(o.academyNew||[]).concat([{id, icon:'book', level:1, title:t, intro:gv('i'), def:gv('d'), explain:[gv('d')], why:[], examples:[], diagram:null, terms:[], summary:gv('s'), quiz:[], refs:[]}]); }
         else { o.academy=o.academy||{}; o.academy[m.id]={title:t, intro:gv('i'), def:gv('d'), summary:gv('s')}; }
         saveO(o); }; };
     A.$$('[data-e]').forEach(b=>b.onclick=()=>form(DATA.academy.find(m=>m.id===b.dataset.e))); A.$('#nw').onclick=()=>form(null,true); },
   glossary(){ const G=DATA.glossary.slice(); el.innerHTML=`<div class="panel"><table><thead><tr><th>AR</th><th>EN</th><th></th></tr></thead><tbody>${G.map((g,i)=>`<tr><td>${E(g[0])}</td><td>${E(g[1])}</td><td><button class="btn small danger" data-d="${i}">${I('trash')}</button></td></tr>`).join('')}</tbody></table></div>
     <div class="panel" style="margin-top:14px"><h3>${ar()?'إضافة مصطلح':'Add a term'}</h3><div class="grid g2"><label class="f">AR<input type="text" id="g0" dir="rtl"></label><label class="f">EN<input type="text" id="g1"></label></div>${bi('gd',ar()?'التعريف':'Definition')}<button class="btn primary" id="ga" style="margin-top:10px">${I('plus')} ${ar()?'أضف':'Add'}</button></div>`;
     A.$$('[data-d]').forEach(b=>b.onclick=()=>{ G.splice(+b.dataset.d,1); o.glossary=G; saveO(o); });
     A.$('#ga').onclick=()=>{ const d=gv('gd'); const a=A.$('#g0').value.trim(), b=A.$('#g1').value.trim(); if(!a||!b) return A.toast(ar()?'أدخل المصطلح باللغتين.':'Enter the term in both languages.'); G.push([a,b,d[0],d[1]]); o.glossary=G; saveO(o); }; },
   quiz(){ el.innerHTML=`<div class="panel"><input type="search" id="qs" placeholder="${ar()?'ابحث في الأسئلة':'Search questions'}" aria-label="${ar()?'ابحث في الأسئلة':'Search questions'}" style="max-width:300px"><div class="admin-list" id="ql" style="margin-top:10px"></div></div>
     <div class="panel" style="margin-top:14px"><h3>${ar()?'سؤال جديد':'New question'}</h3><div class="grid g2"><label class="f">${ar()?'الفئة':'Category'}<select id="qc">${Object.entries(DATA.quizCats).map(([k,l])=>`<option value="${k}">${E(L(l))}</option>`).join('')}</select></label><label class="f">${ar()?'المستوى':'Level'}<select id="qd"><option>1</option><option>2</option><option>3</option></select></label></div>
     ${bi('qq',ar()?'السؤال':'Question')}${[0,1,2,3].map(k=>bi('qo'+k,(ar()?'الخيار ':'Option ')+(k+1))).join('')}<label class="f">${ar()?'رقم الإجابة الصحيحة':'Correct option number'}<select id="qa"><option value="0">1</option><option value="1">2</option><option value="2">3</option><option value="3">4</option></select></label>${bi('qe',ar()?'الشرح':'Explanation',null,1)}<button class="btn primary" id="qadd" style="margin-top:10px">${I('plus')} ${ar()?'أضف السؤال':'Add question'}</button></div>`;
     const base=DATA.quiz; const draw=()=>{ const q=A.$('#qs').value.toLowerCase(); A.$('#ql').innerHTML=base.map((x,i)=>({x,i})).filter(({x})=>x.q.join(' ').toLowerCase().includes(q)).map(({x,i})=>`<div class="it"><span><span class="tag">${E(L(DATA.quizCats[x.c]))}</span> ${E(L(x.q))}</span><button class="btn small danger" data-d="${i}">${I('trash')}</button></div>`).join('');
       A.$$('[data-d]').forEach(b=>b.onclick=async()=>{ if(!await A.ask(ar()?'حذف هذا السؤال؟':'Delete this question?')) return; const i=+b.dataset.d; const added=(o.quizAdd||[]).length; const baseLen=base.length-added; if(i>=baseLen){ o.quizAdd.splice(i-baseLen,1); } else { const orig=A.origQuizIndex(i); o.quizDel=(o.quizDel||[]).concat([orig]); } saveO(o); }); };
     A.$('#qs').oninput=draw; draw();
     A.$('#qadd').onclick=()=>{ const q=gv('qq'), opts=[0,1,2,3].map(k=>gv('qo'+k)); if(!q[0]||!q[1]||opts.some(x=>!x[0]||!x[1])) return A.toast(ar()?'املأ السؤال والخيارات الأربعة باللغتين.':'Fill the question and all four options in both languages.');
       o.quizAdd=(o.quizAdd||[]).concat([{c:A.$('#qc').value, d:+A.$('#qd').value, q, o:opts, a:+A.$('#qa').value, e:gv('qe')}]); saveO(o); }; },
   scen(){ el.innerHTML=`<div class="grid g2"><div class="panel admin-list">${DATA.scenarios.map(s=>`<div class="it"><span>${E(L(s.t))}</span><button class="btn small" data-e="${s.id}">${I('edit')}</button></div>`).join('')}</div><div class="panel" id="ed"><p class="muted">${ar()?'اختر سيناريو لتعديل عنوانه وقصته وهدفه.':'Pick a scenario to edit its title, story and objective.'}</p></div></div>`;
     A.$$('[data-e]').forEach(b=>b.onclick=()=>{ const s=DATA.scenarios.find(x=>x.id===b.dataset.e); A.$('#ed').innerHTML=`${bi('t',ar()?'العنوان':'Title',s.t)}${bi('s',ar()?'القصة':'Story',s.story,1)}${bi('g',ar()?'الهدف':'Objective',s.goal)}<button class="btn primary" id="sv">${I('save')} ${ar()?'احفظ':'Save'}</button>`;
       A.$('#sv').onclick=()=>{ o.scen=o.scen||{}; o.scen[s.id]={t:gv('t'), story:gv('s'), goal:gv('g')}; saveO(o); }; }); },
   refs(){ el.innerHTML=`<div class="panel admin-list">${Object.entries(DATA.refs).map(([k,r])=>`<div class="it"><span><b class="mono">${k}</b> ${E(r[0])}</span><a href="${A.url(r[1])}" target="_blank" rel="noopener">${I('external')}</a></div>`).join('')}</div>
     <div class="panel" style="margin-top:14px"><h3>${ar()?'إضافة مرجع':'Add a reference'}</h3><div class="grid g2"><label class="f">Key<input type="text" id="rk"></label><label class="f">${ar()?'الجهة':'Organization'}<input type="text" id="ro"></label></div><label class="f">${ar()?'العنوان':'Title'}<input type="text" id="rt"></label><label class="f">URL (https://)<input type="text" id="ru"></label><button class="btn primary" id="ra" style="margin-top:10px">${I('plus')} ${ar()?'أضف':'Add'}</button></div>`;
     A.$('#ra').onclick=()=>{ const k=A.$('#rk').value.trim(), u=A.$('#ru').value.trim(); if(!/^[a-z0-9]+$/i.test(k)||!/^https:\/\//.test(u)) return A.toast(ar()?'المفتاح بحروف لاتينية والرابط يبدأ بـ https://':'Key must be alphanumeric and URL must start with https://'); o.refsAdd=Object.assign(o.refsAdd||{}, {[k]:[A.$('#rt').value.trim()||u, u, A.$('#ro').value.trim()||'—']}); saveO(o); }; },
   res(){ const R=DATA.resources.slice(); el.innerHTML=`<div class="panel">${R.map((r,i)=>`<div class="panel flat" style="margin-bottom:10px">${bi('r'+i,ar()?'العنوان':'Title',r.t)}${bi('rd'+i,ar()?'الوصف':'Description',r.d)}<label class="f">Link<input type="text" id="rh${i}" value="${E(r.href)}"></label><button class="btn small danger" data-d="${i}" style="margin-top:8px">${I('trash')}</button></div>`).join('')}<div class="row"><button class="btn" id="radd">${I('plus')} ${ar()?'مورد جديد':'New resource'}</button><button class="btn primary" id="rsv">${I('save')} ${ar()?'احفظ الكل':'Save all'}</button></div></div>`;
     const collect=()=>R.map((r,i)=>({k:r.k||('r'+i), t:gv('r'+i), d:gv('rd'+i), href:A.$('#rh'+i).value.trim()}));
     A.$$('[data-d]').forEach(b=>b.onclick=()=>{ const all=collect(); all.splice(+b.dataset.d,1); o.resources=all; saveO(o); });
     A.$('#radd').onclick=()=>{ const all=collect(); all.push({k:'new'+Date.now(), t:['مورد جديد','New resource'], d:['',''], href:'#/library'}); o.resources=all; saveO(o); };
     A.$('#rsv').onclick=()=>{ o.resources=collect(); saveO(o); }; },
   halls(){ el.innerHTML=`<div class="panel">${DATA.halls.map(h=>`<div class="panel flat" style="margin-bottom:10px"><b>${E(h.k)}</b>${bi('h_'+h.k,ar()?'العنوان':'Title',h.t)}${bi('hd_'+h.k,ar()?'الوصف':'Description',h.d,1)}</div>`).join('')}<button class="btn primary" id="hsv">${I('save')} ${ar()?'احفظ':'Save'}</button></div>`;
     A.$('#hsv').onclick=()=>{ o.halls={}; DATA.halls.forEach(h=>o.halls[h.k]={t:gv('h_'+h.k), d:gv('hd_'+h.k)}); saveO(o); }; },
   team(){ const T=DATA.team.slice(); const cfg=A.store.get('admin.contact',{email:''}); el.innerHTML=`<div class="panel">${T.map((t,i)=>`<div class="panel flat" style="margin-bottom:10px">${bi('tr'+i,ar()?'الدور':'Role',t.r)}${bi('tn'+i,ar()?'الاسم':'Name',t.n)}</div>`).join('')}<div class="row"><button class="btn" id="tadd">${I('plus')} ${ar()?'عضو جديد':'New member'}</button></div>
     <label class="f" style="margin-top:14px">${ar()?'بريد التواصل':'Contact email'}<input type="text" id="ce" value="${E(cfg.email)}" placeholder="name@example.org"></label><button class="btn primary" id="tsv" style="margin-top:10px">${I('save')} ${ar()?'احفظ':'Save'}</button></div>`;
     const collect=()=>T.map((t,i)=>({r:gv('tr'+i), n:gv('tn'+i)}));
     A.$('#tadd').onclick=()=>{ o.team=collect().concat([{r:['دور','Role'], n:['اسم','Name']}]); saveO(o); };
     A.$('#tsv').onclick=()=>{ const e=A.$('#ce').value.trim(); if(e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return A.toast(ar()?'صيغة البريد غير صحيحة.':'Invalid email format.'); A.store.set('admin.contact',{email:e}); o.team=collect(); saveO(o); }; },
   status(){ const P=A.store.get('admin.pending',[]); el.innerHTML=`<div class="panel"><h3>${ar()?'ميزات معلّقة (يدوية)':'Pending features (manual)'}</h3><p class="muted">${ar()?'تظهر في لوحة Cyber Command إلى جانب نتائج الفحص الآلي، ولا تغيّر نتائج الفحص.':'Shown in Cyber Command next to automated results; they never alter the automated results.'}</p>${P.map((x,i)=>`<div class="it row" style="justify-content:space-between"><span>${E(x)}</span><button class="btn small danger" data-d="${i}">${I('trash')}</button></div>`).join('')}<div class="row" style="margin-top:10px"><input type="text" id="pn" placeholder="${ar()?'وصف الميزة':'Feature description'}" aria-label="${ar()?'وصف الميزة':'Feature description'}"><button class="btn primary" id="pa">${I('plus')}</button></div>
     <h3 style="margin-top:20px">${ar()?'آخر فحص آلي':'Latest automated check'}</h3><p class="mono">${E(DATA.status.generated||'—')}</p><p>${DATA.status.tests?`${DATA.status.tests.passed}/${DATA.status.tests.total}`:'—'}</p></div>`;
     A.$$('[data-d]').forEach(b=>b.onclick=()=>{ P.splice(+b.dataset.d,1); A.store.set('admin.pending',P); A.render(); });
     A.$('#pa').onclick=()=>{ const v=A.$('#pn').value.trim(); if(v){ P.push(v); A.store.set('admin.pending',P); A.render(); } }; },
   acc(){ const AC=accounts(); el.innerHTML=`<div class="panel"><table><thead><tr><th>${ar()?'المستخدم':'User'}</th><th>${ar()?'الدور':'Role'}</th><th></th></tr></thead><tbody>${AC.map((a,i)=>`<tr><td>${E(a.u)}</td><td>${a.role}</td><td>${a.u!==s.u?`<button class="btn small danger" data-d="${i}">${I('trash')}</button>`:''}</td></tr>`).join('')}</tbody></table></div>
     <div class="panel" style="margin-top:14px"><h3>${ar()?'إضافة حساب':'Add account'}</h3><div class="grid g3"><label class="f">${ar()?'اسم المستخدم':'Username'}<input type="text" id="nu"></label><label class="f">${ar()?'رمز المرور (10 أحرف على الأقل)':'Passcode (10+ chars)'}<input type="password" id="np"></label><label class="f">${ar()?'الدور':'Role'}<select id="nr"><option value="editor">${ar()?'محرر — المحتوى فقط':'Editor — content only'}</option><option value="admin">${ar()?'مسؤول — كل الصلاحيات':'Administrator — all permissions'}</option></select></label></div><button class="btn primary" id="na" style="margin-top:10px">${I('plus')} ${ar()?'أنشئ':'Create'}</button></div>`;
     A.$$('[data-d]').forEach(b=>b.onclick=()=>{ const ac=accounts(); ac.splice(+b.dataset.d,1); A.store.set('admin.accounts',ac); A.render(); });
     A.$('#na').onclick=async()=>{ const u=A.$('#nu').value.trim(), p=A.$('#np').value; if(!u||p.length<10||accounts().find(a=>a.u===u)) return A.toast(ar()?'اسم مستخدم فريد ورمز من 10 أحرف على الأقل.':'Unique username and a passcode of at least 10 characters.'); const ac=accounts(); ac.push(await makeAccount(u, A.$('#nr').value, p)); A.store.set('admin.accounts',ac); A.render(); }; },
   backup(){ el.innerHTML=`<div class="panel"><h3>${ar()?'تصدير المحتوى المعدّل':'Export edited content'}</h3><button class="btn" id="bx">${I('download')} JSON</button>
     <h3 style="margin-top:18px">${ar()?'استيراد':'Import'}</h3><input type="file" id="bi" accept="application/json"><h3 style="margin-top:18px">${ar()?'إعادة المحتوى الأصلي':'Restore original content'}</h3><button class="btn danger" id="br">${I('refresh')} ${ar()?'احذف كل التعديلات':'Remove all edits'}</button></div>`;
     A.$('#bx').onclick=()=>{ const data={content:overrides(), contact:A.store.get('admin.contact',null), pending:A.store.get('admin.pending',[])}; A.save('cyber-admin-content.json', JSON.stringify(data,null,2)); };
     A.$('#bi').onchange=e=>{ const f=e.target.files[0]; if(!f) return; f.text().then(t=>{ try{ const d=JSON.parse(t); if(typeof d!=='object'||!d.content) throw 0; if(d.contact) A.store.set('admin.contact',d.contact); if(d.pending) A.store.set('admin.pending',d.pending); saveO(d.content, ar()?'تم الاستيراد':'Imported'); }catch(err){ A.toast(ar()?'ملف غير صالح.':'Invalid file.'); } }); };
     A.$('#br').onclick=async()=>{ if(await A.ask(ar()?'حذف كل تعديلات المحتوى؟':'Remove all content edits?')){ A.store.del('admin.content'); location.reload(); } }; }
  };
  V[tab]();
});
/* map displayed quiz index -> index in the original bank (accounts for prior deletions) */
A.origQuizIndex=function(i){ const del=(A.store.get('admin.content',{}).quizDel||[]).slice().sort((a,b)=>a-b); let idx=i; for(const d of del){ if(d<=idx) idx++; } return idx; };

function loginView(app){
  const AC=accounts(); const first=!AC.length;
  app.innerHTML = A.head(['وضع الإدارة','Administration Mode'], first?['لا يوجد حساب بعد. أنشئ حساب المسؤول الأول على هذا الجهاز.','No account yet. Create the first administrator account on this device.']:['سجّل الدخول لإدارة المحتوى.','Sign in to manage content.']) +
   `<div class="panel" style="max-width:460px"><form id="lf" class="stack"><label class="f">${ar()?'اسم المستخدم':'Username'}<input type="text" id="u" autocomplete="username" required></label><label class="f">${ar()?'رمز المرور':'Passcode'}${first?(ar()?' (10 أحرف على الأقل)':' (at least 10 characters)'):''}<input type="password" id="p" autocomplete="${first?'new-password':'current-password'}" required></label>
   <button class="btn primary">${I(first?'plus':'lock')} ${first?(ar()?'أنشئ حساب المسؤول':'Create administrator'):(ar()?'دخول':'Sign in')}</button><div id="le"></div></form>
   <p class="muted" style="font-size:.85rem;margin-top:12px">${ar()?'لا يُحفظ رمز المرور نفسه؛ تُحفظ بصمته فقط (PBKDF2-SHA-256، ‏310٬000 دورة، مع ملح عشوائي) في هذا المتصفح. بعد 5 محاولات خاطئة يُقفل الدخول مؤقتاً، وتتضاعف مدة القفل مع التكرار. هذه حماية محلية لمنصة تعليمية ثابتة، وليست بديلاً عن نظام دخول على خادم.':'The passcode itself is never stored; only a PBKDF2-SHA-256 fingerprint (310,000 rounds, random salt) is kept in this browser. After 5 wrong attempts sign-in is locked temporarily, and the lock doubles on repeat. This is local protection for a static learning platform, not a replacement for server-side sign-in.'}</p></div>`;
  let fails=A.store.get('admin.fails',{n:0,until:0});
  A.$('#lf').onsubmit=async e=>{ e.preventDefault(); const u=A.$('#u').value.trim(), p=A.$('#p').value;
    if(Date.now()<fails.until){ A.$('#le').innerHTML=`<div class="feedback bad">${(m=>ar()?`محاولات كثيرة. حاول بعد ${m} دقيقة.`:`Too many attempts. Try again in ${m} min.`)(Math.ceil((fails.until-Date.now())/60e3))}</div>`; return; }
    if(first){ if(p.length<10||!u) { A.$('#le').innerHTML=`<div class="feedback bad">${ar()?'رمز المرور قصير.':'Passcode too short.'}</div>`; return; } A.store.set('admin.accounts',[await makeAccount(u,'admin',p)]); A.store.set('admin.session',{u, role:'admin', exp:Date.now()+2*3600e3}); A.render(); return; }
    const a=AC.find(x=>x.u===u); if(a && await verify(a,p)){ A.store.set('admin.fails',{n:0,until:0,k:0}); A.store.set('admin.session',{u, role:a.role, exp:Date.now()+2*3600e3}); A.render(); }
    else { fails.n++; if(fails.n>=5){ const k=(fails.k||0)+1; fails={n:0, k, until:Date.now()+Math.min(30*60e3, 60e3*Math.pow(2,k-1))}; } A.store.set('admin.fails',fails); A.$('#le').innerHTML=`<div class="feedback bad">${ar()?'بيانات الدخول غير صحيحة.':'Incorrect credentials.'}</div>`; } };
}
})();
