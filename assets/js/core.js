/* Core: i18n, storage, router, progress, achievements, search, helpers. */
(function(){
'use strict';
const mem = {};
/* Admin-editable text is cleaned on every read: no HTML tags, no script/data URLs. */
function clean(v, depth){ depth=depth||0; if(depth>12) return null;
  if(typeof v==='string') return v.replace(/<[^>]*>?/g,'').replace(/[<>]/g,'').replace(/^\s*(javascript|data|vbscript)\s*:/i,'');
  if(Array.isArray(v)) return v.map(x=>clean(x,depth+1));
  if(v && typeof v==='object'){ const o={}; for(const [k,x] of Object.entries(v)){ if(k==='__proto__'||k==='constructor'||k==='prototype') continue; o[k]=clean(x,depth+1); } return o; }
  return v; }
const CLEAN_KEYS = ['admin.content','admin.contact','admin.pending'];
const store = {
  get(k, d){ let v; try{ const r = localStorage.getItem('cyx.'+k); v = r===null ? (k in mem ? mem[k] : d) : JSON.parse(r); }catch(e){ v = k in mem ? mem[k] : d; } return CLEAN_KEYS.includes(k) ? clean(v) : v; },
  set(k, v){ mem[k]=v; try{ localStorage.setItem('cyx.'+k, JSON.stringify(v)); }catch(e){} },
  del(k){ delete mem[k]; try{ localStorage.removeItem('cyx.'+k); }catch(e){} }
};

const UI = {
 tagline:['مشروع الأمن السيبراني','Cybersecurity Project'],
 slogan:['حماية العالم الرقمي تبدأ بالمعرفة.','Protecting the digital world starts with knowledge.'],
 search:['ابحث في الدروس والتهديدات والمصطلحات…','Search lessons, threats and terms…'],
 visitor:['زائر','Visitor'], present:['عرض','Present'], admin:['إدارة','Admin'],
 start:['ابدأ الجولة','Start the tour'], explore:['استكشف','Explore'], open:['افتح','Open'], back:['رجوع','Back'], next:['التالي','Next'], prev:['السابق','Previous'],
 complete:['أكملتُ هذا الدرس','Mark lesson complete'], completed:['مكتمل','Completed'], retry:['أعد المحاولة','Try again'], check:['تحقق','Check'], reset:['إعادة ضبط','Reset'],
 sim:['محاكاة تعليمية — بيانات خيالية','Educational simulation — fictional data'],
 noResults:['لا نتائج. جرّب كلمة أخرى مثل "تصيّد" أو "MFA".','No results. Try another word such as "phishing" or "MFA".'],
 foot:['مشروع تعليمي. كل السيناريوهات والبيانات في المحاكاة خيالية وآمنة.','An educational project. All simulation scenarios and data are fictional and safe.'],
 refsVerified:['تم التحقق من الروابط','Links verified'],
 achUnlocked:['إنجاز جديد','Achievement unlocked']
};
const NAV = [
 {g:['المسار','Journey'], items:[['home','home',['الرئيسية','Home']],['about','info',['عن المشروع','About the Project']],['exhibition','exhibition',['المعرض الافتراضي','Virtual Exhibition']],['timeline','timeline',['الخط الزمني','Cybersecurity Timeline']],['map','globe',['خريطة التهديدات العالمية','Global Threat Map']],['graph','graph',['شبكة المعرفة','Knowledge Graph']]]},
 {g:['تعلّم','Learn'], items:[['academy','academy',['أكاديمية الأمن السيبراني','Cybersecurity Academy']],['threats','threat',['مركز استخبارات التهديدات','Threat Intelligence Center']],['defense','defense',['مركز الدفاع','Defense Center']],['ai','ai',['مركز الذكاء الاصطناعي','Artificial Intelligence Center']],['careers','career',['مركز المهن','Career Center']]]},
 {g:['تدرّب','Practise'], items:[['lab','lab',['المختبر الافتراضي','Virtual Laboratory']],['soc','soc',['محاكي مركز العمليات','SOC Simulator']],['escape','escape',['غرفة الهروب السيبرانية','Cyber Escape Room']],['forensics','forensics',['التحقيق الجنائي الرقمي','Digital Forensics']],['scenarios','scenario',['محرك السيناريوهات','Scenario Engine']],['hvd','vs',['المهاجم مقابل المدافع','Hacker vs Defender']],['quiz','quiz',['الاختبار التفاعلي','Interactive Quiz']]]},
 {g:['التحكم','Control'], items:[['command','command',['القيادة السيبرانية','Cyber Command']],['achievements','trophy',['إنجازاتي','My Achievements']],['present','presentation',['وضع العرض','Presentation Mode']],['admin','admin',['وضع الإدارة','Administration Mode']]]},
 {g:['الموارد','Resources'], items:[['library','library',['مكتبة الموارد','Resource Library']],['downloads','download',['التنزيلات','Downloads']],['references','book',['المراجع','References']],['contact','contact',['التواصل والفريق','Contact and Team']]]}
];

const App = window.App = {
  store, UI, NAV, routes:{}, lang: store.get('lang','ar'), mode: store.get('mode','visitor'),
  L(x){ if(x==null) return ''; if(Array.isArray(x) && x.length===2 && typeof x[0]==='string' && typeof x[1]==='string') return this.lang==='ar'?x[0]:x[1]; return x; },
  t(k){ return this.L(UI[k]) || k; },
  icon(n, cls){ return `<svg class="i ${cls||''}" aria-hidden="true"><use href="#i-${n}"/></svg>`; },
  esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  url(u){ u=String(u==null?'':u).trim(); return /^(https?:\/\/|mailto:|#\/|assets\/|downloads\/|\/_blob\/[a-f0-9]+$)/i.test(u) ? this.esc(u) : '#'; },
  $(s, r){ return (r||document).querySelector(s); }, $$(s, r){ return Array.from((r||document).querySelectorAll(s)); },
  route(name, fn){ this.routes[name]=fn; },
  go(h){ location.hash = '#/'+h; },
  toast(msg){ const d=document.createElement('div'); d.className='toast'; d.setAttribute('role','status'); d.innerHTML=msg; document.body.appendChild(d); setTimeout(()=>d.remove(), 4200); },
  framed: (()=>{ try{ return window.self!==window.top; }catch(e){ return true; } })(),
  /* Save a file: uses the host's downloads capability when embedded, a normal download otherwise. data: Blob | string | {url} */
  async save(name, data){
    try{ if(data && data.url){ const r=await fetch(data.url); if(!r.ok) throw new Error('fetch '+r.status); data=await r.blob(); } }
    catch(e){ this.toast(this.lang==='ar'?'تعذّر تحميل الملف.':'The file could not be loaded.'); return false; }
    let ns=null;
    try{ if(window.claude && typeof window.claude.use==='function') ns = await Promise.race([window.claude.use('downloads'), new Promise(r=>setTimeout(()=>r(null), 10000))]); }catch(e){ ns=null; }
    if(ns){ try{ await ns.save({filename:name, data}); return true; }
      catch(e){ const c=e&&e.code; if(c==='declined') return false;
        this.toast(c==='host_unavailable'?(this.lang==='ar'?'هذا التطبيق لا يستطيع حفظ الملفات. افتح المنصة في متصفح أو على حاسوب.':'This app cannot save files. Open the platform in a browser or on a computer.'):c==='rate_limited'?(this.lang==='ar'?'هناك طلب حفظ مفتوح بالفعل. انتظر ثم أعد المحاولة.':'A save prompt is already open. Wait, then try again.'):(this.lang==='ar'?'الحفظ غير متاح في هذا العرض.':'Saving is unavailable in this view.')); return false; } }
    const blob = data instanceof Blob ? data : new Blob([data]); const u=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=u; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u), 4000); return true;
  },
  /* In-page confirmation dialog (browser confirm() is blocked in sandboxed frames) */
  ask(msg){ return new Promise(res=>{ const d=document.createElement('div'); d.className='tour'; d.setAttribute('role','alertdialog'); d.style.cssText='inset:auto;left:50%;top:30%;transform:translateX(-50%);max-width:420px';
    d.innerHTML=`<p style="margin:0 0 12px">${this.esc(msg)}</p><div class="row"><button class="btn danger" data-y>${this.lang==='ar'?'نعم، تابع':'Yes, continue'}</button><button class="btn" data-n>${this.lang==='ar'?'إلغاء':'Cancel'}</button></div>`;
    document.body.appendChild(d); const done=v=>{ d.remove(); res(v); }; d.querySelector('[data-y]').onclick=()=>done(true); d.querySelector('[data-n]').onclick=()=>done(false); d.querySelector('[data-n]').focus(); }); },
  /* Save an element as a standalone HTML report (print is blocked in sandboxed frames) */
  saveReport(el, name){ const css=`body{font-family:"Segoe UI",Tahoma,Arial,sans-serif;background:#fff;color:#0B1F3A;max-width:900px;margin:30px auto;padding:0 20px;line-height:1.6}table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #ccd;padding:6px 8px;text-align:start}img{max-width:60px}.sim,.tag,.sev{border:1px solid #99a;border-radius:6px;padding:1px 6px;font-size:.8em}button,.no-print{display:none}`;
    const html=`<!DOCTYPE html><html lang="${this.lang}" dir="${this.lang==='ar'?'rtl':'ltr'}"><head><meta charset="utf-8"><title>${this.esc(name)}</title><style>${css}</style></head><body>${el.innerHTML.replace(/<svg class="i[\s\S]*?<\/svg>/g,'').replace(/<img[^>]*>/g,'')}<p style="color:#667;font-size:.8em">CYBERNEXUS — Cybersecurity Project</p></body></html>`;
    return this.save(name+'.html', new Blob([html],{type:'text/html'})); },
  printBtn(id){ return this.framed?'':`<button class="btn no-print" onclick="window.print()">${this.icon('file')} ${this.lang==='ar'?'اطبع':'Print'}</button>`; },
  timers:[], every(fn, ms){ const id=setInterval(fn, ms); this.timers.push(id); return id; },
  cleanups:[], onLeave(fn){ this.cleanups.push(fn); },
  head(title, sub, crumbs){
    const c = crumbs ? `<div class="crumb">${crumbs.map(([h,l])=>h?`<a href="#/${h}">${this.esc(this.L(l))}</a>`:this.esc(this.L(l))).join(' / ')}</div>` : '';
    return `<header class="pagehead">${c}<h1>${this.esc(this.L(title))}</h1>${sub?`<p>${this.esc(this.L(sub))}</p>`:''}</header>`;
  },
  refLinks(ids){ return `<ul class="clean">${ids.map(id=>{const r=DATA.refs[id]; return r?`<li><a href="${this.url(r[1])}" target="_blank" rel="noopener">${this.esc(r[0])}</a> <small>— ${this.esc(r[2])}</small></li>`:''}).join('')}</ul>`; },
  shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; },
  rng(seed){ let s=seed>>>0||1; return ()=>{ s^=s<<13; s>>>=0; s^=s>>17; s^=s<<5; s>>>=0; return (s%100000)/100000; }; },

  /* -------- progress & achievements -------- */
  prog(){ return store.get('progress', {lessons:{}, acts:{}, quiz:[], visits:{}, ach:{}}); },
  saveProg(p){ store.set('progress', p); this.checkAch(p); },
  markLesson(id){ const p=this.prog(); if(!p.lessons[id]){ p.lessons[id]=Date.now(); this.saveProg(p); } },
  markAct(key, data){ const p=this.prog(); p.acts[key]=Object.assign({t:Date.now()}, data||{}); this.saveProg(p); },
  addQuiz(r){ const p=this.prog(); p.quiz.push(r); if(p.quiz.length>30) p.quiz.shift(); this.saveProg(p); },
  ACH:[
   {k:'first', t:['الخطوة الأولى','First step'], d:['أكمل أول درس في الأكاديمية','Complete your first academy lesson'], f:p=>Object.keys(p.lessons).length>=1},
   {k:'six', t:['متعلّم مثابر','Steady learner'], d:['أكمل 6 دروس','Complete 6 lessons'], f:p=>Object.keys(p.lessons).length>=6},
   {k:'all', t:['خريج الأكاديمية','Academy graduate'], d:['أكمل الدروس الـ24','Complete all 24 lessons'], f:p=>Object.keys(p.lessons).length>=24},
   {k:'phish', t:['صائد التصيّد','Phish hunter'], d:['أكمل مختبر كاشف التصيّد','Finish the Phishing Detector lab'], f:p=>!!p.acts['lab1']},
   {k:'labs', t:['باحث المختبر','Lab researcher'], d:['أكمل 5 محطات مختبر','Finish 5 lab stations'], f:p=>Object.keys(p.acts).filter(k=>/^lab\d+$/.test(k)).length>=5},
   {k:'quiz80', t:['عقل أمني','Security mind'], d:['احصل على 80% أو أكثر في اختبار من 10 أسئلة على الأقل','Score 80%+ on a quiz of 10+ questions'], f:p=>p.quiz.some(q=>q.n>=10 && q.score/q.n>=.8)},
   {k:'escape', t:['فنان الهروب','Escape artist'], d:['اخرج من غرفة الهروب','Escape the facility'], f:p=>!!p.acts['escape']},
   {k:'forensic', t:['المحقق','Investigator'], d:['أصدر تقرير التحقيق الجنائي','Issue the forensic report'], f:p=>!!p.acts['forensics']},
   {k:'soc', t:['محلل SOC','SOC analyst'], d:['أنشئ تقرير حادثة في محاكي SOC','Generate a SOC incident report'], f:p=>!!p.acts['soc']},
   {k:'scen', t:['الاستراتيجي','Strategist'], d:['أكمل 5 سيناريوهات','Complete 5 scenarios'], f:p=>Object.keys(p.acts).filter(k=>k.startsWith('scen:')).length>=5},
   {k:'explorer', t:['المستكشف','Explorer'], d:['زر 15 قسماً مختلفاً','Visit 15 different sections'], f:p=>Object.keys(p.visits).length>=15}
  ],
  checkAch(p){ let changed=false; for(const a of this.ACH){ if(!p.ach[a.k] && a.f(p)){ p.ach[a.k]=Date.now(); changed=true; this.toast(`${this.icon('trophy')} <b>${this.t('achUnlocked')}</b><br>${this.esc(this.L(a.t))}`);} } if(changed) store.set('progress', p); },
  securityScore(){
    const p=this.prog(); const qs=p.quiz.filter(q=>q.n>=5);
    const quizPart = qs.length? Math.max(...qs.map(q=>q.score/q.n)) : 0;
    const lessons = Object.keys(p.lessons).length/24;
    const labs = Object.keys(p.acts).filter(k=>/^lab\d+$/.test(k)).length/10;
    return Math.round(100*(quizPart*.55 + lessons*.25 + labs*.20));
  },

  /* -------- admin overrides -------- */
  applyOverrides(){
    const o = store.get('admin.content', null); if(!o) return;
    if(o.academy) for(const m of DATA.academy){ const e=o.academy[m.id]; if(e) Object.assign(m, e); }
    if(o.academyNew) for(const m of o.academyNew) if(!DATA.academy.find(x=>x.id===m.id)) DATA.academy.push(m);
    if(o.glossary) DATA.glossary = o.glossary;
    if(o.quizDel) DATA.quiz = DATA.quiz.filter((q,i)=>!o.quizDel.includes(i));
    if(o.quizAdd) DATA.quiz = DATA.quiz.concat(o.quizAdd);
    if(o.refsAdd) for(const [k,v] of Object.entries(o.refsAdd)) DATA.refs[k]=v;
    if(o.resources) DATA.resources = o.resources;
    if(o.halls) for(const h of DATA.halls){ if(o.halls[h.k]) Object.assign(h, o.halls[h.k]); }
    if(o.team) DATA.team = o.team;
    if(o.scen) for(const s of DATA.scenarios){ if(o.scen[s.id]) Object.assign(s, o.scen[s.id]); }
  },

  /* -------- shell -------- */
  buildNav(){
    const cur = (location.hash.slice(2)||'home').split('/')[0];
    let n=0;
    this.$('#navgroups').innerHTML = NAV.map(g=>`<h6>${this.esc(this.L(g.g))}</h6><nav>${g.items.map(([r,ic,l])=>{n++;return `<a href="#/${r}" ${cur===r?'aria-current="page"':''}>${this.icon(ic)}<span>${this.esc(this.L(l))}</span></a>`;}).join('')}</nav>`).join('');
  },
  applyLang(){
    document.documentElement.lang = this.lang; document.documentElement.dir = this.lang==='ar'?'rtl':'ltr';
    this.$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===this.lang));
    this.$$('[data-mode]').forEach(b=>{ b.textContent=this.t(b.dataset.mode); b.setAttribute('aria-pressed', b.dataset.mode===this.mode); });
    this.$$('[data-i18n]').forEach(e=>e.textContent=this.t(e.dataset.i18n));
    this.$('#q').placeholder = this.t('search');
    this.$('#footL').textContent = '© 2026 CYBERNEXUS — '+this.L(UI.tagline)+' · '+(this.lang==='ar'?'فريق ZERO TRACE — بلا أثر':'Team ZERO TRACE')+' · '+this.t('foot');
    this.$('#footR').textContent = this.t('slogan');
    this.$('#skip').textContent = this.lang==='ar'?'انتقل إلى المحتوى':'Skip to content';
  },
  /* Project credits card (team, founder, supervisor, students) — content from DATA.project, admin team overrides kept */
  credits(){ const P=DATA.project, L=x=>this.L(x), E=s=>this.esc(s), ar=this.lang==='ar';
    return `<div class="panel credits"><div class="cr-head"><img src="assets/brand/emblem.svg" alt="" width="54" height="54"><div><span class="muted">${ar?'إعداد فريق':'Created by team'}</span><b lang="en" dir="ltr">ZERO TRACE</b><span class="cy">${ar?'بلا أثر':'“Leaving no trace”'}</span></div></div>
      <dl class="cr-list"><div><dt>${ar?'المشروع':'Project'}</dt><dd>${E(L(P.name))}</dd></div><div><dt>${ar?'مؤسس المشروع':'Founder'}</dt><dd>${E(L(P.founder))}</dd></div><div><dt>${ar?'المشرف':'Supervisor'}</dt><dd>${E(L(P.supervisor))}</dd></div>
      <div><dt>${ar?'الطلاب المشاركون':'Participating students'}</dt><dd><ul class="clean">${P.students.map(x=>`<li>${E(L(x))}</li>`).join('')}</ul></dd></div></dl></div>`; },
  hist:[],
  back(){ if(this.hist.length>1){ this.hist.pop(); this._back=true; location.hash=this.hist[this.hist.length-1]; } else this.go('home'); },
  updateBack(){ const b=this.$('#backBtn'); if(!b) return; const can=this.hist.length>1 || !/^#\/?(home)?$/.test(location.hash||'');
    b.disabled=!can; b.querySelector('span').textContent=this.lang==='ar'?'رجوع':'Back'; b.setAttribute('aria-label', this.lang==='ar'?'رجوع للصفحة السابقة':'Back to the previous page');
    b.querySelector('use').setAttribute('href', this.lang==='ar'?'#i-arrow-right':'#i-arrow-left'); },
  render(){
    { const h=location.hash||'#/home'; if(this._back) this._back=false; else if(this.hist[this.hist.length-1]!==h) this.hist.push(h); if(this.hist.length>60) this.hist.splice(0,this.hist.length-60); }
    this.timers.forEach(clearInterval); this.timers=[];
    this.cleanups.forEach(f=>{try{f()}catch(e){}}); this.cleanups=[];
    const parts = (location.hash.slice(2)||'home').split('/').map(decodeURIComponent);
    const name = parts[0] || 'home';
    const fn = this.routes[name] || this.routes['notfound'];
    const app = this.$('#app');
    try{ app.innerHTML = ''; fn.call(this, app, parts.slice(1)); }
    catch(err){ console.error(err); app.innerHTML = `<div class="panel"><h2>${this.lang==='ar'?'حدث خطأ في عرض هذه الصفحة':'This page failed to render'}</h2><p class="mono">${this.esc(err.message)}</p><a class="btn" href="#/home">${this.t('back')}</a></div>`; }
    const p=this.prog(); if(!p.visits[name]){ p.visits[name]=Date.now(); this.saveProg(p); }
    this.buildNav(); this.updateBack();
    const title = NAV.flatMap(g=>g.items).find(i=>i[0]===name);
    document.title = (title? this.L(title[2])+' — ':'') + 'CYBERNEXUS';
    if(!this._noScroll) window.scrollTo(0,0); this._noScroll=false;
    this.$('#rail').classList.remove('open'); this.$('#menuBtn').setAttribute('aria-expanded','false');
  },
  searchIndex(){
    const L=(x)=>Array.isArray(x)?x.join(' '):x; const idx=[];
    DATA.academy.forEach(m=>idx.push({h:'academy/'+m.id, t:m.title, s:['درس في الأكاديمية','Academy lesson'], k:L(m.title)+' '+L(m.def)+' '+m.terms.map(L).join(' ')}));
    DATA.threats.forEach(m=>idx.push({h:'threats/'+m.id, t:m.t, s:['تهديد','Threat'], k:L(m.t)+' '+L(m.d)}));
    DATA.defenses.forEach(m=>idx.push({h:'defense/'+m.id, t:m.t, s:['دفاع','Defence'], k:L(m.t)+' '+L(m.d)}));
    DATA.scenarios.forEach(m=>idx.push({h:'scenario/'+m.id, t:m.t, s:['سيناريو','Scenario'], k:L(m.t)+' '+L(m.story)}));
    DATA.glossary.forEach(g=>idx.push({h:'library', t:[g[0]+' — '+g[1], g[1]+' — '+g[0]], s:['مصطلح','Glossary term'], k:g.join(' ')}));
    NAV.flatMap(g=>g.items).forEach(i=>idx.push({h:i[0], t:i[2], s:['قسم','Section'], k:L(i[2])}));
    for(let i=1;i<=10;i++){ const st=App.labs&&App.labs[i-1]; if(st) idx.push({h:'lab/'+i, t:st.t, s:['محطة مختبر','Lab station'], k:L(st.t)}); }
    return idx;
  },
  initSearch(){
    const q=this.$('#q'), box=this.$('#qres'); let sel=-1, items=[];
    const norm=s=>String(s).toLowerCase().replace(/[ًٌٍَُِّْـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
    const run=()=>{
      const v=norm(q.value.trim()); if(v.length<2){ box.classList.remove('open'); return; }
      const idx=this.searchIndex(); items=idx.filter(x=>norm(x.k).includes(v)).slice(0,12); sel=-1;
      box.innerHTML = items.length? items.map((x,i)=>`<a href="#/${x.h}" role="option" data-i="${i}">${this.esc(this.L(x.t))}<small>${this.esc(this.L(x.s))}</small></a>`).join('') : `<div style="padding:10px">${this.t('noResults')}</div>`;
      box.classList.add('open');
    };
    q.addEventListener('input', run);
    q.addEventListener('keydown', e=>{
      const as=this.$$('a',box); if(e.key==='ArrowDown'){sel=Math.min(sel+1,as.length-1);} else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);} else if(e.key==='Enter' && as[sel>=0?sel:0]){ location.hash=as[sel>=0?sel:0].getAttribute('href'); box.classList.remove('open'); q.value=''; return; } else if(e.key==='Escape'){box.classList.remove('open'); return;} else return;
      e.preventDefault(); as.forEach((a,i)=>a.classList.toggle('sel', i===sel));
    });
    box.addEventListener('click', ()=>{ box.classList.remove('open'); q.value=''; });
    document.addEventListener('click', e=>{ if(!e.target.closest('.search')) box.classList.remove('open'); });
  },
  start(){
    this.applyOverrides();
    this.applyLang();
    this.$$('[data-lang]').forEach(b=>b.onclick=()=>{ this.lang=b.dataset.lang; store.set('lang', this.lang); this.applyLang(); this._noScroll=true; this.render(); });
    this.$$('[data-mode]').forEach(b=>b.onclick=()=>{ const m=b.dataset.mode; if(m==='present'){ this.go('present'); return; } if(m==='admin'){ this.go('admin'); return; } this.mode='visitor'; store.set('mode','visitor'); this.applyLang(); this.go('home'); });
    this.$('#backBtn').onclick=()=>this.back();
    this.$('#menuBtn').onclick=()=>{ const r=this.$('#rail'); r.classList.toggle('open'); this.$('#menuBtn').setAttribute('aria-expanded', r.classList.contains('open')); };
    window.addEventListener('hashchange', ()=>this.render());
    this.initSearch();
    this.render();
    const r0=(location.hash||'').replace(/^#\/?/,'').split('/')[0];
    if(this.Intro && !this.Intro.seen() && (!r0 || r0==='home')) this.Intro.open();
  }
};
})();
