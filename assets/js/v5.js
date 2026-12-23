/* v5: collapsible sections — the page stays short, each block opens on tap. */
(function(){
  var IDS = ['story','experience','skills','work','certificates','impact','services','cases'];
  var OPEN_BY_DEFAULT = ['story'];
  function arNum(n){ return String(n).replace(/[0-9]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  var META = {
    story:       {n:function(){ return typeof STORY!=='undefined'?STORY.length:0; }, ar:'محطات', en:'chapters'},
    experience:  {n:function(){ return typeof EXP!=='undefined'?EXP.length:0; }, ar:'محطات', en:'entries'},
    skills:      {n:function(){ return typeof SKILLS!=='undefined'?SKILLS.length:0; }, ar:'مجموعات', en:'groups'},
    work:        {n:function(){ return typeof PROJECTS!=='undefined'?PROJECTS.length:0; }, ar:'مشروع', en:'projects'},
    certificates:{n:function(){ return typeof CERTS!=='undefined'?CERTS.length:0; }, ar:'شهادات', en:'certificates'},
    impact:      {n:function(){ return typeof IMPACT!=='undefined'?IMPACT.length:0; }, ar:'نقاط', en:'highlights'},
    services:    {n:function(){ return 3; }, ar:'باقات', en:'packages'},
    cases:       {n:function(){ return 3; }, ar:'دراسات حالة', en:'case studies'}
  };
  var built = [];

  function build(){
    IDS.forEach(function(id){
      var sec = document.getElementById(id);
      if (!sec || sec.dataset.acc) return;
      var kids = [].slice.call(sec.children);
      var hb = sec.querySelector(':scope > .sec-head-block');
      var head, body;
      if (hb) { head = [hb]; body = kids.filter(function(el){ return el !== hb; }); }
      else {
        var lead = -1;
        kids.forEach(function(el,i){ if (el.classList.contains('sec-lead')) lead = i; });
        if (lead < 0) kids.forEach(function(el,i){ if (el.classList.contains('sec-title')) lead = i; });
        if (lead < 0) return;
        head = kids.slice(0, lead+1); body = kids.slice(lead+1);
      }
      if (!body.length) return;

      sec.dataset.acc = '1';
      sec.classList.add('acc');

      var headWrap = document.createElement('div');
      headWrap.className = 'acc-head';
      headWrap.setAttribute('role','button');
      headWrap.setAttribute('tabindex','0');
      headWrap.setAttribute('aria-expanded','false');
      sec.insertBefore(headWrap, kids[0]);
      head.forEach(function(el){ headWrap.appendChild(el); });

      var meta = document.createElement('span');
      meta.className = 'acc-meta';
      headWrap.appendChild(meta);

      var chev = document.createElement('span');
      chev.className = 'acc-chev';
      chev.setAttribute('aria-hidden','true');
      chev.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      headWrap.appendChild(chev);

      var bodyWrap = document.createElement('div');
      bodyWrap.className = 'acc-body';
      var inner = document.createElement('div');
      inner.className = 'acc-inner';
      bodyWrap.appendChild(inner);
      body.forEach(function(el){ inner.appendChild(el); });
      sec.appendChild(bodyWrap);

      headWrap.addEventListener('click', function(){ toggle(sec); });
      headWrap.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(sec); }
      });
      headWrap.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
      built.push({sec:sec, meta:meta, inner:inner});
      if (OPEN_BY_DEFAULT.indexOf(id) > -1) setOpen(sec, true, true);
    });
    paintMeta();
  }

  function paintMeta(){
    var ar = (typeof lang !== 'undefined' && lang === 'ar');
    built.forEach(function(b){
      var m = META[b.sec.id];
      if (!m) return;
      var n = m.n();
      b.meta.textContent = ar ? (arNum(n) + ' ' + m.ar) : (n + ' ' + m.en);
    });
    document.querySelectorAll('.acc-head .reveal:not(.in)').forEach(function(el){ el.classList.add('in'); });
  }

  function setOpen(sec, open, silent){
    sec.classList.toggle('acc-open', !!open);
    var head = sec.querySelector('.acc-head');
    if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && !silent) setTimeout(function(){
      sec.querySelectorAll('.reveal:not(.in)').forEach(function(el){ el.classList.add('in'); });
      if (typeof observeReveals === 'function') observeReveals(sec);
    }, 60);
  }
  function toggle(sec){
    var open = !sec.classList.contains('acc-open');
    setOpen(sec, open);
    if (open) track('section_open', {id: sec.id});
  }
  function track(n,p){
    try { var b = JSON.parse(localStorage.getItem('ks-events')||'{}'); var k=n+((p&&p.id)?':'+p.id:''); b[k]=(b[k]||0)+1; localStorage.setItem('ks-events',JSON.stringify(b)); } catch(e){}
    if (window.POSTHOG_KEY && window.posthog) { try { window.posthog.capture(n,p||{}); } catch(e){} }
  }
  window.ksOpenSection = function(id){ var s = document.getElementById(id); if (s) setOpen(s, true); };

  /* nav links open the section they point to before scrolling */
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = (a.getAttribute('href')||'').slice(1);
    if (!id) return;
    var sec = document.getElementById(id);
    if (sec && sec.classList.contains('acc')) setTimeout(function(){ setOpen(sec, true); }, 0);
  }, true);

  build();

  /* keep the small labels in sync with the language toggle */
  var _apply = window.applyLang;
  if (typeof _apply === 'function') {
    window.applyLang = applyLang = function(){ _apply(); paintMeta(); };
  }
})();
