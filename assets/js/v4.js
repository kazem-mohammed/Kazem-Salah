/* v4 additions: availability strip, services, case studies, project search, tracking. */
(function(){
var WA = 'https://wa.me/201115116456';

var BUSINESSES = [
 {ar:'ست الشام',en:'Set El Sham'},{ar:'أبو راويه',en:'Abo Rawia'},{ar:'بيتل',en:'Beetle'},
 {ar:'٨٨ كابس',en:'88 Cups'},{ar:'جلال كوفي',en:'Galal Coffee'},
 {ar:'عرفة للأثاث',en:'Arafa Furniture'},{ar:'مصطفى للأثاث',en:'Mostafa Furniture'},
 {ar:'القروية للأثاث',en:'Karawia Furniture'},{ar:'عوضكو للأثاث',en:'Awadko Furniture'},
 {ar:'الحصيني للأثاث',en:'Elhosiny Furniture'},{ar:'إبداع للأثاث',en:'Ebdaa Furniture'},
 {ar:'معتز الوشاحي',en:'Moataz Elweshahy'},{ar:'أبو السيد للأثاث',en:'Abou El Sayed Furniture'},
 {ar:'العلمي للأثاث',en:'Elalamy Furniture'},{ar:'ماجيكو للأثاث',en:'Magico Furniture'},
 {ar:'زوز سعد للأثاث',en:'Zooz Saad Furniture'},{ar:'الزين للأثاث',en:'Al Zein Furniture'},
 {ar:'المصري للأثاث',en:'Elmasry Furniture'}
];

var SERVICES = [
 {id:'site', hot:false,
  t:{en:'Business site', ar:'موقع تعريفي'},
  s:{en:'A clean, fast site that explains what you do and turns visitors into messages.', ar:'موقع سريع ونضيف بيشرح شغلك ويحوّل الزائر لرسالة.'},
  price:{en:'6,000', ar:'٦٬٠٠٠'},
  f:[{en:'Custom design — not a bought template', ar:'تصميم خاص بيك — مش قالب جاهز'},
     {en:'Arabic + English with proper RTL', ar:'عربي وإنجليزي واتجاه RTL مظبوط'},
     {en:'Home, about, services or menu, and contact pages', ar:'الرئيسية + عن النشاط + الخدمات أو المنيو + تواصل'},
     {en:'WhatsApp button on every page', ar:'زرار واتساب في كل صفحة'},
     {en:'Share preview image and Google indexing basics', ar:'صورة وعنوان لما اللينك يتبعت، وأساسيات ظهوره في جوجل'},
     {en:'Delivered in 5–7 working days', ar:'التسليم في ٥–٧ أيام عمل'}]},
 {id:'dash', hot:true,
  t:{en:'Site + owner dashboard', ar:'موقع + داشبورد'},
  s:{en:'You change prices, photos and text yourself — no developer needed.', ar:'بتعدّل الأسعار والصور والنصوص بنفسك — من غير مطوّر.'},
  price:{en:'12,000', ar:'١٢٬٠٠٠'},
  f:[{en:'Everything in the business site', ar:'كل اللي في الموقع التعريفي'},
     {en:'Private dashboard with your own login', ar:'لوحة تحكم بحساب دخول خاص بيك'},
     {en:'Edit prices, items and photos from your phone', ar:'تعديل الأسعار والأصناف والصور من الموبايل'},
     {en:'Database, image upload and automatic compression', ar:'قاعدة بيانات ورفع صور بضغط تلقائي'},
     {en:'30-minute walkthrough on the dashboard', ar:'شرح نص ساعة على اللوحة'},
     {en:'Delivered in 7–10 working days', ar:'التسليم في ٧–١٠ أيام عمل'}]},
 {id:'platform', hot:false,
  t:{en:'Full platform', ar:'منصة كاملة'},
  s:{en:'Accounts, orders or bookings, and a dashboard for the team.', ar:'حسابات وطلبات أو حجوزات، ولوحة تحكم للفريق.'},
  price:{en:'20,000', ar:'٢٠٬٠٠٠'},
  f:[{en:'Everything in the dashboard package', ar:'كل اللي في باقة الداشبورد'},
     {en:'User accounts: sign up, log in, profiles', ar:'حسابات مستخدمين: تسجيل ودخول وبروفايل'},
     {en:'Orders or bookings with WhatsApp notifications', ar:'طلبات أو حجوزات مع إشعار واتساب'},
     {en:'Owner dashboard with reports', ar:'لوحة تحكم للمالك بتقارير'},
     {en:'Installable web app (PWA), Android build if needed', ar:'تطبيق ويب قابل للتثبيت (PWA)، ونسخة أندرويد لو محتاج'},
     {en:'Hosting setup + 30 days of support', ar:'إعداد الاستضافة + دعم ٣٠ يوم'},
     {en:'Delivered in 2–4 weeks', ar:'التسليم في ٢–٤ أسابيع'}]}
];

var CASES = [
 {id:'sham', img:'assets/img/projects/sham/sham-home.jpg', url:'https://setelsham.kazemsalah77.workers.dev',
  n:{en:'Set El Sham — restaurant, Port Said', ar:'ست الشام — مطعم، بورسعيد'},
  p:{en:'A printed menu and phone orders: every price change meant reprinting, and the customer had no way to see the menu at the table.',
     ar:'منيو ورقي وطلبات على التليفون: أي تغيير في سعر أو صنف كان محتاج طبعة جديدة، والعميل مش شايف المنيو وهو قاعد.'},
  b:{en:'A full digital menu with prices and photos for each branch, instant search, a cart, an order message that goes straight to the restaurant on WhatsApp, and an order-tracking page — plus an owner dashboard for prices and photos, a table QR page and an English version.',
     ar:'منيو رقمي كامل بالأسعار والصور لكل فرع على حدة، بحث فوري، سلة، ورسالة طلب بتوصل للمطعم على واتساب، وصفحة تتبع للطلب — مع لوحة تحكم للمالك يعدّل الأسعار والصور، وصفحة QR للطاولات، ونسخة إنجليزية.'},
  r:{en:'The menu lives on a fixed link for each branch, the owner changes prices from his phone without touching code, customers follow their order on a tracking page, and the site installs on a phone.',
     ar:'المنيو على لينك ثابت لكل فرع، والمالك بيعدّل الأسعار من موبايله من غير كود، والعميل بيتابع طلبه من صفحة تتبع، والموقع بيتثبت على الموبايل.'}},
 {id:'masarak', img:'assets/img/projects/masarak.jpg', url:'https://masarak-global-preview.kazemsalah77.workers.dev/',
  n:{en:'Masarak — study and jobs platform', ar:'مسارك — منصة تخصصات ووظائف'},
  p:{en:'A student picks a specialisation with no idea what jobs it leads to, and the jobs that exist are scattered across dozens of sites.',
     ar:'الطالب بيختار تخصص من غير ما يعرف هيوصله لإيه، والوظايف نفسها متفرقة على عشرات المواقع.'},
  b:{en:'A platform where you pick a country and a specialisation, see real jobs pulled from twenty sources, get free courses for each skill, and keep a personal account that saves the path — Arabic first.',
     ar:'منصة تختار منها البلد والتخصص، وتشوف وظايف حقيقية من عشرين مصدر، وكورسات مجانية لكل مهارة، وحساب شخصي بيحفظ المسار — والواجهة عربية أول.'},
  r:{en:'Published with real accounts on a database, working on mobile, with an owner page for following usage.',
     ar:'منشورة بحسابات حقيقية على قاعدة بيانات، شغالة على الموبايل، وفيها صفحة مالك لمتابعة الاستخدام.'}},
 {id:'offers', img:'assets/img/projects/offers-site.jpg', url:'https://offers-n.kazemsalah77.workers.dev',
  n:{en:'Oroud — restaurant offers app', ar:'عروض — تطبيق عروض المطاعم'},
  p:{en:'Restaurant offers were spread across Facebook and WhatsApp, and a customer could not tell what he could eat for the money in his pocket.',
     ar:'عروض المطاعم كانت متفرقة على فيسبوك وواتساب، والعميل مش عارف ياكل إيه في حدود اللي معاه.'},
  b:{en:'An installable web app: search by price, sections, a page per restaurant with its offers, a cart and an order that lands on WhatsApp — plus a restaurant dashboard for accepting orders and an Android build.',
     ar:'تطبيق ويب قابل للتثبيت: بحث بالسعر، أقسام، صفحة لكل مطعم بعروضه، سلة، وطلب بيوصل واتساب — مع لوحة للمطعم لقبول الأوردرات ونسخة أندرويد.'},
  r:{en:'Running on a fixed link with a signed APK, and the restaurant accepts orders from its own dashboard.',
     ar:'شغال على لينك ثابت مع APK موقّع، والمطعم بيقبل الأوردر من لوحة التحكم.'}}
];

function L2(o){ return o ? (o[lang] || o.en) : ''; }
var ICON = document.querySelector('.sec-ico') ? document.querySelector('.sec-ico').outerHTML : '';

function renderBusinesses(){
  var track = document.getElementById('bizTrack');
  if (!track) return;
  var one = BUSINESSES.map(function(b){ return '<span>'+L2(b)+'</span>'; }).join('');
  var two = BUSINESSES.map(function(b){ return '<span data-dup="1">'+L2(b)+'</span>'; }).join('');
  track.innerHTML = one + two;
}

function renderServices(){
  var w = document.getElementById('svcWrap');
  if (!w) return;
  var head = '<div class="kicker reveal">'+(lang==='ar'?'الخدمات والأسعار':'Services & pricing')+'</div>'+
    '<h2 class="sec-title reveal">'+(lang==='ar'?'مواقع ومنصات، والسعر من الأول':'Websites and platforms, priced up front')+'</h2>'+
    '<p class="sec-lead reveal">'+(lang==='ar'
      ? 'تلات باقات. كل واحدة أنا اللي ببنيها، وبتتسلم بكودها وملفاتها، وبتفضل على لينك مش بيقف.'
      : 'Three packages. Each one is built by me, handed over with its code and files, and stays on a link that does not expire.')+'</p>';
  var cards = SERVICES.map(function(s){
    var wa = WA + '?text=' + encodeURIComponent((lang==='ar'?'السلام عليكم كاظم، عايز أعرف تفاصيل باقة ':'Hi Kazem, I would like to know more about the ')+L2(s.t));
    return '<article class="svc-card reveal'+(s.hot?' hot':'')+'">'+
      (s.hot?'<span class="svc-tag">'+(lang==='ar'?'الأكتر طلبًا':'Most requested')+'</span>':'')+
      '<h3>'+L2(s.t)+'</h3>'+
      '<div class="svc-price">'+L2(s.price)+' <small>'+(lang==='ar'?'ج.م':'EGP')+'</small></div>'+
      '<p>'+L2(s.s)+'</p><ul>'+s.f.map(function(f){return '<li>'+L2(f)+'</li>';}).join('')+'</ul>'+
      '<a class="btn btn-primary" href="'+wa+'" target="_blank" rel="noopener" data-track="package:'+s.id+'">'+t('svc.cta')+'</a></article>';
  }).join('');
  var note = '<p class="svc-note">'+(lang==='ar'
    ? 'الأسعار بالجنيه المصري. الكود والملفات بتتسلم لك. السعر النهائي بعد مكالمة قصيرة عن اللي محتاجه فعلًا — ومفيش أي مبلغ قبل موافقتك.'
    : 'Prices in Egyptian pounds. You get the code and the files at handover. Final quote after a short call about what you actually need — nothing is charged before you agree.')+'</p>';
  var host = document.getElementById('svcHead');
  if (!host) { host = document.createElement('div'); host.id = 'svcHead'; host.className = 'sec-head-block'; w.parentNode.insertBefore(host, w); }
  host.innerHTML = head;
  host.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  w.innerHTML = '<div class="svc-grid">' + cards + '</div>' + note;
  observeReveals(document.getElementById('svcWrap'));
}

function renderCases(){
  var w = document.getElementById('caseWrap');
  if (!w) return;
  var head = '<div class="kicker reveal">'+(lang==='ar'?'دراسات حالة':'Case studies')+'</div>'+
    '<h2 class="sec-title reveal">'+(lang==='ar'?'تلات مشاريع، من المشكلة للنتيجة':'Three builds, from problem to result')+'</h2>'+
    '<p class="sec-lead reveal">'+(lang==='ar'
      ? 'المشكلة اللي كانت موجودة، اللي بنيته، واللي بقى شغال النهاردة. من غير أرقام مختلقة.'
      : 'What the business needed, what I built, and what works today. No invented numbers.')+'</p>';
  var cards = CASES.map(function(c){
    return '<article class="case-card reveal">'+
      '<a class="case-shot" href="'+c.url+'" target="_blank" rel="noopener"><picture><source srcset="'+imgW(c.img)+'" type="image/webp"><img src="'+c.img+'" alt="'+L2(c.n)+'" loading="lazy" decoding="async"></picture></a>'+
      '<div class="case-body"><h3>'+L2(c.n)+'</h3>'+
      '<div class="case-blk"><small>'+(lang==='ar'?'المشكلة':'The problem')+'</small><p>'+L2(c.p)+'</p></div>'+
      '<div class="case-blk"><small>'+(lang==='ar'?'اللي بنيته':'What I built')+'</small><p>'+L2(c.b)+'</p></div>'+
      '<div class="case-blk"><small>'+(lang==='ar'?'النتيجة':'The result')+'</small><p>'+L2(c.r)+'</p></div>'+
      '<a class="case-link" href="'+c.url+'" target="_blank" rel="noopener" data-track="case:'+c.id+'">'+(lang==='ar'?'افتح الموقع':'Open the live site')+' ↗</a></div></article>';
  }).join('');
  var host2 = document.getElementById('caseHead');
  if (!host2) { host2 = document.createElement('div'); host2.id = 'caseHead'; host2.className = 'sec-head-block'; w.parentNode.insertBefore(host2, w); }
  host2.innerHTML = head;
  host2.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  w.innerHTML = '<div class="case-grid">' + cards + '</div>';
  observeReveals(document.getElementById('caseWrap'));
}

/* keep the new sections in sync with the language toggle */
var _renderAll = window.renderAll;
window.renderAll = renderAll = function(){ _renderAll(); renderServices(); renderCases(); };
var _applyLang = window.applyLang;
window.applyLang = applyLang = function(){
  _applyLang();
  try { var u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch(e) {}
};
renderServices(); renderCases();
window.KS_BIZ = BUSINESSES;
})();
