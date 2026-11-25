/* Pages: home, about, academy, threats, defense, AI center, careers. */
(function(){
'use strict';
const A = App, L = x=>A.L(x), E = s=>A.esc(s), I = (n,c)=>A.icon(n,c);
const ar = ()=>A.lang==='ar';

const JOURNEY = [
 ['academy/fundamentals',['العالم الرقمي','The digital world']],['threats',['التهديدات الرقمية','Digital threats']],['hvd',['المخاطر الأمنية','Security risks']],['defense',['التقنيات الدفاعية','Defensive technologies']],
 ['forensics',['التحقيق الرقمي','Digital investigation']],['ai',['الذكاء الاصطناعي','Artificial intelligence']],['timeline',['مستقبل الأمن','Future cybersecurity']],['library',['المسؤولية الرقمية','Digital responsibility']]
];
A.JOURNEY = JOURNEY;

/* ------------------------------------------------ HOME */
A.route('home', function(app){
  const p=A.prog();
  app.innerHTML = `
  <section class="hero">
    <div>
      <img src="assets/brand/emblem.svg" alt="" width="72" height="72">
      <h1>CYBERNEXUS</h1>
      <div class="sub">CYBERSECURITY PROJECT</div>
      ${ar()?`<div class="ar-title">مشروع الأمن السيبراني</div>`:''}
      <p class="slogan">${E(A.t('slogan'))}</p>
      <p class="team-line">${ar()?'إعداد فريق':'Created by team'} <b lang="en" dir="ltr">ZERO TRACE</b> ${ar()?'— بلا أثر · المشرف: الأستاذ أحمد':'· Supervisor: Mr. Ahmed'}</p>
      <div class="row" style="margin-top:22px">
        <button class="btn primary" id="tourBtn">${I('play')} ${E(A.t('start'))}</button>
        <a class="btn" href="#/exhibition">${I('exhibition')} ${ar()?'ادخل المعرض':'Enter the exhibition'}</a>
        <a class="btn ghost" href="#/command">${I('command')} Cyber Command</a>
      </div>
    </div>
    <div class="globe-wrap"><canvas id="heroGlobe" aria-label="${ar()?'كرة أرضية رقمية تفاعلية — اسحب للتدوير':'Interactive digital globe — drag to rotate'}"></canvas></div>
  </section>

  <h2 class="sr">${ar()?'مسار التعلّم':'Learning journey'}</h2>
  <nav class="journey" aria-label="${ar()?'مسار التعلّم':'Learning journey'}">
    ${JOURNEY.map(([h,l],i)=>`<a href="#/${h}" class="${p.visits[h.split('/')[0]]?'done':''}"><b>${i+1}</b>${E(L(l))}</a>`).join('')}
  </nav>

  <section class="grid g2" style="align-items:center">
    <div>
      <h2>${ar()?'ادخل بيئة أمن سيبراني حقيقية الطابع':'Step into a professional cybersecurity environment'}</h2>
      <p class="lead">${ar()?'منصة تجمع معرضاً دولياً، ومركز عمليات أمنية، ومتحفاً تقنياً تفاعلياً، وأكاديمية رقمية، ومختبراً افتراضياً. تتنقل فيها من فهم العالم الرقمي إلى كشف التهديدات، ثم بناء الدفاعات، والتحقيق في حوادث خيالية، وصولاً إلى المسؤولية الرقمية.':'A platform combining an international exhibition, a security operations center, an interactive technology museum, a digital academy and a virtual laboratory. You move from understanding the digital world to recognizing threats, building defences, investigating fictional incidents and, finally, digital responsibility.'}</p>
      <div class="row">
        <span class="tag cyan">${DATA.academy.length} ${ar()?'وحدة تعليمية':'learning modules'}</span>
        <span class="tag">${DATA.threats.length} ${ar()?'فئة تهديد':'threat categories'}</span>
        <span class="tag">10 ${ar()?'محطات مختبر':'lab stations'}</span>
        <span class="tag">${DATA.quiz.length} ${ar()?'سؤالاً':'questions'}</span>
        <span class="tag purple">${DATA.scenarios.length} ${ar()?'سيناريوهات':'scenarios'}</span>
      </div>
    </div>
    <div class="video-ph film" id="vph" style="background-image:url(assets/media/intro-poster.jpg)">
      <button class="film-play" id="vplay" aria-label="${ar()?'شاهد الفيلم التعريفي':'Watch the introduction film'}">${I('play')}</button>
      <div class="cap">
        <div><b>${ar()?'الفيلم التعريفي':'Introduction film'}</b> <span class="tag cyan" lang="en" dir="ltr">1:37 · EN</span><br><small>${ar()?'تعريف سينمائي مختصر بالمنصة، مع شرح مبسّط باللغة الإنكليزية.':'A short cinematic introduction to the platform, with a simple English walkthrough.'}</small></div>
        <button class="btn small primary" id="vplay2">${I('play')} ${ar()?'شاهد المقدمة':'Watch intro'}</button>
      </div>
    </div>
  </section>

  <section class="block">
    <h2>${ar()?'أقسام المنصة':'Explore the platform'}</h2>
    <div class="grid g4">${[
      ['academy','academy',['الأكاديمية','Academy'],['24 وحدة ثنائية اللغة مع مخططات وأسئلة','24 bilingual modules with diagrams and questions']],
      ['lab','lab',['المختبر الافتراضي','Virtual Laboratory'],['10 محطات تفاعلية آمنة','10 safe interactive stations']],
      ['soc','soc',['محاكي SOC','SOC Simulator'],['راقب وصنّف واستجب لأحداث خيالية','Monitor, classify and respond to fictional events']],
      ['escape','escape',['غرفة الهروب','Escape Room'],['خمس غرف وخمسة مبادئ أمنية','Five rooms, five security principles']],
      ['forensics','forensics',['التحقيق الجنائي','Digital Forensics'],['أعد بناء الخط الزمني لحادثة','Rebuild an incident timeline']],
      ['map','globe',['خريطة التهديدات','Threat Map'],['كرة أرضية ثلاثية الأبعاد بمحاكاة تعليمية','3D globe with an educational simulation']],
      ['quiz','quiz',['الاختبار والنتيجة الأمنية','Quiz & Security Score'],['أكثر من 60 سؤالاً مع شرح فوري','60+ questions with instant explanations']],
      ['command','command',['القيادة السيبرانية','Cyber Command'],['لوحة التحكم الموحدة للمشروع','The project’s unified control center']]
    ].map(([h,ic,t,d])=>`<a class="card-link" href="#/${h}"><span class="ic">${I(ic)}</span><h4>${E(L(t))}</h4><p>${E(L(d))}</p></a>`).join('')}</div>
  </section>

  <section class="block grid g3">
    <div class="panel">
      <h3>${ar()?'محتوى مختار':'Featured lessons'}</h3>
      <ul class="clean">${['phishing','passwords','encryption','zerotrust'].map(id=>{const m=DATA.academy.find(x=>x.id===id); return `<li><a href="#/academy/${id}">${E(L(m.title))}</a> ${p.lessons[id]?`<span class="tag ok">${A.t('completed')}</span>`:''}</li>`;}).join('')}</ul>
    </div>
    <div class="panel" style="background:linear-gradient(160deg,rgba(128,87,255,.22),rgba(11,31,58,.8))">
      <h3>${ar()?'المختبر المميز: كاشف التصيّد':'Featured lab: Phishing Detector'}</h3>
      <p>${ar()?'افحص رسائل خيالية، وانقر على كل علامة إنذار تراها، وتعلّم لماذا هي مريبة.':'Inspect fictional messages, click each warning sign you spot, and learn why it is suspicious.'}</p>
      <a class="btn primary" href="#/lab/1">${I('lab')} ${ar()?'ابدأ المختبر':'Start the lab'}</a>
    </div>
    <div class="panel">
      <h3>${ar()?'المعرض والموارد':'Exhibition & resources'}</h3>
      <p>${ar()?'ثماني قاعات افتراضية، ومكتبة موارد، ومسرد ثنائي اللغة، وقائمة تحقق للأمان الشخصي.':'Eight virtual halls, a resource library, a bilingual glossary and a personal security checklist.'}</p>
      <div class="row"><a class="btn" href="#/exhibition">${ar()?'المعرض':'Exhibition'}</a><a class="btn" href="#/library">${ar()?'المكتبة':'Library'}</a><a class="btn ghost" href="#/downloads">${ar()?'التنزيلات':'Downloads'}</a></div>
    </div>
  </section>`;
  const g = new A.Globe(A.$('#heroGlobe'), {shield:true, spin:.09, interactive:true});
  const hubs = DATA.world.countries; let k=0;
  A.every(()=>{ const a=hubs[Math.floor(Math.random()*hubs.length)], b=hubs[Math.floor(Math.random()*hubs.length)]; if(a!==b) g.addArc([a.lon,a.lat],[b.lon,b.lat], (k++%4===0)?A.C.purp:A.C.cyan, 3600); }, 420);
  A.onLeave(()=>g.destroy());
  A.$('#tourBtn').onclick=()=>A.startTour && A.startTour();
  ['#vplay','#vplay2'].forEach(id=>{ const b=A.$(id); if(b) b.onclick=()=>A.Intro.open({sound:true, user:true}); });
});

/* ------------------------------------------------ ABOUT */
A.route('about', function(app){
  const S=(ic,t,body)=>`<div class="panel"><h3>${I(ic)} ${E(L(t))}</h3>${body}</div>`;
  const li=arr=>`<ul class="clean">${arr.map(x=>`<li>${E(L(x))}</li>`).join('')}</ul>`;
  app.innerHTML = A.head(['عن المشروع','About the Project'], ['CYBERNEXUS – مشروع الأمن السيبراني: كون تعليمي متكامل','CYBERNEXUS — Cybersecurity Project: a complete educational universe']) + `
  <div style="margin-bottom:16px">${A.credits()}</div>
  <div class="grid g2">
   ${S('info',['مقدمة المشروع','Project introduction'],`<p>${ar()?'مشروع تعليمي متكامل يحوّل موضوع الأمن السيبراني إلى تجربة يعيشها الزائر: يدخل عالماً رقمياً، ويكتشف التهديدات، ويفهم التقنيات الدفاعية، ويحقق في حوادث خيالية، ويتدرب في مختبرات آمنة، ثم يقيس معرفته.':'An integrated educational project that turns cybersecurity into a lived experience: visitors enter a digital world, discover threats, understand defensive technologies, investigate fictional incidents, practise in safe labs and then measure their knowledge.'}</p>`)}
   ${S('target',['الأهداف','Objectives'],li([['نشر الوعي بالتهديدات الرقمية الشائعة وطرق الوقاية منها.','Raise awareness of common digital threats and how to prevent them.'],['شرح المفاهيم التقنية بلغة دقيقة ومبسطة بالعربية والإنجليزية.','Explain technical concepts accurately and simply in Arabic and English.'],['تقديم تدريب عملي آمن عبر المحاكاة والسيناريوهات.','Provide safe hands-on practice through simulations and scenarios.'],['تعريف الطلاب بمسارات المهن في الأمن السيبراني.','Introduce students to cybersecurity career paths.'],['ترسيخ قيم المسؤولية والأخلاق الرقمية.','Build values of digital responsibility and ethics.']]))}
   ${S('alert',['الأهمية','Importance'],`<p>${ar()?'تعتمد الدراسة والصحة والمال والتواصل على أنظمة رقمية. خطأ بشري واحد — نقرة على رابط أو كلمة مرور مكررة — قد يفتح الباب لخسائر كبيرة. المعرفة هي خط الدفاع الأول لكل فرد ومؤسسة.':'Study, health, money and communication depend on digital systems. A single human mistake — a clicked link or a reused password — can open the door to major losses. Knowledge is the first line of defence for every person and organization.'}</p>`)}
   ${S('map',['النطاق','Scope'],`<p>${ar()?'يغطي المشروع الأساسيات، والتهديدات، والدفاعات، والتحقيق الجنائي، والعمليات الأمنية، والذكاء الاصطناعي، والخصوصية، والمستقبل. ويستبعد عمداً أي تعليمات هجومية قابلة للتنفيذ؛ كل المحتوى تعليمي ودفاعي، وكل البيانات خيالية.':'The project covers fundamentals, threats, defences, digital forensics, security operations, AI, privacy and the future. It deliberately excludes any executable attack instructions; all content is educational and defensive, and all data is fictional.'}</p>`)}
   ${S('lightbulb',['القيمة التعليمية','Educational value'],li([['تعلّم بالممارسة: كل مفهوم مرتبط بنشاط تفاعلي.','Learning by doing: every concept links to an interactive activity.'],['تغذية راجعة فورية مع شرح لسبب الإجابة.','Instant feedback explaining why an answer is right or wrong.'],['محتوى ثنائي اللغة يدعم المصطلحات الدولية.','Bilingual content supporting international terminology.'],['مراجع رسمية موثوقة لكل وحدة.','Trusted official references for every module.']]))}
   ${S('users',['الجمهور المستهدف','Target audience'],li([['طلاب المدارس الثانوية والجامعات.','Secondary-school and university students.'],['المعلمون ومنسقو التوعية الرقمية.','Teachers and digital-awareness coordinators.'],['زوار المعارض والفعاليات التقنية.','Visitors to exhibitions and technology events.'],['أي شخص يريد حماية حياته الرقمية.','Anyone who wants to protect their digital life.']]))}
   ${S('academy',['نتائج التعلّم','Learning outcomes'],li([['يميّز الزائر علامات التصيّد والهندسة الاجتماعية.','Visitors can recognize signs of phishing and social engineering.'],['يطبّق ممارسات كلمات المرور والتحقق متعدد العوامل.','They apply password and MFA best practices.'],['يشرح مثلث CIA ودور التشفير والجدران النارية.','They can explain the CIA triad and the role of encryption and firewalls.'],['يرتّب مراحل الاستجابة للحوادث ويفهم غرضها.','They can order the incident response stages and know their purpose.'],['يتعامل بمسؤولية مع الذكاء الاصطناعي والمعلومات المضللة.','They use AI responsibly and handle misinformation.']]))}
   ${S('segment',['المكوّنات الرئيسية','Main components'],li([['الموقع التفاعلي وأوضاعه الثلاثة: زائر، عرض، إدارة.','The interactive website with three modes: visitor, presentation, administration.'],['الأكاديمية ومراكز التهديدات والدفاع والذكاء الاصطناعي.','The academy and the threat, defence and AI centers.'],['المختبر الافتراضي ومحاكي SOC وغرفة الهروب والتحقيق الجنائي.','The virtual lab, SOC simulator, escape room and forensics center.'],['العرض التقديمي (PowerPoint) مع ملاحظات المقدّم والسكربت العربي.','The PowerPoint presentation with speaker notes and Arabic script.'],['الهوية البصرية الكاملة ودليلها.','The complete visual identity and its manual.']]))}
   ${S('lab',['منهجية المشروع','Project methodology'],li([['البحث: مراجعة إرشادات NIST وCISA وNCSC وOWASP وENISA.','Research: reviewing NIST, CISA, NCSC, OWASP and ENISA guidance.'],['التصميم: هوية موحدة ومسار تعلّم من ثماني مراحل.','Design: one identity and an eight-stage learning journey.'],['التطوير: منصة تعمل بالكامل في المتصفح دون خادم ودون جمع بيانات.','Development: a platform running fully in the browser, with no server and no data collection.'],['الاختبار: فحص آلي لكل صفحة ورابط داخلي وتفاعل رئيسي، ونتائجه تظهر في Cyber Command.','Testing: automated checks of every page, internal link and key interaction, with results shown in Cyber Command.'],['التوثيق: دليل تقني ودليل استخدام وقائمة بالقيود.','Documentation: technical guide, user guide and a list of limitations.']]))}
  </div>`;
});

/* ------------------------------------------------ ACADEMY */
A.route('academy', function(app, args){
  if(args[0]) return renderModule(app, args[0]);
  const p=A.prog(); const done=Object.keys(p.lessons).length; let lv=0, q='';
  app.innerHTML = A.head(['أكاديمية الأمن السيبراني','Cybersecurity Academy'], ['24 وحدة ثنائية اللغة: مقدمة، تعريف، شرح، أمثلة آمنة، مخطط، مصطلحات، ملخص، أسئلة، ومراجع.','24 bilingual modules: introduction, definition, explanation, safe examples, diagram, terms, summary, questions and references.']) + `
  <div class="panel flat row" style="justify-content:space-between;margin-bottom:18px">
    <div style="flex:1;min-width:220px"><b>${ar()?'تقدّمك':'Your progress'}: ${done} / ${DATA.academy.length}</b><div class="bar" style="margin-top:8px"><i style="width:${100*done/DATA.academy.length}%"></i></div></div>
    <div class="chip-row" role="group" aria-label="level">${[[0,['الكل','All']],[1,['مبتدئ','Beginner']],[2,['متوسط','Intermediate']],[3,['متقدم','Advanced']]].map(([v,l])=>`<button class="chip" data-lv="${v}" aria-pressed="${v===0}">${E(L(l))}</button>`).join('')}</div>
    <input type="search" id="mq" placeholder="${ar()?'ابحث في الوحدات':'Filter modules'}" aria-label="${ar()?'ابحث في الوحدات':'Filter modules'}" style="max-width:240px">
  </div>
  <div class="grid g3" id="mods"></div>`;
  const draw=()=>{ A.$('#mods').innerHTML = DATA.academy.map((m,i)=>({m,i})).filter(({m})=>(!lv||m.level===lv) && (!q || (L(m.title)+' '+m.title.join(' ')).toLowerCase().includes(q))).map(({m,i})=>`
    <a class="card-link" href="#/academy/${m.id}">
      <div class="row" style="justify-content:space-between"><span class="ic">${I(m.icon)}</span>${p.lessons[m.id]?`<span class="tag ok">${I('check')} ${A.t('completed')}</span>`:`<span class="level" title="level">${[1,2,3].map(k=>`<i class="${k<=m.level?'on':''}"></i>`).join('')}</span>`}</div>
      <h4>${i+1}. ${E(L(m.title))}</h4><p>${E(L(m.def)).slice(0,150)}…</p><small class="muted">${E(ar()?m.title[1]:m.title[0])}</small></a>`).join('') || `<p>${A.t('noResults')}</p>`; };
  A.$$('[data-lv]').forEach(b=>b.onclick=()=>{ lv=+b.dataset.lv; A.$$('[data-lv]').forEach(x=>x.setAttribute('aria-pressed', x===b)); draw(); });
  A.$('#mq').oninput=e=>{ q=e.target.value.toLowerCase(); draw(); };
  draw();
});

function renderModule(app, id){
  const i=DATA.academy.findIndex(m=>m.id===id); if(i<0) return A.routes.notfound.call(A, app);
  const m=DATA.academy[i], p=A.prog(); const prev=DATA.academy[i-1], next=DATA.academy[i+1];
  const secs=[['intro','info',['مقدمة','Introduction']],['def','book',['التعريف','Definition']],['explain','lightbulb',['شرح مفصّل','Detailed explanation']],['why','target',['الأهمية','Why it matters']],['ex','check',['أمثلة عملية آمنة','Practical safe examples']],['dia','graph',['مخطط توضيحي','Visual diagram']],['terms','lang',['مصطلحات مهمة','Key terminology']],['sum','file',['الملخص','Summary']],['kq','quiz',['أسئلة المعرفة','Knowledge questions']],['refs','link',['مراجع موثوقة','Reliable references']]];
  app.innerHTML = `
  <div class="crumb"><a href="#/academy">${ar()?'الأكاديمية':'Academy'}</a> / ${i+1}</div>
  <header class="module-head pagehead"><span class="ic">${I(m.icon)}</span><div><h1 style="font-size:var(--step-3);margin:0">${E(L(m.title))}</h1><p style="margin:0">${E(ar()?m.title[1]:m.title[0])}</p></div>
    <div>${p.lessons[m.id]?`<span class="tag ok">${I('check')} ${A.t('completed')}</span>`:''}</div></header>
  <div class="mod-body"><article>
    <section class="sec" id="s-intro"><h3>${I('info')} ${E(L(secs[0][2]))}</h3><p class="lead">${E(L(m.intro))}</p></section>
    <section class="sec" id="s-def"><h3>${I('book')} ${E(L(secs[1][2]))}</h3><div class="note">${E(L(m.def))}</div></section>
    <section class="sec" id="s-explain"><h3>${I('lightbulb')} ${E(L(secs[2][2]))}</h3>${m.explain.map(x=>`<p>${E(L(x))}</p>`).join('')}</section>
    <section class="sec" id="s-why"><h3>${I('target')} ${E(L(secs[3][2]))}</h3><ul class="clean">${m.why.map(x=>`<li>${E(L(x))}</li>`).join('')}</ul></section>
    <section class="sec" id="s-ex"><h3>${I('check')} ${E(L(secs[4][2]))}</h3><ul class="clean">${m.examples.map(x=>`<li>${E(L(x))}</li>`).join('')}</ul></section>
    <section class="sec" id="s-dia"><h3>${I('graph')} ${E(L(secs[5][2]))}</h3>${m.diagram?A.diagram(m.diagram):'<p class="muted">—</p>'}</section>
    <section class="sec" id="s-terms"><h3>${I('lang')} ${E(L(secs[6][2]))}</h3><div class="terms">${m.terms.map(t=>`<div><b>${E(t[0])}</b><span lang="en">${E(t[1])}</span></div>`).join('')}</div></section>
    <section class="sec" id="s-sum"><h3>${I('file')} ${E(L(secs[7][2]))}</h3><div class="note">${E(L(m.summary))}</div></section>
    <section class="sec" id="s-kq"><h3>${I('quiz')} ${E(L(secs[8][2]))}</h3><div id="kq"></div></section>
    <section class="sec" id="s-refs"><h3>${I('link')} ${E(L(secs[9][2]))}</h3>${A.refLinks(m.refs)}</section>
    <div class="row" style="justify-content:space-between;margin-top:20px">
      ${prev?`<a class="btn ghost" href="#/academy/${prev.id}">${A.t('prev')}: ${E(L(prev.title))}</a>`:'<span></span>'}
      <button class="btn primary" id="doneBtn">${I('check')} ${A.t('complete')}</button>
      ${next?`<a class="btn ghost" href="#/academy/${next.id}">${A.t('next')}: ${E(L(next.title))}</a>`:'<span></span>'}
    </div>
  </article>
  <aside class="panel flat"><b>${ar()?'محتويات الوحدة':'In this module'}</b><nav class="toc" style="margin-top:10px">${secs.map(([k,ic,l])=>`<a href="#s-${k}" data-jump="s-${k}">${E(L(l))}</a>`).join('')}</nav>
    <hr style="border-color:var(--line);margin:14px 0"><a class="btn small" href="#/quiz">${I('quiz')} ${ar()?'اختبر نفسك':'Test yourself'}</a></aside></div>`;
  A.$$('[data-jump]').forEach(a=>a.onclick=e=>{ e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({behavior:'smooth'}); });
  A.mcq(A.$('#kq'), m.quiz, (score,n)=>{ if(score===n){ A.markLesson(m.id); A.$('#doneBtn').outerHTML=`<span class="tag ok">${I('check')} ${A.t('completed')}</span>`; } });
  const db=A.$('#doneBtn'); if(db) db.onclick=()=>{ A.markLesson(m.id); A.toast(ar()?'تم حفظ تقدّمك في هذه الوحدة.':'Progress saved for this module.'); db.outerHTML=`<span class="tag ok">${I('check')} ${A.t('completed')}</span>`; };
}

/* reusable multiple-choice block */
A.mcq = function(el, qs, onDone){
  let answered=0, score=0;
  el.innerHTML = qs.map((q,qi)=>`<div class="panel flat" style="margin-bottom:12px" data-q="${qi}"><b>${qi+1}. ${E(L(q.q))}</b>${q.o.map((o,oi)=>`<button class="choice" data-o="${oi}">${E(L(o))}</button>`).join('')}<div class="fb"></div></div>`).join('');
  A.$$('[data-q]', el).forEach(box=>{ const q=qs[+box.dataset.q];
    A.$$('[data-o]', box).forEach(b=>b.onclick=()=>{ const ok=+b.dataset.o===q.a; answered++; if(ok) score++;
      A.$$('[data-o]', box).forEach(x=>{ x.disabled=true; if(+x.dataset.o===q.a) x.classList.add('right'); }); if(!ok) b.classList.add('wrong');
      A.$('.fb', box).innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?(ar()?'إجابة صحيحة.':'Correct.'):(ar()?'ليست الإجابة الصحيحة.':'Not quite.')}</b> ${E(L(q.e))}</div>`;
      if(answered===qs.length && onDone) onDone(score, qs.length); }); });
};

/* ------------------------------------------------ THREATS */
A.route('threats', function(app, args){
  if(args[0]){ const t=DATA.threats.find(x=>x.id===args[0]); if(!t) return A.routes.notfound.call(A, app);
    const defs=DATA.defenses.filter(d=>d.stops.includes(t.id));
    const B=(ic,ti,arr)=>`<div class="panel"><h3>${I(ic)} ${E(L(ti))}</h3><ul class="clean">${arr.map(x=>`<li>${E(L(x))}</li>`).join('')}</ul></div>`;
    app.innerHTML = A.head(t.t, t.d, [['threats',['مركز التهديدات','Threat center']],[null,t.t]]) + `
    <div class="row" style="margin-bottom:16px"><span class="tag">${E(L(DATA.threatCats[t.cat]))}</span><span class="tag ${t.sev>=4?'danger':t.sev>=3?'warn':'cyan'}">${ar()?'الخطورة':'Severity'}: ${t.sev}/4</span><span class="sim">${I('info')} ${ar()?'محتوى توعوي غير تشغيلي':'Educational, non-operational content'}</span></div>
    <div class="grid g2">
      <div class="panel"><h3>${I('users')} ${ar()?'كيف يؤثر على المستخدمين':'How it affects users'}</h3><p>${E(L(t.a))}</p></div>
      ${B('alert',['علامات الإنذار الشائعة','Common warning signs'],t.s)}
      ${B('breach',['العواقب المحتملة','Possible consequences'],t.c)}
      ${B('shield',['الوقاية','Prevention'],t.p)}
      ${B('defense',['توصيات دفاعية','Defensive recommendations'],t.r)}
      <div class="panel"><h3>${I('link')} ${ar()?'دفاعات مرتبطة':'Related defences'}</h3><div class="chip-row">${defs.map(d=>`<a class="chip" href="#/defense/${d.id}">${E(L(d.t))}</a>`).join('')||'—'}</div><h4 style="margin-top:16px">${ar()?'المراجع':'References'}</h4>${A.refLinks(t.refs)}</div>
    </div>`; return; }
  let cat='all';
  app.innerHTML = A.head(['مركز استخبارات التهديدات','Threat Intelligence Center'], ['14 فئة تهديد: التعريف، الأثر، علامات الإنذار، العواقب، الوقاية، والتوصيات الدفاعية. محتوى تعليمي غير تشغيلي.','14 threat categories: definition, impact, warning signs, consequences, prevention and defensive recommendations. Educational and non-operational.']) + `
   <div class="chip-row" style="margin-bottom:16px">${[['all',['الكل','All']]].concat(Object.entries(DATA.threatCats)).map(([k,l])=>`<button class="chip" data-c="${k}" aria-pressed="${k==='all'}">${E(L(l))}</button>`).join('')}</div>
   <div class="grid g3" id="tg"></div>`;
  const draw=()=>A.$('#tg').innerHTML=DATA.threats.filter(t=>cat==='all'||t.cat===cat).map(t=>`<a class="card-link" href="#/threats/${t.id}"><div class="row" style="justify-content:space-between"><span class="ic">${I(t.icon)}</span><span class="tag ${t.sev>=4?'danger':t.sev>=3?'warn':'cyan'}">${t.sev}/4</span></div><h4>${E(L(t.t))}</h4><p>${E(L(t.d))}</p></a>`).join('');
  A.$$('[data-c]').forEach(b=>b.onclick=()=>{ cat=b.dataset.c; A.$$('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); }); draw();
});

/* ------------------------------------------------ DEFENSE */
A.route('defense', function(app, args){
  if(args[0]){ const d=DATA.defenses.find(x=>x.id===args[0]); if(!d) return A.routes.notfound.call(A, app);
    app.innerHTML = A.head(d.t, d.d, [['defense',['مركز الدفاع','Defense center']],[null,d.t]]) + `<div class="grid g2"><div class="panel"><h3>${I('lightbulb')} ${ar()?'كيف يعمل':'How it works'}</h3><p class="lead">${E(L(d.how))}</p><p><span class="tag cyan">${ar()?'الطبقة':'Layer'}: ${E(L(DATA.defLayers[d.layer]))}</span></p></div>
    <div class="panel"><h3>${I('shield')} ${ar()?'يحدّ من هذه التهديدات':'Reduces these threats'}</h3><div class="chip-row">${d.stops.map(s=>{const t=DATA.threats.find(x=>x.id===s); return t?`<a class="chip" href="#/threats/${s}">${E(L(t.t))}</a>`:'';}).join('')}</div></div></div>`; return; }
  const layers=Object.keys(DATA.defLayers);
  app.innerHTML = A.head(['مركز الدفاع','Defense Center'], ['14 تقنية دفاعية وكيف تعمل معاً في طبقات. اختر تهديداً لترى الطبقات التي تتصدى له.','14 defensive technologies and how they work together in layers. Pick a threat to see which layers respond.']) + `
   <div class="panel" style="margin-bottom:18px"><label class="f">${ar()?'اختر تهديداً':'Choose a threat'}<select id="thr"><option value="">${ar()?'— كل الدفاعات —':'— all defences —'}</option>${DATA.threats.map(t=>`<option value="${t.id}">${E(L(t.t))}</option>`).join('')}</select></label></div>
   <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))" id="lay"></div>
   <section class="block"><h2>${ar()?'كيف تعمل الدفاعات معاً':'How defences work together'}</h2>${A.diagram({t:'layers', n:[['الهوية: التحقق متعدد العوامل، التحكم في الوصول، انعدام الثقة','Identity: MFA, access control, Zero Trust'],['الأجهزة: الحماية الطرفية، التحديثات، الإعداد الآمن','Devices: endpoint protection, patching, secure configuration'],['الشبكة: الجدار الناري، التقسيم','Network: firewall, segmentation'],['البيانات: التشفير، النسخ الاحتياطي، الخصوصية','Data: encryption, backups, privacy'],['العمليات: المراقبة، الاستجابة للحوادث، حماية السحابة','Operations: monitoring, incident response, cloud protection']], c:['الدفاع في العمق: إذا تجاوز المهاجم طبقة، تنتظره الطبقة التالية','Defence in depth: if an attacker passes one layer, the next one is waiting']})}</section>`;
  const draw=()=>{ const th=A.$('#thr').value;
    A.$('#lay').innerHTML = layers.map(l=>`<div class="panel flat"><h4>${E(L(DATA.defLayers[l]))}</h4>${DATA.defenses.filter(d=>d.layer===l).map(d=>{const on=!th||d.stops.includes(th); return `<a href="#/defense/${d.id}" class="card-link" style="margin-top:8px;padding:12px;${on?(th?'border-color:var(--ok)':''):'opacity:.35'}"><div class="row">${I(d.icon)} <b>${E(L(d.t))}</b></div><p>${E(L(d.d))}</p></a>`;}).join('')}</div>`).join(''); };
  A.$('#thr').onchange=draw; draw();
});

/* ------------------------------------------------ AI CENTER */
A.route('ai', function(app){
  app.innerHTML = A.head(['مركز أمن الذكاء الاصطناعي','Artificial Intelligence Security Center'], ['كيف يساعد الذكاء الاصطناعي المدافعين، وكيف يُساء استخدامه، وكيف نستخدمه بمسؤولية.','How AI helps defenders, how it is misused, and how to use it responsibly.']) + `
   <div class="grid g3">${DATA.aiCenter.map(c=>`<div class="panel"><h3>${I(c.icon)} ${E(L(c.t))}</h3><p>${E(L(c.d))}</p></div>`).join('')}</div>
   <section class="block panel">
     <h2>${ar()?'عرض توضيحي: كيف يكتشف الذكاء الاصطناعي الشذوذ':'Demonstration: how AI spots anomalies'}</h2>
     <p>${ar()?'الرسم يُظهر عدد محاولات تسجيل الدخول لكل ساعة في يوم خيالي. النموذج "تعلّم" المتوسط الطبيعي. حرّك حساسية الكشف ولاحظ متى يصبح النظام كثير الإنذارات الكاذبة أو متساهلاً.':'The chart shows sign-in attempts per hour on a fictional day. The model has "learned" the normal average. Move the sensitivity and see when the system raises too many false alarms or misses real ones.'}</p>
     <div class="grid g2" style="align-items:center"><canvas id="anCv" style="width:100%;height:240px"></canvas>
     <div class="stack"><label class="f">${ar()?'حساسية الكشف (عدد الانحرافات المعيارية)':'Detection sensitivity (standard deviations)'}<input type="range" id="anK" min="0.5" max="4" step="0.1" value="2.5"></label><div id="anOut"></div><span class="sim">${I('info')} ${A.t('sim')}</span></div></div>
   </section>
   <section class="block panel"><h2>${ar()?'نشاط: دفاع أم خطر أم يحتاج تحققاً؟':'Activity: defence, risk, or verify first?'}</h2><div id="ailab"></div></section>
   <section class="block"><h3>${ar()?'مراجع':'References'}</h3>${A.refLinks(['nistai','owaspllm','cisaai'])}</section>`;
  const r=A.rng(7); const base=[3,2,2,1,1,2,4,9,14,16,15,13,12,14,15,13,11,9,7,6,5,4,3,3].map(v=>v+Math.round(r()*3)); base[3]=19; base[20]=24; const bad=[3,20];
  const mean=base.reduce((a,b)=>a+b)/24, sd=Math.sqrt(base.reduce((a,b)=>a+(b-mean)**2,0)/24);
  const upd=()=>{ const k=+A.$('#anK').value; const th=mean+k*sd; const flagged=base.map((v,i)=>v>th?i:-1).filter(i=>i>=0);
    const tp=flagged.filter(i=>bad.includes(i)).length, fp=flagged.length-tp, fn=bad.length-tp;
    A.lineChart(A.$('#anCv'), [{v:base, c:A.C.cyan, fill:true}], {threshold:th, points:flagged.map(i=>({i, v:base[i], c:bad.includes(i)?A.C.danger:A.C.warn}))});
    A.$('#anOut').innerHTML = A.bars([[ar()?'شذوذ حقيقي مكتشف':'Real anomalies caught', tp, 2, A.C.ok],[ar()?'إنذارات كاذبة':'False alarms', fp, 10, A.C.warn],[ar()?'شذوذ فائت':'Missed anomalies', fn, 2, A.C.danger]]) + `<p class="muted" style="margin-top:8px">${ar()?'الساعة 03:00 والساعة 20:00 تحويان نشاطاً غير طبيعي مقصوداً في هذه المحاكاة.':'03:00 and 20:00 contain deliberately abnormal activity in this simulation.'}</p>`; };
  A.$('#anK').oninput=upd; setTimeout(upd, 30);
  A.aiLabWidget(A.$('#ailab'));
});
A.aiLabWidget = function(el, onDone){
  const opts=[['defense',['استخدام دفاعي','Defensive use'],'ok'],['risk',['خطر','Risk'],'danger'],['verify',['تحقّق أولاً','Verify first'],'warn']]; let n=0, sc=0;
  el.innerHTML = DATA.aiLab.map((c,i)=>`<div class="panel flat" style="margin-bottom:10px" data-c="${i}"><p style="margin-bottom:8px">${E(L(c.t))}</p><div class="chip-row">${opts.map(([k,l])=>`<button class="chip" data-k="${k}">${E(L(l))}</button>`).join('')}</div><div class="fb"></div></div>`).join('') + `<div id="aisum"></div>`;
  A.$$('[data-c]', el).forEach(box=>{ const c=DATA.aiLab[+box.dataset.c]; A.$$('[data-k]',box).forEach(b=>b.onclick=()=>{ if(box.dataset.done) return; box.dataset.done=1; n++; const ok=b.dataset.k===c.a; if(ok) sc++;
    b.setAttribute('aria-pressed','true'); A.$('.fb',box).innerHTML=`<div class="feedback ${ok?'good':'bad'}">${ok?'✓':'✗'} ${E(L(c.e))}</div>`;
    if(n===DATA.aiLab.length){ A.$('#aisum',el).innerHTML=`<div class="note">${ar()?'النتيجة':'Score'}: ${sc}/${n}</div>`; if(onDone) onDone(sc,n); } }); });
};

/* ------------------------------------------------ CAREERS */
A.route('careers', function(app){
  app.innerHTML = A.head(['مركز المهن','Career Center'], ['مسارات مهنية حقيقية في الأمن السيبراني، والمهارات المطلوبة، والوحدات التي تبدأ بها.','Real cybersecurity career paths, the skills they need and the modules to start with.']) + `
  <div class="panel" style="margin-bottom:20px"><h3>${I('target')} ${ar()?'أي مسار يناسبك؟':'Which path fits you?'}</h3><div id="pq"></div></div>
  <div class="grid g2">${DATA.careers.map(c=>`<div class="panel" id="c-${c.id}"><h3>${I(c.icon)} ${E(L(c.t))}</h3><p>${E(L(c.d))}</p>
    <h4>${ar()?'المهارات':'Skills'}</h4><div class="chip-row">${c.sk.map(s=>`<span class="tag">${E(L(s))}</span>`).join('')}</div>
    <h4 style="margin-top:14px">${ar()?'المسار':'Path'}</h4><ol>${c.path.map(s=>`<li>${E(L(s))}</li>`).join('')}</ol>
    <h4>${ar()?'ابدأ بهذه الوحدات':'Start with these modules'}</h4><div class="chip-row">${c.mods.map(id=>{const m=DATA.academy.find(x=>x.id===id); return `<a class="chip" href="#/academy/${id}">${E(L(m.title))}</a>`;}).join('')}</div></div>`).join('')}</div>
  <section class="block"><h3>${ar()?'مراجع المسارات المهنية':'Career references'}</h3>${A.refLinks(['nice','cyberseek'])}</section>`;
  const Qs=[ {q:['ما الذي يجذبك أكثر؟','What attracts you most?'], o:[[['مراقبة الأنظمة واكتشاف المشكلات','Watching systems and spotting problems'],'soc'],[['اختبار الأشياء ومعرفة نقاط ضعفها','Testing things to find weak spots'],'pentest'],[['حل الألغاز وتتبع الأدلة','Solving puzzles and following evidence'],'forensic']]},
    {q:['أي بيئة تفضّل؟','Which environment do you prefer?'], o:[[['البنية السحابية والأتمتة','Cloud infrastructure and automation'],'cloud'],[['السياسات والقوانين والتخطيط','Policies, laws and planning'],'grc'],[['البيانات والنماذج الذكية','Data and intelligent models'],'aisec']]},
    {q:['كيف تحب أن تؤثر؟','How do you like to make an impact?'], o:[[['تعليم الناس وتغيير سلوكهم','Teaching people and changing behaviour'],'educator'],[['الاستجابة السريعة تحت الضغط','Responding fast under pressure'],'soc'],[['بناء أنظمة آمنة من البداية','Building secure systems from the start'],'cloud']]} ];
  const pick={}; const el=A.$('#pq');
  el.innerHTML = Qs.map((q,i)=>`<div style="margin-bottom:10px"><b>${E(L(q.q))}</b><div class="chip-row" style="margin-top:6px">${q.o.map(([l,k],j)=>`<button class="chip" data-q="${i}" data-k="${k}">${E(L(l))}</button>`).join('')}</div></div>`).join('') + `<div id="pres"></div>`;
  A.$$('[data-q]', el).forEach(b=>b.onclick=()=>{ pick[b.dataset.q]=b.dataset.k; A.$$(`[data-q="${b.dataset.q}"]`,el).forEach(x=>x.setAttribute('aria-pressed',x===b));
    if(Object.keys(pick).length===Qs.length){ const cnt={}; Object.values(pick).forEach(k=>cnt[k]=(cnt[k]||0)+1); const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0][0]; const c=DATA.careers.find(x=>x.id===best);
      A.$('#pres').innerHTML=`<div class="feedback good">${ar()?'قد يناسبك مسار':'You might enjoy the path of'} <b>${E(L(c.t))}</b>. <a href="#/careers" data-j="c-${c.id}">${ar()?'اعرض التفاصيل':'See details'}</a></div>`;
      A.$('[data-j]').onclick=e=>{e.preventDefault(); document.getElementById('c-'+c.id).scrollIntoView({behavior:'smooth'});}; } });
});

/* ------------------------------------------------ 404 */
A.route('notfound', function(app){ app.innerHTML = `<div class="panel"><h1>${ar()?'هذه الصفحة غير موجودة':'This page does not exist'}</h1><p>${ar()?'ربما تغيّر الرابط. ابدأ من الصفحة الرئيسية أو استخدم البحث.':'The link may have changed. Start from the home page or use search.'}</p><a class="btn primary" href="#/home">${ar()?'الصفحة الرئيسية':'Home'}</a></div>`; });
})();
