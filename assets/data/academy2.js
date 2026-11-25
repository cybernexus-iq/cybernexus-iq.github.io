/* Cybersecurity Academy — modules 13-24 */
DATA.academy.push(
{
 id:'cloud', icon:'cloud', level:2,
 title:['أمن الحوسبة السحابية','Cloud Security'],
 intro:['السحابة ليست مكاناً غامضاً؛ إنها حواسيب شخص آخر. ومعرفة من يحمي ماذا هي بداية الأمان.','The cloud is not a mysterious place; it is someone else’s computers. Knowing who protects what is where safety begins.'],
 def:['أمن السحابة مجموعة السياسات والضوابط والتقنيات التي تحمي البيانات والتطبيقات والبنية المستضافة لدى مزوّدي الخدمات السحابية.','Cloud security is the set of policies, controls and technologies protecting data, applications and infrastructure hosted by cloud providers.'],
 explain:[
  ['نموذج المسؤولية المشتركة: المزوّد يحمي البنية الأساسية، والعميل مسؤول عن بياناته وحساباته وإعداداته.','Shared responsibility model: the provider secures the underlying infrastructure; the customer is responsible for their data, identities and configuration.'],
  ['تختلف الحدود حسب نوع الخدمة: بنية كخدمة (IaaS)، منصة كخدمة (PaaS)، برمجيات كخدمة (SaaS).','The boundary shifts by service type: IaaS, PaaS and SaaS.'],
  ['من أكثر المشكلات شيوعاً سوء الإعداد، مثل حاوية تخزين مفتوحة للعامة دون قصد.','Misconfiguration is among the most common problems — for example a storage bucket accidentally left public.'],
  ['الحماية: صلاحيات بأقل امتياز، وتحقق متعدد العوامل للمسؤولين، وتشفير، وسجلات مراقبة، ومراجعات دورية للإعدادات.','Protection: least-privilege access, MFA for administrators, encryption, monitoring logs and regular configuration reviews.']
 ],
 why:[['كثير من الخدمات اليومية مستضافة سحابياً.','Many everyday services are cloud-hosted.'],['خطأ إعداد واحد قد يكشف ملايين السجلات.','One misconfiguration can expose millions of records.'],['السحابة تتيح أدوات أمان قوية إن أُحسن استخدامها.','The cloud offers strong security tools when used well.']],
 examples:[['مشاركة مجلد سحابي "لأي شخص لديه الرابط" ثم نسيانه.','Sharing a cloud folder with "anyone with the link" and forgetting it.'],['تفعيل التحقق متعدد العوامل لحساب مسؤول السحابة.','Enabling MFA on the cloud admin account.'],['مراجعة شهرية للصلاحيات وإزالة غير المستخدمة.','A monthly review removing unused permissions.']],
 diagram:{t:'compare', n:[['مسؤولية المزوّد','Provider responsibility'],['المراكز الفيزيائية، الأجهزة، الشبكة الأساسية، طبقة الافتراضية','Data centers, hardware, core network, virtualization'],['مسؤولية العميل','Customer responsibility'],['البيانات، الهويات والصلاحيات، الإعدادات، الوصول','Data, identities and permissions, configuration, access']], c:['نموذج المسؤولية المشتركة (مبسّط)','Shared responsibility model (simplified)']},
 terms:[['المسؤولية المشتركة','Shared responsibility'],['سوء الإعداد','Misconfiguration'],['أقل امتياز','Least privilege'],['بنية كخدمة','IaaS'],['برمجيات كخدمة','SaaS']],
 summary:['المزوّد يحمي السحابة، وأنت تحمي ما تضعه فيها: البيانات والهويات والإعدادات.','The provider secures the cloud; you secure what you put in it — data, identities and settings.'],
 quiz:[
  {q:['من المسؤول عن إعدادات مشاركة ملفاتك في خدمة سحابية؟','Who is responsible for your file-sharing settings in a cloud service?'],o:[['أنت (العميل)','You (the customer)'],['المزوّد فقط','Only the provider'],['لا أحد','Nobody']],a:0,e:['الإعدادات والبيانات من مسؤولية العميل في كل النماذج تقريباً.','Settings and data are the customer’s responsibility in almost every model.']},
  {q:['ما السبب الأكثر شيوعاً لتسريبات السحابة؟','What is a very common cause of cloud leaks?'],o:[['سوء الإعداد','Misconfiguration'],['الطقس','Weather'],['سرعة الإنترنت','Internet speed']],a:0,e:['الإعداد الخاطئ للصلاحيات والمشاركة يكشف البيانات.','Wrong permission and sharing settings expose data.']}
 ],
 refs:['ncsccloud','azshared','cis']
},
{
 id:'iot', icon:'iot', level:2,
 title:['أمن إنترنت الأشياء','IoT Security'],
 intro:['الكاميرا والمصباح والثلاجة أصبحت حواسيب صغيرة متصلة. وكل جهاز متصل باب جديد إلى الشبكة.','Cameras, bulbs and fridges have become small connected computers — and every connected device is a new door into the network.'],
 def:['أمن إنترنت الأشياء حماية الأجهزة الذكية المتصلة وشبكاتها وبياناتها من الاستغلال وسوء الاستخدام.','IoT security protects connected smart devices, their networks and their data from exploitation and misuse.'],
 explain:[
  ['كثير من الأجهزة تُشحن بكلمات مرور افتراضية ضعيفة وبرمجيات ثابتة نادراً ما تُحدَّث.','Many devices ship with weak default passwords and firmware that is rarely updated.'],
  ['في عام 2016 استغلت شبكة الروبوتات "ميراي" أجهزة إنترنت أشياء بكلمات مرور افتراضية لتنفيذ هجمات حرمان من الخدمة ضخمة.','In 2016 the Mirai botnet abused IoT devices with default passwords to launch massive denial-of-service attacks.'],
  ['الحماية: تغيير كلمة المرور الافتراضية، والتحديث، وعزل الأجهزة في شبكة منفصلة، وتعطيل الميزات غير المستخدمة.','Protection: change default passwords, update firmware, isolate devices on a separate network and disable unused features.'],
  ['قبل الشراء: اختر مصنّعاً يقدّم تحديثات أمنية ويعلن مدة دعمها.','Before buying: choose a maker that provides security updates and states how long it will support them.']
 ],
 why:[['أعداد الأجهزة المتصلة هائلة ومتزايدة.','Connected devices are numerous and growing.'],['قد تكشف الخصوصية داخل المنزل.','They can expose privacy inside the home.'],['جهاز ضعيف قد يصبح نقطة دخول للشبكة كلها.','One weak device can become an entry point to the whole network.']],
 examples:[['كاميرا منزلية بكلمة مرور "admin".','A home camera with the password "admin".'],['شبكة منفصلة للأجهزة الذكية في المنزل.','A separate network for smart home devices.'],['تفعيل التحديث التلقائي للموجّه والأجهزة.','Enabling automatic updates for the router and devices.']],
 diagram:{t:'hub', n:[['الموجّه المنزلي','Home router'],['كاميرا','Camera'],['مكبر صوت ذكي','Smart speaker'],['تلفاز','TV'],['قفل ذكي','Smart lock'],['مستشعر','Sensor']], c:['كل جهاز متصل سطح هجوم إضافي','Every connected device adds attack surface']},
 terms:[['إنترنت الأشياء','Internet of Things'],['برمجيات ثابتة','Firmware'],['كلمة مرور افتراضية','Default password'],['شبكة روبوتات','Botnet'],['عزل الشبكة','Network isolation']],
 summary:['غيّر الإعدادات الافتراضية، حدّث، اعزل، واشترِ من مصنّع يدعم الأمان.','Change defaults, update, isolate and buy from makers that support security.'],
 quiz:[
  {q:['ما الذي استغلته شبكة "ميراي" عام 2016؟','What did the Mirai botnet exploit in 2016?'],o:[['كلمات مرور افتراضية في أجهزة إنترنت الأشياء','Default passwords on IoT devices'],['أقراص مدمجة','CDs'],['أخطاء إملائية','Spelling mistakes']],a:0,e:['الإعدادات الافتراضية سمحت بالسيطرة على مئات آلاف الأجهزة.','Default settings let attackers take over hundreds of thousands of devices.']},
  {q:['أين تضع الأجهزة الذكية في المنزل؟','Where should smart devices go at home?'],o:[['في شبكة منفصلة','On a separate network'],['على جهاز الدراسة نفسه','On the study computer'],['بلا كلمة مرور','With no password']],a:0,e:['العزل يمنع وصول الجهاز المخترق إلى أجهزتك المهمة.','Isolation stops a compromised device reaching important ones.']}
 ],
 refs:['owaspiot','ncscdevice','enisa']
},
{
 id:'mobile', icon:'mobile', level:1,
 title:['أمن الأجهزة المحمولة','Mobile Security'],
 intro:['هاتفك يعرف أين كنت ومن تحادث وما تشتريه. إنه أكثر حاسوب شخصي تملكه، ويستحق حماية خاصة.','Your phone knows where you were, whom you talk to and what you buy. It is your most personal computer and deserves special protection.'],
 def:['أمن الأجهزة المحمولة حماية الهواتف والأجهزة اللوحية وتطبيقاتها وبياناتها من الفقدان والسرقة والتطبيقات الخبيثة والوصول غير المصرّح به.','Mobile security protects phones, tablets, their apps and data from loss, theft, malicious apps and unauthorized access.'],
 explain:[
  ['قفل الشاشة القوي (رمز أو بصمة) والتشفير المدمج يحميان البيانات عند الفقدان.','A strong screen lock (PIN or biometrics) plus built-in encryption protects data when a device is lost.'],
  ['صلاحيات التطبيقات: لا تمنح تطبيق مصباح يدوي إذناً لجهات الاتصال أو الموقع.','App permissions: a flashlight app has no need for contacts or location.'],
  ['التحديثات تسد ثغرات مستغلة فعلياً، والتطبيقات من المتاجر الرسمية أقل خطراً.','Updates close actively exploited gaps, and apps from official stores carry less risk.'],
  ['شبكات الواي فاي العامة قد تكون مراقبة؛ تجنّب العمليات الحساسة عليها أو استخدم اتصالاً موثوقاً.','Public Wi-Fi may be monitored; avoid sensitive tasks on it or use a trusted connection.'],
  ['فعّل خاصية تحديد موقع الجهاز ومسحه عن بُعد قبل أن تحتاجها.','Enable find-my-device and remote wipe before you need them.']
 ],
 why:[['الهاتف بوابة البريد والمصرف ورموز التحقق.','The phone is the gateway to email, banking and verification codes.'],['فقدان الهواتف شائع.','Phones are frequently lost.'],['التطبيقات قد تجمع بيانات أكثر من اللازم.','Apps may collect more data than needed.']],
 examples:[['تطبيق آلة حاسبة يطلب الوصول إلى الميكروفون.','A calculator app requesting microphone access.'],['مسح الهاتف المفقود عن بُعد.','Remotely wiping a lost phone.'],['تحديث النظام فور توفره.','Installing system updates as soon as they arrive.']],
 diagram:{t:'layers', n:[['قفل الشاشة','Screen lock'],['التشفير','Encryption'],['صلاحيات التطبيقات','App permissions'],['التحديثات','Updates'],['المسح عن بُعد','Remote wipe']], c:['طبقات حماية الهاتف','Layers of phone protection']},
 terms:[['قفل الشاشة','Screen lock'],['صلاحيات التطبيق','App permissions'],['المسح عن بُعد','Remote wipe'],['تطبيق خبيث','Malicious app'],['واي فاي عام','Public Wi-Fi']],
 summary:['اقفل، حدّث، راجع الصلاحيات، نزّل من المتاجر الرسمية، وجهّز المسح عن بُعد.','Lock it, update it, review permissions, use official stores and prepare remote wipe.'],
 quiz:[
  {q:['تطبيق مصباح يطلب جهات الاتصال. ماذا تفعل؟','A flashlight app asks for contacts. What do you do?'],o:[['أرفض الصلاحية أو أحذف التطبيق','Deny the permission or delete the app'],['أوافق دائماً','Always allow'],['أرسل له كلمة المرور','Send it your password']],a:0,e:['الصلاحية غير المرتبطة بوظيفة التطبيق علامة تحذير.','A permission unrelated to the app’s purpose is a warning sign.']},
  {q:['ما الذي يجب تفعيله قبل فقدان الهاتف؟','What should be enabled before losing a phone?'],o:[['تحديد الموقع والمسح عن بُعد','Find-my-device and remote wipe'],['وضع الطيران','Airplane mode'],['الخلفية الداكنة','Dark wallpaper']],a:0,e:['هذه الخصائص لا تعمل إلا إذا فُعّلت مسبقاً.','These features only work if enabled in advance.']}
 ],
 refs:['owaspmobile','ncscdevice','cisaupdate']
},
{
 id:'forensics', icon:'forensics', level:3,
 title:['التحقيق الجنائي الرقمي','Digital Forensics'],
 intro:['كل حدث رقمي يترك أثراً. التحقيق الجنائي الرقمي هو فن قراءة هذه الآثار دون العبث بها.','Every digital event leaves a trace. Digital forensics is the discipline of reading those traces without disturbing them.'],
 def:['التحقيق الجنائي الرقمي تطبيق أساليب علمية لتحديد الأدلة الرقمية وجمعها وفحصها وتحليلها وعرضها بطريقة موثوقة ومقبولة.','Digital forensics applies scientific methods to identify, collect, examine, analyse and report digital evidence in a reliable, defensible way.'],
 explain:[
  ['يحدد دليل NIST SP 800-86 أربع مراحل: الجمع، والفحص، والتحليل، وإعداد التقرير.','NIST SP 800-86 describes four phases: collection, examination, analysis and reporting.'],
  ['سلسلة الحيازة (Chain of custody) توثّق من تعامل مع الدليل ومتى، لضمان عدم العبث به.','Chain of custody documents who handled evidence and when, to show it was not tampered with.'],
  ['يُعمل على نسخة مطابقة (Forensic image) لا على الأصل، ويُتحقق من التطابق بقيم التجزئة.','Analysts work on a forensic image, not the original, and confirm the copy matches using hash values.'],
  ['من مصادر الأدلة: سجلات الأنظمة، وبيانات الملفات الوصفية، وسجل المتصفح، والذاكرة، وحركة الشبكة.','Evidence sources include system logs, file metadata, browser history, memory and network traffic.'],
  ['يعيد المحقق بناء الخط الزمني للأحداث ليجيب: ماذا حدث؟ متى؟ كيف؟ وما الأثر؟','The investigator rebuilds a timeline to answer: what happened, when, how and with what impact?']
 ],
 why:[['يكشف السبب الجذري لمنع التكرار.','It reveals root causes to prevent recurrence.'],['يدعم الإجراءات القانونية والتأديبية.','It supports legal and disciplinary action.'],['يحدد نطاق الضرر بدقة.','It defines the scope of damage precisely.']],
 examples:[['مقارنة أوقات تسجيل الدخول بسجل الجدار الناري.','Comparing sign-in times with firewall logs.'],['حساب قيمة التجزئة لقرص قبل تحليله وبعده.','Hashing a disk before and after analysis.'],['ترتيب الأدلة في خط زمني لاكتشاف أول خطوة للحادثة.','Ordering evidence on a timeline to find the incident’s first step.']],
 diagram:{t:'flow', n:[['الجمع','Collection'],['الفحص','Examination'],['التحليل','Analysis'],['التقرير','Reporting']], c:['مراحل التحقيق وفق NIST SP 800-86','Forensic phases per NIST SP 800-86']},
 terms:[['دليل رقمي','Digital evidence'],['سلسلة الحيازة','Chain of custody'],['نسخة جنائية','Forensic image'],['بيانات وصفية','Metadata'],['خط زمني','Timeline']],
 summary:['احفظ الدليل، وثّق كل خطوة، اعمل على نسخة، وابنِ خطاً زمنياً يجيب عن الأسئلة الأساسية.','Preserve evidence, document every step, work on a copy and build a timeline that answers the key questions.'],
 quiz:[
  {q:['لماذا يعمل المحقق على نسخة لا على الأصل؟','Why does an investigator work on a copy, not the original?'],o:[['للحفاظ على الدليل الأصلي دون تعديل','To keep the original evidence unaltered'],['لأن النسخة أسرع دائماً','Copies are always faster'],['لإخفاء النتائج','To hide results']],a:0,e:['أي تعديل على الأصل قد يُفقد الدليل مصداقيته.','Any change to the original can undermine its credibility.']},
  {q:['ماذا توثّق سلسلة الحيازة؟','What does chain of custody document?'],o:[['من تعامل مع الدليل ومتى','Who handled the evidence and when'],['سعر الجهاز','The device price'],['كلمة مرور المحقق','The investigator’s password']],a:0,e:['التوثيق المستمر يثبت أن الدليل لم يُعبث به.','Continuous documentation proves the evidence was not tampered with.']}
 ],
 refs:['nist86','nist61','nistgloss']
},
{
 id:'secops', icon:'soc', level:3,
 title:['العمليات الأمنية','Security Operations'],
 intro:['خلف كل مؤسسة آمنة فريق يراقب على مدار الساعة. إنه مركز العمليات الأمنية.','Behind every secure organization is a team watching around the clock: the Security Operations Center.'],
 def:['العمليات الأمنية هي المراقبة المستمرة للأنظمة والشبكات لاكتشاف التهديدات وتحليلها والاستجابة لها، وغالباً ما تُدار من مركز عمليات أمنية (SOC).','Security operations is the continuous monitoring of systems and networks to detect, analyse and respond to threats, typically run from a Security Operations Center (SOC).'],
 explain:[
  ['تجمع منصة إدارة المعلومات والأحداث الأمنية (SIEM) السجلات من مصادر كثيرة وتربطها لاكتشاف الأنماط.','A Security Information and Event Management (SIEM) platform collects logs from many sources and correlates them to find patterns.'],
  ['يعمل المحللون بمستويات: المستوى الأول للفرز، والثاني للتحقيق، والثالث للتحليل المتقدم وصيد التهديدات.','Analysts work in tiers: Tier 1 triage, Tier 2 investigation and Tier 3 advanced analysis and threat hunting.'],
  ['ليس كل تنبيه حادثة؛ الفرز الجيد يميّز الإنذار الكاذب من الحقيقي ويحدد الأولوية.','Not every alert is an incident; good triage separates false positives from real ones and sets priority.'],
  ['الأتمتة (SOAR) تنفّذ الإجراءات المتكررة بسرعة، فيتفرغ المحللون للقرارات المعقدة.','Automation (SOAR) handles repetitive actions quickly, freeing analysts for complex decisions.']
 ],
 why:[['الكشف المبكر يقلل الضرر كثيراً.','Early detection greatly reduces damage.'],['يوفّر رؤية موحدة للمؤسسة.','It provides a unified view of the organization.'],['يربط الوقاية بالاستجابة.','It connects prevention with response.']],
 examples:[['تنبيه بمحاولات دخول فاشلة كثيرة من موقع غير معتاد.','An alert for many failed sign-ins from an unusual location.'],['محلل يغلق تنبيهاً بعد التأكد أنه تحديث مجدول.','An analyst closes an alert after confirming it was a scheduled update.'],['تصعيد حادثة مؤكدة إلى فريق الاستجابة.','Escalating a confirmed incident to the response team.']],
 diagram:{t:'cycle', n:[['المراقبة','Monitor'],['الكشف','Detect'],['الفرز','Triage'],['التحقيق','Investigate'],['الاستجابة','Respond'],['التحسين','Improve']], c:['دورة عمل مركز العمليات الأمنية','SOC workflow cycle']},
 terms:[['مركز العمليات الأمنية','SOC'],['إدارة الأحداث الأمنية','SIEM'],['فرز','Triage'],['إنذار كاذب','False positive'],['صيد التهديدات','Threat hunting']],
 summary:['يراقب الـSOC ويفرز ويحقق ويستجيب باستمرار، مستعيناً بالسجلات والأتمتة والخبرة البشرية.','A SOC continuously monitors, triages, investigates and responds, combining logs, automation and human expertise.'],
 quiz:[
  {q:['ما وظيفة منصة SIEM؟','What does a SIEM do?'],o:[['تجمع السجلات وتربطها لاكتشاف الأنماط','Collects and correlates logs to find patterns'],['تصنع كلمات المرور','Creates passwords'],['تشفّر الأقراص','Encrypts disks']],a:0,e:['الربط بين مصادر متعددة يكشف ما لا يظهر في مصدر واحد.','Correlating many sources reveals what one source cannot.']},
  {q:['ما "الإنذار الكاذب"؟','What is a "false positive"?'],o:[['تنبيه لنشاط طبيعي ظُنّ أنه خبيث','An alert on normal activity mistaken as malicious'],['هجوم لم يُكتشف','An undetected attack'],['تحديث فاشل','A failed update']],a:0,e:['تقليل الإنذارات الكاذبة يجعل المحللين يركزون على الحقيقي.','Fewer false positives let analysts focus on real threats.']}
 ],
 refs:['nistcsf','attack','first']
},
{
 id:'incident', icon:'incident', level:3,
 title:['الاستجابة للحوادث','Incident Response'],
 intro:['ليس السؤال هل ستقع حادثة، بل متى. والفرق بين أزمة وحادثة صغيرة هو خطة جاهزة.','The question is not if an incident will happen but when. The difference between a crisis and a minor event is a ready plan.'],
 def:['الاستجابة للحوادث عملية منظّمة لإعداد المؤسسة لاكتشاف الحوادث الأمنية واحتوائها والقضاء عليها والتعافي منها والتعلّم منها.','Incident response is an organized process to prepare for, detect, contain, eradicate and recover from security incidents, and learn from them.'],
 explain:[
  ['النموذج الكلاسيكي: التحضير، الكشف والتحليل، الاحتواء والقضاء والتعافي، ثم أنشطة ما بعد الحادثة.','The classic model: preparation; detection and analysis; containment, eradication and recovery; then post-incident activity.'],
  ['الإصدار الثالث من NIST SP 800-61 (أبريل 2025) يربط الاستجابة بوظائف إطار CSF 2.0 كجزء من إدارة المخاطر.','NIST SP 800-61 Rev. 3 (April 2025) ties incident response to the CSF 2.0 functions as part of risk management.'],
  ['الاحتواء أولاً: عزل الجهاز المصاب يمنع الانتشار قبل محاولة التنظيف.','Contain first: isolating an infected device stops spread before cleanup.'],
  ['التواصل جزء من الخطة: من نبلّغ داخلياً وخارجياً، ومتى، وبأي رسالة.','Communication is part of the plan: whom to inform internally and externally, when and with what message.'],
  ['جلسة الدروس المستفادة تحول الحادثة إلى تحسين دائم.','A lessons-learned session turns an incident into lasting improvement.']
 ],
 why:[['يقلل زمن التعطل والخسائر.','It reduces downtime and losses.'],['يمنع القرارات المرتجلة تحت الضغط.','It prevents improvised decisions under pressure.'],['يحفظ الأدلة للتحقيق.','It preserves evidence for investigation.']],
 examples:[['فصل حاسوب يُظهر سلوك برنامج فدية عن الشبكة.','Disconnecting a computer showing ransomware behaviour.'],['إعادة تعيين كلمات المرور بعد اختراق حساب.','Resetting passwords after an account compromise.'],['تحديث خطة الاستجابة بعد تمرين محاكاة.','Updating the response plan after a tabletop exercise.']],
 diagram:{t:'cycle', n:[['التحضير','Preparation'],['الكشف والتحليل','Detection & analysis'],['الاحتواء','Containment'],['القضاء','Eradication'],['التعافي','Recovery'],['الدروس المستفادة','Lessons learned']], c:['دورة الاستجابة للحوادث','Incident response life cycle']},
 terms:[['حادثة أمنية','Security incident'],['احتواء','Containment'],['قضاء','Eradication'],['تعافٍ','Recovery'],['تمرين محاكاة','Tabletop exercise']],
 summary:['استعد مسبقاً، اكتشف بسرعة، احتوِ أولاً، تعافَ بثقة، وتعلّم دائماً.','Prepare in advance, detect fast, contain first, recover confidently and always learn.'],
 quiz:[
  {q:['جهاز يتصرف كبرنامج فدية. ما الخطوة الأولى؟','A device behaves like ransomware. What is the first step?'],o:[['عزله عن الشبكة (احتواء)','Isolate it from the network (containment)'],['إعادة تشغيله عدة مرات','Restart it several times'],['إخفاء الأمر','Hide it']],a:0,e:['الاحتواء يمنع الانتشار إلى أجهزة أخرى.','Containment prevents spread to other devices.']},
  {q:['ما هدف مرحلة الدروس المستفادة؟','What is the goal of lessons learned?'],o:[['تحسين الدفاعات ومنع التكرار','Improve defences and prevent recurrence'],['معاقبة الجميع','Punish everyone'],['حذف السجلات','Delete logs']],a:0,e:['كل حادثة فرصة لتقوية الخطة والضوابط.','Every incident is a chance to strengthen plans and controls.']}
 ],
 refs:['nist61','cisaransom','first']
},
{
 id:'ethical', icon:'ethical-hacking', level:3,
 title:['الاختراق الأخلاقي','Ethical Hacking'],
 intro:['أفضل طريقة لمعرفة قوة القفل أن يختبره خبير بإذن صاحبه. هذا هو الاختراق الأخلاقي.','The best way to know a lock’s strength is to have an expert test it with the owner’s permission. That is ethical hacking.'],
 def:['الاختراق الأخلاقي اختبار أمني مُصرّح به يحاكي أساليب المهاجمين لاكتشاف الثغرات وإصلاحها قبل استغلالها.','Ethical hacking is authorized security testing that mirrors attacker methods to find and fix weaknesses before they are exploited.'],
 explain:[
  ['الإذن المكتوب ونطاق العمل المحدد هما ما يفصل الاختبار الأخلاقي عن الجريمة.','Written permission and a defined scope are what separate ethical testing from crime.'],
  ['مراحل عامة: التخطيط والاتفاق، وجمع المعلومات، وتقييم الثغرات، والتحقق المضبوط، ثم التقرير والتوصيات.','General phases: planning and agreement, information gathering, vulnerability assessment, controlled validation, then reporting and recommendations.'],
  ['الفريق الأحمر يحاكي المهاجم، والفريق الأزرق يدافع، والفريق البنفسجي يجمعهما للتعلم المشترك.','The red team emulates attackers, the blue team defends and the purple team combines both for shared learning.'],
  ['برامج مكافآت الثغرات (Bug bounty) والإفصاح المسؤول تتيح للباحثين الإبلاغ بأمان.','Bug bounty programs and responsible disclosure let researchers report safely.'],
  ['يُمارَس التعلم العملي في بيئات تدريب معزولة ومخصّصة فقط، ولا يُختبر أي نظام دون إذن.','Hands-on learning happens only in isolated, purpose-built training labs — never against systems without permission.']
 ],
 why:[['يكشف الثغرات قبل المجرمين.','It finds weaknesses before criminals do.'],['يقيس فاعلية الدفاعات فعلياً.','It measures how well defences really work.'],['مهنة مطلوبة بأخلاقيات واضحة.','It is an in-demand career with clear ethics.']],
 examples:[['شركة تتعاقد مع فريق لاختبار تطبيقها قبل الإطلاق.','A company hires a team to test its app before launch.'],['باحث يبلّغ عن ثغرة عبر برنامج إفصاح مسؤول.','A researcher reports a flaw through a responsible disclosure program.'],['طالب يتدرب في مختبر افتراضي معزول.','A student trains in an isolated virtual lab.']],
 diagram:{t:'compare', n:[['الاختراق الأخلاقي','Ethical hacking'],['إذن مكتوب، نطاق محدد، تقرير للإصلاح، حماية البيانات','Written permission, defined scope, report to fix, data protected'],['الاختراق غير المشروع','Unauthorized hacking'],['دون إذن، ضرر وسرقة، مخالفة للقانون','No permission, harm and theft, illegal']], c:['الإذن هو الفارق','Permission is the difference']},
 terms:[['اختبار اختراق','Penetration test'],['نطاق العمل','Scope'],['الفريق الأحمر','Red team'],['الفريق الأزرق','Blue team'],['الإفصاح المسؤول','Responsible disclosure']],
 summary:['الاختراق الأخلاقي = مهارة + إذن + هدف إصلاحي. بدون الإذن يصبح جريمة.','Ethical hacking = skill + permission + a goal of fixing. Without permission it is a crime.'],
 quiz:[
  {q:['ما الذي يجعل الاختبار أخلاقياً؟','What makes testing ethical?'],o:[['إذن مكتوب ونطاق محدد','Written permission and defined scope'],['استخدام حاسوب سريع','Using a fast computer'],['العمل ليلاً','Working at night']],a:0,e:['الإذن والنطاق شرطان قانونيان وأخلاقيان أساسيان.','Permission and scope are essential legal and ethical conditions.']},
  {q:['أي فريق يحاكي المهاجمين؟','Which team emulates attackers?'],o:[['الفريق الأحمر','Red team'],['الفريق الأزرق','Blue team'],['فريق التسويق','Marketing team']],a:0,e:['الفريق الأحمر يختبر الدفاعات من منظور المهاجم.','The red team tests defences from the attacker’s perspective.']}
 ],
 refs:['owasp10','attack','nice']
},
{
 id:'aisec', icon:'ai', level:3,
 title:['أمن الذكاء الاصطناعي','Artificial Intelligence Security'],
 intro:['الذكاء الاصطناعي سلاح ذو حدين: يساعد المدافعين على الكشف السريع، ويمنح المحتالين أدوات أكثر إقناعاً.','AI cuts both ways: it helps defenders detect faster and gives fraudsters more convincing tools.'],
 def:['أمن الذكاء الاصطناعي يشمل حماية أنظمة الذكاء الاصطناعي نفسها من الإساءة، واستخدام الذكاء الاصطناعي في الدفاع، ومواجهة التهديدات المولّدة به.','AI security covers protecting AI systems from misuse, using AI for defence and countering AI-generated threats.'],
 explain:[
  ['في الدفاع: نماذج تتعلم السلوك الطبيعي وتنبّه إلى الشذوذ، وتلخّص التنبيهات للمحللين.','In defence: models learn normal behaviour, flag anomalies and summarize alerts for analysts.'],
  ['التهديدات: تصيّد مكتوب بإتقان، ومقاطع صوت وفيديو مزيّفة (Deepfakes)، ومعلومات مضللة واسعة النطاق.','Threats: polished phishing, deepfake audio and video, and large-scale misinformation.'],
  ['مخاطر النماذج: حقن التعليمات (Prompt injection)، وتسريب البيانات الحساسة، وتسميم بيانات التدريب.','Model risks: prompt injection, sensitive data leakage and training-data poisoning.'],
  ['يقدّم إطار NIST لإدارة مخاطر الذكاء الاصطناعي وقائمة OWASP لتطبيقات النماذج اللغوية إرشادات للاستخدام المسؤول.','The NIST AI Risk Management Framework and the OWASP Top 10 for LLM Applications offer guidance for responsible use.'],
  ['القاعدة: الإنسان يراجع القرارات المهمة، ولا تُدخل بيانات سرية في أدوات غير معتمدة.','Rule of thumb: humans review important decisions, and confidential data never goes into unapproved tools.']
 ],
 why:[['يغيّر سرعة الهجوم والدفاع معاً.','It changes the speed of both attack and defence.'],['يصعّب التمييز بين الحقيقي والمزيّف.','It blurs the line between real and fake.'],['يحتاج حوكمة ومسؤولية.','It requires governance and accountability.']],
 examples:[['مكالمة بصوت يشبه المدير تطلب تحويلاً عاجلاً.','A call in a voice resembling the director asking for an urgent transfer.'],['نظام يكشف تسجيل دخول غير معتاد ويطلب تحققاً إضافياً.','A system that spots an unusual sign-in and asks for extra verification.'],['سياسة مدرسية تمنع لصق بيانات الطلاب في روبوتات المحادثة العامة.','A school policy banning student data in public chatbots.']],
 diagram:{t:'compare', n:[['الذكاء الاصطناعي للدفاع','AI for defence'],['كشف الشذوذ، فرز التنبيهات، أتمتة الاستجابة، تحليل البرمجيات','Anomaly detection, alert triage, response automation, malware analysis'],['مخاطر مرتبطة بالذكاء الاصطناعي','AI-related risks'],['تزييف عميق، تصيّد مولّد، حقن التعليمات، تسريب البيانات','Deepfakes, generated phishing, prompt injection, data leakage']], c:['وجها الذكاء الاصطناعي في الأمن','The two faces of AI in security']},
 terms:[['تزييف عميق','Deepfake'],['حقن التعليمات','Prompt injection'],['تسميم البيانات','Data poisoning'],['كشف الشذوذ','Anomaly detection'],['ذكاء اصطناعي مسؤول','Responsible AI']],
 summary:['استخدم الذكاء الاصطناعي بحذر ومسؤولية: تحقّق من المحتوى، احمِ البيانات، وأبقِ الإنسان في القرار.','Use AI carefully and responsibly: verify content, protect data and keep a human in the loop.'],
 quiz:[
  {q:['ما "حقن التعليمات"؟','What is "prompt injection"?'],o:[['إدخال تعليمات خبيثة تغيّر سلوك نموذج الذكاء الاصطناعي','Inserting malicious instructions that change an AI model’s behaviour'],['حقنة طبية','A medical injection'],['تحديث للنظام','A system update']],a:0,e:['يحاول المهاجم جعل النموذج يتجاهل قيوده أو يكشف بيانات.','The attacker tries to make the model ignore its limits or reveal data.']},
  {q:['مكالمة بصوت مألوف تطلب مالاً بشكل عاجل. ما التصرف؟','A familiar voice urgently asks for money. What should you do?'],o:[['أتحقق عبر قناة أخرى معروفة','Verify through another known channel'],['أحوّل فوراً','Transfer immediately'],['أشارك رمز التحقق','Share the code']],a:0,e:['التزييف الصوتي ممكن؛ التحقق المستقل هو الحماية.','Voice cloning is possible; independent verification protects you.']}
 ],
 refs:['nistai','owaspllm','cisaai']
},
{
 id:'privacy', icon:'privacy', level:1,
 title:['الخصوصية الرقمية','Digital Privacy'],
 intro:['كل نقرة وصورة وموقع يرسم صورة عنك. الخصوصية الرقمية هي أن تقرر أنت من يرى هذه الصورة.','Every click, photo and location paints a picture of you. Digital privacy means you decide who sees it.'],
 def:['الخصوصية الرقمية قدرة الفرد على التحكم في جمع بياناته الشخصية واستخدامها ومشاركتها عبر الإنترنت.','Digital privacy is a person’s ability to control how their personal data is collected, used and shared online.'],
 explain:[
  ['البصمة الرقمية: آثار نتركها عمداً (منشورات) وأخرى دون قصد (بيانات الموقع وملفات الارتباط).','Digital footprint: traces we leave on purpose (posts) and without noticing (location data, cookies).'],
  ['المعلومات الصغيرة المتفرقة — اسم المدرسة وتاريخ الميلاد وصورة الحي — قد تُجمع لتكشف الكثير.','Small scattered details — school name, birthday, a photo of your street — can be combined to reveal a lot.'],
  ['إعدادات الخصوصية في المنصات تحدد من يرى منشوراتك ويجدك ويرسل إليك.','Platform privacy settings control who sees your posts, finds you and messages you.'],
  ['اقرأ الصلاحيات وسياسات الخصوصية باختصار: ما البيانات؟ لماذا؟ مع من تُشارك؟','Read permissions and privacy policies briefly: what data, why, and shared with whom?']
 ],
 why:[['يقلل خطر سرقة الهوية والاحتيال.','It reduces identity theft and fraud risk.'],['يحمي السمعة على المدى البعيد.','It protects long-term reputation.'],['يحد من التتبع والإعلانات الموجهة.','It limits tracking and targeted ads.']],
 examples:[['إخفاء تاريخ الميلاد الكامل من الملف الشخصي.','Hiding your full birth date from your profile.'],['إيقاف مشاركة الموقع في الصور.','Turning off location tagging in photos.'],['مراجعة التطبيقات المرتبطة بحسابك وحذف غير المستخدمة.','Reviewing apps linked to your account and removing unused ones.']],
 diagram:{t:'hub', n:[['هويتك الرقمية','Your digital identity'],['المنشورات','Posts'],['الموقع','Location'],['جهات الاتصال','Contacts'],['سجل التصفح','Browsing history'],['الصور','Photos']], c:['ما الذي يشكّل بصمتك الرقمية؟','What builds your digital footprint?']},
 terms:[['البصمة الرقمية','Digital footprint'],['بيانات شخصية','Personal data'],['ملفات الارتباط','Cookies'],['إعدادات الخصوصية','Privacy settings'],['الموافقة','Consent']],
 summary:['فكّر قبل أن تنشر، راجع الإعدادات والصلاحيات، وشارك أقل قدر ممكن.','Think before posting, review settings and permissions, and share as little as needed.'],
 quiz:[
  {q:['أي معلومة يُفضّل عدم نشرها علناً؟','Which detail is best not shared publicly?'],o:[['تاريخ الميلاد الكامل والعنوان','Full birth date and address'],['هوايتك المفضلة بشكل عام','Your favourite hobby in general'],['رأيك في كتاب','Your opinion on a book']],a:0,e:['هذه البيانات تُستخدم في انتحال الهوية وأسئلة استعادة الحساب.','These details are used in impersonation and account-recovery questions.']},
  {q:['ما البصمة الرقمية؟','What is a digital footprint?'],o:[['الآثار التي نتركها على الإنترنت','The traces we leave online'],['بصمة الإصبع على الشاشة','A fingerprint on a screen'],['نوع من الفيروسات','A type of virus']],a:0,e:['تشمل ما ننشره وما يُجمع عنا تلقائياً.','It includes what we post and what is collected about us automatically.']}
 ],
 refs:['eudp','nca','idtheft']
},
{
 id:'zerotrust', icon:'zero-trust', level:3,
 title:['انعدام الثقة','Zero Trust'],
 intro:['في الماضي كان من داخل الشبكة موثوقاً تلقائياً. اليوم، مع العمل عن بُعد والسحابة، لم يعد ذلك صحيحاً.','In the past, anyone inside the network was trusted automatically. With remote work and the cloud, that no longer holds.'],
 def:['انعدام الثقة (Zero Trust) نهج أمني يفترض عدم الثقة الضمنية في أي مستخدم أو جهاز، ويتحقق من كل طلب وصول باستمرار وفق السياق.','Zero Trust is a security approach that grants no implicit trust to any user or device and continuously verifies every access request based on context.'],
 explain:[
  ['مبدؤه: "لا تثق أبداً، تحقّق دائماً".','Its principle: "never trust, always verify".'],
  ['يُقيَّم كل طلب بناءً على هوية المستخدم وحالة الجهاز والموقع وحساسية المورد.','Each request is evaluated on user identity, device health, location and resource sensitivity.'],
  ['يعتمد على أقل امتياز، والتقسيم الدقيق، والتحقق متعدد العوامل، والمراقبة المستمرة.','It relies on least privilege, micro-segmentation, MFA and continuous monitoring.'],
  ['يصف معيار NIST SP 800-207 بنيته، ويقدّم نموذج نضج CISA مساراً تدريجياً لتطبيقه.','NIST SP 800-207 describes its architecture, and CISA’s Zero Trust Maturity Model offers a gradual adoption path.']
 ],
 why:[['يحد من حركة المهاجم بعد أي اختراق.','It limits attacker movement after any breach.'],['يناسب العمل عن بُعد والسحابة.','It fits remote work and the cloud.'],['يقلل أثر سرقة بيانات الاعتماد.','It reduces the impact of stolen credentials.']],
 examples:[['طلب تحقق إضافي عند الدخول من جهاز جديد.','Asking for extra verification when signing in from a new device.'],['موظف الموارد البشرية لا يصل إلى أنظمة المالية.','An HR employee cannot reach finance systems.'],['منع الأجهزة غير المحدّثة من الوصول إلى البيانات الحساسة.','Blocking outdated devices from sensitive data.']],
 diagram:{t:'flow', n:[['طلب وصول','Access request'],['التحقق من الهوية','Verify identity'],['فحص الجهاز','Check device'],['تقييم السياق','Assess context'],['أقل صلاحية','Least privilege'],['مراقبة مستمرة','Continuous monitoring']], c:['كل طلب يُفحص في كل مرة','Every request, checked every time']},
 terms:[['انعدام الثقة','Zero Trust'],['أقل امتياز','Least privilege'],['التقسيم الدقيق','Micro-segmentation'],['التحقق المستمر','Continuous verification'],['حالة الجهاز','Device posture']],
 summary:['لا ثقة ضمنية: تحقّق من كل مستخدم وجهاز وطلب، وامنح أقل صلاحية ممكنة.','No implicit trust: verify every user, device and request, and grant the least privilege possible.'],
 quiz:[
  {q:['ما مبدأ انعدام الثقة؟','What is the Zero Trust principle?'],o:[['لا تثق أبداً، تحقّق دائماً','Never trust, always verify'],['ثق بكل من في الداخل','Trust everyone inside'],['أغلق الإنترنت','Shut down the internet']],a:0,e:['لا يكفي أن تكون داخل الشبكة لتُمنح الثقة.','Being inside the network is not enough to be trusted.']},
  {q:['أي معيار من NIST يصف بنية انعدام الثقة؟','Which NIST publication describes Zero Trust Architecture?'],o:[['SP 800-207','SP 800-207'],['FIPS 197','FIPS 197'],['SP 800-86','SP 800-86']],a:0,e:['SP 800-207 هو المرجع الأساسي لبنية انعدام الثقة.','SP 800-207 is the core reference for Zero Trust Architecture.']}
 ],
 refs:['nist207','cisazt','nistcsf']
},
{
 id:'backup', icon:'backup', level:1,
 title:['النسخ الاحتياطي والتعافي','Backup and Recovery'],
 intro:['قد تتعطل الأقراص وتُسرق الأجهزة وتضرب برامج الفدية. النسخة الاحتياطية الجيدة تجعل كل ذلك قابلاً للتجاوز.','Disks fail, devices get stolen and ransomware strikes. A good backup makes all of it survivable.'],
 def:['النسخ الاحتياطي إنشاء نسخ إضافية من البيانات تُحفظ منفصلة، والتعافي هو القدرة المخططة على استعادتها وتشغيل الخدمات بعد الحوادث.','Backup is making additional copies of data stored separately; recovery is the planned ability to restore them and resume services after incidents.'],
 explain:[
  ['قاعدة 3-2-1 الشائعة: ثلاث نسخ من البيانات، على نوعين مختلفين من الوسائط، ونسخة واحدة خارج الموقع أو غير متصلة.','The common 3-2-1 rule: three copies of data, on two different media types, with one copy off-site or offline.'],
  ['النسخة التي لم تُختبر استعادتها قد لا تعمل وقت الحاجة؛ اختبر الاستعادة دورياً.','A backup never tested for restore may fail when needed; test restores regularly.'],
  ['هدف نقطة الاستعادة (RPO): كم من البيانات يمكن أن نخسر؟ هدف زمن الاستعادة (RTO): كم من الوقت يمكن أن نتوقف؟','Recovery Point Objective (RPO): how much data can we lose? Recovery Time Objective (RTO): how long can we be down?'],
  ['يجب حماية النسخ نفسها بالتشفير وعزلها عن الشبكة الرئيسية حتى لا تصيبها برامج الفدية.','Backups themselves must be encrypted and isolated from the main network so ransomware cannot reach them.']
 ],
 why:[['آخر خط دفاع ضد برامج الفدية.','The last line of defence against ransomware.'],['يحمي من الأعطال والأخطاء البشرية.','It protects against failures and human error.'],['يضمن استمرارية الدراسة والعمل.','It keeps study and work going.']],
 examples:[['مشروع تخرج محفوظ على الحاسوب وقرص خارجي وخدمة سحابية.','A graduation project saved on a laptop, an external drive and a cloud service.'],['استعادة ملف حُذف بالخطأ من نسخة الأمس.','Restoring a mistakenly deleted file from yesterday’s backup.'],['تمرين ربع سنوي لاستعادة خادم المدرسة.','A quarterly drill restoring the school server.']],
 diagram:{t:'triad', n:[['3 نسخ','3 copies'],['2 وسائط مختلفة','2 media types'],['1 خارج الموقع/غير متصلة','1 off-site / offline']], c:['قاعدة 3-2-1 للنسخ الاحتياطي','The 3-2-1 backup rule']},
 terms:[['نسخة احتياطية','Backup'],['استعادة','Restore'],['هدف نقطة الاستعادة','RPO'],['هدف زمن الاستعادة','RTO'],['نسخة غير قابلة للتعديل','Immutable backup']],
 summary:['انسخ وفق 3-2-1، اعزل النسخ وشفّرها، واختبر الاستعادة قبل أن تحتاجها.','Back up with 3-2-1, isolate and encrypt copies, and test restores before you need them.'],
 quiz:[
  {q:['ماذا تعني "1" في قاعدة 3-2-1؟','What does the "1" in 3-2-1 mean?'],o:[['نسخة واحدة خارج الموقع أو غير متصلة','One copy off-site or offline'],['نسخة واحدة فقط تكفي','Only one copy is enough'],['نسخ مرة في السنة','Back up once a year']],a:0,e:['النسخة المعزولة تنجو من الحريق والسرقة وبرامج الفدية.','The isolated copy survives fire, theft and ransomware.']},
  {q:['لماذا نختبر الاستعادة؟','Why test restores?'],o:[['للتأكد أن النسخ تعمل فعلاً','To confirm backups actually work'],['لأنه ممتع','Because it is fun'],['لزيادة حجم القرص','To increase disk size']],a:0,e:['نسخة لا يمكن استعادتها لا قيمة لها.','A backup you cannot restore has no value.']}
 ],
 refs:['ncscbackup','cisaransom','nistcsf']
},
{
 id:'careers', icon:'career', level:1,
 title:['مهن الأمن السيبراني','Cybersecurity Careers'],
 intro:['الأمن السيبراني ليس مهنة واحدة بل عالم من المسارات: من التحليل والتحقيق إلى الهندسة والتعليم والقانون.','Cybersecurity is not one job but a world of paths — from analysis and investigation to engineering, teaching and law.'],
 def:['مهن الأمن السيبراني أدوار متخصصة تحمي الأنظمة والبيانات، يصنّفها إطار NICE للقوى العاملة إلى فئات وأدوار ومهارات.','Cybersecurity careers are specialized roles protecting systems and data, which the NICE Workforce Framework organizes into categories, work roles and skills.'],
 explain:[
  ['أدوار شائعة: محلل مركز العمليات الأمنية، مختبر اختراق، محقق جنائي رقمي، مهندس أمن سحابي، مستشار حوكمة ومخاطر، معلم أمن.','Common roles: SOC analyst, penetration tester, digital forensics investigator, cloud security engineer, governance and risk consultant, security educator.'],
  ['المهارات الأساسية: الشبكات وأنظمة التشغيل والبرمجة البسيطة والتفكير التحليلي والتواصل الواضح.','Core skills: networking, operating systems, basic programming, analytical thinking and clear communication.'],
  ['المسارات تبدأ بالأساسيات ثم التخصص، وتدعمها المسابقات (CTF) والمختبرات والشهادات المهنية.','Paths start with fundamentals then specialization, supported by CTF competitions, labs and professional certifications.'],
  ['الأخلاقيات جوهر المهنة: الثقة هي أهم ما يملكه أي مختص أمن.','Ethics is the core of the profession: trust is a security professional’s most valuable asset.']
 ],
 why:[['طلب متزايد على المختصين عالمياً.','Growing global demand for specialists.'],['مهنة ذات أثر مجتمعي حقيقي.','A career with real societal impact.'],['مجال متجدد يكافئ التعلم المستمر.','A changing field that rewards continuous learning.']],
 examples:[['طالب يشارك في مسابقة التقاط العلم (CTF) مدرسية.','A student joins a school capture-the-flag (CTF) competition.'],['محلل يبدأ في المستوى الأول ثم يتخصص في صيد التهديدات.','An analyst starts at Tier 1 then specializes in threat hunting.'],['مبرمج يتحول إلى أمن التطبيقات.','A developer moves into application security.']],
 diagram:{t:'hub', n:[['الأمن السيبراني','Cybersecurity'],['الدفاع والمراقبة','Defence & monitoring'],['الاختبار الهجومي','Offensive testing'],['التحقيق','Investigation'],['الهندسة والبنية','Engineering & architecture'],['الحوكمة والمخاطر','Governance & risk'],['التعليم والتوعية','Education & awareness']], c:['عائلات المسارات المهنية','Career path families']},
 terms:[['محلل أمن','Security analyst'],['مختبر اختراق','Penetration tester'],['التقاط العلم','Capture the Flag (CTF)'],['إطار NICE','NICE Framework'],['شهادة مهنية','Certification']],
 summary:['ابدأ بالأساسيات، تدرّب عملياً في بيئات آمنة، اختر تخصصاً، والتزم بالأخلاقيات.','Start with fundamentals, practise in safe environments, choose a specialty and commit to ethics.'],
 quiz:[
  {q:['ما الإطار الذي يصنّف أدوار القوى العاملة في الأمن السيبراني؟','Which framework categorizes cybersecurity work roles?'],o:[['إطار NICE','NICE Framework'],['FIPS 197','FIPS 197'],['قاعدة 3-2-1','The 3-2-1 rule']],a:0,e:['يصف إطار NICE الأدوار والمهام والمعارف والمهارات.','NICE describes roles, tasks, knowledge and skills.']},
  {q:['ما أهم صفة لمختص الأمن؟','What is a security professional’s most important quality?'],o:[['الأخلاق والجدارة بالثقة','Ethics and trustworthiness'],['امتلاك أغلى حاسوب','Owning the most expensive computer'],['العمل منفرداً دائماً','Always working alone']],a:0,e:['الوصول إلى معلومات حساسة يتطلب نزاهة عالية.','Access to sensitive information requires high integrity.']}
 ],
 refs:['nice','cyberseek','cert']
}
);
