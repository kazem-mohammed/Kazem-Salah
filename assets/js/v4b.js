/* v4b: project search, click tracking, certificate verification. */
(function(){
/* ---------- tracking ---------- */
function track(name, props){
  var payload = { event: name, props: props || {}, ts: Date.now(), page: location.pathname, lang: (typeof lang !== 'undefined' ? lang : '') };
  try {
    var buf = JSON.parse(localStorage.getItem('ks-events') || '{}');
    var k = name + (props && props.id ? ':' + props.id : '');
    buf[k] = (buf[k] || 0) + 1;
    localStorage.setItem('ks-events', JSON.stringify(buf));
  } catch(e) {}
  if (window.POSTHOG_KEY && window.posthog && window.posthog.capture) { try { window.posthog.capture(name, payload.props); } catch(e) {} }
  if (window.KS_TRACK_URL) { try { navigator.sendBeacon(window.KS_TRACK_URL, JSON.stringify(payload)); } catch(e) {} }
}
window.ksTrack = track;

document.addEventListener('click', function(e){
  var a = e.target.closest('a');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  if (a.dataset.track) { track(a.dataset.track); return; }
  if (href.indexOf('wa.me') > -1) track('whatsapp_click', { from: location.pathname });
  else if (href.indexOf('mailto:') === 0) track('email_click', { from: location.pathname });
  else if (/\.pdf($|\?)/i.test(href)) track('cv_download', { file: href.split('/').pop() });
  else if (href.indexOf('project/') > -1) track('project_open', { id: href.split('/').filter(Boolean).pop() });
}, true);

/* ---------- project search on the main page ---------- */
var inp = document.getElementById('projSearch'), box = document.getElementById('searchResults');
if (inp && box && typeof PROJECTS !== 'undefined') {
  var run = function(){
    var q = inp.value.trim().toLowerCase();
    if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    var hits = PROJECTS.filter(function(p){
      var hay = [p.name, p.nameAr, p.cat && (p.cat.ar + ' ' + p.cat.en), p.summary && (p.summary.ar + ' ' + p.summary.en), (p.tech || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) > -1;
    }).slice(0, 12);
    box.hidden = false;
    box.innerHTML = hits.length
      ? hits.map(function(p){
          return '<a class="sr-card" href="project/' + p.id + '/" data-track="search_result:' + p.id + '">' +
            '<picture><source srcset="' + imgW(p.cover) + '" type="image/webp"><img src="' + p.cover + '" alt="" loading="lazy"></picture>' +
            '<span><b>' + (lang === 'ar' ? p.nameAr : p.name) + '</b><small>' + L(p.cat) + '</small></span></a>';
        }).join('')
      : '<div class="sr-empty">' + (lang === 'ar' ? 'مفيش نتيجة بالاسم ده — جرّب كلمة تانية.' : 'No match — try another word.') + '</div>';
  };
  inp.addEventListener('input', run);
  inp.addEventListener('keydown', function(e){ if (e.key === 'Escape') { inp.value = ''; run(); } });
}

/* ---------- certificate verification ---------- */
function addVerify(){
  if (typeof certView === 'undefined' || !certView || !certView.ref) return;
  var rows = document.getElementById('certViewRows');
  if (!rows || rows.querySelector('.cert-verify')) return;
  var wrap = document.createElement('div');
  wrap.className = 'cert-verify';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = (lang === 'ar' ? 'انسخ رقم الشهادة' : 'Copy certificate ID');
  btn.addEventListener('click', function(){
    var ref = certView.ref;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ref);
    else { var ta = document.createElement('textarea'); ta.value = ref; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    if (typeof toast === 'function') toast(lang === 'ar' ? 'اتنسخ: ' + ref : 'Copied: ' + ref);
    track('cert_ref_copy', { id: certView.id });
  });
  var note = document.createElement('small');
  note.textContent = (lang === 'ar' ? 'الرقم ده هو اللي الجهة المانحة بتتحقق بيه من الشهادة.' : 'This is the ID the issuer verifies the certificate with.');
  wrap.appendChild(btn); wrap.appendChild(note);
  rows.parentNode.insertBefore(wrap, rows.nextSibling);
}
var _openCert = openCert;
openCert = function(id){ _openCert(id); addVerify(); };
})();
