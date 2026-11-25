/* Timeline, careers, AI center, labs, forensics case, escape room, exhibition, resources, glossary. */
DATA.timeline = [
 {y:1971, era:'early', t:['Creeper وReaper','Creeper and Reaper'], d:['برنامج تجريبي "Creeper" يتنقل بين حواسيب شبكة ARPANET، ويُكتب "Reaper" لملاحقته — يُعد من أوائل البرامج ذاتية الانتقال وأول برنامج "مضاد".','The experimental "Creeper" program hopped between ARPANET computers; "Reaper" was written to chase it — among the first self-moving programs and the first "anti" program.']},
 {y:1976, era:'crypto', t:['تبادل المفاتيح Diffie–Hellman','Diffie–Hellman key exchange'], d:['ورقة بحثية تقدّم فكرة التشفير بالمفتاح العام وتبادل المفاتيح عبر قناة غير آمنة.','A paper introducing public-key cryptography and key exchange over an insecure channel.']},
 {y:1977, era:'crypto', t:['خوارزمية RSA','The RSA algorithm'], d:['ريفست وشامير وأدلمان يقدّمون خوارزمية تشفير بالمفتاح العام ما زالت مستخدمة.','Rivest, Shamir and Adleman present a public-key algorithm still in use.']},
 {y:1983, era:'virus', t:['مصطلح "فيروس الحاسوب"','The term "computer virus"'], d:['الباحث فريد كوهين يُجري تجاربه ويصوغ المفهوم الأكاديمي لفيروس الحاسوب.','Researcher Fred Cohen runs experiments and frames the academic concept of a computer virus.']},
 {y:1986, era:'virus', t:['فيروس Brain','The Brain virus'], d:['من أوائل الفيروسات المنتشرة على حواسيب IBM PC عبر الأقراص المرنة.','One of the first widespread IBM PC viruses, spread via floppy disks.']},
 {y:1988, era:'network', t:['دودة موريس وتأسيس CERT','Morris worm and CERT'], d:['دودة تنتشر عبر الإنترنت المبكر وتعطّل نسبة كبيرة من الأجهزة المتصلة، فيتأسس مركز CERT/CC في جامعة كارنيغي ميلون للاستجابة للحوادث.','A worm spreads across the early internet and disrupts many connected machines, leading to the creation of CERT/CC at Carnegie Mellon.']},
 {y:1990, era:'network', t:['الجدران النارية','Firewalls emerge'], d:['ظهور الجدران النارية التجارية لتصفية حركة الشبكات المتصلة بالإنترنت مطلع التسعينيات.','Commercial firewalls appear in the early 1990s to filter internet-connected network traffic.']},
 {y:1995, era:'internet', t:['تشفير الويب SSL','Web encryption with SSL'], d:['بروتوكول SSL من Netscape يمهّد للتسوق والخدمات الآمنة عبر الويب، وخلفه لاحقاً TLS.','Netscape’s SSL paves the way for secure web commerce; it is later succeeded by TLS.']},
 {y:2000, era:'internet', t:['دودة ILOVEYOU','The ILOVEYOU worm'], d:['رسالة بريد بعنوان عاطفي تنتشر عالمياً وتُظهر قوة الهندسة الاجتماعية.','An email with a romantic subject line spreads worldwide, showing the power of social engineering.']},
 {y:2001, era:'crypto', t:['معيار AES','The AES standard'], d:['اعتماد معيار التشفير المتقدم AES ضمن FIPS 197 في 26 نوفمبر 2001.','The Advanced Encryption Standard is published as FIPS 197 on 26 November 2001.']},
 {y:2006, era:'cloud', t:['انطلاق الحوسبة السحابية العامة','Public cloud takes off'], d:['خدمات البنية السحابية العامة تنتشر، فتظهر الحاجة لنموذج المسؤولية المشتركة.','Public cloud infrastructure services spread, creating the need for a shared responsibility model.']},
 {y:2007, era:'mobile', t:['عصر الهواتف الذكية','The smartphone era'], d:['انتشار الهواتف الذكية يجعل أمن الأجهزة المحمولة والتطبيقات أولوية.','Smartphone adoption makes mobile and app security a priority.']},
 {y:2010, era:'soc', t:['Stuxnet','Stuxnet'], d:['اكتشاف برمجية خبيثة متطورة استهدفت أنظمة تحكم صناعية، ما نبّه العالم لمخاطر البنية التحتية.','Discovery of sophisticated malware targeting industrial control systems alerts the world to infrastructure risk.']},
 {y:2014, era:'soc', t:['إطار NIST للأمن السيبراني','NIST Cybersecurity Framework'], d:['صدور الإصدار الأول من الإطار لمساعدة المؤسسات على إدارة المخاطر.','The first version of the framework is released to help organizations manage risk.']},
 {y:2016, era:'mobile', t:['شبكة Mirai','The Mirai botnet'], d:['أجهزة إنترنت أشياء بكلمات مرور افتراضية تُجنّد في هجمات حرمان من الخدمة ضخمة.','IoT devices with default passwords are enlisted into massive DDoS attacks.']},
 {y:2017, era:'soc', t:['WannaCry','WannaCry'], d:['برنامج فدية ينتشر عالمياً عبر ثغرة غير مُرقّعة ويعطّل مستشفيات ومؤسسات — درس قاسٍ في أهمية التحديثات.','Ransomware spreads globally through an unpatched flaw, disrupting hospitals and organizations — a hard lesson about updates.']},
 {y:2018, era:'cloud', t:['تطبيق GDPR','GDPR applies'], d:['بدء تطبيق اللائحة الأوروبية العامة لحماية البيانات في 25 مايو 2018.','The EU General Data Protection Regulation applies from 25 May 2018.']},
 {y:2020, era:'soc', t:['هجوم سلسلة توريد واسع','A major supply chain compromise'], d:['الكشف عن اختراق تحديثات برنامج إدارة شبكات (SolarWinds) أصاب آلاف المؤسسات.','Disclosure that tampered updates of network management software (SolarWinds) reached thousands of organizations.']},
 {y:2021, era:'soc', t:['Log4Shell','Log4Shell'], d:['ثغرة حرجة في مكتبة برمجية شائعة الاستخدام تُظهر خطر الاعتماد على المكونات المفتوحة دون جرد.','A critical flaw in a widely used library shows the risk of depending on open components without an inventory.']},
 {y:2023, era:'ai', t:['الذكاء الاصطناعي التوليدي','Generative AI goes mainstream'], d:['انتشار أدوات الذكاء الاصطناعي التوليدي يغيّر التصيّد والدفاع معاً، وتصدر NIST إطار إدارة مخاطر الذكاء الاصطناعي.','Generative AI tools spread, changing both phishing and defence; NIST publishes its AI Risk Management Framework.']},
 {y:2024, era:'ai', t:['CSF 2.0 والتشفير ما بعد الكمي','CSF 2.0 and post-quantum standards'], d:['NIST يصدر الإصدار 2.0 من إطار الأمن السيبراني (فبراير) وأول ثلاثة معايير للتشفير ما بعد الكمي (أغسطس).','NIST releases CSF 2.0 (February) and its first three post-quantum cryptography standards (August).']},
 {y:2025, era:'future', t:['تحديث إرشادات الاستجابة','Updated incident response guidance'], d:['NIST ينشر الإصدار الثالث من SP 800-61 الذي يربط الاستجابة للحوادث بإدارة المخاطر.','NIST publishes SP 800-61 Rev. 3, linking incident response with risk management.']},
 {y:2030, era:'future', t:['اتجاهات المستقبل','Future trends'], d:['اتجاهات متوقعة: الانتقال إلى التشفير ما بعد الكمي، وتوسع انعدام الثقة، وأتمتة الدفاع بالذكاء الاصطناعي، والحاجة المستمرة للمختصين. (استشراف وليس حدثاً)','Expected directions: migration to post-quantum cryptography, wider Zero Trust, AI-assisted defence automation and continued demand for specialists. (Outlook, not an event.)']}
];
DATA.eras = {early:['أمن الحاسوب المبكر','Early computer security'],virus:['تطور الفيروسات','Rise of viruses'],network:['تطور أمن الشبكات','Network security'],crypto:['التشفير الحديث','Modern encryption'],internet:['أمن الإنترنت','Internet security'],cloud:['أمن السحابة','Cloud security'],mobile:['أمن الأجهزة المحمولة','Mobile security'],soc:['العمليات الأمنية الحديثة','Modern security operations'],ai:['الأمن بمساعدة الذكاء الاصطناعي','AI-assisted security'],future:['المستقبل','The future']};

