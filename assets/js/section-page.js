/* Section page: one section's sites from SECTIONS + PROJECTS (projects-data.js). */
(function () {
  var LANG_KEY = 'ks-lang';
  var SECTION = document.body.dataset.section;
  var sec = SECTIONS.filter(function (s) { return s.id === SECTION; })[0];
  var items = PROJECTS.filter(function (p) { return p.section === SECTION; });
  var lang = pickLang();
  var WA = 'https://wa.me/201115116456';

  var TXT = {
    ar: { back: 'البورتفوليو', visit: 'زيارة الموقع', details: 'التفاصيل', other: 'أقسام تانية', sites: 'موقع',
          title: 'كاظم صلاح — ', foot: 'كل المواقع منشورة وشغالة. للتواصل: ', search: 'ابحث في المواقع بالاسم أو النوع…',
          empty: 'مفيش نتيجة بالاسم ده — جرّب كلمة تانية.', shown: 'ظاهر' },
    en: { back: 'Portfolio', visit: 'Visit the site', details: 'Details', other: 'Other sections', sites: 'sites',
          title: 'Kazem Salah — ', foot: 'Every site here is published and live. Contact: ', search: 'Search these sites by name or type…',
          empty: 'No match — try another word.', shown: 'shown' }
  };
  function T(k) { return TXT[lang][k]; }
  function L(o) { return o ? (o[lang] || o.en) : ''; }
  function num(n) { return lang === 'ar' ? String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) : String(n); }
  var ASSET = '../';
  function imgW(src) { return ASSET + src.replace(/\.(jpe?g|png)$/i, '') + '.webp'; }

  function pickLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    if (q === 'ar' || q === 'en') return q;
    try { var v = localStorage.getItem(LANG_KEY); if (v === 'ar' || v === 'en') return v; } catch (e) {}
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    return String(list[0] || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar';
  }

  function card(p) {
    var title = lang === 'ar' ? p.nameAr : p.name;
    var alt = lang === 'ar' ? p.name : p.nameAr;
    return '<article class="card" data-name="' + (p.name + ' ' + p.nameAr + ' ' + L(p.cat)).toLowerCase() + '">' +
      '<a class="shot" href="' + ASSET + 'project/' + p.id + '/">' +
        (p.demo ? '<span class="badge">' + (lang === 'ar' ? 'نسخة معاينة' : 'Preview build') + '</span>' : '') +
        '<picture><source srcset="' + imgW(p.cover) + '" type="image/webp"><img src="' + ASSET + p.cover + '" alt="' + title + '" loading="lazy" decoding="async"></picture>' +
      '</a>' +
      '<div class="body">' +
        '<span class="cat">' + L(p.cat) + '</span>' +
        '<h3><a href="' + ASSET + 'project/' + p.id + '/">' + title + '</a></h3>' +
        '<div class="alt-name">' + alt + '</div>' +
        '<p>' + L(p.summary) + '</p>' +
        '<div class="foot">' +
          '<a class="visit" href="' + p.url + '" target="_blank" rel="noopener" data-track="project_live:' + p.id + '">' + T('visit') +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>' +
          '<a class="more" href="' + ASSET + 'project/' + p.id + '/" data-track="project_open:' + p.id + '">' + T('details') + '</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = T('title') + L(sec.title);
    document.querySelector('.back span').textContent = T('back');
    document.querySelector('.brand').textContent = lang === 'ar' ? 'كاظم صلاح' : 'Kazem Salah';
    document.querySelector('.lang-btn').textContent = lang === 'ar' ? 'EN' : 'عربي';
    document.querySelector('.kicker').textContent = (lang === 'ar' ? 'القسم ' : 'Section ') + num(sec.num);
    document.querySelector('.hero h1').textContent = L(sec.title);
    document.querySelector('.hero .lead').textContent = L(sec.lead);
    document.querySelector('.chips').innerHTML =
      '<span class="chip">' + num(items.length) + ' ' + T('sites') + '</span>' +
      '<span class="chip">' + (lang === 'ar' ? 'منشور وشغال' : 'Live and published') + '</span>';
    document.getElementById('grid').innerHTML = items.map(card).join('');
    document.querySelector('.other-secs h2').textContent = T('other');
    document.querySelector('.sec-links').innerHTML = SECTIONS.filter(function (s) { return s.id !== SECTION; }).map(function (s) {
      var c = PROJECTS.filter(function (p) { return p.section === s.id; }).length;
      return '<a href="../' + s.id + '/">' + L(s.title) + ' <b>' + num(c) + '</b></a>';
    }).join('');
    document.querySelector('footer').innerHTML = T('foot') +
      '<a href="' + WA + '" target="_blank" rel="noopener">WhatsApp +20 111 511 6456</a> · ' +
      '<a href="../">' + T('back') + '</a>';
    var inp = document.getElementById('q');
    if (inp) inp.placeholder = T('search');
    try { var u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u); } catch (e) {}
  }

  /* search box above the grid */
  var hero = document.querySelector('.hero');
  if (hero) {
    var wrap = document.createElement('div');
    wrap.className = 'sec-search';
    wrap.innerHTML = '<input id="q" type="search" autocomplete="off" aria-label="Search"><span class="qcount" id="qcount"></span>';
    hero.insertAdjacentElement('afterend', wrap);
  }
  function filter() {
    var q = (document.getElementById('q').value || '').trim().toLowerCase();
    var cards = document.querySelectorAll('#grid .card');
    var shown = 0;
    cards.forEach(function (c) {
      var ok = !q || c.dataset.name.indexOf(q) > -1;
      c.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    var box = document.getElementById('qcount');
    box.textContent = q ? num(shown) + ' ' + T('shown') : '';
    var empty = document.getElementById('qempty');
    if (!shown && q) {
      if (!empty) { empty = document.createElement('div'); empty.id = 'qempty'; empty.className = 'qempty'; document.getElementById('grid').after(empty); }
      empty.textContent = T('empty');
    } else if (empty) { empty.remove(); }
  }

  document.querySelector('.lang-btn').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    render(); filter();
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'q') filter(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (a.dataset.track) track(a.dataset.track);
  }, true);
  function track(n) {
    try { var b = JSON.parse(localStorage.getItem('ks-events') || '{}'); b[n] = (b[n] || 0) + 1; localStorage.setItem('ks-events', JSON.stringify(b)); } catch (e) {}
    if (window.POSTHOG_KEY && window.posthog) { try { window.posthog.capture(n); } catch (e) {} }
  }
  render();
})();
