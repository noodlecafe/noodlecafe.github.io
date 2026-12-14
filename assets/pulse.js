/* Noodle Pulse: anonymous visit tracking for the Noodlecafé home page (14 Dec 2026, ported from CyberFlow Pulse).
 *
 * What it records: where the visit came from (down to the YouTube video, and whether the link was in the
 * description or the pinned comment), every button and link people press, how far they scroll, how long they
 * really stay, the tour and the free lesson (second by second), the path, the course windows, the three tools
 * and the FAQ. What it never records: names, emails, IP addresses, cookies. The visit id lives in
 * sessionStorage and dies with the tab.
 *
 * Tracked links (made by the dashboard's Link maker, localhost:8790):
 *   ?v=<video>           the video's description          -> source "v:<video>"
 *   ?v=<video>&at=pin    the video's pinned comment       -> source "v:<video>~pin"
 *   ?s=<place>           anywhere else (yt-channel, yt-post, email, discord...)
 *
 * Owner tools (add to the address once per browser):
 *   ?pulse=off   stop counting this browser (your own visits)
 *   ?pulse=on    start counting it again
 *   ?pulse=test  mark this tab's visit as a test, hidden from the real numbers
 *
 * Button names: data-pt="..." in index.html. Anything without one still gets a name (see name() below).
 */