DATA.careers = [
 {id:'soc', icon:'soc', t:['محلل مركز العمليات الأمنية','SOC Analyst'], d:['يراقب التنبيهات ويفرزها ويحقق في الأحداث المشبوهة.','Monitors and triages alerts and investigates suspicious events.'], sk:[['الشبكات','Networking'],['تحليل السجلات','Log analysis'],['التفكير النقدي','Critical thinking']], path:[['أساسيات الشبكات','Networking basics'],['مستوى أول SOC','Tier 1 SOC'],['صيد التهديدات','Threat hunting']], mods:['secops','incident','network']},
 {id:'pentest', icon:'ethical-hacking', t:['مختبر اختراق أخلاقي','Penetration Tester'], d:['يختبر الأنظمة بإذن مكتوب لاكتشاف الثغرات وتقديم توصيات الإصلاح.','Tests systems with written permission to find weaknesses and recommend fixes.'], sk:[['أنظمة التشغيل','Operating systems'],['أمن التطبيقات','Application security'],['كتابة التقارير','Report writing']], path:[['أساسيات الأمن','Security fundamentals'],['مختبرات تدريب معزولة','Isolated training labs'],['اختبارات مصرّح بها','Authorized assessments']], mods:['ethical','network','encryption']},
 {id:'forensic', icon:'forensics', t:['محقق جنائي رقمي','Digital Forensics Investigator'], d:['يجمع الأدلة الرقمية ويحللها ويبني الخط الزمني للحوادث.','Collects and analyses digital evidence and rebuilds incident timelines.'], sk:[['أنظمة الملفات','File systems'],['التوثيق الدقيق','Meticulous documentation'],['أساسيات القانون','Legal basics']], path:[['دعم فني وأنظمة','IT support & systems'],['تحليل الحوادث','Incident analysis'],['تحقيق جنائي','Forensic investigation']], mods:['forensics','incident','backup']},
 {id:'cloud', icon:'cloud', t:['مهندس أمن سحابي','Cloud Security Engineer'], d:['يصمم ويؤمّن البيئات السحابية والهويات والإعدادات.','Designs and secures cloud environments, identities and configurations.'], sk:[['منصات السحابة','Cloud platforms'],['إدارة الهوية','Identity management'],['الأتمتة','Automation']], path:[['إدارة أنظمة','Systems administration'],['شهادة سحابية','Cloud certification'],['هندسة أمن سحابي','Cloud security engineering']], mods:['cloud','zerotrust','dataprotection']},
 {id:'grc', icon:'file', t:['مختص حوكمة ومخاطر وامتثال','Governance, Risk & Compliance'], d:['يضع السياسات ويقيّم المخاطر ويتابع الالتزام بالمعايير والقوانين.','Sets policies, assesses risk and tracks compliance with standards and laws.'], sk:[['أطر العمل مثل NIST','Frameworks such as NIST'],['التواصل','Communication'],['التحليل','Analysis']], path:[['أساسيات الأمن','Security fundamentals'],['تقييم المخاطر','Risk assessment'],['قيادة الحوكمة','Governance leadership']], mods:['fundamentals','dataprotection','privacy']},
 {id:'aisec', icon:'ai', t:['مختص أمن الذكاء الاصطناعي','AI Security Specialist'], d:['يقيّم مخاطر أنظمة الذكاء الاصطناعي ويستخدمه في الدفاع بمسؤولية.','Assesses AI system risk and applies AI to defence responsibly.'], sk:[['علم البيانات','Data science'],['أمن التطبيقات','Application security'],['الأخلاقيات','Ethics']], path:[['برمجة وتعلم آلي','Programming & ML'],['أمن التطبيقات','AppSec'],['أمن الذكاء الاصطناعي','AI security']], mods:['aisec','dataprotection','privacy']},
 {id:'educator', icon:'academy', t:['معلم توعية أمنية','Security Awareness Educator'], d:['يصمم برامج توعية تغيّر السلوك وتبني ثقافة أمنية.','Designs awareness programs that change behaviour and build security culture.'], sk:[['التدريس','Teaching'],['التصميم التعليمي','Instructional design'],['معرفة التهديدات','Threat knowledge']], path:[['أساسيات الأمن','Security fundamentals'],['تصميم محتوى','Content design'],['قيادة برامج التوعية','Leading awareness programs']], mods:['phishing','social','passwords']}
];

