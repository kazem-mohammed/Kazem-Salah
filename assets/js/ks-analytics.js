/* ks-analytics — sends portfolio events to PostHog (free tier) with no SDK and no cookies
   beyond a first-party visitor id. Loaded by every page; the site's own track() helpers in
   v4b.js / v5.js call window.posthog.capture(), which this file provides. */
(function () {
  var KEY = 'phc_AaEBPtfzNvUxgLrrz5qURor7ES8p2anYykmHeCUR2zfb';
  var ENDPOINT = 'https://us.i.posthog.com/i/v0/e/';

  function rid(store, key) {
    try {
      var v = store.getItem(key);
      if (!v) { v = Date.now().toString(36) + Math.random().toString(36).slice(2, 10); store.setItem(key, v); }
      return v;
    } catch (e) { return 'anon'; }
  }
  var did = (function () {
    try {
      var v = window.localStorage.getItem('ks_vid');
      if (!v || !/^[0-9a-f]{8}-/.test(v)) {
        v = (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID()
          : (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
        window.localStorage.setItem('ks_vid', v);
      }
      return v;
    } catch (e) { return 'anon'; }
  })();
  var sid = (function () {
    try {
      var v = window.sessionStorage.getItem('ks_sid');
      if (!v) {
        v = (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID()
          : (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
        window.sessionStorage.setItem('ks_sid', v);
      }
      return v;
    } catch (e) { return 'anon'; }
  })();

  function send(event, props) {
    var p = { distinct_id: did, $device_id: did, $session_id: sid, $lib: 'web', $lib_version: '1.0.0' };
    if (props) for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k)) p[k] = props[k];
    var body = JSON.stringify({
      api_key: KEY,
      event: event,
      distinct_id: did,
      properties: p,
      timestamp: new Date().toISOString()
    });
    try {
      if (window.fetch) {
        fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: body,
          keepalive: true,
          mode: 'cors'
        })['catch'](function () {});
      } else if (navigator.sendBeacon) {
        navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'application/json' }));
      }
    } catch (e) {}
  }

  window.POSTHOG_KEY = KEY;
  if (!window.posthog) window.posthog = { capture: function (name, props) { send(name, props || {}); } };
  window.ksSend = send;

  var props = {
    $current_url: location.href,
    $pathname: location.pathname,
    $host: location.host,
    $referrer: document.referrer || '',
    $title: document.title,
    site_lang: document.documentElement.lang || ''
  };
  try {
    var u = new URL(location.href);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'].forEach(function (k) {
      var v = u.searchParams.get(k);
      if (v) props[k] = v;
    });
  } catch (e) {}
  send('$pageview', props);
})();