(function () {
  'use strict';
  var me = document.currentScript;
  var ENDPOINT = (me && me.getAttribute('data-endpoint')) || '';
  window.pulse = function () {};
  if (!ENDPOINT || !window.JSON) return;

  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; };
  var ss = function (k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };

  var params = new URLSearchParams(location.search);
  var flag = params.get('pulse');
  if (flag === 'off') ls('nc-pulse-off', '1');
  if (flag === 'on') ls('nc-pulse-off', null);
  if (flag === 'test') ss('nc-pulse-test', '1');
  var test = ss('nc-pulse-test') === '1';
  var slug = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 36); };
  function cleanUrl() {
    var keys = ['v', 'at', 's', 'ref', 'src', 'r', 'pulse', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
    if (!keys.some(function (k) { return params.has(k); })) return;
    keys.forEach(function (k) { params.delete(k); });
    var q = params.toString();
    try { history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (e) {}
  }
  if (ls('nc-pulse-off') === '1' || (navigator.webdriver && !test)) { window.pulseMe = true; cleanUrl(); return; }

  // ---- one visit = one tab session ----
  var sid = ss('nc-pulse-sid');
  if (!sid) { sid = (Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^a-z0-9]/g, '').slice(0, 16); ss('nc-pulse-sid', sid); }

  // ---- where did they come from? ----
  var refHost = '';
  var APPS = [[/com\.google\.android\.youtube/, 'youtube'], [/com\.discord/, 'discord'], [/com\.reddit/, 'reddit'], [/org\.telegram/, 'telegram'],
    [/com\.whatsapp/, 'whatsapp'], [/com\.instagram/, 'instagram'], [/com\.facebook/, 'facebook'], [/com\.twitter|com\.x\./, 'x'],
    [/com\.zhiliaoapp|com\.ss\.android/, 'tiktok'], [/com\.google\.android\.gm/, 'gmail'], [/com\.linkedin/, 'linkedin'], [/com\.snapchat/, 'snapchat'],
    [/com\.google\.android\.googlequicksearchbox/, 'google']];
  try {
    var R = document.referrer || '';
    if (/^android-app:\/\//.test(R)) refHost = 'app:' + R.replace(/^android-app:\/\//, '').split('/')[0];
    else if (R) {
      var r = new URL(R);
      if (r.hostname !== location.hostname) refHost = r.hostname.replace(/^www\.|^m\./, '') + (r.pathname.length > 1 ? r.pathname.replace(/\/$/, '') : '');
    }
  } catch (e) {}
  function inApp() {
    var ua = navigator.userAgent || '', m = [[/Instagram/, 'instagram'], [/FBAN|FBAV|FB_IAB|FBIOS|\[FB/, 'facebook'], [/musical_ly|BytedanceWebview|TikTok/i, 'tiktok'],
      [/Snapchat/, 'snapchat'], [/LinkedInApp/, 'linkedin'], [/Twitter/, 'x'], [/Telegram/, 'telegram'], [/Discord/, 'discord'], [/ Line\//, 'line']];
    for (var i = 0; i < m.length; i++) if (m[i][0].test(ua)) return m[i][1];
    return '';
  }
  function channel(host) {
    if (!host) return inApp() || 'direct';
    if (host.indexOf('app:') === 0) { for (var a = 0; a < APPS.length; a++) if (APPS[a][0].test(host)) return APPS[a][1]; return 'app'; }
    host = host.split('/')[0];
    var map = [[/noodlecafe|go\.noodlecafemusic/, 'my-sites'], [/youtube\.com|youtu\.be/, 'youtube'], [/^(x|twitter)\.com|^t\.co$/, 'x'], [/discord/, 'discord'],
      [/chatgpt\.com|openai\.com/, 'chatgpt'], [/perplexity/, 'perplexity'], [/claude\.ai/, 'claude'], [/gemini\.google|bard\.google/, 'gemini'],
      [/copilot\.microsoft/, 'copilot'], [/google\./, 'google'], [/bing\.com/, 'bing'], [/duckduckgo/, 'duckduckgo'], [/search\.brave/, 'brave'],
      [/yandex/, 'yandex'], [/ecosia/, 'ecosia'], [/startpage/, 'startpage'], [/qwant/, 'qwant'], [/yahoo\./, 'yahoo'], [/baidu/, 'baidu'],
      [/reddit/, 'reddit'], [/instagram/, 'instagram'], [/tiktok/, 'tiktok'], [/facebook|fb\.com|fb\.me/, 'facebook'], [/whop\.com/, 'whop'],
      [/github/, 'github'], [/linkedin|lnkd\.in/, 'linkedin'], [/^t\.me$|telegram/, 'telegram'], [/whatsapp|wa\.me/, 'whatsapp'],
      [/news\.ycombinator/, 'hackernews'], [/medium\.com/, 'medium'], [/mail\.google|outlook\.|mail\.yahoo|proton\.me/, 'email']];
    for (var i = 0; i < map.length; i++) if (map[i][0].test(host)) return map[i][1];
    return 'other';
  }
  var src = ss('nc-pulse-src');
  if (!src) {
    var tag = slug(params.get('v') || params.get('utm_campaign')).slice(0, 30);
    var at = slug(params.get('at')).slice(0, 8);
    var via = slug(params.get('s') || params.get('utm_source') || params.get('ref') || params.get('src') || params.get('r'));
    if (via && /\./.test(via)) { var ch = channel(via); if (ch !== 'other') via = ch; }
    src = tag ? 'v:' + tag + (at && at !== 'desc' ? '~' + at : '') : via ? via : channel(refHost);
    ss('nc-pulse-src', src);
  }
  cleanUrl();
  var w = window.innerWidth;
  var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var dev = w < 768 ? 'mobile' : (coarse && w < 1200 ? 'tablet' : 'desktop');
  // home.js puts these on the join links, so the server-side /go count belongs to this same visit
  window.pulseSid = sid; window.pulseSrc = src; window.pulseTest = test;

  // ---- sending ----
  var queue = [];
  function send(beacon) {
    if (!queue.length) return;
    var body = JSON.stringify({ sid: sid, src: src, ref: refHost, dev: dev, test: test ? 1 : 0, ev: queue.splice(0, 60) });
    // A keepalive fetch survives the page leaving (e.g. jumping to Whop); sendBeacon is only the fallback.
    var sent = false;
    try {
      fetch(ENDPOINT, { method: 'POST', body: body, keepalive: true, mode: 'cors', credentials: 'omit', headers: { 'Content-Type': 'text/plain' } })
        .catch(function () { if (beacon && navigator.sendBeacon) { try { navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' })); } catch (e) {} } });
      sent = true;
    } catch (e) {}
    if (!sent && navigator.sendBeacon) { try { navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' })); } catch (e) {} }
    if (queue.length) send(beacon);
  }
  function track(type, name, val) {
    queue.push(val == null ? [type, String(name || '')] : [type, String(name || ''), Math.round(val * 10) / 10]);
    if (queue.length >= 20) send(false);
  }
  window.pulse = track;
  setInterval(function () { send(false); }, 8000);

  track('view', '/', w);

  // ---- clicks: every button and link gets a name ----
  var once = {};
  var first = function (k) { if (once[k]) return false; once[k] = 1; return true; };
  var taps = { piano: 0, fret: 0, degree: 0 };
  var course = null;                                   // the course window that is open: {k, t0, read}
  function name(el) {
    var t = el.getAttribute('data-pt');
    if (t) return t;
    var txt = slug(el.getAttribute('aria-label') || el.textContent).slice(0, 28);
    if (el.closest('.chaps') && el.hasAttribute('data-t')) return 'tour_ch:' + txt;
    if (el.matches('a.thumb')) { var m = /v=([\w-]+)/.exec(el.href); return m ? 'yt:' + m[1] : 'yt_video'; }
    if (el.matches('[data-step]')) return 'path_step:' + (+el.getAttribute('data-step') + 1);
    if (el.matches('[data-course]')) return 'course:' + el.getAttribute('data-course');
    if (el.closest('#course')) {
      if (el.matches('.free-tag')) return 'course_free_lesson';
      if (el.matches('.cd-x')) return 'course_close';
      if (el.matches('a.btn')) return 'course_join';
    }
    if (el.matches('[data-notes]')) return 'chord_try:' + txt;
    if (el.matches('[data-key]')) return 'key:' + txt;
    if (el.matches('.wk, .bk')) return 'tool_piano';
    if (el.matches('.nt')) return 'tool_fret';
    if (el.matches('.deg')) return 'tool_degree';
    if (el.tagName === 'A' && el.hostname && el.hostname !== location.hostname) return 'out:' + el.hostname.replace(/^www\./, '');
    return 'other:' + (txt || el.tagName.toLowerCase());
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-pt], a, button, summary, [data-course]');
    if (!el || el.tagName === 'SUMMARY') return;                       // FAQ answers are counted by the toggle below
    var n = name(el);
    if (n === 'tool_piano' || n === 'tool_fret' || n === 'tool_degree') {
      taps[n.slice(5)]++;
      if (first(n)) track('click', n);                                   // first press counts as the click, the rest as a total
    } else track('click', n);
    if (n.indexOf('yt:') === 0) track('click', 'yt_video');
    if (n.indexOf('course:') === 0) course = { k: n.slice(7), t0: Date.now(), read: 0 };
    if (n === 'lesson_play') setTimeout(function () { var v = document.querySelector('#lesson video'); if (v) watch(v, 'lesson'); }, 0);
    var leaving = el.tagName === 'A' && el.hostname && el.hostname !== location.hostname;
    if (leaving) send(true);
  }, true);

  // ---- the course windows ("what's inside"): how long they stay, how far down the lesson list they read ----
  var dlg = document.getElementById('course');
  if (dlg) {
    dlg.addEventListener('scroll', function (e) {
      var b = e.target; if (!course || !b.classList || !b.classList.contains('cd-body')) return;
      var h = b.scrollHeight - b.clientHeight, p = h > 0 ? Math.round(100 * b.scrollTop / h) : 100;
      if (p > course.read) course.read = p;
    }, true);
    dlg.addEventListener('close', function () {
      if (!course) return;
      track('course', course.k, (Date.now() - course.t0) / 1000);
      track('course', course.k + ':read', course.read);
      course = null;
    });
  }

  // ---- FAQ: which doubts people open ----
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || d.tagName !== 'DETAILS' || !d.open) return;
    var s = d.querySelector('summary');
    var key = slug(s ? s.textContent : '').slice(0, 40);
    if (first('faq_' + key)) track('faq', key);
  }, true);

  // ---- how far down the page they got ----
  var SECTIONS = [['.hero', 'hero'], ['.known', 'videos'], ['.gap', 'gap'], ['#path', 'path'], ['#play', 'tools'], ['#lesson', 'lesson'],
    ['#proof', 'proof'], ['.early', 'early'], ['#pricing', 'pricing'], ['.letter', 'letter'], ['#faq', 'faq'], ['#final', 'final']];
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var k = en.target.getAttribute('data-pulse-sec');
        if (first('sec_' + k)) track('sec', k, +en.target.getAttribute('data-pulse-i'));
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -45% 0px' });
    SECTIONS.forEach(function (s, i) {
      var el = document.querySelector(s[0]);
      if (el) { el.setAttribute('data-pulse-sec', s[1]); el.setAttribute('data-pulse-i', i + 1); io.observe(el); }
    });
  }
  var maxScroll = 0;
  function scrollPct() {
    var h = document.documentElement.scrollHeight - innerHeight;
    var p = h > 0 ? Math.min(100, Math.round((scrollY / h) * 100)) : 100;
    if (p > maxScroll) maxScroll = p;
  }
  addEventListener('scroll', scrollPct, { passive: true });

  // ---- real time on page: only while the tab is visible and someone is there ----
  var active = 0, lastAct = Date.now();
  ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    addEventListener(ev, function () { lastAct = Date.now(); }, { passive: true });
  });
  setInterval(function () {
    if (document.visibilityState === 'visible' && Date.now() - lastAct < 30000) active++;
  }, 1000);

  // ---- the videos: the tour (plays muted by itself) and the free lesson (plays in place, with sound) ----
  // <key>:seen       it played muted on screen for 2+ seconds (tab visible, half the player in view)
  // <key>:unmute     they turned the sound on (val = seconds they had watched muted before that)
  // <key>:smap/mmap  which 2-second slices they watched with sound / muted, as hex bits (the retention curve)
  // <key>:ended      they reached the end with sound on
  var SLICE = 2, videos = [];
  function bits(m, dur) {
    var n = Math.max(m.length, Math.ceil((dur || 0) / SLICE)), h = '';
    for (var i = 0; i < n; i += 4) h += ((m[i] ? 8 : 0) | (m[i + 1] ? 4 : 0) | (m[i + 2] ? 2 : 0) | (m[i + 3] ? 1 : 0)).toString(16);
    return h.replace(/0+$/, '');
  }
  function watch(v, key) {
    if (!v || v.__pulse) return;
    var s = v.__pulse = { key: key, el: v, soundSecs: 0, mutedSecs: 0, maxPos: 0, lastT: null, sMap: [], mMap: [], seen: false, unmuted: false, ended: false,
      inView: !('IntersectionObserver' in window) };
    videos.push(s);
    if (!s.inView) new IntersectionObserver(function (es) { s.inView = es[es.length - 1].isIntersecting; }, { threshold: 0.5 }).observe(v);
    var end = function () { if (!s.ended && !v.muted) { s.ended = true; track('video', key + ':ended'); } };
    v.addEventListener('seeking', function () { s.lastT = null; });
    v.addEventListener('volumechange', function () {
      if (!s.unmuted && !v.muted && v.volume > 0) { s.unmuted = true; track('video', key + ':unmute', Math.round(s.mutedSecs)); }
    });
    v.addEventListener('ended', end);
    v.addEventListener('timeupdate', function () {
      var t = v.currentTime, playing = !v.paused, on = playing && !v.muted && v.volume > 0;
      if (s.lastT != null && t < s.lastT - 5 && on && v.duration && s.lastT > v.duration - 4) end();   // the tour loops: no 'ended' event
      var dt = s.lastT != null && t > s.lastT && t - s.lastT < 3 ? t - s.lastT : 0;
      s.lastT = t;
      if (!dt) return;
      var b = Math.floor(t / SLICE);
      if (on) {
        s.soundSecs += dt; s.sMap[b] = 1;
        if (t > s.maxPos) s.maxPos = t;
      } else if (playing && s.inView && document.visibilityState === 'visible') {
        s.mutedSecs += dt; s.mMap[b] = 1;
        if (!s.seen && s.mutedSecs >= 2) { s.seen = true; track('video', key + ':seen'); }
      }
    });
  }
  watch(document.getElementById('tourVideo'), 'tour');

  // ---- wrap-up numbers, sent whenever the tab is hidden or closed ----
  var lastWrap = '';                                    // "hidden" and "pagehide" both fire on leaving: send each wrap-up only once
  function leave() {
    scrollPct();
    var w = [['time', 'active', active], ['time', 'scroll', maxScroll]];
    videos.forEach(function (s) {
      var d = s.el.duration;
      if (s.soundSecs >= 1) w.push(['video', s.key + ':sound_secs', s.soundSecs], ['video', s.key + ':sound_reach', s.maxPos], ['video', s.key + ':smap:' + bits(s.sMap, d)]);
      if (s.mutedSecs >= 2) w.push(['video', s.key + ':muted_secs', s.mutedSecs], ['video', s.key + ':mmap:' + bits(s.mMap, d)]);
    });
    for (var k in taps) if (taps[k]) w.push(['tool', k + '_taps', taps[k]]);
    var sig = JSON.stringify(w);
    if (sig !== lastWrap) { lastWrap = sig; w.forEach(function (e) { track(e[0], e[1], e[2]); }); }
    if (course) {                                       // left (or went to Whop) with a course window still open
      track('course', course.k, (Date.now() - course.t0) / 1000);
      track('course', course.k + ':read', course.read);
      course = null;
    }
    send(true);
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); });
  addEventListener('pagehide', leave);
})();