DATA.aiCenter = [
 {id:'detect', icon:'radar', t:['الكشف عن التهديدات بمساعدة الذكاء الاصطناعي','AI-assisted Threat Detection'], d:['نماذج تتعلم السلوك الطبيعي وتنبّه إلى الانحراف، مثل دخول في وقت أو مكان غير معتاد.','Models learn normal behaviour and flag deviations, such as a sign-in at an unusual time or place.']},
 {id:'monitor', icon:'monitoring', t:['المراقبة الأمنية الذكية','AI Security Monitoring'], d:['تلخيص آلاف السجلات وتجميع التنبيهات المتشابهة لتقليل الإرهاق.','Summarizing thousands of logs and grouping similar alerts to reduce fatigue.']},
 {id:'auto', icon:'update', t:['أتمتة الأمن','Security Automation'], d:['تنفيذ إجراءات متكررة بسرعة (عزل جهاز، حجب عنوان) مع موافقة بشرية للقرارات الحساسة.','Running repetitive actions fast (isolate a device, block an address) with human approval for sensitive decisions.']},
 {id:'deepfake', icon:'deepfake', t:['التوعية بالتزييف العميق','Deepfake Awareness'], d:['علامات: تزامن شفاه غير دقيق، إضاءة غير متسقة، طلب عاجل غير معتاد. الحل: التحقق بقناة ثانية.','Signs: imperfect lip sync, inconsistent lighting, unusual urgent requests. Remedy: verify through a second channel.']},
 {id:'aiphish', icon:'phishing', t:['التصيّد المولّد بالذكاء الاصطناعي','AI-Generated Phishing'], d:['قد تختفي الأخطاء اللغوية، فيصبح السياق (هل الطلب متوقع؟) أهم علامة.','Spelling mistakes may vanish, so context (is the request expected?) becomes the key signal.']},
 {id:'privacy', icon:'privacy', t:['خصوصية البيانات في الذكاء الاصطناعي','AI Data Privacy'], d:['لا تُدخل بيانات شخصية أو سرية في أدوات غير معتمدة، واعرف أين تُخزّن المحادثات.','Never enter personal or confidential data into unapproved tools, and know where conversations are stored.']},
 {id:'model', icon:'cpu', t:['مفاهيم أمن النماذج','Model Security Concepts'], d:['حقن التعليمات، وتسميم البيانات، وتسريب المعلومات الحساسة من مخاطر تطبيقات النماذج.','Prompt injection, data poisoning and sensitive information disclosure are risks to model-based apps.']},
 {id:'responsible', icon:'shield', t:['الذكاء الاصطناعي المسؤول','Responsible AI'], d:['الشفافية، والعدالة، والمساءلة، وإبقاء الإنسان في القرارات المهمة.','Transparency, fairness, accountability and keeping humans in important decisions.']},
 {id:'misinfo', icon:'message', t:['المعلومات المضللة','AI Misinformation'], d:['محتوى مقنع ينتشر بسرعة؛ تحقّق من المصدر الأصلي قبل المشاركة.','Convincing content spreads fast; check the original source before sharing.']},
 {id:'future', icon:'lightbulb', t:['تحديات المستقبل','Future AI Security Challenges'], d:['وكلاء ذكاء اصطناعي ينفّذون مهاماً بأنفسهم يحتاجون صلاحيات محدودة ورقابة واضحة.','AI agents acting on their own need limited permissions and clear oversight.']}
];

