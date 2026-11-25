/* Cybersecurity Academy — modules 1-12. Bilingual pairs are [Arabic, English]. */
DATA.academy = [
{
 id:'fundamentals', icon:'shield', level:1,
 title:['أساسيات الأمن السيبراني','Cybersecurity Fundamentals'],
 intro:['كل ما نفعله اليوم تقريباً يمر عبر أجهزة وشبكات: الدراسة، والمصارف، والصحة، والتواصل. الأمن السيبراني هو ما يجعل هذا العالم الرقمي جديراً بالثقة.','Almost everything we do today passes through devices and networks: study, banking, health and communication. Cybersecurity is what makes that digital world trustworthy.'],
 def:['الأمن السيبراني هو مجموعة الأشخاص والعمليات والتقنيات التي تحمي الأنظمة والشبكات والبيانات من الوصول غير المصرّح به أو التعطيل أو التلف.','Cybersecurity is the combination of people, processes and technology that protects systems, networks and data from unauthorized access, disruption or damage.'],
 explain:[
  ['يتكوّن الأمن من ثلاث ركائز: الأشخاص (الوعي والسلوك)، والعمليات (السياسات والإجراءات)، والتقنية (الأدوات والأنظمة). ضعف أي ركيزة يُضعف الجميع.','Security rests on three pillars: people (awareness and behaviour), processes (policies and procedures) and technology (tools and systems). A weak pillar weakens all of them.'],
  ['يقسّم إطار NIST للأمن السيبراني 2.0 العمل إلى ست وظائف: الحوكمة، التحديد، الحماية، الكشف، الاستجابة، والتعافي.','The NIST Cybersecurity Framework 2.0 organizes the work into six functions: Govern, Identify, Protect, Detect, Respond and Recover.'],
  ['الخطر = احتمال وقوع التهديد × أثره. الهدف ليس صفر خطر، بل خفضه إلى مستوى مقبول.','Risk combines the likelihood of a threat with its impact. The goal is not zero risk but reducing it to an acceptable level.'],
  ['يعتمد الدفاع الجيد على طبقات متعددة (الدفاع في العمق)، فإذا فشلت طبقة تبقى الأخرى.','Good defence relies on multiple layers (defence in depth): if one layer fails, others still stand.']
 ],
 why:[['يحمي الخصوصية والأموال والسمعة.','It protects privacy, money and reputation.'],['يضمن استمرار الخدمات الحيوية كالمستشفيات والكهرباء.','It keeps critical services such as hospitals and power running.'],['يبني الثقة اللازمة للاقتصاد الرقمي.','It builds the trust the digital economy depends on.']],
 examples:[['تفعيل قفل الشاشة على الهاتف يحمي بياناتك إذا فُقد.','Enabling a screen lock protects your data if the phone is lost.'],['تحديث نظام التشغيل يسدّ ثغرات معروفة.','Updating the operating system closes known weaknesses.'],['مدرسة تضع سياسة لكلمات المرور وتدرّب طلابها عليها.','A school sets a password policy and trains students on it.']],
 diagram:{t:'cycle', n:[['الحوكمة','Govern'],['التحديد','Identify'],['الحماية','Protect'],['الكشف','Detect'],['الاستجابة','Respond'],['التعافي','Recover']], c:['وظائف إطار NIST CSF 2.0','NIST CSF 2.0 functions']},
 terms:[['تهديد','Threat'],['ثغرة','Vulnerability'],['خطر','Risk'],['أصل','Asset'],['الدفاع في العمق','Defence in depth']],
 summary:['الأمن السيبراني مسؤولية مشتركة تجمع الوعي والإجراءات والتقنية لإدارة المخاطر الرقمية.','Cybersecurity is a shared responsibility combining awareness, procedures and technology to manage digital risk.'],
 quiz:[
  {q:['ما الركائز الثلاث للأمن السيبراني؟','What are the three pillars of cybersecurity?'],o:[['الأشخاص والعمليات والتقنية','People, processes and technology'],['الأجهزة والبرامج والإنترنت','Hardware, software and the internet'],['الشرطة والمحاكم والقوانين','Police, courts and laws']],a:0,e:['يحتاج الأمن إلى سلوك واعٍ وإجراءات واضحة وأدوات مناسبة معاً.','Security needs aware behaviour, clear procedures and suitable tools together.']},
  {q:['أي وظيفة أُضيفت في الإصدار 2.0 من إطار NIST؟','Which function was added in NIST CSF 2.0?'],o:[['الكشف','Detect'],['الحوكمة','Govern'],['التعافي','Recover']],a:1,e:['أضاف الإصدار 2.0 (فبراير 2024) وظيفة الحوكمة إلى الوظائف الخمس السابقة.','Version 2.0 (Feb 2024) added Govern to the original five functions.']}
 ],
 refs:['nistcsf','nistcsf2news','nistgloss']
},
{
 id:'cia', icon:'target', level:1,
 title:['مثلث CIA','The CIA Triad'],
 intro:['كيف نعرف أن المعلومات آمنة؟ يجيب مثلث CIA بثلاثة أسئلة بسيطة: هل هي سرية؟ هل هي صحيحة؟ هل هي متاحة عند الحاجة؟','How do we know information is secure? The CIA triad answers with three simple questions: Is it confidential? Is it correct? Is it available when needed?'],
 def:['مثلث CIA نموذج أساسي يحدد أهداف أمن المعلومات: السرية (Confidentiality)، والسلامة (Integrity)، والتوافر (Availability).','The CIA triad is a foundational model defining the goals of information security: Confidentiality, Integrity and Availability.'],
 explain:[
  ['السرية: لا يطّلع على المعلومة إلا المصرّح لهم، مثل التشفير وصلاحيات الوصول.','Confidentiality: only authorized people can see information — for example through encryption and access permissions.'],
  ['السلامة: المعلومة صحيحة ولم تُعدَّل دون إذن، مثل التواقيع الرقمية وقيم التجزئة (Hash).','Integrity: information is accurate and has not been altered without permission — for example with digital signatures and hashes.'],
  ['التوافر: الأنظمة والبيانات تعمل وتتاح عند الحاجة، مثل النسخ الاحتياطي والأنظمة البديلة.','Availability: systems and data work and are reachable when needed — for example through backups and redundant systems.'],
  ['كثيراً ما يتطلب القرار الأمني موازنة بين الأضلاع الثلاثة؛ فالتشديد الزائد على السرية قد يقلل التوافر.','Security decisions often balance the three sides: excessive focus on confidentiality can reduce availability.']
 ],
 why:[['يمنح لغة مشتركة لتقييم أي حادثة.','It gives a shared language to assess any incident.'],['يساعد على اختيار الضوابط المناسبة لكل هدف.','It helps choose the right control for each goal.'],['يذكّر بأن الأمن ليس الإخفاء فقط.','It reminds us security is not only about secrecy.']],
 examples:[['تسريب درجات الطلاب = خرق للسرية.','Leaking student grades = a confidentiality breach.'],['تغيير رقم حساب في فاتورة = خرق للسلامة.','Changing an account number on an invoice = an integrity breach.'],['توقف موقع التسجيل يوم الامتحان = خرق للتوافر.','The registration site going down on exam day = an availability breach.']],
 diagram:{t:'triad', n:[['السرية','Confidentiality'],['السلامة','Integrity'],['التوافر','Availability']], c:['أهداف أمن المعلومات','Goals of information security']},
 terms:[['السرية','Confidentiality'],['السلامة','Integrity'],['التوافر','Availability'],['التجزئة','Hash'],['التكرار الاحتياطي','Redundancy']],
 summary:['أي إجراء أمني يخدم واحداً أو أكثر من الأهداف الثلاثة: السرية والسلامة والتوافر.','Every security measure serves one or more of the three goals: confidentiality, integrity and availability.'],
 quiz:[
  {q:['تم تعديل درجة طالب في النظام دون إذن. أي هدف تضرّر؟','A student grade was changed without permission. Which goal was harmed?'],o:[['السرية','Confidentiality'],['السلامة','Integrity'],['التوافر','Availability']],a:1,e:['التعديل غير المصرّح به يمس صحة البيانات أي السلامة.','Unauthorized change affects correctness — integrity.']},
  {q:['أي أداة تدعم التوافر بشكل مباشر؟','Which tool directly supports availability?'],o:[['النسخ الاحتياطي','Backups'],['كلمة مرور طويلة','A long password'],['إخفاء اسم الملف','Hiding a file name']],a:0,e:['النسخ الاحتياطي يعيد البيانات والخدمة بعد العطل.','Backups restore data and service after a failure.']}
 ],
 refs:['nistgloss','nistcsf']
},
{
 id:'threats', icon:'threat', level:1,
 title:['التهديدات السيبرانية','Cyber Threats'],
 intro:['التهديد هو أي شيء قد يستغل ضعفاً ليُلحق ضرراً. فهم أنواع التهديدات هو الخطوة الأولى لاختيار الدفاع المناسب.','A threat is anything that could exploit a weakness to cause harm. Understanding threat types is the first step to choosing the right defence.'],
 def:['التهديد السيبراني: ظرف أو حدث أو جهة قادرة على الإضرار بالأنظمة أو البيانات عبر الوصول غير المصرّح به أو التعطيل أو التعديل.','A cyber threat is a circumstance, event or actor able to harm systems or data through unauthorized access, disruption or modification.'],
 explain:[
  ['مصادر التهديد متنوعة: مجرمون يبحثون عن المال، أو مطّلعون من الداخل، أو أخطاء بشرية غير مقصودة، أو كوارث طبيعية.','Threat sources vary: criminals seeking money, insiders, unintentional human error, or natural disasters.'],
  ['من أشهر الأنواع: التصيّد، والبرمجيات الخبيثة، وبرامج الفدية، والهندسة الاجتماعية، وتسريب البيانات، وتعطيل الخدمة.','Common types include phishing, malware, ransomware, social engineering, data breaches and denial of service.'],
  ['تصف قواعد معرفة مثل MITRE ATT&CK سلوك المهاجمين ليتمكن المدافعون من الاستعداد لهم.','Knowledge bases such as MITRE ATT&CK describe attacker behaviour so defenders can prepare.'],
  ['التهديد لا يصبح ضرراً إلا إذا وجد ثغرة؛ لذا نقلل الضرر بسد الثغرات وتقليل الأثر.','A threat only becomes harm when it meets a weakness, so we reduce harm by closing gaps and limiting impact.']
 ],
 why:[['معرفة العدو تحدد أولويات الدفاع.','Knowing the threat sets defence priorities.'],['تتغير التهديدات بسرعة وتحتاج متابعة مستمرة.','Threats change fast and need continuous tracking.'],['يساعد الوعي على كشف التهديد مبكراً.','Awareness helps detect threats early.']],
 examples:[['رسالة تدّعي أنها من المصرف وتطلب رمز التحقق.','A message claiming to be from a bank asking for a verification code.'],['قرص USB مجهول يُترك في ممر المدرسة.','An unknown USB stick left in a school corridor.'],['موظف يرسل ملفاً حساساً بالخطأ إلى عنوان خاطئ.','An employee mistakenly emails a sensitive file to the wrong address.']],
 diagram:{t:'flow', n:[['تهديد','Threat'],['ثغرة','Vulnerability'],['استغلال','Exploitation'],['أثر','Impact']], c:['كيف يتحول التهديد إلى ضرر','How a threat becomes harm']},
 terms:[['جهة التهديد','Threat actor'],['متجه الهجوم','Attack vector'],['سطح الهجوم','Attack surface'],['استغلال','Exploit'],['مؤشر اختراق','Indicator of compromise']],
 summary:['التهديدات متنوعة ومتغيرة، ونواجهها بتقليل الثغرات ورفع الوعي والمراقبة المستمرة.','Threats are diverse and changing; we counter them by reducing weaknesses, raising awareness and monitoring continuously.'],
 quiz:[
  {q:['متى يتحول التهديد إلى ضرر فعلي؟','When does a threat turn into actual harm?'],o:[['عندما يجد ثغرة يستغلها','When it finds a weakness to exploit'],['عند انقطاع الإنترنت دائماً','Always when the internet goes down'],['عندما يكون الجهاز جديداً','When the device is new']],a:0,e:['الضرر يحدث عند التقاء التهديد بثغرة قابلة للاستغلال.','Harm occurs where a threat meets an exploitable weakness.']},
  {q:['أي مما يلي يُعد تهديداً غير مقصود؟','Which is an unintentional threat?'],o:[['خطأ موظف في إرسال ملف','An employee sending a file by mistake'],['برنامج فدية','Ransomware'],['رسالة تصيّد','A phishing message']],a:0,e:['الأخطاء البشرية من أكثر مصادر الحوادث شيوعاً.','Human error is one of the most common sources of incidents.']}
 ],
 refs:['enisa','attack','nistgloss']
},
{
 id:'phishing', icon:'phishing', level:1,
 title:['التصيّد الاحتيالي','Phishing'],
 intro:['أسهل طريق لاختراق أي نظام قد يكون إقناع إنسان بالنقر. التصيّد يستهدف الثقة لا التقنية.','The easiest way into a system may be convincing a person to click. Phishing targets trust, not technology.'],
 def:['التصيّد محاولة خداع عبر رسالة إلكترونية أو نصية أو مكالمة تنتحل جهة موثوقة لسرقة معلومات أو دفع الضحية إلى فعل ضار.','Phishing is a deceptive email, text or call that impersonates a trusted party to steal information or push the victim into a harmful action.'],
 explain:[
  ['أنواعه: تصيّد عام واسع، وتصيّد موجّه (Spear phishing) لشخص بعينه، وتصيّد نصي (Smishing)، وصوتي (Vishing).','Types include broad phishing, targeted spear phishing, SMS phishing (smishing) and voice phishing (vishing).'],
  ['يعتمد على الاستعجال والخوف والفضول والمكافأة لدفع الضحية للتصرف دون تفكير.','It relies on urgency, fear, curiosity and reward to make the victim act without thinking.'],
  ['علامات الإنذار: مرسل غير مطابق، رابط يختلف عن النص الظاهر، طلب بيانات سرية، مرفق غير متوقع، أخطاء لغوية.','Warning signs: mismatched sender, a link that differs from its visible text, requests for secrets, unexpected attachments, odd language.'],
  ['القاعدة الذهبية: تحقق عبر قناة مستقلة (اتصل بالجهة من رقمها الرسمي) ولا تستخدم الرابط الموجود في الرسالة.','Golden rule: verify through an independent channel (call the official number) and never use the link in the message.']
 ],
 why:[['معظم الهجمات تبدأ برسالة.','Many attacks begin with a message.'],['قد يكشف كلمات المرور ورموز التحقق.','It can expose passwords and verification codes.'],['الإبلاغ السريع يحمي الآخرين.','Fast reporting protects others.']],
 examples:[['بريد "حسابك سيُغلق خلال ساعة، اضغط هنا" من نطاق غريب.','An email saying "your account closes in one hour, click here" from an odd domain.'],['رسالة نصية عن "شحنة متوقفة" تطلب دفع رسوم صغيرة.','A text about a "held parcel" asking for a small fee.'],['مكالمة تدّعي أنها من الدعم الفني وتطلب رمز التحقق.','A call claiming to be tech support asking for a verification code.']],
 diagram:{t:'flow', n:[['رسالة مخادعة','Deceptive message'],['استعجال/إغراء','Urgency or lure'],['نقرة أو رد','Click or reply'],['سرقة بيانات','Data theft']], c:['سلسلة التصيّد — اكسرها عند النقرة','The phishing chain — break it at the click']},
 terms:[['تصيّد موجّه','Spear phishing'],['تصيّد نصي','Smishing'],['تصيّد صوتي','Vishing'],['انتحال','Spoofing'],['نطاق مزيّف','Look-alike domain']],
 summary:['توقّف، افحص، تحقّق عبر قناة رسمية، ثم أبلغ. هذه الخطوات تُفشل معظم محاولات التصيّد.','Stop, inspect, verify through an official channel, then report — this defeats most phishing attempts.'],
 quiz:[
  {q:['وصلتك رسالة من "المصرف" تطلب رمز التحقق فوراً. ما التصرف الصحيح؟','A "bank" message asks for your code immediately. What should you do?'],o:[['أرسل الرمز بسرعة','Send the code quickly'],['تجاهل الرابط واتصل بالمصرف من رقمه الرسمي','Ignore the link and call the bank’s official number'],['أعد توجيهها لأصدقائك','Forward it to friends']],a:1,e:['الجهات الموثوقة لا تطلب رموز التحقق، والتحقق المستقل هو الأمان.','Legitimate organizations do not ask for codes; independent verification is the safe path.']},
  {q:['ما اسم التصيّد الذي يستهدف شخصاً محدداً بمعلومات عنه؟','What is phishing tailored to a specific person called?'],o:[['التصيّد الموجّه','Spear phishing'],['الفدية','Ransomware'],['الحرمان من الخدمة','Denial of service']],a:0,e:['يستخدم التصيّد الموجّه معلومات شخصية ليبدو مقنعاً.','Spear phishing uses personal details to look convincing.']}
 ],
 refs:['cisaphish','ncscphish','ncsctips']
},
{
 id:'malware', icon:'malware', level:2,
 title:['البرمجيات الخبيثة','Malware'],
 intro:['ليست كل البرامج صديقة. بعضها صُمم ليتجسس أو يسرق أو يعطّل، ويتخفى في هيئة برنامج عادي.','Not all software is friendly. Some is built to spy, steal or disrupt, disguised as something ordinary.'],
 def:['البرمجيات الخبيثة (Malware) أي برنامج أو شيفرة مصممة لإلحاق الضرر بجهاز أو شبكة أو مستخدم دون موافقته.','Malware is any software or code designed to harm a device, network or user without consent.'],
 explain:[
  ['الفيروس يلتصق بملفات أخرى، والدودة تنتشر ذاتياً عبر الشبكة، وحصان طروادة يتنكر كبرنامج مفيد.','A virus attaches to other files, a worm spreads by itself across networks, and a Trojan disguises itself as useful software.'],
  ['برامج التجسس تجمع البيانات خفيةً، وبرامج الإعلانات المزعجة تعرض إعلانات قسرية، وبرامج الفدية تمنع الوصول إلى البيانات.','Spyware secretly collects data, adware forces unwanted ads, and ransomware blocks access to data.'],
  ['طرق الوصول الشائعة: مرفقات البريد، والتنزيلات من مصادر غير رسمية، والوسائط القابلة للإزالة، والبرامج غير المحدّثة.','Common entry points: email attachments, unofficial downloads, removable media and unpatched software.'],
  ['الحماية: تحديثات منتظمة، وحماية الأجهزة الطرفية (EDR)، وتنزيل من المتاجر الرسمية، وصلاحيات مستخدم محدودة.','Protection: regular updates, endpoint protection (EDR), official app stores and limited user privileges.']
 ],
 why:[['قد تسرق كلمات المرور والملفات.','It can steal passwords and files.'],['قد تجعل الجهاز جزءاً من شبكة هجوم (Botnet).','It can enlist the device into a botnet.'],['تكلّف وقتاً ومالاً في التنظيف والتعافي.','Cleanup and recovery cost time and money.']],
 examples:[['لعبة مجانية من موقع مجهول تثبّت برنامج تجسس.','A free game from an unknown site installs spyware.'],['ملف "فاتورة.pdf.exe" مرفق برسالة.','An attachment named "invoice.pdf.exe".'],['جهاز بطيء فجأة مع نوافذ إعلانية غريبة.','A suddenly slow device with strange pop-ups.']],
 diagram:{t:'hub', n:[['برمجيات خبيثة','Malware'],['فيروس','Virus'],['دودة','Worm'],['حصان طروادة','Trojan'],['تجسس','Spyware'],['فدية','Ransomware'],['شبكة روبوتات','Botnet']], c:['عائلات البرمجيات الخبيثة','Malware families']},
 terms:[['فيروس','Virus'],['دودة','Worm'],['حصان طروادة','Trojan'],['برنامج تجسس','Spyware'],['حماية الأجهزة الطرفية','Endpoint protection']],
 summary:['قلّل فرص الإصابة بالتحديث والتنزيل من مصادر رسمية والحماية الطرفية والحذر من المرفقات.','Reduce infection chances with updates, official sources, endpoint protection and caution with attachments.'],
 quiz:[
  {q:['أي نوع ينتشر ذاتياً عبر الشبكة دون تدخل المستخدم؟','Which type spreads across networks without user action?'],o:[['الدودة','Worm'],['حصان طروادة','Trojan'],['برنامج الإعلانات','Adware']],a:0,e:['الدودة تتكاثر وتنتشر ذاتياً مستغلة الثغرات.','Worms self-replicate and spread by exploiting weaknesses.']},
  {q:['ما أفضل مصدر لتنزيل التطبيقات؟','What is the best source for apps?'],o:[['المتجر الرسمي أو موقع المطوّر','The official store or developer site'],['أي رابط في المنتديات','Any forum link'],['ملف من شخص لا تعرفه','A file from a stranger']],a:0,e:['المصادر الرسمية تقلل خطر البرامج المعدّلة الخبيثة.','Official sources reduce the risk of tampered software.']}
 ],
 refs:['ncscdevice','cisaupdate','enisa']
},
{
 id:'ransomware', icon:'ransomware', level:2,
 title:['برامج الفدية','Ransomware'],
 intro:['تخيّل أن تستيقظ لتجد كل ملفاتك مقفلة ورسالة تطلب مالاً لإعادتها. هذا ما تفعله برامج الفدية.','Imagine waking up to find every file locked and a note demanding money to unlock them. That is ransomware.'],
 def:['برنامج الفدية نوع من البرمجيات الخبيثة يشفّر البيانات أو يقفل الأنظمة ويطلب فدية، وقد يهدد أيضاً بنشر البيانات المسروقة.','Ransomware is malware that encrypts data or locks systems and demands payment, sometimes also threatening to publish stolen data.'],
 explain:[
  ['يدخل غالباً عبر التصيّد أو كلمات مرور ضعيفة لخدمات الوصول عن بُعد أو ثغرات غير مُرقّعة.','It usually enters through phishing, weak passwords on remote-access services or unpatched weaknesses.'],
  ['يُعرف "الابتزاز المزدوج" بسرقة البيانات قبل تشفيرها ثم التهديد بنشرها.','"Double extortion" means stealing data before encrypting it, then threatening to leak it.'],
  ['دفع الفدية لا يضمن استعادة البيانات ويموّل الجريمة؛ لذلك توصي الجهات الرسمية بعدم الدفع والإبلاغ.','Paying does not guarantee recovery and funds crime; official agencies advise against paying and recommend reporting.'],
  ['أقوى دفاع: نسخ احتياطية غير متصلة ومُختبرة، والتحقق متعدد العوامل، والترقيع، وخطة استجابة جاهزة.','Strongest defences: offline, tested backups, multi-factor authentication, patching and a ready response plan.']
 ],
 why:[['قد يوقف مستشفى أو مدرسة بالكامل.','It can halt an entire hospital or school.'],['الخسائر تشمل التعطل والسمعة وتكاليف التعافي.','Losses include downtime, reputation and recovery costs.'],['الاستعداد المسبق يحدد سرعة التعافي.','Preparation decides how fast you recover.']],
 examples:[['ملفات تتحول امتداداتها إلى صيغة غريبة دفعة واحدة.','Files suddenly all change to a strange extension.'],['شاشة تطلب الدفع بعملة رقمية خلال 48 ساعة.','A screen demanding cryptocurrency payment within 48 hours.'],['مؤسسة تستعيد عملها من نسخة احتياطية خلال ساعات.','An organization restores operations from backup within hours.']],
 diagram:{t:'flow', n:[['دخول أولي','Initial access'],['انتشار','Spread'],['سرقة بيانات','Data theft'],['تشفير','Encryption'],['ابتزاز','Extortion']], c:['مراحل هجوم الفدية — والدفاع عند كل مرحلة','Stages of a ransomware attack — defend at each one']},
 terms:[['فدية','Ransom'],['ابتزاز مزدوج','Double extortion'],['نسخة احتياطية غير متصلة','Offline backup'],['ترقيع','Patching'],['خطة استجابة','Response plan']],
 summary:['الاستعداد يهزم الفدية: نسخ احتياطية مختبرة، تحقق متعدد العوامل، تحديثات، وخطة استجابة.','Preparation beats ransomware: tested backups, MFA, updates and a response plan.'],
 quiz:[
  {q:['ما أهم دفاع يضمن التعافي من برامج الفدية؟','Which defence most ensures recovery from ransomware?'],o:[['نسخ احتياطية غير متصلة ومُختبرة','Offline, tested backups'],['دفع الفدية بسرعة','Paying quickly'],['إعادة تسمية الملفات','Renaming files']],a:0,e:['النسخ المعزولة والمختبرة تسمح بالاستعادة دون التفاوض مع المجرمين.','Isolated, tested backups allow recovery without negotiating with criminals.']},
  {q:['ماذا يعني "الابتزاز المزدوج"؟','What does "double extortion" mean?'],o:[['سرقة البيانات ثم تشفيرها والتهديد بنشرها','Stealing data, encrypting it and threatening to leak it'],['طلب فديتين من شخصين','Asking two people for ransom'],['تشفير الملف مرتين','Encrypting a file twice']],a:0,e:['يضغط المهاجمون مرتين: بالتشفير وبالتهديد بالتسريب.','Attackers apply pressure twice: encryption and the threat of leaking.']}
 ],
 refs:['cisaransom','ncscbackup','nist61']
},
{
 id:'social', icon:'social-engineering', level:2,
 title:['الهندسة الاجتماعية','Social Engineering'],
 intro:['أقوى جدار حماية يمكن تجاوزه بجملة لطيفة ومقنعة. الهندسة الاجتماعية تخترق البشر قبل الأجهزة.','The strongest firewall can be bypassed with a friendly, convincing sentence. Social engineering hacks people before machines.'],
 def:['الهندسة الاجتماعية: التلاعب النفسي بالأشخاص لدفعهم إلى كشف معلومات أو منح وصول أو تنفيذ فعل يخدم المهاجم.','Social engineering is the psychological manipulation of people into revealing information, granting access or taking actions that benefit an attacker.'],
 explain:[
  ['يستغل المحتالون مبادئ مثل السلطة ("أنا من الإدارة")، والاستعجال، والودّ، والمعاملة بالمثل، والدليل الاجتماعي.','Manipulators exploit principles such as authority ("I am from management"), urgency, liking, reciprocity and social proof.'],
  ['أساليبه: الذرائع المختلقة (Pretexting)، والطُعم (Baiting)، والتتبّع للدخول الفعلي (Tailgating)، وانتحال الدعم الفني.','Techniques include pretexting, baiting, tailgating into buildings and fake tech support.'],
  ['يسبق الهجوم غالباً جمع معلومات من وسائل التواصل لجعل القصة مقنعة.','Attacks often begin with gathering details from social media to make the story convincing.'],
  ['الدفاع: ثقافة "تحقّق قبل أن تثق"، وإجراءات واضحة للطلبات الحساسة، وتشجيع الإبلاغ دون لوم.','Defence: a "verify before you trust" culture, clear procedures for sensitive requests and blame-free reporting.']
 ],
 why:[['يتجاوز الأدوات التقنية تماماً.','It bypasses technical tools entirely.'],['يمكن أن يحدث وجهاً لوجه أو عبر الهاتف.','It can happen face to face or by phone.'],['الوعي هو الدفاع الأساسي.','Awareness is the primary defence.']],
 examples:[['شخص يحمل صناديق يطلب أن تفتح له باب المختبر.','Someone carrying boxes asks you to hold the lab door.'],['متصل يدّعي أنه المدير ويطلب تحويلاً عاجلاً.','A caller claims to be the director and requests an urgent transfer.'],['ذاكرة USB مكتوب عليها "رواتب 2026" متروكة عمداً.','A USB stick labelled "Salaries 2026" left on purpose.']],
 diagram:{t:'cycle', n:[['جمع المعلومات','Research'],['بناء الثقة','Build trust'],['الاستغلال','Exploit'],['الانسحاب','Exit']], c:['دورة الهندسة الاجتماعية','The social engineering cycle']},
 terms:[['ذريعة مختلقة','Pretexting'],['طُعم','Baiting'],['التتبّع','Tailgating'],['انتحال','Impersonation'],['تحقق خارج القناة','Out-of-band verification']],
 summary:['تمهّل أمام الطلبات غير المعتادة، وتحقّق من الهوية عبر قناة مستقلة، وأبلغ دون تردد.','Slow down on unusual requests, verify identity through an independent channel and report without hesitation.'],
 quiz:[
  {q:['ما المبدأ الذي يستغله من يقول "أنا المدير، نفّذ الآن"؟','Which principle does "I am the director, do it now" exploit?'],o:[['السلطة والاستعجال','Authority and urgency'],['التشفير','Encryption'],['التوافر','Availability']],a:0,e:['ادعاء السلطة مع الضغط الزمني يقلل التفكير النقدي.','Claimed authority plus time pressure reduces critical thinking.']},
  {q:['ما التتبّع (Tailgating)؟','What is tailgating?'],o:[['الدخول خلف شخص مصرّح له إلى مكان محمي','Following an authorized person into a secure area'],['تتبّع موقع الهاتف','Tracking a phone’s location'],['نوع من الفيروسات','A type of virus']],a:0,e:['هو اختراق فيزيائي يعتمد على لطف الآخرين.','It is a physical intrusion relying on others’ politeness.']}
 ],
 refs:['ncscphish','cisainsider','ncsctips']
},
{
 id:'passwords', icon:'password', level:1,
 title:['أمان كلمات المرور','Password Security'],
 intro:['كلمة المرور مفتاح بيتك الرقمي. والمفتاح الواحد لكل الأبواب يعني أن سرقته تفتح كل شيء.','A password is the key to your digital home — and one key for every door means one theft opens everything.'],
 def:['أمان كلمات المرور هو اختيار عبارات طويلة وفريدة لكل حساب، وتخزينها بأمان، ودعمها بعوامل تحقق إضافية.','Password security means choosing long, unique passphrases for every account, storing them safely and backing them with additional factors.'],
 explain:[
  ['الطول أهم من التعقيد: عبارة من عدة كلمات عشوائية أسهل للتذكر وأصعب للتخمين.','Length beats complexity: a phrase of several random words is easier to remember and harder to guess.'],
  ['عدم تكرار كلمة المرور أساسي؛ فتسريب موقع واحد يُستخدم لتجربة الكلمة نفسها في مواقع أخرى (Credential stuffing).','Never reuse passwords: one leaked site is used to try the same password elsewhere (credential stuffing).'],
  ['مدير كلمات المرور يولّد ويحفظ كلمات قوية وفريدة، فتحتاج لتذكر كلمة رئيسية واحدة فقط.','A password manager generates and stores strong unique passwords, so you remember just one master phrase.'],
  ['توصي إرشادات NIST الحديثة بفحص كلمات المرور ضد القوائم المسرّبة بدلاً من فرض تغييرها دورياً دون سبب.','Modern NIST guidance recommends screening passwords against breached lists rather than forcing routine changes without cause.']
 ],
 why:[['كلمات المرور الضعيفة من أسهل طرق الاختراق.','Weak passwords are among the easiest ways in.'],['إعادة الاستخدام تضاعف الضرر.','Reuse multiplies damage.'],['التحقق متعدد العوامل يكمل الحماية.','MFA completes the protection.']],
 examples:[['"قمر-شاي-جبل-دراجة-42" أقوى من "P@ss1".','"moon-tea-mountain-bike-42" is stronger than "P@ss1".'],['استخدام مدير كلمات مرور لكل الحسابات.','Using a password manager for every account.'],['تغيير كلمة المرور فوراً عند تسريب الموقع.','Changing a password immediately after a site breach.']],
 diagram:{t:'layers', n:[['عبارة طويلة','Long passphrase'],['فريدة لكل حساب','Unique per account'],['محفوظة في مدير كلمات','Stored in a manager'],['مدعومة بالتحقق متعدد العوامل','Backed by MFA']], c:['طبقات حماية الحساب','Layers of account protection']},
 terms:[['عبارة مرور','Passphrase'],['مدير كلمات المرور','Password manager'],['حشو بيانات الاعتماد','Credential stuffing'],['هجوم القوة الغاشمة','Brute force'],['كلمة رئيسية','Master password']],
 summary:['اجعلها طويلة وفريدة، واحفظها في مدير كلمات مرور، وأضف التحقق متعدد العوامل.','Make it long and unique, keep it in a password manager and add multi-factor authentication.'],
 quiz:[
  {q:['أي كلمة مرور أقوى غالباً؟','Which password is usually stronger?'],o:[['عبارة من أربع كلمات عشوائية','A phrase of four random words'],['اسمك وسنة ميلادك','Your name and birth year'],['Password123!','Password123!']],a:0,e:['الطول والعشوائية يجعلان التخمين صعباً جداً.','Length and randomness make guessing very hard.']},
  {q:['لماذا تُعد إعادة استخدام كلمة المرور خطيرة؟','Why is password reuse dangerous?'],o:[['لأن تسريب موقع واحد يفتح حسابات أخرى','One breached site unlocks other accounts'],['لأنها تبطئ الإنترنت','It slows the internet'],['لا خطر فيها','There is no risk']],a:0,e:['يجرب المهاجمون الكلمات المسرّبة على مواقع كثيرة آلياً.','Attackers automatically try leaked passwords on many sites.']}
 ],
 refs:['nist63b','ncscpass','ncsctips']
},
{
 id:'mfa', icon:'mfa', level:1,
 title:['التحقق متعدد العوامل','Multi-Factor Authentication'],
 intro:['حتى لو سُرقت كلمة مرورك، يمكن أن يبقى حسابك آمناً. هذا ما يقدمه التحقق متعدد العوامل.','Even if your password is stolen, your account can stay safe. That is what multi-factor authentication offers.'],
 def:['التحقق متعدد العوامل (MFA) يطلب دليلين أو أكثر من فئات مختلفة: شيء تعرفه، وشيء تملكه، وشيء أنت عليه.','Multi-factor authentication (MFA) requires two or more proofs from different categories: something you know, something you have and something you are.'],
 explain:[
  ['شيء تعرفه: كلمة مرور أو رمز PIN. شيء تملكه: هاتف أو مفتاح أمان. شيء أنت عليه: بصمة أو وجه.','Know: a password or PIN. Have: a phone or security key. Are: a fingerprint or face.'],
  ['ليست كل العوامل متساوية: مفاتيح الأمان ومفاتيح المرور (Passkeys) المقاومة للتصيّد أقوى من الرسائل النصية.','Not all factors are equal: phishing-resistant security keys and passkeys are stronger than SMS codes.'],
  ['انتبه لـ"إرهاق الإشعارات": إذا وصلتك طلبات موافقة لم تطلبها فارفضها وغيّر كلمة المرور.','Beware "push fatigue": if you receive approval prompts you did not start, deny them and change your password.'],
  ['احتفظ برموز الاسترداد في مكان آمن تحسباً لفقدان الجهاز.','Keep recovery codes somewhere safe in case you lose the device.']
 ],
 why:[['يمنع معظم عمليات الاستيلاء على الحسابات.','It blocks most account takeovers.'],['يحمي حتى عند تسريب كلمة المرور.','It protects even after a password leak.'],['توصي به الجهات الرسمية لكل الحسابات المهمة.','Official agencies recommend it for every important account.']],
 examples:[['تسجيل الدخول بكلمة مرور ثم تأكيد من تطبيق المصادقة.','Signing in with a password then confirming in an authenticator app.'],['استخدام مفتاح أمان USB للبريد الجامعي.','Using a USB security key for university email.'],['رفض إشعار دخول لم تبدأه أنت.','Denying a sign-in prompt you did not start.']],
 diagram:{t:'triad', n:[['شيء تعرفه','Something you know'],['شيء تملكه','Something you have'],['شيء أنت عليه','Something you are']], c:['فئات عوامل التحقق','Authentication factor categories']},
 terms:[['عامل تحقق','Authentication factor'],['تطبيق مصادقة','Authenticator app'],['مفتاح مرور','Passkey'],['مقاوم للتصيّد','Phishing-resistant'],['رموز الاسترداد','Recovery codes']],
 summary:['فعّل التحقق متعدد العوامل في كل حساب مهم، وفضّل الأساليب المقاومة للتصيّد.','Turn on MFA for every important account and prefer phishing-resistant methods.'],
 quiz:[
  {q:['البصمة تنتمي إلى أي فئة؟','A fingerprint belongs to which category?'],o:[['شيء أنت عليه','Something you are'],['شيء تعرفه','Something you know'],['شيء تملكه','Something you have']],a:0,e:['الخصائص الحيوية هي "شيء أنت عليه".','Biometrics are "something you are".']},
  {q:['وصلك إشعار موافقة دخول لم تطلبه. ماذا تفعل؟','You get a sign-in approval you did not request. What do you do?'],o:[['أرفضه وأغيّر كلمة المرور','Deny it and change the password'],['أوافق لإيقاف الإزعاج','Approve to stop the noise'],['أتجاهله إلى الأبد','Ignore it forever']],a:0,e:['الطلب غير المتوقع يعني أن أحداً يعرف كلمة مرورك.','An unexpected prompt means someone knows your password.']}
 ],
 refs:['cisamfa','nist63b','ncsctips']
},
{
 id:'encryption', icon:'encryption', level:2,
 title:['التشفير','Encryption'],
 intro:['كل مرة ترى فيها قفلاً بجوار عنوان موقع، هناك رياضيات تحمي رسالتك من المتطفلين. هذا هو التشفير.','Every time you see a padlock next to a web address, mathematics is protecting your message from eavesdroppers. That is encryption.'],
 def:['التشفير تحويل البيانات المقروءة (النص الواضح) إلى صيغة غير مفهومة (النص المشفّر) باستخدام خوارزمية ومفتاح، بحيث لا يستعيدها إلا من يملك المفتاح الصحيح.','Encryption transforms readable data (plaintext) into unintelligible ciphertext using an algorithm and a key, so only holders of the right key can recover it.'],
 explain:[
  ['التشفير المتماثل يستخدم مفتاحاً واحداً للتشفير وفك التشفير، مثل معيار AES المعتمد منذ 2001، وهو سريع للبيانات الكبيرة.','Symmetric encryption uses one key to encrypt and decrypt — such as AES, standardized in 2001 — and is fast for large data.'],
  ['التشفير غير المتماثل يستخدم زوج مفاتيح: عام للتشفير وخاص لفك التشفير، ويُستخدم لتبادل المفاتيح والتواقيع الرقمية.','Asymmetric encryption uses a key pair — public to encrypt, private to decrypt — and enables key exchange and digital signatures.'],
  ['يحمي التشفير البيانات أثناء النقل (HTTPS/TLS) وأثناء التخزين (تشفير القرص).','Encryption protects data in transit (HTTPS/TLS) and at rest (disk encryption).'],
  ['التجزئة (Hash) ليست تشفيراً؛ هي بصمة باتجاه واحد تُستخدم للتحقق من السلامة وتخزين كلمات المرور.','Hashing is not encryption: it is a one-way fingerprint used for integrity checks and password storage.'],
  ['استعداداً للحواسيب الكمية، نشر NIST في أغسطس 2024 أول ثلاثة معايير للتشفير ما بعد الكمي.','Preparing for quantum computers, NIST published its first three post-quantum cryptography standards in August 2024.']
 ],
 why:[['يحمي السرية حتى لو سُرقت البيانات.','It protects confidentiality even if data is stolen.'],['يؤمّن الدفع والمراسلات عبر الإنترنت.','It secures online payments and messages.'],['يدعم التحقق من الهوية والسلامة.','It supports identity and integrity checks.']],
 examples:[['تصفح موقع يبدأ بـ https://','Browsing a site that begins with https://'],['تفعيل تشفير القرص في الحاسوب المحمول.','Turning on disk encryption on a laptop.'],['تطبيق مراسلة بتشفير من طرف إلى طرف.','A messaging app with end-to-end encryption.']],
 diagram:{t:'flow', n:[['نص واضح','Plaintext'],['خوارزمية + مفتاح','Algorithm + key'],['نص مشفّر','Ciphertext'],['المفتاح الصحيح','Correct key'],['نص واضح','Plaintext']], c:['رحلة الرسالة المشفّرة','The journey of an encrypted message']},
 terms:[['نص واضح','Plaintext'],['نص مشفّر','Ciphertext'],['مفتاح','Key'],['تشفير متماثل','Symmetric encryption'],['تشفير غير متماثل','Asymmetric encryption'],['تجزئة','Hash']],
 summary:['التشفير يحوّل البيانات إلى صيغة لا يقرؤها إلا صاحب المفتاح، ويحميها أثناء النقل والتخزين.','Encryption makes data readable only to key holders and protects it in transit and at rest.'],
 quiz:[
  {q:['أي نوع يستخدم مفتاحاً عاماً وآخر خاصاً؟','Which type uses a public and a private key?'],o:[['غير المتماثل','Asymmetric'],['المتماثل','Symmetric'],['التجزئة','Hashing']],a:0,e:['التشفير غير المتماثل يعتمد على زوج مفاتيح مترابط رياضياً.','Asymmetric encryption relies on a mathematically linked key pair.']},
  {q:['هل التجزئة (Hash) قابلة للعكس مثل التشفير؟','Is a hash reversible like encryption?'],o:[['لا، هي باتجاه واحد','No, it is one-way'],['نعم دائماً','Yes, always'],['فقط بالمفتاح العام','Only with the public key']],a:0,e:['التجزئة بصمة ثابتة لا تُعاد إلى النص الأصلي.','A hash is a fixed fingerprint that cannot be turned back into the input.']}
 ],
 refs:['fips197','nistpqcnews','nistpqc','nistgloss']
},
{
 id:'network', icon:'network', level:2,
 title:['أمن الشبكات','Network Security'],
 intro:['الشبكة هي الطرق السريعة للبيانات. أمن الشبكات يضع البوابات والإشارات والدوريات على هذه الطرق.','Networks are the highways of data. Network security places the gates, signals and patrols on those highways.'],
 def:['أمن الشبكات حماية البنية التحتية للشبكة والبيانات المتنقلة عبرها من الوصول غير المصرّح به والإساءة والتعطيل.','Network security protects network infrastructure and the data moving across it from unauthorized access, misuse and disruption.'],
 explain:[
  ['الجدار الناري يسمح بحركة المرور أو يمنعها وفق قواعد محددة.','A firewall allows or blocks traffic according to defined rules.'],
  ['تقسيم الشبكة (Segmentation) يعزل الأجزاء الحساسة حتى لا ينتشر أي اختراق بسهولة.','Network segmentation isolates sensitive parts so a breach cannot spread easily.'],
  ['أنظمة كشف ومنع التسلل (IDS/IPS) تراقب الأنماط المريبة، والشبكات الخاصة الافتراضية (VPN) تشفّر الاتصال عبر شبكات غير موثوقة.','Intrusion detection and prevention systems (IDS/IPS) watch for suspicious patterns, and VPNs encrypt connections over untrusted networks.'],
  ['أمن الشبكات اللاسلكية يتطلب تشفيراً حديثاً (WPA3 أو WPA2) وكلمة مرور قوية للموجّه وتحديث برمجيته الثابتة.','Wireless security requires modern encryption (WPA3 or WPA2), a strong router password and updated firmware.']
 ],
 why:[['معظم الهجمات تمر عبر الشبكة.','Most attacks travel across the network.'],['التقسيم يحدّ من انتشار الضرر.','Segmentation limits the spread of damage.'],['المراقبة تكشف السلوك غير المعتاد مبكراً.','Monitoring spots unusual behaviour early.']],
 examples:[['شبكة ضيوف منفصلة في المدرسة.','A separate guest Wi-Fi at school.'],['جدار ناري يمنع الاتصالات الواردة غير المطلوبة.','A firewall blocking unsolicited inbound connections.'],['تغيير كلمة مرور الموجّه الافتراضية.','Changing the router’s default password.']],
 diagram:{t:'layers', n:[['الإنترنت','Internet'],['جدار ناري','Firewall'],['منطقة الخدمات العامة','Public services zone (DMZ)'],['الشبكة الداخلية المقسّمة','Segmented internal network'],['البيانات الحساسة','Sensitive data']], c:['طبقات الدفاع في الشبكة','Network defence layers']},
 terms:[['جدار ناري','Firewall'],['تقسيم الشبكة','Segmentation'],['نظام كشف التسلل','IDS'],['شبكة خاصة افتراضية','VPN'],['المنطقة المنزوعة السلاح','DMZ']],
 summary:['ابنِ الشبكة بطبقات: جدار ناري، وتقسيم، ومراقبة، وتشفير، وإعدادات آمنة.','Build networks in layers: firewall, segmentation, monitoring, encryption and secure settings.'],
 quiz:[
  {q:['ما فائدة تقسيم الشبكة؟','What is the benefit of segmentation?'],o:[['يحد من انتشار الاختراق','It limits the spread of a breach'],['يسرّع التحميل دائماً','It always speeds downloads'],['يلغي الحاجة للتحديث','It removes the need to update']],a:0,e:['العزل يجعل الوصول إلى الأجزاء الحساسة أصعب.','Isolation makes sensitive parts harder to reach.']},
  {q:['ما الإجراء الأول بعد تركيب موجّه جديد؟','What is the first step after installing a new router?'],o:[['تغيير كلمة المرور الافتراضية','Change the default password'],['إيقاف التشفير','Turn off encryption'],['مشاركة الشبكة مع الجميع','Share the network with everyone']],a:0,e:['كلمات المرور الافتراضية معروفة ومنشورة.','Default passwords are well known and published.']}
 ],
 refs:['cis','ncscsmall','nist207']
},
{
 id:'dataprotection', icon:'data', level:2,
 title:['حماية البيانات','Data Protection'],
 intro:['البيانات هي ذاكرة المؤسسة وهوية الأفراد. حمايتها ليست خياراً تقنياً فقط بل التزام أخلاقي وقانوني.','Data is an organization’s memory and people’s identity. Protecting it is not only a technical choice but an ethical and legal duty.'],
 def:['حماية البيانات مجموعة الممارسات والضوابط التي تحفظ البيانات من الفقدان أو التلف أو الوصول غير المصرّح به طوال دورة حياتها.','Data protection is the set of practices and controls that keep data safe from loss, corruption or unauthorized access across its life cycle.'],
 explain:[
  ['تصنيف البيانات (عامة، داخلية، سرية) يحدد مستوى الحماية المطلوب.','Classifying data (public, internal, confidential) sets the required protection level.'],
  ['مبدأ تقليل البيانات: اجمع فقط ما تحتاجه واحتفظ به للمدة اللازمة فقط.','Data minimization: collect only what you need and keep it only as long as necessary.'],
  ['الضوابط تشمل التشفير، وإدارة الصلاحيات، والنسخ الاحتياطي، ومنع تسرب البيانات (DLP)، والحذف الآمن.','Controls include encryption, access management, backups, data loss prevention (DLP) and secure deletion.'],
  ['قوانين مثل اللائحة الأوروبية العامة لحماية البيانات (GDPR) تمنح الأفراد حقوقاً على بياناتهم.','Laws such as the EU General Data Protection Regulation (GDPR) give individuals rights over their data.']
 ],
 why:[['يحمي الأفراد من سرقة الهوية.','It protects individuals from identity theft.'],['يتجنب الغرامات وفقدان الثقة.','It avoids fines and loss of trust.'],['يضمن استمرارية العمل.','It ensures business continuity.']],
 examples:[['تشفير ملف درجات الطلاب قبل مشاركته.','Encrypting a grades file before sharing it.'],['حذف بيانات المتقدمين بعد انتهاء الحاجة إليها.','Deleting applicant data once it is no longer needed.'],['صلاحية عرض فقط للمعلمين على السجلات.','View-only access to records for teachers.']],
 diagram:{t:'cycle', n:[['الجمع','Collect'],['التخزين','Store'],['الاستخدام','Use'],['المشاركة','Share'],['الأرشفة','Archive'],['الإتلاف','Destroy']], c:['دورة حياة البيانات — احمها في كل مرحلة','Data life cycle — protect every stage']},
 terms:[['تصنيف البيانات','Data classification'],['تقليل البيانات','Data minimization'],['منع تسرب البيانات','DLP'],['بيانات شخصية','Personal data'],['حذف آمن','Secure deletion']],
 summary:['اعرف بياناتك، صنّفها، قلّلها، شفّرها، واحذفها بأمان عند انتهاء الحاجة.','Know your data, classify it, minimize it, encrypt it and delete it securely when done.'],
 quiz:[
  {q:['ماذا يعني مبدأ تقليل البيانات؟','What does data minimization mean?'],o:[['جمع ما نحتاجه فقط','Collect only what is needed'],['ضغط الملفات','Compressing files'],['حذف كل شيء يومياً','Deleting everything daily']],a:0,e:['أقل بيانات = أقل خطر عند أي تسريب.','Less data means less risk in any breach.']},
  {q:['ما أول خطوة لحماية البيانات؟','What is the first step in protecting data?'],o:[['معرفة البيانات وتصنيفها','Knowing and classifying the data'],['شراء أغلى جهاز','Buying the most expensive device'],['إيقاف الإنترنت','Turning off the internet']],a:0,e:['لا يمكنك حماية ما لا تعرف بوجوده.','You cannot protect what you do not know you have.']}
 ],
 refs:['eudp','ncscbackup','nistcsf']
}
];
