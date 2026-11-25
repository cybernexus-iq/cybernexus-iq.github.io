/* Virtual Cybersecurity Laboratory — 10 stations. All data fictional; nothing leaves the browser. */
(function(){
'use strict';
const A = App, L = x=>A.L(x), E = s=>A.esc(s), I = (n,c)=>A.icon(n,c), ar = ()=>A.lang==='ar';
const LABS = A.labs = [
 {t:['كاشف التصيّد','Phishing Detector'], icon:'phishing', d:['افحص رسائل خيالية وحدد علامات الإنذار.','Inspect fictional messages and spot warning signs.']},
 {t:['الوعي بكلمات المرور','Password Awareness'], icon:'password', d:['اختبر قوة كلمة مرور محلياً وتعلّم عبارات المرور.','Test password strength locally and learn passphrases.']},
 {t:['مختبر التشفير','Encryption Lab'], icon:'encryption', d:['شاهد النص يتحول إلى نص مشفّر ثم يعود.','Watch text become ciphertext and back.']},
 {t:['محاكي دفاع الشبكة','Network Defense Simulator'], icon:'network', d:['فعّل الضوابط الأمنية واختبرها أمام موجة تهديدات محاكاة.','Enable security controls and test them against a simulated wave.']},
 {t:['مختبر التحقيق الجنائي','Digital Forensics Lab'], icon:'forensics', d:['تحقق من سلامة الأدلة ورتّب السجلات زمنياً.','Verify evidence integrity and order logs in time.']},
 {t:['غرفة القرار السيبراني','Cyber Decision Room'], icon:'target', d:['اختر الاستجابة الدفاعية وشاهد النتيجة.','Choose defensive responses and see the outcome.']},
 {t:['مختبر الخصوصية','Privacy Lab'], icon:'privacy', d:['البصمة الرقمية وصلاحيات التطبيقات وإعدادات الخصوصية.','Digital footprint, app permissions and privacy settings.']},
 {t:['مختبر أمن الذكاء الاصطناعي','AI Security Lab'], icon:'ai', d:['التزييف العميق والتضليل والدفاع الذكي.','Deepfakes, misinformation and AI-assisted defence.']},
 {t:['مختبر أمن السحابة','Cloud Security Lab'], icon:'cloud', d:['المسؤولية المشتركة وإصلاح إعدادات خاطئة.','Shared responsibility and fixing misconfigurations.']},
 {t:['مختبر الاستجابة للحوادث','Incident Response Lab'], icon:'incident', d:['رتّب مراحل الاستجابة وافهم غرض كل مرحلة.','Order the response stages and learn each purpose.']}
];
const done = (n, data)=>{ A.markAct('lab'+n, data); };
const finishBox = (n, txt)=>`<div class="feedback good" style="margin-top:14px">${I('trophy')} <b>${ar()?'اكتملت المحطة':'Station complete'}</b> — ${E(txt||'')} ${n<10?`<a href="#/lab/${n+1}">${ar()?'المحطة التالية':'Next station'}</a>`:`<a href="#/lab">${ar()?'كل المحطات':'All stations'}</a>`}</div>`;

A.route('lab', function(app, args){
  const p=A.prog();
  if(args[0]){ const n=+args[0]; if(!(n>=1&&n<=10)) return A.routes.notfound.call(A, app); const st=LABS[n-1];
    app.innerHTML = A.head(st.t, st.d, [['lab',['المختبر الافتراضي','Virtual Laboratory']],[null,[`المحطة ${n}`,`Station ${n}`]]]) + `<div class="row" style="margin:-10px 0 18px"><span class="sim">${I('info')} ${A.t('sim')}</span>${p.acts['lab'+n]?`<span class="tag ok">${I('check')} ${A.t('completed')}</span>`:''}</div><div id="lab"></div>
    <div class="row" style="justify-content:space-between;margin-top:26px">${n>1?`<a class="btn ghost" href="#/lab/${n-1}">${A.t('prev')}: ${E(L(LABS[n-2].t))}</a>`:'<span></span>'}${n<10?`<a class="btn ghost" href="#/lab/${n+1}">${A.t('next')}: ${E(L(LABS[n].t))}</a>`:''}</div>`;
    STATIONS[n-1](A.$('#lab'), n); return; }
  const cnt=LABS.filter((_,i)=>p.acts['lab'+(i+1)]).length;
  app.innerHTML = A.head(['المختبر الافتراضي للأمن السيبراني','Virtual Cybersecurity Laboratory'], ['عشر محطات تفاعلية معزولة تستخدم بيانات خيالية آمنة. لا يُرسل أي شيء تكتبه خارج متصفحك.','Ten isolated interactive stations using safe fictional data. Nothing you type leaves your browser.']) +
   `<div class="panel flat" style="margin-bottom:18px"><b>${ar()?'المحطات المكتملة':'Stations completed'}: ${cnt}/10</b><div class="bar" style="margin-top:8px"><i style="width:${cnt*10}%"></i></div></div>
   <div class="grid g3">${LABS.map((s,i)=>`<a class="card-link" href="#/lab/${i+1}"><div class="row" style="justify-content:space-between"><span class="ic">${I(s.icon)}</span><span class="tag ${p.acts['lab'+(i+1)]?'ok':''}">${p.acts['lab'+(i+1)]?A.t('completed'):(ar()?'المحطة ':'Station ')+(i+1)}</span></div><h4>${E(L(s.t))}</h4><p>${E(L(s.d))}</p></a>`).join('')}</div>`;
});

/* ---------- 1 phishing detector ---------- */
function lab1(el, n){
  const msgs=DATA.phishSamples; let i=0, total=0, got=0, verdictOK=0;
  const linkRe=/([a-z0-9-]+\.)+[a-z]{2,}(\/[^\s]*)?/i;
  const show=()=>{ const m=msgs[i]; const found=new Set();
    const body=E(L(m.body)).replace(linkRe, s=>`<span class="hot" data-h="link" tabindex="0">${s}</span>`);
    const bodyKinds=['private','unusual','lure','unexpected','authority'];
    el.innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:10px"><b>${ar()?'الرسالة':'Message'} ${i+1}/${msgs.length}</b><span class="muted">${ar()?'انقر على كل جزء تراه مريباً، ثم أصدر حكمك.':'Click every part you find suspicious, then give your verdict.'}</span></div>
    <div class="mail"><header><div>${ar()?'من':'From'}: <b>${E(L(m.name))}</b> <span class="hot mono" data-h="sender" tabindex="0">&lt;${E(m.from)}&gt;</span></div><div>${ar()?'الموضوع':'Subject'}: <span class="hot" data-h="subject" tabindex="0">${E(L(m.sub))}</span></div></header>
      <div class="body"><p class="hot" data-h="body" tabindex="0" style="display:inline">${body}</p>${m.att?`<p style="margin-top:14px">${I('file')} <span class="hot mono" data-h="attach" tabindex="0">${E(m.att)}</span></p>`:''}</div></div>
    <div class="row" style="margin-top:14px"><button class="btn danger" data-v="1">${I('alert')} ${ar()?'تصيّد':'Phishing'}</button><button class="btn" data-v="0">${I('check')} ${ar()?'رسالة سليمة':'Legitimate'}</button></div><div id="fb"></div>`;
    A.$$('.hot', el).forEach(h=>{ const tog=()=>{ if(el.dataset.locked) return; h.classList.toggle('found'); h.classList.contains('found')?found.add(h.dataset.h):found.delete(h.dataset.h); }; h.onclick=e=>{e.stopPropagation(); tog();}; h.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault(); tog();} }; });
    el.dataset.locked='';
    A.$$('[data-v]', el).forEach(b=>b.onclick=()=>{ if(el.dataset.locked) return; el.dataset.locked='1'; const v=b.dataset.v==='1'; const ok=v===m.phish; if(ok) verdictOK++;
      const map={sender:'sender',urgent:'subject',link:'link',attach:'attach'}; let html='';
      if(m.phish){ html=m.flags.map(f=>{ const spot=map[f.k]||(bodyKinds.includes(f.k)?'body':f.k); const hit=found.has(spot); total++; if(hit) got++; return `<li>${hit?'✓':'○'} <b>${E(L(DATA.flagKinds[f.k]))}:</b> ${E(L(f.t))}</li>`; }).join(''); }
      A.$('#fb', el).innerHTML = `<div class="feedback ${ok?'good':'bad'}"><b>${ok?(ar()?'حكم صحيح.':'Correct verdict.'):(ar()?'حكم غير صحيح.':'Incorrect verdict.')}</b> ${m.phish?(ar()?'هذه رسالة تصيّد. العلامات (✓ = وجدتها):':'This is phishing. Signs (✓ = you found it):'):E(L(m.why))}${html?`<ul class="clean" style="margin-top:8px">${html}</ul>`:''}</div>
        <button class="btn primary" id="nx" style="margin-top:12px">${i<msgs.length-1?A.t('next'):(ar()?'النتيجة':'See result')}</button>`;
      A.$('#nx', el).onclick=()=>{ i++; if(i<msgs.length) show(); else end(); }; }); };
  const end=()=>{ const s=Math.round(100*(verdictOK/msgs.length*.6 + (total?got/total:1)*.4)); done(n,{score:s});
    el.innerHTML = `<div class="panel"><h3>${ar()?'نتيجتك':'Your result'}</h3>${A.gauge(s, ar()?'من 100':'out of 100')}<p>${ar()?`أحكام صحيحة: ${verdictOK}/${msgs.length} — علامات مكتشفة: ${got}/${total}`:`Correct verdicts: ${verdictOK}/${msgs.length} — signs found: ${got}/${total}`}</p>
    <div class="note">${ar()?'تذكّر: توقّف، افحص المرسل والروابط، تحقّق عبر قناة رسمية، ثم أبلغ.':'Remember: stop, inspect sender and links, verify through an official channel, then report.'}</div>${finishBox(n)}<button class="btn" id="again" style="margin-top:10px">${A.t('retry')}</button></div>`;
    A.$('#again', el).onclick=()=>{ i=0; total=0; got=0; verdictOK=0; show(); }; };
  show();
}

/* ---------- 2 password awareness ---------- */
const COMMON=['123456','password','123456789','12345678','12345','qwerty','abc123','111111','123123','1234567','password1','1234567890','iloveyou','000000','admin','qwerty123','welcome','letmein','monkey','dragon','football','sunshine','princess','login','passw0rd','master','hello','freedom','whatever','qazwsx','trustno1','654321','superman','1q2w3e4r','asdfgh','zxcvbnm','admin123','p@ssw0rd','password123','aa123456','987654321','11111111','qwertyuiop','1qaz2wsx','mustang','baseball','shadow','michael','ninja','azerty'];
const WORDS_EN=['river','moon','bridge','olive','falcon','desert','lantern','orbit','cedar','harbor','marble','violet','canyon','ember','glacier','meadow','compass','thunder','pepper','saffron','willow','planet','copper','island','garden','rocket','velvet','candle','jasmine','summit','pebble','anchor','zephyr','meteor','lagoon','prism','ribbon','tiger','oasis','quartz'];
const WORDS_AR=['nahr','qamar','jisr','zaytun','saqr','sahra','fanus','madar','arz','mina','rukham','banafsaj','wadi','jamra','jalid','marj','bawsala','raad','filfil','zafaran','safsaf','kawkab','nuhas','jazira','hadiqa','sarukh','mukhmal','shama','yasmin','qimma'];
function lab2(el, n){
  el.innerHTML = `<div class="note warn" style="margin-bottom:14px">${I('lock')} ${ar()?'ما تكتبه هنا يُحلَّل داخل متصفحك فقط، ولا يُحفظ ولا يُرسل. ومع ذلك لا تكتب كلمة مرور تستخدمها فعلاً.':'Whatever you type is analysed only inside your browser — never stored or sent. Still, do not type a password you actually use.'}</div>
  <div class="grid g2"><div class="panel"><label class="f">${ar()?'جرّب كلمة مرور':'Try a password'}<div class="row" style="flex-wrap:nowrap"><input type="password" id="pw" autocomplete="off" spellcheck="false"><button class="btn small" id="eye" aria-label="show">${I('eye')}</button></div></label>
   <div style="margin-top:14px"><div class="bar" style="height:12px"><i id="pbar" style="width:0"></i></div><p id="plab" style="margin-top:8px;font-weight:700"></p></div><ul class="clean" id="pchk"></ul><p class="muted" id="ptime"></p></div>
   <div class="panel"><h3>${I('key')} ${ar()?'مولّد عبارة المرور':'Passphrase generator'}</h3><p>${ar()?'أربع كلمات عشوائية أو أكثر تشكّل عبارة طويلة سهلة التذكر وصعبة التخمين. تُولّد هنا بمولد أرقام عشوائية آمن في المتصفح.':'Four or more random words form a long phrase that is easy to remember and hard to guess. Generated here with the browser’s secure random generator.'}</p>
    <div class="row"><select id="wl" style="max-width:200px" aria-label="${ar()?'لغة الكلمات':'Word list'}"><option value="en">English words</option><option value="ar">${ar()?'كلمات عربية بحروف لاتينية':'Arabic words (transliterated)'}</option></select><select id="wc" style="max-width:110px" aria-label="${ar()?'عدد الكلمات':'Number of words'}">${[4,5,6].map(k=>`<option>${k}</option>`).join('')}</select><button class="btn primary" id="gen">${I('refresh')} ${ar()?'ولّد':'Generate'}</button></div>
    <p class="mono" id="pp" style="font-size:1.1rem;margin-top:12px;word-break:break-all"></p><button class="btn small" id="usepp">${ar()?'اختبر هذه العبارة':'Test this phrase'}</button></div></div>
  <div class="grid g3" style="margin-top:16px">
   <div class="panel"><h3>${I('target')} ${ar()?'الطول أولاً':'Length first'}</h3><p>${ar()?'كل حرف إضافي يضاعف عدد الاحتمالات. عبارة من 20 حرفاً أقوى بكثير من كلمة معقدة من 8 أحرف.':'Each extra character multiplies the possibilities. A 20-character phrase beats a complex 8-character word by far.'}</p></div>
   <div class="panel"><h3>${I('library')} ${ar()?'مدير كلمات المرور':'Password managers'}</h3><p>${ar()?'يخزّن كلمات مرور فريدة مشفّرة لكل موقع ويملؤها تلقائياً على النطاق الصحيح فقط — ما يحميك أيضاً من المواقع المزيفة.':'Stores a unique encrypted password for every site and autofills only on the correct domain — which also protects you from fake sites.'}</p></div>
   <div class="panel"><h3>${I('mfa')} ${ar()?'أضف التحقق متعدد العوامل':'Add MFA'}</h3><p>${ar()?'حتى أقوى كلمة مرور قد تُسرق. فعّل التحقق متعدد العوامل، ويُفضّل مفاتيح المرور (Passkeys) أو مفاتيح الأمان.':'Even the strongest password can be stolen. Turn on MFA — preferably passkeys or security keys.'}</p></div></div>`;
  const pw=A.$('#pw',el);
  const analyse=()=>{ const v=pw.value; const lc=/[a-z]/.test(v), uc=/[A-Z]/.test(v), dg=/\d/.test(v), sy=/[^A-Za-z0-9]/.test(v);
    let pool=(lc?26:0)+(uc?26:0)+(dg?10:0)+(sy?33:0); if(/[؀-ۿ]/.test(v)) pool+=36; pool=Math.max(pool,1);
    const common=COMMON.includes(v.toLowerCase()); const seq=/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf)/i.test(v); const rep=/(.)\1{2,}/.test(v);
    let bits=v.length*Math.log2(pool); if(common) bits=Math.min(bits,8); if(seq) bits-=10; if(rep) bits-=8; bits=Math.max(0,bits);
    const pct=Math.min(100, bits/90*100); const lvl=bits<28?0:bits<45?1:bits<65?2:3;
    const labs=[['ضعيفة جداً','Very weak'],['ضعيفة','Weak'],['جيدة','Good'],['قوية','Strong']]; const cols=[A.C.danger,A.C.warn,A.C.cyan,A.C.ok];
    A.$('#pbar',el).style.width=(v?pct:0)+'%'; A.$('#pbar',el).style.background=cols[lvl];
    A.$('#plab',el).textContent = v? L(labs[lvl])+` · ≈${Math.round(bits)} bits`:'';
    const ck=(ok,t)=>`<li style="color:${ok?'var(--ok)':'var(--grey)'}">${ok?'✓':'○'} ${E(L(t))}</li>`;
    A.$('#pchk',el).innerHTML = v? [ck(v.length>=15,['15 حرفاً أو أكثر','15+ characters']), ck(!common,['ليست ضمن كلمات المرور الأكثر شيوعاً','Not among the most common passwords']), ck(!seq,['لا تحتوي تسلسلاً مثل 1234 أو qwer','No sequences like 1234 or qwer']), ck(!rep,['لا تكرار متتالٍ للأحرف','No repeated runs']), ck(v.split(/[-\s_.]/).length>=4,['عبارة من 4 كلمات أو أكثر (اختياري لكن مفيد)','A phrase of 4+ words (optional but helpful)'])].join('') : '';
    const secs=Math.pow(2,bits)/2/1e10; const fmt=s=>s<1?(ar()?'أقل من ثانية':'under a second'):s<3600?Math.round(s/60)+(ar()?' دقيقة':' min'):s<86400*365?Math.round(s/86400)+(ar()?' يوماً':' days'):s<1e6*86400*365?Math.round(s/86400/365).toLocaleString()+(ar()?' سنة':' years'):(ar()?'ملايين السنين':'millions of years');
    A.$('#ptime',el).textContent = v? (ar()?'تقدير تعليمي تقريبي لزمن التخمين دون اتصال بسرعة 10 مليارات محاولة/ثانية: ':'Rough educational estimate of offline guessing time at 10 billion tries/second: ')+fmt(secs):'';
    if(lvl===3 && !A.prog().acts['lab'+n]) { done(n,{}); A.$('#plab',el).insertAdjacentHTML('afterend', finishBox(n, ar()?'أنشأت كلمة مرور قوية.':'You created a strong password.')); } };
  pw.oninput=analyse; A.$('#eye',el).onclick=()=>{ pw.type=pw.type==='password'?'text':'password'; };
  const gen=()=>{ const list=A.$('#wl',el).value==='ar'?WORDS_AR:WORDS_EN; const k=+A.$('#wc',el).value; const r=new Uint32Array(k+1); crypto.getRandomValues(r); const w=Array.from(r).slice(0,k).map(x=>list[x%list.length]); A.$('#pp',el).textContent=w.join('-')+'-'+(r[k]%90+10); };
  A.$('#gen',el).onclick=gen; A.$('#usepp',el).onclick=()=>{ if(!A.$('#pp',el).textContent) gen(); pw.value=A.$('#pp',el).textContent; pw.type='text'; analyse(); }; gen();
}

/* ---------- 3 encryption lab ---------- */
const AR_ALPHA='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
function caesar(s, k){ return Array.from(s).map(c=>{ const up=c>='A'&&c<='Z', lo=c>='a'&&c<='z';
  if(up||lo){ const b=up?65:97; return String.fromCharCode((c.charCodeAt(0)-b+k%26+26)%26+b); }
  const i=AR_ALPHA.indexOf(c); if(i>=0) return AR_ALPHA[(i+k%AR_ALPHA.length+AR_ALPHA.length)%AR_ALPHA.length]; return c; }).join(''); }
const hex=b=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
async function deriveKey(pass, salt){ const km=await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:150000, hash:'SHA-256'}, km, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']); }
async function sha256(s){ return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); }
A.caesar = caesar;
function lab3(el, n){
  const def = ar()?'لقاء الفريق غداً الساعة العاشرة':'Team meeting tomorrow at ten';
  el.innerHTML = `<div class="panel"><label class="f">${ar()?'النص الأصلي (نص واضح)':'Original text (plaintext)'}<input type="text" id="pt" value="${E(def)}"></label></div>
  <div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-t="c">${ar()?'١. إزاحة قيصر (تاريخية)':'1. Caesar shift (historical)'}</button><button role="tab" aria-selected="false" data-t="b">${ar()?'٢. الترميز ليس تشفيراً':'2. Encoding is not encryption'}</button><button role="tab" aria-selected="false" data-t="a">${ar()?'٣. تشفير AES حديث':'3. Modern AES encryption'}</button><button role="tab" aria-selected="false" data-t="h">${ar()?'٤. التجزئة':'4. Hashing'}</button></div>
  <div id="tp"></div>`;
  const pt=()=>A.$('#pt',el).value; let encOK=false, decOK=false;
  const tabs={
   c:()=>{ A.$('#tp',el).innerHTML=`<div class="panel"><label class="f">${ar()?'مقدار الإزاحة (المفتاح)':'Shift amount (the key)'}: <b id="kv">3</b><input type="range" id="k" min="1" max="25" value="3"></label>
     <div class="grid g2" style="margin-top:12px"><div><small class="muted">${ar()?'النص المشفّر':'Ciphertext'}</small><p class="mono" id="ct" style="font-size:1.2rem"></p></div><div><small class="muted">${ar()?'فك التشفير بالمفتاح نفسه':'Decrypted with the same key'}</small><p class="mono" id="dt" style="font-size:1.2rem"></p></div></div>
     <div class="note">${ar()?'إزاحة قيصر مثال تعليمي: لها 25 مفتاحاً فقط ويمكن تجربتها كلها في ثوانٍ. التشفير الحديث يستخدم مفاتيح بطول 256 بت.':'The Caesar shift is a teaching example: it has only 25 keys and all can be tried in seconds. Modern encryption uses 256-bit keys.'}</div></div>`;
     const up=()=>{ const k=+A.$('#k',el).value; A.$('#kv',el).textContent=k; const c=caesar(pt(),k); A.$('#ct',el).textContent=c; A.$('#dt',el).textContent=caesar(c,-k); }; A.$('#k',el).oninput=up; up(); },
   b:()=>{ const b64=btoa(unescape(encodeURIComponent(pt()))); A.$('#tp',el).innerHTML=`<div class="panel"><small class="muted">Base64</small><p class="mono" style="word-break:break-all">${E(b64)}</p><p class="mono">${E(decodeURIComponent(escape(atob(b64))))}</p><div class="note warn">${ar()?'الترميز (مثل Base64) يغيّر الشكل فقط ويمكن لأي أحد عكسه دون مفتاح. لا يحمي السرية.':'Encoding (such as Base64) only changes the format; anyone can reverse it without a key. It does not protect confidentiality.'}</div></div>`; },
   a:()=>{ A.$('#tp',el).innerHTML=`<div class="panel"><div class="grid g2"><label class="f">${ar()?'كلمة السر لاشتقاق المفتاح':'Passphrase to derive the key'}<input type="text" id="pass" value="falcon-cedar-orbit-27"></label><div class="row" style="align-items:end"><button class="btn primary" id="enc">${I('lock')} ${ar()?'شفّر':'Encrypt'}</button></div></div>
     <p style="margin-top:12px"><small class="muted">${ar()?'النص المشفّر (AES-256-GCM، سداسي عشري)':'Ciphertext (AES-256-GCM, hex)'}</small></p><p class="mono" id="aout" style="word-break:break-all;color:var(--cyan)">—</p>
     <div class="grid g2"><label class="f">${ar()?'كلمة السر لفك التشفير':'Passphrase to decrypt'}<input type="text" id="pass2" value="falcon-cedar-orbit-27"></label><div class="row" style="align-items:end"><button class="btn" id="dec">${I('key')} ${ar()?'فك التشفير':'Decrypt'}</button></div></div><div id="dout"></div>
     <div class="note" style="margin-top:12px">${ar()?'هذا تشفير حقيقي عبر واجهة WebCrypto في متصفحك: PBKDF2 يشتق مفتاحاً بطول 256 بت من كلمة السر، ثم AES-GCM يشفّر ويضمن السلامة. جرّب تغيير حرف واحد في كلمة سر فك التشفير.':'This is real encryption using your browser’s WebCrypto: PBKDF2 derives a 256-bit key from the passphrase, then AES-GCM encrypts and protects integrity. Try changing one letter of the decryption passphrase.'}</div></div>`;
     let blob=null;
     A.$('#enc',el).onclick=async()=>{ const salt=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12)); const key=await deriveKey(A.$('#pass',el).value, salt);
       const ct=await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, new TextEncoder().encode(pt())); blob={salt,iv,ct}; A.$('#aout',el).textContent=hex(ct); encOK=true; };
     A.$('#dec',el).onclick=async()=>{ if(!blob){ A.$('#dout',el).innerHTML=`<div class="feedback mid">${ar()?'شفّر النص أولاً.':'Encrypt the text first.'}</div>`; return; }
       try{ const key=await deriveKey(A.$('#pass2',el).value, blob.salt); const p=await crypto.subtle.decrypt({name:'AES-GCM', iv:blob.iv}, key, blob.ct); A.$('#dout',el).innerHTML=`<div class="feedback good">${ar()?'تم فك التشفير':'Decrypted'}: <b>${E(new TextDecoder().decode(p))}</b></div>`; decOK=true; if(encOK&&decOK&&!A.prog().acts['lab'+n]){ done(n,{}); A.$('#dout',el).insertAdjacentHTML('beforeend', finishBox(n)); } }
       catch(e){ A.$('#dout',el).innerHTML=`<div class="feedback bad">${ar()?'فشل فك التشفير: المفتاح خاطئ. بدون المفتاح الصحيح يبقى النص المشفّر بلا معنى.':'Decryption failed: wrong key. Without the right key the ciphertext stays meaningless.'}</div>`; } }; },
   h:()=>{ A.$('#tp',el).innerHTML=`<div class="panel"><label class="f">${ar()?'نص للتجزئة':'Text to hash'}<input type="text" id="hin" value="${E(pt())}"></label><p><small class="muted">SHA-256</small></p><p class="mono" id="h1" style="word-break:break-all"></p>
     <label class="f">${ar()?'غيّر حرفاً واحداً':'Change one character'}<input type="text" id="hin2" value="${E(pt()+'!')}"></label><p class="mono" id="h2" style="word-break:break-all"></p><p id="hdiff"></p>
     <div class="note">${ar()?'التجزئة باتجاه واحد: لا يمكن استرجاع النص منها، وأي تغيير صغير يغيّر الناتج كلياً ("تأثير الانهيار"). لهذا تُستخدم للتحقق من سلامة الملفات والأدلة.':'Hashing is one-way: you cannot recover the text from it, and any tiny change transforms the output ("avalanche effect"). That is why it verifies the integrity of files and evidence.'}</div></div>`;
     const up=async()=>{ const a=await sha256(A.$('#hin',el).value), b=await sha256(A.$('#hin2',el).value); A.$('#h1',el).textContent=a; A.$('#h2',el).innerHTML=Array.from(b).map((c,i)=>c===a[i]?c:`<span style="color:var(--warn)">${c}</span>`).join(''); const d=Array.from(b).filter((c,i)=>c!==a[i]).length; A.$('#hdiff',el).textContent=(ar()?'خانات مختلفة: ':'Differing characters: ')+d+'/64'; };
     A.$('#hin',el).oninput=up; A.$('#hin2',el).oninput=up; up(); }
  };
  A.$$('[data-t]',el).forEach(b=>b.onclick=()=>{ A.$$('[data-t]',el).forEach(x=>x.setAttribute('aria-selected',x===b)); tabs[b.dataset.t](); });
  A.$('#pt',el).oninput=()=>{ const cur=A.$('[aria-selected=true]',el).dataset.t; if(cur!=='a') tabs[cur](); };
  tabs.c();
}

/* ---------- 4 network defense simulator ---------- */
function lab4(el, n){
  const CTRL=[['fw',['جدار ناري بقواعد صارمة','Firewall with strict rules']],['mfa',['التحقق متعدد العوامل للوصول عن بُعد','MFA on remote access']],['seg',['تقسيم الشبكة','Network segmentation']],['patch',['تحديث الأنظمة','Patch management']],['edr',['حماية الأجهزة الطرفية','Endpoint protection']],['mail',['تصفية البريد ومصادقته','Email filtering & authentication']],['ids',['المراقبة وكشف التسلل','Monitoring & intrusion detection']],['bk',['نسخ احتياطية معزولة','Isolated backups']]];
  const THREATS=[
   {k:'scan', t:['اتصالات واردة غير مطلوبة','Unsolicited inbound connections'], path:['net','fw','web'], stop:['fw'], tgt:'web'},
   {k:'brute', t:['تخمين كلمات مرور الوصول عن بُعد','Password guessing on remote access'], path:['net','fw','vpn'], stop:['mfa'], tgt:'vpn'},
   {k:'phish', t:['بريد تصيّد بمرفق خبيث','Phishing email with malicious attachment'], path:['net','fw','mailsrv','pc1'], stop:['mail','edr'], tgt:'pc1'},
   {k:'vuln', t:['استغلال ثغرة غير مرقّعة في خادم الويب','Exploiting an unpatched web server flaw'], path:['net','fw','web'], stop:['patch'], tgt:'web'},
   {k:'lateral', t:['انتقال جانبي إلى قاعدة البيانات','Lateral movement to the database'], path:['pc1','sw','db'], stop:['seg'], tgt:'db'},
   {k:'exfil', t:['تسريب بيانات إلى الخارج','Data exfiltration outward'], path:['db','sw','fw','net'], stop:['ids','fw'], tgt:'net'},
   {k:'ransom', t:['تشفير الملفات ببرنامج فدية','File encryption by ransomware'], path:['pc2','sw','file'], stop:['edr','bk'], tgt:'file'}
  ];
  const N={net:[60,170,['الإنترنت','Internet'],'globe'], fw:[200,170,['الجدار الناري','Firewall'],'firewall'], router:[200,60,['الموجّه','Router'],'router'], web:[360,70,['خادم الويب','Web server'],'server'], vpn:[360,170,['بوابة الوصول عن بُعد','Remote access'],'lock'], mailsrv:[360,270,['خادم البريد','Mail server'],'mail'],
    sw:[520,170,['المبدّل الداخلي','Internal switch'],'network'], pc1:[660,60,['حاسوب 1','PC 1'],'endpoint'], pc2:[660,150,['حاسوب 2','PC 2'],'endpoint'], file:[660,240,['خادم الملفات','File server'],'data'], db:[660,320,['قاعدة البيانات','Database'],'data']};
  const E2=[['net','router'],['router','fw'],['net','fw'],['fw','web'],['fw','vpn'],['fw','mailsrv'],['mailsrv','sw'],['vpn','sw'],['fw','sw'],['sw','pc1'],['sw','pc2'],['sw','file'],['sw','db'],['pc1','sw']];
  const on={};
  el.innerHTML = `<div class="grid" style="grid-template-columns:minmax(0,1fr) 320px;gap:16px" id="nwg"><div class="panel netsim"><svg viewBox="0 0 760 380" id="nsvg"></svg>
   <div class="row" style="margin-top:10px"><button class="btn primary" id="go">${I('play')} ${ar()?'أطلق موجة التهديدات المحاكاة':'Launch simulated threat wave'}</button><span class="muted" id="st"></span></div></div>
   <div class="stack"><div class="panel flat"><b>${ar()?'الضوابط الأمنية':'Security controls'}</b><div class="stack" style="margin-top:10px">${CTRL.map(([k,l])=>`<label class="switch"><span>${E(L(l))}</span><input type="checkbox" data-c="${k}"></label>`).join('')}</div></div>
   <div class="panel flat" style="text-align:center">${'<div id="gg"></div>'}</div></div></div><div id="res"></div>`;
  if(innerWidth<900) A.$('#nwg',el).style.gridTemplateColumns='1fr';
  const svg=A.$('#nsvg',el);
  const draw=(hl)=>{ let s=`<defs><radialGradient id="ng"><stop offset="0" stop-color="#1677FF" stop-opacity=".35"/><stop offset="1" stop-color="#1677FF" stop-opacity="0"/></radialGradient></defs>`;
    if(on.seg) s+=`<rect x="600" y="20" width="140" height="340" rx="14" fill="rgba(34,211,166,.06)" stroke="#22D3A6" stroke-dasharray="6 6"/><text x="670" y="372" fill="#22D3A6" font-size="11" text-anchor="middle">${E(ar()?'مناطق معزولة':'Isolated zones')}</text><line x1="600" y1="200" x2="740" y2="200" stroke="#22D3A6" stroke-dasharray="4 4"/>`;
    for(const [a,b] of E2){ const [x1,y1]=N[a], [x2,y2]=N[b]; s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#26508A" stroke-width="2"/>`; }
    for(const [k,[x,y,l,ic]] of Object.entries(N)){ const prot=(k==='fw'&&on.fw)||(['pc1','pc2'].includes(k)&&on.edr)||(k==='web'&&on.patch)||(k==='vpn'&&on.mfa)||(k==='mailsrv'&&on.mail)||(k==='file'&&on.bk);
      const st=hl&&hl[k]; const col=st==='hit'?'#FF4D6D':st==='block'?'#22D3A6':st==='trace'?'#FFB020':prot?'#00D9FF':'#26508A';
      s+=`<g class="node"><circle cx="${x}" cy="${y}" r="34" fill="url(#ng)"/><circle cx="${x}" cy="${y}" r="24" fill="#0B1F3A" stroke="${col}" stroke-width="${prot||st?2.5:1.5}"/><use href="#i-${ic}" x="${x-11}" y="${y-11}" width="22" height="22" stroke="${col==='#26508A'?'#9AAAC0':col}" fill="none" stroke-width="1.8"/><text x="${x}" y="${y+40}" text-anchor="middle">${E(L(l))}</text></g>`; }
    if(on.ids) s+=`<g><circle cx="520" cy="60" r="18" fill="#0B1F3A" stroke="#8057FF" stroke-width="2"/><use href="#i-radar" x="509" y="49" width="22" height="22" stroke="#8057FF" fill="none" stroke-width="1.8"/><text x="520" y="92" text-anchor="middle" font-size="11" fill="#B9A4FF">IDS / SIEM</text></g>`;
    svg.innerHTML=s; };
  const score=()=>{ const st=THREATS.filter(t=>t.stop.some(c=>on[c])).length; A.$('#gg',el).innerHTML=A.gauge(100*st/THREATS.length, ar()?'جاهزية الدفاع':'Defence readiness'); return st; };
  A.$$('[data-c]',el).forEach(c=>c.onchange=()=>{ on[c.dataset.c]=c.checked; draw(); score(); });
  draw(); score();
  A.$('#go',el).onclick=async()=>{ const btn=A.$('#go',el); btn.disabled=true; const rows=[]; const hl={};
    for(const t of THREATS){ A.$('#st',el).textContent=L(t.t)+'…';
      const blockedBy=t.stop.find(c=>on[c]); const res=blockedBy?'block':'hit';
      for(let i=0;i<t.path.length;i++){ const last=i===t.path.length-1; draw(Object.assign({}, hl, {[t.path[i]]: last?res:'trace'})); await new Promise(r=>setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches?40:260)); }
      hl[t.tgt]=res; rows.push({t, res, by: blockedBy}); }
    draw(hl); btn.disabled=false; A.$('#st',el).textContent='';
    const st=rows.filter(r=>r.res==='block').length; const cn=k=>L((CTRL.find(c=>c[0]===k)||[0,['','']])[1]);
    A.$('#res',el).innerHTML=`<div class="panel" style="margin-top:16px"><h3>${ar()?'نتيجة المحاكاة':'Simulation result'}: ${st}/${THREATS.length}</h3><table><thead><tr><th>${ar()?'التهديد المحاكى':'Simulated threat'}</th><th>${ar()?'النتيجة':'Result'}</th><th>${ar()?'الضابط المسؤول / المطلوب':'Control responsible / needed'}</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${E(L(r.t.t))}</td><td>${r.res==='block'?`<span class="tag ok">${ar()?'تم التصدي':'Stopped'}</span>`:`<span class="tag danger">${ar()?'نجح':'Succeeded'}</span>`}</td><td>${r.by?E(cn(r.by)):E(r.t.stop.map(cn).join(ar()?' أو ':' or '))}</td></tr>`).join('')}</tbody></table>
    ${st>=6?finishBox(n, ar()?'دفاع متعدد الطبقات':'Layered defence achieved'):`<div class="note warn" style="margin-top:12px">${ar()?'فعّل الضوابط الناقصة وأعد المحاولة. هدف المحطة: التصدي لست تهديدات على الأقل.':'Enable the missing controls and retry. Goal: stop at least six threats.'}</div>`}</div>`;
    if(st>=6) done(n,{score:st}); };
}

/* ---------- 5 forensics lab ---------- */
function lab5(el, n){
  const files=[{n:'evidence_photo.jpg', h:'3f8a…c21b', h2:'3f8a…c21b'},{n:'chat_export.txt', h:'91d0…7e44', h2:'5b2c…09af'},{n:'access_log.csv', h:'c7e1…aa30', h2:'c7e1…aa30'}];
  const logs=[['2026-03-11 21:19:05','FW','Upload 48MB → files-share.example'],['2026-03-11 18:40:12','MAIL','Delivered: "Club password update" → sara.k'],['2026-03-11 21:04:44','AUTH','Login success sara.k (new device)'],['2026-03-11 21:17:30','FILE','final_project.zip deleted by sara.k'],['2026-03-11 21:03:58','AUTH','Login failed sara.k ×6']];
  const order=[1,4,2,3,0]; let seq=[]; let a1=false, a2=false;
  el.innerHTML = `<div class="grid g2"><div class="panel"><h3>${I('check')} ${ar()?'١. التحقق من سلامة الأدلة':'1. Verify evidence integrity'}</h3><p>${ar()?'حُسبت قيمة التجزئة لكل ملف عند جمعه، ثم أُعيد حسابها قبل التحليل. أي ملف تغيّر؟':'Each file was hashed when collected and again before analysis. Which file changed?'}</p>
    <table><thead><tr><th>${ar()?'الملف':'File'}</th><th>${ar()?'عند الجمع':'At collection'}</th><th>${ar()?'قبل التحليل':'Before analysis'}</th></tr></thead><tbody>${files.map((f,i)=>`<tr><td><button class="chip" data-f="${i}">${f.n}</button></td><td class="mono">${f.h}</td><td class="mono">${f.h2}</td></tr>`).join('')}</tbody></table><div id="f1"></div></div>
   <div class="panel"><h3>${I('timeline')} ${ar()?'٢. رتّب السجلات زمنياً':'2. Order the logs in time'}</h3><p>${ar()?'انقر على السجلات بالترتيب من الأقدم إلى الأحدث.':'Click the log lines from oldest to newest.'}</p>
    <div class="stack" id="lg">${logs.map((l,i)=>`<button class="choice mono" data-l="${i}" style="font-size:.8rem">[${l[1]}] ${E(l[2])} <span class="muted">${l[0]}</span></button>`).join('')}</div>
    <div class="seq" id="sq" style="margin-top:10px"></div><div class="row" style="margin-top:8px"><button class="btn small" id="rs">${A.t('reset')}</button><button class="btn small primary" id="ck">${A.t('check')}</button></div><div id="f2"></div></div></div>
   <div class="panel" style="margin-top:16px"><p>${ar()?'هل تريد تحقيقاً كاملاً بأدلة متعددة وتقرير نهائي؟':'Want a full investigation with multiple evidence items and a final report?'} <a href="#/forensics">${ar()?'انتقل إلى مركز التحقيق الجنائي الرقمي':'Go to the Digital Forensics Investigation Center'}</a></p></div>`;
  A.$$('[data-f]',el).forEach(b=>b.onclick=()=>{ const ok=+b.dataset.f===1; if(ok) a1=true; A.$('#f1',el).innerHTML=`<div class="feedback ${ok?'good':'bad'}">${ok?(ar()?'صحيح: قيمتا التجزئة مختلفتان، إذن الملف عُدّل بعد الجمع. لا يُعتمد عليه دليلاً دون تفسير.':'Correct: the hashes differ, so the file changed after collection. It cannot be relied on without explanation.'):(ar()?'قيمتا التجزئة لهذا الملف متطابقتان، فهو لم يتغير.':'This file’s hashes match, so it has not changed.')}</div>`; fin(); });
  const drawSeq=()=>A.$('#sq',el).innerHTML=seq.map((i,k)=>`<span class="s">${k+1}. ${logs[i][1]}</span>`).join('');
  A.$$('[data-l]',el).forEach(b=>b.onclick=()=>{ const i=+b.dataset.l; if(seq.includes(i)) return; seq.push(i); b.disabled=true; drawSeq(); });
  A.$('#rs',el).onclick=()=>{ seq=[]; A.$$('[data-l]',el).forEach(b=>b.disabled=false); drawSeq(); A.$('#f2',el).innerHTML=''; };
  A.$('#ck',el).onclick=()=>{ const ok=seq.length===5 && seq.every((v,i)=>v===order[i]); if(ok) a2=true; A.$('#f2',el).innerHTML=`<div class="feedback ${ok?'good':'bad'}">${ok?(ar()?'خط زمني صحيح: تصيّد ← محاولات فاشلة ← دخول ناجح ← حذف ← تسريب.':'Correct timeline: phishing → failed attempts → successful login → deletion → exfiltration.'):(ar()?'راجع الطوابع الزمنية بدقة (حتى الثواني).':'Check the timestamps carefully, down to the seconds.')}</div>`; fin(); };
  const fin=()=>{ if(a1&&a2&&!el.dataset.fin){ el.dataset.fin=1; done(n,{}); el.insertAdjacentHTML('beforeend', finishBox(n)); } };
}

/* ---------- 6 decision room ---------- */
function lab6(el, n){
  let i=0, sc=0; const D=DATA.decisions;
  const show=()=>{ const d=D[i]; el.innerHTML=`<div class="panel"><div class="row" style="justify-content:space-between"><b>${ar()?'الموقف':'Situation'} ${i+1}/${D.length}</b><span class="tag cyan">${ar()?'النقاط':'Points'}: ${sc}</span></div><p class="lead" style="margin-top:10px">${E(L(d.s))}</p>${d.o.map((o,j)=>`<button class="choice" data-j="${j}">${E(L(o[0]))}</button>`).join('')}<div id="fb"></div></div>`;
    A.$$('[data-j]',el).forEach(b=>b.onclick=()=>{ const o=d.o[+b.dataset.j]; sc+=o[1]; A.$$('[data-j]',el).forEach(x=>{x.disabled=true; if(d.o[+x.dataset.j][1]===10) x.classList.add('right');}); if(o[1]<10) b.classList.add('wrong');
      A.$('#fb',el).innerHTML=`<div class="feedback ${o[1]===10?'good':'bad'}">${E(L(o[2]))}</div><button class="btn primary" id="nx" style="margin-top:10px">${i<D.length-1?A.t('next'):(ar()?'النتيجة':'Result')}</button>`;
      A.$('#nx',el).onclick=()=>{ i++; i<D.length?show():end(); }; }); };
  const end=()=>{ const pct=Math.round(100*sc/(D.length*10)); done(n,{score:pct}); el.innerHTML=`<div class="panel">${A.gauge(pct, ar()?'جودة القرارات':'Decision quality')}<p>${pct>=80?(ar()?'قرارات دفاعية ممتازة.':'Excellent defensive decisions.'):(ar()?'راجع التغذية الراجعة وحاول مجدداً.':'Review the feedback and try again.')}</p>${finishBox(n)}<button class="btn" id="ag">${A.t('retry')}</button></div>`; A.$('#ag',el).onclick=()=>{i=0;sc=0;show();}; };
  show();
}

/* ---------- 7 privacy lab ---------- */
function lab7(el, n){
  const P=DATA.privacyItems, AP=DATA.appPerms; const sel=new Set(); const perm={};
  const SET=[['vis',['ملفي الشخصي مرئي للجميع','Profile visible to everyone'],false],['loc',['مشاركة موقعي في المنشورات','Share my location in posts'],false],['ads',['تخصيص الإعلانات من نشاطي','Personalize ads from my activity'],false],['find',['يمكن لأي أحد إيجادي برقم هاتفي','Anyone can find me by phone number'],false],['2fa',['التحقق بخطوتين مفعّل','Two-step verification on'],true],['alerts',['تنبيهات الدخول من أجهزة جديدة','Alerts for new device sign-ins'],true]];
  const sv={vis:true,loc:true,ads:true,find:true,'2fa':false,alerts:false};
  el.innerHTML=`<div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-t="a">${ar()?'البصمة الرقمية':'Digital footprint'}</button><button role="tab" aria-selected="false" data-t="b">${ar()?'صلاحيات التطبيقات':'App permissions'}</button><button role="tab" aria-selected="false" data-t="c">${ar()?'إعدادات الخصوصية':'Privacy settings'}</button></div><div id="pv"></div><div id="pfin"></div>`;
  const prog={a:false,b:false,c:false}; const fin=()=>{ if(prog.a&&prog.b&&prog.c&&!el.dataset.f){ el.dataset.f=1; done(n,{}); A.$('#pfin',el).innerHTML=finishBox(n); } };
  const T={
   a:()=>{ A.$('#pv',el).innerHTML=`<div class="grid g2"><div class="panel"><p>${ar()?'اختر ما ستنشره في ملف عام على وسائل التواصل:':'Choose what you would post on a public social profile:'}</p><div class="chip-row">${P.map((p,i)=>`<button class="chip" data-i="${i}" aria-pressed="${sel.has(i)}">${E(L(p.t))}</button>`).join('')}</div></div><div class="panel" style="text-align:center"><div id="rg"></div><p id="rtxt"></p></div></div>`;
     const up=()=>{ const r=[...sel].reduce((a,i)=>a+P[i].risk,0); const max=P.reduce((a,p)=>a+p.risk,0); const pct=Math.round(100*r/max); A.$('#rg',el).innerHTML=A.gauge(pct, ar()?'مستوى التعرّض':'Exposure level', pct>50?A.C.danger:pct>25?A.C.warn:A.C.ok);
       A.$('#rtxt',el).innerHTML=sel.size? E(ar()?'هذه المعلومات مجتمعة قد تكفي لانتحال هويتك أو تخمين أسئلة استعادة حساباتك أو معرفة متى يكون منزلك فارغاً.':'Combined, these details could be enough to impersonate you, guess account-recovery answers or know when your home is empty.') + (pct<=25?`<br><b>${ar()?'خيارات حذرة.':'Careful choices.'}</b>`:'') : ''; if(sel.size>=2) {prog.a=true; fin();} };
     A.$$('[data-i]',el).forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; sel.has(i)?sel.delete(i):sel.add(i); b.setAttribute('aria-pressed', sel.has(i)); up(); }); up(); },
   b:()=>{ A.$('#pv',el).innerHTML=`<div class="grid g2">${AP.map((a,ai)=>`<div class="panel"><h4>${E(L(a.app))}</h4>${a.perms.map((p,pi)=>`<label class="switch"><span>${E(ar()?p[0]:p[1])}</span><input type="checkbox" data-a="${ai}" data-p="${pi}" ${perm[ai+'-'+pi]?'checked':''}></label>`).join('')}</div>`).join('')}</div><button class="btn primary" id="pchk" style="margin-top:12px">${A.t('check')}</button><div id="pres"></div>`;
     A.$$('[data-a]',el).forEach(c=>c.onchange=()=>perm[c.dataset.a+'-'+c.dataset.p]=c.checked);
     A.$('#pchk',el).onclick=()=>{ let ok=0, tot=0; const notes=[]; AP.forEach((a,ai)=>a.perms.forEach((p,pi)=>{ tot++; const g=!!perm[ai+'-'+pi]; if(g===p[2]) ok++; else notes.push(`${L(a.app)}: ${ar()?p[0]:p[1]} — ${p[2]?(ar()?'لازمة لوظيفة التطبيق':'needed for the app to work'):(ar()?'غير لازمة، ارفضها':'not needed, deny it')}`); }));
       A.$('#pres',el).innerHTML=`<div class="feedback ${ok===tot?'good':'mid'}">${ok}/${tot} ${ar()?'قرارات صائبة':'right decisions'}${notes.length?`<ul class="clean">${notes.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`:''}<p style="margin:8px 0 0">${ar()?'القاعدة: الصلاحية يجب أن تخدم وظيفة التطبيق مباشرة.':'Rule: a permission must directly serve the app’s function.'}</p></div>`; if(ok>=tot-2){prog.b=true; fin();} }; },
   c:()=>{ A.$('#pv',el).innerHTML=`<div class="grid g2"><div class="panel">${SET.map(([k,l])=>`<label class="switch"><span>${E(L(l))}</span><input type="checkbox" data-s="${k}" ${sv[k]?'checked':''}></label>`).join('<div style="height:8px"></div>')}</div><div class="panel" style="text-align:center"><div id="sg"></div><p id="stx"></p></div></div>`;
     const up=()=>{ const good=SET.filter(([k,,want])=>sv[k]===want).length; A.$('#sg',el).innerHTML=A.gauge(Math.round(100*good/SET.length), ar()?'قوة الخصوصية':'Privacy strength'); A.$('#stx',el).textContent= good===SET.length?(ar()?'إعدادات متوازنة تحمي خصوصيتك.':'Balanced settings that protect your privacy.'):(ar()?'عدّل الإعدادات حتى تصل إلى 100.':'Adjust settings until you reach 100.'); if(good===SET.length){prog.c=true; fin();} };
     A.$$('[data-s]',el).forEach(c=>c.onchange=()=>{ sv[c.dataset.s]=c.checked; up(); }); up(); }
  };
  A.$$('[data-t]',el).forEach(b=>b.onclick=()=>{ A.$$('[data-t]',el).forEach(x=>x.setAttribute('aria-selected',x===b)); T[b.dataset.t](); }); T.a();
}

/* ---------- 8 AI security lab ---------- */
function lab8(el, n){
  el.innerHTML=`<div class="grid g3" style="margin-bottom:16px">${[['deepfake',['علامات التزييف العميق','Deepfake signs'],['حركة شفاه غير متزامنة، رمش غير طبيعي، إضاءة أو ظلال غير متسقة، صوت بلا أنفاس طبيعية.','Out-of-sync lips, unnatural blinking, inconsistent light or shadows, a voice without natural breathing.']],['message',['التضليل','Misinformation'],['المحتوى المصمم لإثارة الغضب أو الخوف ينتشر أسرع. ابحث عن المصدر الأصلي.','Content built to trigger anger or fear spreads faster. Look for the original source.']],['radar',['الدفاع الذكي','AI-assisted defence'],['يكشف الأنماط غير المعتادة بسرعة، لكن القرار المهم يبقى بشرياً.','Spots unusual patterns quickly, but important decisions stay human.']]].map(([ic,t,d])=>`<div class="panel"><h3>${I(ic)} ${E(L(t))}</h3><p>${E(L(d))}</p></div>`).join('')}</div><div class="panel"><h3>${ar()?'صنّف كل حالة':'Classify each case'}</h3><div id="ai8"></div></div><div id="f8"></div>`;
  A.aiLabWidget(A.$('#ai8',el), (s,t)=>{ done(n,{score:Math.round(100*s/t)}); A.$('#f8',el).innerHTML=finishBox(n); });
}

/* ---------- 9 cloud lab ---------- */
function lab9(el, n){
  const it=DATA.cloudItems; const ans={};
  const BK=[['pub',['الوصول العام للحاوية','Public bucket access'],false],['mfa',['التحقق متعدد العوامل للمسؤول','Admin MFA'],true],['enc',['التشفير الافتراضي','Default encryption'],true],['log',['سجلات الوصول','Access logging'],true],['ver',['الإصدارات / النسخ','Versioning / backups'],true],['wide',['صلاحية "الجميع يمكنهم التعديل"','"Everyone can edit" permission'],false]];
  const bk={pub:true,mfa:false,enc:false,log:false,ver:false,wide:true}; let s1=false, s2=false;
  el.innerHTML=`<div class="grid g2"><div class="panel"><h3>${I('cloud')} ${ar()?'١. من المسؤول؟':'1. Who is responsible?'}</h3><p>${ar()?'في خدمة سحابية نموذجية، حدّد مسؤولية كل بند:':'For a typical cloud service, assign each item:'}</p>${it.map((x,i)=>`<div style="margin-bottom:8px"><div>${E(L(x.t))}</div><div class="chip-row" style="margin-top:4px"><button class="chip" data-i="${i}" data-o="provider">${ar()?'المزوّد':'Provider'}</button><button class="chip" data-i="${i}" data-o="customer">${ar()?'العميل':'Customer'}</button></div></div>`).join('')}<button class="btn primary" id="c1">${A.t('check')}</button><div id="r1"></div></div>
   <div class="panel"><h3>${I('config')} ${ar()?'٢. أصلح حاوية تخزين سيئة الإعداد':'2. Fix a misconfigured storage bucket'}</h3><p class="mono muted">storage://noor-club-signups (${ar()?'خيالية':'fictional'})</p>${BK.map(([k,l])=>`<label class="switch" style="margin-bottom:8px"><span>${E(L(l))}</span><input type="checkbox" data-b="${k}" ${bk[k]?'checked':''}></label>`).join('')}<div style="text-align:center" id="bg"></div></div></div><div id="f9"></div>`;
  A.$$('[data-i]',el).forEach(b=>b.onclick=()=>{ ans[b.dataset.i]=b.dataset.o; A.$$(`[data-i="${b.dataset.i}"]`,el).forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  A.$('#c1',el).onclick=()=>{ const ok=it.filter((x,i)=>ans[i]===x.o).length; A.$('#r1',el).innerHTML=`<div class="feedback ${ok===it.length?'good':'mid'}">${ok}/${it.length}. ${ar()?'المزوّد يحمي البنية الأساسية؛ أنت تحمي بياناتك وهوياتك وإعداداتك.':'The provider secures the underlying infrastructure; you secure your data, identities and settings.'}</div>`; if(ok>=it.length-1){s1=true; fin();} };
  const up=()=>{ const good=BK.filter(([k,,w])=>bk[k]===w).length; const exp=100-Math.round(100*good/BK.length); A.$('#bg',el).innerHTML=A.gauge(exp, ar()?'مستوى التعرّض':'Exposure', exp>40?A.C.danger:exp>0?A.C.warn:A.C.ok)+`<p>${exp===0?(ar()?'الحاوية آمنة الآن.':'The bucket is secure now.'):(ar()?'اخفض التعرّض إلى صفر.':'Bring exposure down to zero.')}</p>`; if(exp===0){s2=true; fin();} };
  A.$$('[data-b]',el).forEach(c=>c.onchange=()=>{ bk[c.dataset.b]=c.checked; up(); }); up();
  const fin=()=>{ if(s1&&s2&&!el.dataset.f){ el.dataset.f=1; done(n,{}); A.$('#f9',el).innerHTML=finishBox(n); } };
}

/* ---------- 10 incident response lab ---------- */
function lab10(el, n){
  const S=DATA.irSteps; const pool=A.shuffle(S.map((_,i)=>i)); const hint=A.shuffle(S.map((_,i)=>i)); let seq=[];
  const draw=()=>{ el.innerHTML=`<div class="panel"><p>${ar()?'وقع حادث برنامج فدية خيالي في مدرسة. رتّب مراحل الاستجابة بالنقر عليها بالترتيب الصحيح.':'A fictional ransomware incident hit a school. Order the response stages by clicking them in the right sequence.'}</p>
    <div class="chip-row">${pool.map(i=>`<button class="chip" data-s="${i}" ${seq.includes(i)?'disabled style="opacity:.35"':''}>${E(L(S[i].t))}</button>`).join('')}</div>
    <div class="seq" style="margin-top:14px">${seq.map((i,k)=>`<span class="s">${k+1}. ${E(L(S[i].t))}</span>`).join('')||`<span class="muted">${ar()?'اختر المرحلة الأولى':'Pick the first stage'}</span>`}</div>
    <div class="row" style="margin-top:10px"><button class="btn small" id="rs">${A.t('reset')}</button><button class="btn small primary" id="ck" ${seq.length<S.length?'disabled':''}>${A.t('check')}</button></div><div id="fb"></div></div>
    <h3 style="margin-top:20px">${ar()?'ما غرض كل مرحلة؟':'What is each stage for?'}</h3>
    <div class="grid g3">${hint.map(i=>`<div class="panel flat"><b>${E(L(S[i].t))}</b><p class="muted" style="margin:6px 0 0">${E(L(S[i].d))}</p></div>`).join('')}</div>`;
    A.$$('[data-s]',el).forEach(b=>b.onclick=()=>{ seq.push(+b.dataset.s); draw(); });
    A.$('#rs',el).onclick=()=>{ seq=[]; draw(); };
    A.$('#ck',el).onclick=()=>{ const ok=seq.every((v,i)=>v===i); A.$('#fb',el).innerHTML=ok?`<div class="feedback good">${ar()?'ترتيب صحيح! التحضير قبل الحادثة، والاحتواء قبل القضاء، والتعافي قبل الدروس المستفادة.':'Correct! Preparation before the incident, containment before eradication, recovery before lessons learned.'}</div>${finishBox(n)}`:`<div class="feedback bad">${ar()?'ليس بعد. تذكّر: لا تنظّف قبل أن تعزل، ولا تتعلّم قبل أن تتعافى.':'Not yet. Remember: do not clean before you isolate, and learn after you recover.'}</div>`; if(ok) done(n,{}); }; };
  draw();
}

const STATIONS=[lab1,lab2,lab3,lab4,lab5,lab6,lab7,lab8,lab9,lab10];
})();