/* Lab 01 — fictional messages */
DATA.phishSamples = [
 {from:'security@noor-bank-alerts.co', name:['مصرف النور','Noor Bank'], sub:['⚠️ تم تعليق حسابك — تحقق خلال 30 دقيقة','⚠️ Account suspended — verify within 30 minutes'], body:['عميلنا العزيز، رصدنا نشاطاً غير معتاد. لتجنب الإغلاق الدائم أدخل رقم البطاقة والرمز السري عبر الرابط: noor-bank-secure.co/verify','Dear customer, we detected unusual activity. To avoid permanent closure enter your card number and PIN at: noor-bank-secure.co/verify'], att:'', phish:true,
  flags:[{k:'sender',t:['نطاق المرسل ليس نطاق المصرف الرسمي','Sender domain is not the bank’s official domain']},{k:'urgent',t:['استعجال وتهديد بالإغلاق','Urgency and closure threat']},{k:'private',t:['طلب الرمز السري — المصارف لا تطلبه أبداً','Asks for PIN — banks never ask']},{k:'link',t:['رابط لنطاق مشابه مزيّف','Link to a look-alike domain']}]},
 {from:'it-support@noor-univ.edu', name:['دعم تقنية المعلومات','IT Support'], sub:['صيانة مجدولة لنظام البريد يوم الخميس','Scheduled email maintenance on Thursday'], body:['سيتوقف البريد من 10 إلى 11 مساءً يوم الخميس. لا يلزمك أي إجراء. للاستفسار راجع بوابة الجامعة.','Email will be offline 10–11 pm Thursday. No action is required. For questions, visit the university portal.'], att:'', phish:false, flags:[], why:['رسالة معلوماتية من النطاق الرسمي، لا تطلب نقراً أو بيانات.','An informational message from the official domain asking for no click or data.']},
 {from:'hr.department@outlook-mail.net', name:['الموارد البشرية','HR Department'], sub:['زيادة الرواتب 2026 — افتح المرفق','2026 salary increase — open attachment'], body:['مرفق جدول الزيادات الجديد. يرجى فتحه وتفعيل المحتوى لعرض الأرقام.','Attached is the new raise table. Please open it and enable content to see the figures.'], att:'Salary_2026.xlsm', phish:true,
  flags:[{k:'sender',t:['بريد خارجي مجاني ينتحل قسماً داخلياً','Free external mailbox impersonating an internal department']},{k:'attach',t:['مرفق غير متوقع يطلب تفعيل الماكرو','Unexpected attachment asking to enable macros']},{k:'lure',t:['إغراء مالي','Financial lure']}]},
 {from:'delivery@fast-parcel-track.info', name:['خدمة الشحن','Parcel Service'], sub:['شحنتك متوقفة: رسوم 1.99$','Your parcel is on hold: $1.99 fee'], body:['لم نتمكن من التوصيل بسبب نقص الرسوم. ادفع خلال 24 ساعة: fast-parcel-track.info/pay','Delivery failed due to unpaid fees. Pay within 24 hours: fast-parcel-track.info/pay'], att:'', phish:true,
  flags:[{k:'urgent',t:['مهلة قصيرة','Short deadline']},{k:'link',t:['رابط دفع لموقع مجهول','Payment link to an unknown site']},{k:'unexpected',t:['شحنة لم تطلبها','A parcel you did not order']}]},
 {from:'library@noor-univ.edu', name:['مكتبة الجامعة','University Library'], sub:['تذكير: موعد إرجاع كتاب','Reminder: book due date'], body:['موعد إرجاع كتاب "مقدمة في الشبكات" بعد 3 أيام. يمكنك التجديد من حسابك في البوابة.','"Introduction to Networks" is due in 3 days. You can renew from your portal account.'], att:'', phish:false, flags:[], why:['تذكير متوقع من نطاق رسمي ويحيلك للبوابة دون رابط مباشر.','An expected reminder from the official domain pointing you to the portal without a direct link.']},
 {from:'director.office@noor-univ.edu.co', name:['مكتب المدير','Director’s Office'], sub:['طلب سري وعاجل','Confidential and urgent request'], body:['أنا في اجتماع ولا أستطيع الاتصال. اشترِ 5 بطاقات هدايا وأرسل الأرقام بالرد. لا تخبر أحداً.','I am in a meeting and cannot call. Buy 5 gift cards and reply with the codes. Tell no one.'], att:'', phish:true,
  flags:[{k:'sender',t:['النطاق ينتهي بـ .edu.co — ليس الرسمي','Domain ends in .edu.co — not official']},{k:'urgent',t:['سرية واستعجال','Secrecy and urgency']},{k:'unusual',t:['طلب غير معتاد (بطاقات هدايا)','Unusual request (gift cards)']},{k:'authority',t:['ادعاء سلطة','Claimed authority']}]}
];
DATA.flagKinds = {sender:['المرسل','Sender'],urgent:['لغة الاستعجال','Urgent language'],link:['رابط مريب','Suspicious link'],attach:['مرفق غير متوقع','Unexpected attachment'],private:['طلب معلومات خاصة','Private info request'],unusual:['طلب غير معتاد','Unusual request'],lure:['إغراء','Lure'],unexpected:['غير متوقع','Unexpected'],authority:['ادعاء سلطة','Authority claim']};

/* Lab 07 privacy items */
DATA.privacyItems = [
 {t:['اسمك الكامل','Your full name'], risk:1},{t:['تاريخ ميلادك الكامل','Full date of birth'], risk:3},{t:['اسم مدرستك وصفك','School name and class'], risk:2},
 {t:['عنوان منزلك','Home address'], risk:3},{t:['صورة لحيّك مع موقع جغرافي','Photo of your street with location tag'], risk:3},{t:['هوايتك المفضلة','Favourite hobby'], risk:0},
 {t:['اسم حيوانك الأليف الأول','First pet’s name'], risk:2},{t:['رأيك في فيلم','Opinion on a film'], risk:0},{t:['جدول سفرك القادم','Upcoming travel schedule'], risk:3},{t:['رقم هاتفك','Phone number'], risk:2}
];
DATA.appPerms = [
 {app:['تطبيق خرائط','Maps app'], perms:[['الموقع','Location',true],['جهات الاتصال','Contacts',false],['الكاميرا','Camera',false]]},
 {app:['آلة حاسبة','Calculator'], perms:[['الميكروفون','Microphone',false],['الموقع','Location',false],['لا شيء','None',true]]},
 {app:['تطبيق مراسلة','Messaging app'], perms:[['جهات الاتصال','Contacts',true],['الميكروفون','Microphone',true],['الرسائل النصية','SMS',false]]},
 {app:['تطبيق خلفيات','Wallpaper app'], perms:[['الصور (للحفظ)','Photos (to save)',true],['الرسائل النصية','SMS',false],['سجل المكالمات','Call log',false]]}
];

/* Lab 08 AI security */
DATA.aiLab = [
 {t:['مقطع فيديو لشخصية عامة يعلن خبراً صادماً، ولا يوجد في أي مصدر إخباري موثوق.','A video of a public figure announcing shocking news that no trusted outlet reports.'], a:'verify', e:['المحتوى الصادم غير الموثق في مصادر موثوقة يحتاج تحققاً قبل المشاركة.','Shocking content absent from trusted sources needs verification before sharing.']},
 {t:['نظام مراقبة يكتشف أن حساب طالب سجّل دخولاً من دولتين خلال 10 دقائق، ويطلب تحققاً إضافياً.','A monitoring system sees a student account sign in from two countries within 10 minutes and asks for extra verification.'], a:'defense', e:['هذا استخدام دفاعي للذكاء الاصطناعي: كشف "السفر المستحيل".','A defensive AI use: detecting "impossible travel".']},
 {t:['زميل يلصق قائمة بأسماء الطلاب وأرقام هواتفهم في روبوت دردشة عام ليرتبها.','A colleague pastes a list of student names and phone numbers into a public chatbot to sort it.'], a:'risk', e:['مخاطرة بالخصوصية: بيانات شخصية في أداة غير معتمدة.','Privacy risk: personal data in an unapproved tool.']},
 {t:['رسالة صوتية بصوت والدك تطلب تحويل مال عاجلاً لرقم جديد.','A voice note in your father’s voice urgently asks for money to a new number.'], a:'verify', e:['استنساخ الصوت ممكن؛ اتصل بوالدك على رقمه المعروف.','Voice cloning is possible; call your father on his known number.']},
 {t:['مدرسة تنشر سياسة توضح الأدوات المعتمدة وما يمنع إدخاله فيها.','A school publishes a policy listing approved AI tools and what must never be entered.'], a:'defense', e:['حوكمة ومسؤولية: ممارسة ذكاء اصطناعي مسؤول.','Governance and accountability: responsible AI practice.']},
 {t:['موقع يطلب منك تحميل صورة وجهك "لترى نفسك بعد 50 سنة" ويحتفظ بها للأبد.','A site asks for your face photo "to see you at 70" and keeps it forever.'], a:'risk', e:['البيانات الحيوية حساسة ولا يمكن تغييرها كمثل كلمة المرور.','Biometric data is sensitive and cannot be changed like a password.']}
];

/* Lab 09 cloud */
DATA.cloudItems = [
 {t:['الأمن الفيزيائي لمراكز البيانات','Physical security of data centers'], o:'provider'},{t:['من يمكنه فتح ملفاتك المشتركة','Who can open your shared files'], o:'customer'},
 {t:['تحديث خوادم المزوّد الأساسية','Patching the provider’s core servers'], o:'provider'},{t:['تفعيل التحقق متعدد العوامل لحسابك','Enabling MFA on your account'], o:'customer'},
 {t:['تصنيف البيانات التي ترفعها','Classifying the data you upload'], o:'customer'},{t:['شبكة المزوّد العالمية','The provider’s global network'], o:'provider'},
 {t:['حذف الصلاحيات غير المستخدمة','Removing unused permissions'], o:'customer'},{t:['النسخ الاحتياطي لبياناتك المهمة (حسب الخدمة)','Backing up your important data (depending on service)'], o:'customer'}
];

/* Lab 10 incident response order */
DATA.irSteps = [
 {k:'prep', t:['التحضير','Preparation'], d:['خطة، أدوار، أدوات، تدريب ونسخ احتياطية.','Plan, roles, tools, training and backups.']},
 {k:'detect', t:['الكشف والتحليل','Detection & analysis'], d:['رصد التنبيه، تأكيد الحادثة، تحديد النطاق والأولوية.','Spot the alert, confirm the incident, scope and prioritize.']},
 {k:'contain', t:['الاحتواء','Containment'], d:['عزل الأنظمة المتأثرة لوقف الانتشار.','Isolate affected systems to stop spread.']},
 {k:'erad', t:['القضاء','Eradication'], d:['إزالة السبب: برمجيات خبيثة، حسابات مخترقة، ثغرات.','Remove the cause: malware, compromised accounts, flaws.']},
 {k:'recover', t:['التعافي','Recovery'], d:['استعادة الأنظمة من نسخ نظيفة ومراقبتها.','Restore systems from clean copies and monitor them.']},
 {k:'lessons', t:['الدروس المستفادة','Lessons learned'], d:['مراجعة ما حدث وتحسين الخطة والضوابط.','Review what happened and improve plans and controls.']}
];

/* Lab 06 decision room */
DATA.decisions = [
 {s:['نافذة تظهر: "جهازك مصاب! اتصل بالدعم على هذا الرقم".','A pop-up says: "Your device is infected! Call support at this number."'], o:[[['أتصل بالرقم','Call the number'],0,['هذه خدعة دعم فني مزيف.','A fake tech-support scam.']],[['أغلق المتصفح وأشغّل فحص الحماية الرسمي','Close the browser and run the official security scan'],10,['صحيح، الشركات لا تعرض أرقامها في نوافذ منبثقة.','Correct; real companies do not show numbers in pop-ups.']],[['أدفع لإزالة الفيروس','Pay to remove the virus'],0,['لا تدفع لنوافذ منبثقة.','Never pay pop-ups.']]]},
 {s:['زميل يطلب كلمة مرورك ليُكمل مشروعاً مشتركاً.','A classmate asks for your password to finish a shared project.'], o:[[['أعطيه إياها','Give it'],0,['كلمة المرور شخصية.','Passwords are personal.']],[['أشارك الملف معه عبر خاصية المشاركة','Share the file using the sharing feature'],10,['يحقق الهدف دون كشف الحساب.','Meets the goal without exposing your account.']],[['أكتبها على ورقة له','Write it on paper'],0,['يزيد احتمال الكشف.','Increases exposure.']]]},
 {s:['تحديث أمني متوفر لنظام التشغيل قبل الامتحان بيوم.','A security update is available the day before an exam.'], o:[[['أؤجله شهراً','Postpone a month'],0,['الثغرات المعروفة تُستغل سريعاً.','Known flaws are exploited fast.']],[['أثبّته الليلة بعد حفظ عملي','Install tonight after saving my work'],10,['توازن ذكي بين الأمان والعمل.','A smart balance of safety and work.']],[['أعطّل التحديثات نهائياً','Disable updates forever'],0,['خطر دائم.','Permanent risk.']]]},
 {s:['وجدت ذاكرة USB في موقف السيارات مكتوب عليها "امتحانات".','You find a USB stick in the car park labelled "Exams".'], o:[[['أوصلها بحاسوبي','Plug it into my PC'],0,['قد تحمل برمجيات خبيثة (طُعم).','It may carry malware (baiting).']],[['أسلّمها لقسم تقنية المعلومات','Hand it to IT'],10,['التصرف الآمن والمسؤول.','The safe, responsible action.']],[['أعطيها لصديق ليجربها','Give it to a friend to try'],0,['تنقل الخطر لغيرك.','Passes the risk on.']]]},
 {s:['واي فاي مجاني في المقهى باسم "Free_Cafe_WiFi".','Free café Wi-Fi named "Free_Cafe_WiFi".'], o:[[['أدخل لحساب المصرف','Log into my bank'],0,['قد تكون الشبكة مزيفة أو مراقبة.','The network may be fake or monitored.']],[['أتصفح الأخبار فقط وأؤجل الحساس','Browse news only, postpone sensitive tasks'],10,['تقليل المخاطر على الشبكات العامة.','Reduces risk on public networks.']],[['أشارك ملفات العمل','Share work files'],0,['تعريض البيانات.','Exposes data.']]]}
];

/* Forensics investigation case (fictional) */
DATA.case = {
 code:'CASE-NOOR-2026-014',
 title:['اختفاء ملف المشروع النهائي','The Missing Final Project File'],
 brief:['بلّغ نادي البرمجة في جامعة "نور" الخيالية أن ملف المشروع النهائي حُذف من الخادم المشترك قبل التسليم بيوم، وظهرت نسخة منه على موقع خارجي.','The coding club at the fictional "Noor University" reports its final project file was deleted from the shared server a day before submission, and a copy appeared on an external site.'],
 q:['ماذا حدث؟ ومتى؟ وكيف؟ وما التوصيات؟','What happened, when, how, and what do we recommend?'],
 evidence:[
  {id:'E1', cat:'log', t:['سجل المصادقة','Authentication log'], time:'2026-03-11 21:04', d:['دخول ناجح لحساب "sara.k" من جهاز غير معروف بعد 6 محاولات فاشلة.','Successful sign-in to "sara.k" from an unknown device after 6 failed attempts.'], rel:true},
  {id:'E2', cat:'email', t:['بريد تصيّد','Phishing email'], time:'2026-03-11 18:40', d:['رسالة إلى sara.k بعنوان "تحديث كلمة مرور النادي" تحوي رابطاً لنطاق مزيف.','Email to sara.k titled "Club password update" linking to a fake domain.'], rel:true},
  {id:'E3', cat:'file', t:['سجل الملفات','File audit log'], time:'2026-03-11 21:17', d:['تنزيل final_project.zip ثم حذفه من الخادم بواسطة sara.k.','final_project.zip downloaded then deleted from the server by sara.k.'], rel:true},
  {id:'E4', cat:'net', t:['سجل الجدار الناري','Firewall log'], time:'2026-03-11 21:19', d:['رفع 48 ميجابايت إلى موقع مشاركة ملفات خارجي.','48 MB uploaded to an external file-sharing site.'], rel:true},
  {id:'E5', cat:'log', t:['سجل الطابعة','Printer log'], time:'2026-03-11 14:02', d:['طباعة جدول الامتحانات من مختبر 2.','Exam timetable printed from Lab 2.'], rel:false},
  {id:'E6', cat:'user', t:['إفادة المستخدمة','User statement'], time:'2026-03-12 09:00', d:['سارة تقول إنها أدخلت كلمة مرورها في صفحة "النادي" مساء أمس ظناً أنها حقيقية.','Sara says she entered her password on a "club" page last evening, believing it was real.'], rel:true},
  {id:'E7', cat:'file', t:['نسخة احتياطية','Backup record'], time:'2026-03-11 02:00', d:['نسخة احتياطية ليلية ناجحة للمجلد المشترك.','Successful nightly backup of the shared folder.'], rel:true},
  {id:'E8', cat:'net', t:['تحديث نظام','System update'], time:'2026-03-11 03:30', d:['تحديث أمني مجدول للخادم.','Scheduled security update of the server.'], rel:false}
 ],
 order:['E7','E2','E1','E3','E4','E6'],
 findings:[['السبب الجذري: سرقة كلمة مرور عبر التصيّد.','Root cause: password theft via phishing.'],['غياب التحقق متعدد العوامل سمح بالدخول.','Missing MFA allowed the sign-in.'],['البيانات سُرّبت خارجياً (48 ميجابايت).','Data was exfiltrated externally (48 MB).'],['يمكن الاستعادة من نسخة الساعة 02:00.','Recovery is possible from the 02:00 backup.']],
 recs:[['تفعيل التحقق متعدد العوامل لكل الحسابات.','Enable MFA for all accounts.'],['تدريب الأعضاء على التصيّد.','Phishing training for members.'],['تنبيه عند الحذف الجماعي أو الرفع الكبير.','Alerts for mass deletion or large uploads.'],['طلب إزالة الملف من الموقع الخارجي.','Request takedown of the external copy.']]
};

/* Escape room */
DATA.escape = {
 story:['أنت متدرّب في "منشأة نور الرقمية" الخيالية. انقطعت الأنظمة وأُغلقت الأبواب الذكية. لتخرج، عليك اجتياز خمس غرف، وكل غرفة تعلّمك مبدأً أمنياً.','You are a trainee in the fictional "Noor Digital Facility". Systems went dark and smart doors locked. To get out, pass five rooms — each teaches a security principle.'],
 rooms:[
  {k:'pass', t:['غرفة كلمات المرور','The Password Room'], icon:'password', principle:['الطول والتفرّد أهم من الرموز المعقدة.','Length and uniqueness matter more than complex symbols.'],
   q:['الباب يقبل أقوى كلمة مرور فقط. اختر:','The door accepts only the strongest password. Choose:'], o:[['N00r2026!','N00r2026!'],['qwerty123456','qwerty123456'],['nahr-qamar-jisr-zaytun-91','nahr-qamar-jisr-zaytun-91'],['Admin@1','Admin@1']], a:2, hint:['انظر إلى الطول، لا إلى الرموز.','Look at length, not symbols.']},
  {k:'phish', t:['غرفة البريد','The Mail Room'], icon:'phishing', principle:['تحقق من النطاق الكامل للمرسل قبل الثقة.','Check the full sender domain before trusting.'],
   q:['أي مرسل هو الحقيقي لمنشأة نور (noor-facility.org)؟','Which sender is genuine for Noor Facility (noor-facility.org)?'], o:[['admin@noor-facility.org.verify.co','admin@noor-facility.org.verify.co'],['admin@noor-faci1ity.org','admin@noor-faci1ity.org'],['admin@noor-facility.org','admin@noor-facility.org'],['noor-facility@gmail-secure.com','noor-facility@gmail-secure.com']], a:2, hint:['النطاق الحقيقي هو ما يأتي بعد @ مباشرة حتى النهاية.','The real domain is everything after @ to the end.']},
  {k:'crypto', t:['غرفة التشفير','The Cipher Room'], icon:'encryption', principle:['التشفير يجعل الرسالة غير مقروءة دون المفتاح.','Encryption makes a message unreadable without the key.'],
   q:['على الباب رسالة مشفرة بإزاحة قيصر (3). فكّها: "VKLHOG"','A Caesar-shift (3) message is on the door. Decode: "VKLHOG"'], input:true, answer:'SHIELD', hint:['أرجِع كل حرف 3 خطوات: V←S','Shift each letter back 3: V→S']},
  {k:'evidence', t:['غرفة الأدلة','The Evidence Room'], icon:'forensics', principle:['الخط الزمني يكشف تسلسل الحادثة.','A timeline reveals the incident sequence.'],
   q:['رتّب الأحداث: ما الحدث الأول؟','Order the events: which came first?'], o:[['رفع ملفات لموقع خارجي','Files uploaded externally'],['بريد تصيّد وصل للموظف','Phishing email reached the employee'],['دخول ناجح بحساب الموظف','Successful sign-in with the account'],['حذف الملفات','Files deleted']], a:1, hint:['الهجوم بدأ برسالة.','The attack began with a message.']},
  {k:'net', t:['غرفة الشبكة','The Network Room'], icon:'firewall', principle:['الدفاع في العمق: عدة طبقات حماية.','Defence in depth: several layers.'],
   q:['اختر الطبقات الثلاث التي تغلق البوابة الأخيرة:','Select the three layers that seal the final gate:'], multi:[['جدار ناري','Firewall',true],['التحقق متعدد العوامل','MFA',true],['كلمة مرور افتراضية','Default password',false],['تقسيم الشبكة','Segmentation',true],['تعطيل التحديثات','Disable updates',false]], hint:['استبعد ما يُضعف الأمان.','Exclude what weakens security.']}
 ]
};

/* Hacker vs Defender — fictional */
DATA.hvd = [
 {t:['حملة تصيّد على مدرسة','Phishing campaign against a school'],
  threat:[['الجهة المهدِّدة (خيالية) ترسل رسائل "تحديث كلمة المرور" لموظفي المدرسة.','A fictional threat actor sends "password update" emails to school staff.'],['تعتمد على الاستعجال وصفحة دخول مزيفة.','It relies on urgency and a fake login page.'],['الضعف المستغل: غياب التحقق متعدد العوامل وضعف التوعية.','Weakness exploited: no MFA and low awareness.']],
  ind:[['نطاق مشابه','Look-alike domain'],['ارتفاع مفاجئ لمحاولات الدخول','Spike in sign-in attempts'],['بلاغات الموظفين','Staff reports']],
  def:[['مصادقة البريد (DMARC) تحجب الرسائل المنتحلة','Email authentication (DMARC) blocks spoofed mail'],['التحقق متعدد العوامل يوقف استخدام كلمات المرور المسروقة','MFA stops stolen passwords being used'],['زر الإبلاغ يتيح حذف الرسالة من كل الصناديق','The report button lets IT purge the message everywhere']],
  resp:[['إعادة تعيين كلمات مرور المتأثرين','Reset affected passwords'],['حجب النطاق المزيف','Block the fake domain'],['رسالة توعية للجميع','Awareness notice to all']],
  result:['لم يُستخدم أي حساب مسروق بفضل التحقق متعدد العوامل.','No stolen account could be used thanks to MFA.'],
  lessons:[['التوعية + التحقق متعدد العوامل = دفاع قوي ضد التصيّد.','Awareness + MFA = strong phishing defence.'],['الإبلاغ السريع يحمي الجميع.','Fast reporting protects everyone.']]},
 {t:['برنامج فدية في شبكة شركة صغيرة','Ransomware in a small company network'],
  threat:[['جهة خيالية تستغل خدمة وصول عن بُعد بكلمة مرور ضعيفة.','A fictional actor abuses a remote-access service with a weak password.'],['تنتشر داخل شبكة غير مقسّمة.','It spreads inside an unsegmented network.'],['الضعف: كلمة مرور ضعيفة، لا تقسيم، نسخ احتياطية متصلة.','Weakness: weak password, no segmentation, connected backups.']],
  ind:[['دخول عن بُعد في وقت غير معتاد','Remote login at an unusual hour'],['نشاط تشفير كثيف للملفات','Heavy file-encryption activity'],['محاولة الوصول لخادم النسخ','Attempted access to the backup server']],
  def:[['التحقق متعدد العوامل للوصول عن بُعد','MFA on remote access'],['تقسيم الشبكة يحصر الضرر','Segmentation limits damage'],['نسخ احتياطية معزولة ومختبرة','Isolated, tested backups']],
  resp:[['عزل الأجهزة المتأثرة','Isolate affected machines'],['الاستعادة من النسخ النظيفة','Restore from clean backups'],['إبلاغ الجهات المختصة','Report to authorities']],
  result:['تعافت الشركة خلال ساعات دون دفع فدية.','The company recovered within hours without paying.'],
  lessons:[['النسخ المعزولة هي خطة النجاة.','Isolated backups are the survival plan.'],['التقسيم يحوّل الكارثة إلى حادثة محدودة.','Segmentation turns disaster into a contained incident.']]}
];

/* Virtual Exhibition halls */
DATA.halls = [
 {k:'world', img:'globe', t:['قاعة العالم الرقمي','Hall of the Digital World'], d:['كيف أصبح كل شيء متصلاً، ولماذا تهم كل نقطة اتصال.','How everything became connected and why every connection matters.'], link:'academy/fundamentals'},
 {k:'threats', img:'threat-network', t:['قاعة التهديدات','Hall of Threats'], d:['التصيّد والبرمجيات الخبيثة والفدية والهندسة الاجتماعية — وكيف نتعرف عليها.','Phishing, malware, ransomware and social engineering — and how to recognize them.'], link:'threats'},
 {k:'risks', img:'energy', t:['قاعة المخاطر','Hall of Risks'], d:['لماذا تتحول الثغرات الصغيرة إلى حوادث كبيرة.','Why small weaknesses turn into big incidents.'], link:'hvd'},
 {k:'defense', img:'shield', t:['قاعة الدفاع','Hall of Defence'], d:['الطبقات الدفاعية وكيف تعمل معاً.','Defensive layers and how they work together.'], link:'defense'},
 {k:'investigation', img:'forensics', t:['قاعة التحقيق','Hall of Investigation'], d:['الأدلة الرقمية والخط الزمني وسلسلة الحيازة.','Digital evidence, timelines and chain of custody.'], link:'forensics'},
 {k:'ai', img:'ai-network', t:['قاعة الذكاء الاصطناعي','Hall of AI'], d:['الذكاء الاصطناعي في الدفاع والتهديد والمسؤولية.','AI in defence, threat and responsibility.'], link:'ai'},
 {k:'future', img:'command-center', t:['قاعة المستقبل','Hall of the Future'], d:['انعدام الثقة والتشفير ما بعد الكمي وأتمتة الدفاع.','Zero Trust, post-quantum cryptography and defence automation.'], link:'timeline'},
 {k:'responsibility', img:'logo-hero', t:['قاعة المسؤولية الرقمية','Hall of Digital Responsibility'], d:['كل شخص جزء من الدفاع: الوعي والأخلاق والإبلاغ.','Everyone is part of the defence: awareness, ethics and reporting.'], link:'quiz'}
];

DATA.glossary = [
 ['الأمن السيبراني','Cybersecurity','حماية الأنظمة والشبكات والبيانات من الهجمات والوصول غير المصرّح.','Protecting systems, networks and data from attacks and unauthorized access.'],
 ['التصيّد','Phishing','رسائل خادعة تنتحل جهة موثوقة لسرقة البيانات.','Deceptive messages impersonating trusted parties to steal data.'],
 ['برنامج فدية','Ransomware','برمجية تشفّر البيانات وتطلب فدية.','Malware that encrypts data and demands payment.'],
 ['التحقق متعدد العوامل','MFA','استخدام أكثر من دليل لإثبات الهوية.','Using more than one proof of identity.'],
 ['جدار ناري','Firewall','نظام يسمح بحركة الشبكة أو يمنعها وفق قواعد.','A system that allows or blocks network traffic by rules.'],
 ['تشفير','Encryption','تحويل البيانات إلى صيغة غير مقروءة دون المفتاح.','Turning data into a form unreadable without the key.'],
 ['ثغرة','Vulnerability','ضعف يمكن استغلاله.','A weakness that can be exploited.'],
 ['ترقيع','Patch','تحديث يسد ثغرة أو يصلح خللاً.','An update that fixes a flaw.'],
 ['مركز العمليات الأمنية','SOC','فريق يراقب ويستجيب للتهديدات باستمرار.','A team that continuously monitors and responds to threats.'],
 ['انعدام الثقة','Zero Trust','التحقق المستمر من كل طلب وصول.','Continuous verification of every access request.'],
 ['هندسة اجتماعية','Social engineering','التلاعب بالناس لكشف معلومات أو منح وصول.','Manipulating people to reveal information or grant access.'],
 ['تزييف عميق','Deepfake','محتوى صوتي أو مرئي مزيّف بالذكاء الاصطناعي.','AI-generated fake audio or video.'],
 ['سلسلة الحيازة','Chain of custody','توثيق التعامل مع الدليل.','Documentation of evidence handling.'],
 ['أقل امتياز','Least privilege','منح أقل صلاحية لازمة لأداء العمل.','Granting the minimum access needed.'],
 ['شبكة روبوتات','Botnet','أجهزة مخترقة يتحكم بها مهاجم.','Compromised devices controlled by an attacker.'],
 ['مؤشر اختراق','IoC','أثر يدل على احتمال حدوث اختراق.','A trace suggesting a possible compromise.']
];

DATA.resources = [
 {k:'guide', t:['دليل الأمان الشخصي','Personal Security Guide'], d:['قائمة تحقق من عشر خطوات للحماية الرقمية اليومية.','A ten-step checklist for everyday digital protection.'], href:'#checklist'},
 {k:'glossary', t:['المسرد الثنائي اللغة','Bilingual Glossary'], d:['مصطلحات أساسية بالعربية والإنجليزية.','Core terms in Arabic and English.'], href:'#glossary'},
 {k:'refs', t:['المراجع الموثوقة','Trusted References'], d:['روابط NIST وCISA وNCSC وOWASP وENISA.','Links to NIST, CISA, NCSC, OWASP and ENISA.'], href:'#/references'},
 {k:'downloads', t:['ملفات المشروع','Project Files'], d:['العرض التقديمي والهوية البصرية والوثائق.','The presentation, brand identity and documents.'], href:'#/downloads'}
];
DATA.checklist = [
 ['استخدم عبارات مرور طويلة وفريدة لكل حساب.','Use long, unique passphrases for every account.'],
 ['فعّل التحقق متعدد العوامل في البريد والحسابات المهمة.','Turn on MFA for email and important accounts.'],
 ['استخدم مدير كلمات مرور موثوقاً.','Use a trusted password manager.'],
 ['حدّث النظام والتطبيقات تلقائياً.','Update the system and apps automatically.'],
 ['توقف وتحقق قبل النقر على الروابط والمرفقات.','Stop and verify before clicking links or attachments.'],
 ['احتفظ بنسخ احتياطية وفق قاعدة 3-2-1.','Keep backups using the 3-2-1 rule.'],
 ['راجع صلاحيات التطبيقات وإعدادات الخصوصية.','Review app permissions and privacy settings.'],
 ['اقفل أجهزتك وفعّل المسح عن بُعد.','Lock your devices and enable remote wipe.'],
 ['تجنب العمليات الحساسة على الشبكات العامة.','Avoid sensitive tasks on public Wi-Fi.'],
 ['أبلغ عن أي حادثة أو رسالة مريبة فوراً.','Report incidents and suspicious messages immediately.']
];

DATA.project = {
 name:['CYBERNEXUS – مشروع الأمن السيبراني','CYBERNEXUS — Cybersecurity Project'],
 team:['ZERO TRACE — بلا أثر','ZERO TRACE'],
 founder:['نجم عبدالله عرب','Najm Abdullah Arab'],
 supervisor:['الأستاذ أحمد','Mr. Ahmed'],
 students:[['رامي نكتل شعيب','Rami Naktal Shuaib'],['مجد ياسر مجيد','Majd Yasser Majeed'],['عبيده حسين','Obaida Hussein']]
};
DATA.team = [
 {r:['اسم الفريق','Team name'], n:['ZERO TRACE — بلا أثر','ZERO TRACE']},
 {r:['مؤسس المشروع','Project founder'], n:['نجم عبدالله عرب','Najm Abdullah Arab']},
 {r:['المشرف','Supervisor'], n:['الأستاذ أحمد','Mr. Ahmed']},
 {r:['طالب مشارك','Participating student'], n:['رامي نكتل شعيب','Rami Naktal Shuaib']},
 {r:['طالب مشارك','Participating student'], n:['مجد ياسر مجيد','Majd Yasser Majeed']},
 {r:['طالب مشارك','Participating student'], n:['عبيده حسين','Obaida Hussein']}
];
