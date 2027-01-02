/* Noodlecafé welcome page (2 Jan 2027). One button starts the tour: Reese talks, the page goes where he is, every word lands when he says it.
   Wheel, finger and keys are his while he drives; "let me look around" or Escape gives the page back. Built by build/build.py (word times from voice/times.json). */
(function () {
  'use strict';
  var L = {
    "n01": "Hey, you made it. I'm Noodle, and I'll show you around. It takes about two minutes, and then the place is yours.",
    "n02": "Start right here. Seven days, one short lesson a day, and at the end you have a finished song. It won't be your best song. It'll be your first one, and most people never get that far.",
    "n03": "This is the Café, our Discord. Come say hi, tell us what you're making, and post it. Even if it's eleven seconds long and your dog is on it. I listen, and I'll tell you what to work on next.",
    "n04": "Now, the menu. It goes in order, from top to bottom. So when you finish something, you just open the next thing. That's the whole system.",
    "n05": "Step one is understanding what you hear. Why some notes get along, and why one chord can make you want to text your ex. Don't text your ex. Write the song.",
    "n06": "Which is step two. Words, melodies, and a chorus people still remember tomorrow. All those voice memos on your phone finally get a job.",
    "n07": "Step three, you record it and make it sound good, on your own computer. You don't need a studio. You need a quiet room, and neighbours who like you.",
    "n08": "Every lesson is just a few minutes, and it ends with exactly what to practice. So practice first, then open the next one. And every course has sheets you can download and keep.",
    "n09": "When you're stuck on a chord, or you need a metronome, the tools are down here. They run in your browser, so there's nothing to install.",
    "n10": "And when your brain is cooked, there's a radio and a few games. It counts as practice. It doesn't, but I won't tell anyone.",
    "n11": "That's the whole place. If you ever get lost, come back to this page. Now go open day one, and I'll see you in the Café."
};
  var TM = {"n01": [0.0, 0.32, 0.42, 0.6, 1.0, 1.22, 1.64, 1.68, 1.82, 1.96, 2.12, 2.9, 3.02, 3.16, 3.38, 3.6, 4.02, 4.14, 4.26, 4.36, 4.54, 4.84, 5.04], "n02": [0.0, 0.36, 0.68, 1.56, 1.72, 2.44, 2.66, 2.94, 3.22, 3.38, 3.76, 3.88, 3.98, 4.1, 4.32, 4.44, 4.56, 4.68, 4.88, 5.5, 5.6, 5.82, 5.9, 6.0, 6.18, 6.78, 7.06, 7.18, 7.32, 7.52, 8.08, 8.24, 8.44, 8.74, 9.08, 9.32, 9.52, 9.78], "n03": [0.0, 0.24, 0.36, 0.5, 1.26, 1.32, 2.06, 2.12, 2.3, 2.84, 2.98, 3.1, 3.22, 3.34, 3.84, 3.94, 4.14, 4.64, 4.8, 4.96, 5.16, 5.54, 5.88, 6.24, 6.4, 6.52, 6.72, 6.86, 7.0, 7.3, 7.4, 8.02, 8.12, 8.24, 8.36, 8.5, 8.62, 8.74, 8.88, 9.04, 9.28], "n04": [0.0, 0.88, 0.94, 1.68, 1.8, 1.96, 2.18, 2.68, 2.86, 3.06, 3.3, 3.96, 4.06, 4.18, 4.32, 4.5, 5.1, 5.18, 5.32, 5.56, 5.7, 5.86, 6.4, 6.58, 6.66, 6.82, 7.1], "n05": [0.0, 0.32, 0.6, 0.98, 1.54, 1.94, 2.1, 2.74, 2.96, 3.28, 3.56, 3.7, 4.2, 4.38, 4.64, 5.02, 5.38, 5.68, 5.88, 6.1, 6.3, 6.52, 6.8, 7.12, 7.92, 8.18, 8.38, 8.58, 9.4, 9.52, 9.74, 9.94], "n06": [0.0, 0.22, 0.4, 0.6, 1.56, 1.94, 2.74, 2.78, 2.88, 3.1, 3.48, 3.92, 4.32, 5.02, 5.16, 5.38, 5.62, 5.94, 6.22, 6.36, 6.64, 7.06, 7.32, 7.44, 7.64], "n07": [0.0, 0.3, 1.0, 1.1, 1.42, 1.62, 1.74, 1.9, 2.08, 2.24, 2.86, 2.98, 3.14, 3.3, 4.1, 4.18, 4.34, 4.48, 4.58, 5.4, 5.52, 5.62, 5.74, 6.02, 6.76, 6.9, 7.2, 7.54, 7.72, 7.96], "n08": [0.0, 0.34, 0.64, 0.92, 1.1, 1.24, 1.36, 2.0, 2.08, 2.16, 2.44, 2.68, 3.12, 3.44, 3.6, 4.54, 4.58, 4.9, 5.68, 5.84, 6.08, 6.24, 6.38, 6.88, 6.98, 7.28, 7.58, 7.94, 8.26, 8.6, 8.78, 9.16, 9.52, 9.74], "n09": [0.0, 0.2, 0.32, 0.54, 0.74, 0.82, 1.46, 1.54, 1.68, 1.8, 1.94, 2.8, 2.88, 3.14, 3.42, 3.66, 4.26, 4.32, 4.5, 4.62, 4.76, 5.3, 5.48, 5.7, 5.9, 6.16, 6.5], "n10": [0.0, 0.38, 0.52, 0.66, 0.9, 1.1, 1.92, 2.08, 2.18, 2.52, 2.76, 2.84, 2.96, 3.68, 3.8, 3.98, 4.18, 4.88, 5.0, 5.54, 5.78, 5.86, 6.06, 6.18, 6.42], "n11": [0.0, 0.26, 0.36, 0.5, 0.8, 1.2, 1.26, 1.36, 1.52, 1.88, 2.22, 2.4, 2.54, 2.68, 3.04, 3.38, 3.56, 3.84, 4.1, 4.44, 4.9, 5.04, 5.18, 5.3, 5.38, 5.48, 5.74]};
  var $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); }, root = document.documentElement, CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the links and the little menu, both from menu.js ---------- */
  var url = function (x) { return NC.base + x + '/app/'; }, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  function app(a, full) { return '<a class="app" target="_top" href="' + url(a[1]) + '"><img src="i/' + a[2] + '.png" alt="" width="36" height="36"><span>' + esc(a[0]) + (a[3] ? '<small>' + esc(a[3]) + '</small>' : '') + '</span>' + (a[4] && !full ? '<i class="tag">full membership</i>' : '') + '</a>'; }
  var by = {}; NC.groups.forEach(function (g) { by[g.id] = g; });
  $$('.apps').forEach(function (e) { var k = e.getAttribute('data-g'), l = k === 'cafe' ? [by.start.a[1]].concat(by.com.a) : by[k].a; e.innerHTML = l.map(function (a) { return app(a, k !== 'cafe' && by[k].full); }).join(''); });
  NC.groups.forEach(function (g) { var k = g.full && $('#' + g.id + ' .k'); if (k) k.insertAdjacentHTML('beforeend', '<i class="tag pill">full membership</i>'); });
  $$('[data-x]').forEach(function (e) { e.href = url(e.getAttribute('data-x')); e.target = '_top'; });
  $('#side').innerHTML = NC.groups.map(function (g) { return '<div><b>' + g.e + ' ' + esc(g.t) + '</b>' + g.a.map(function (a) { return '<span><img src="i/' + a[2] + '.png" alt="">' + esc(a[0]) + '</span>'; }).join('') + '</div>'; }).join('');

  /* clips run only while you can see them */
  if ('IntersectionObserver' in window && !CALM) { var io = new IntersectionObserver(function (l) { l.forEach(function (x) { var p; if (x.isIntersecting) { p = x.target.play(); if (p) p.catch(function () {}); } else x.target.pause(); }); }, { threshold: .25 }); $$('video').forEach(function (v) { io.observe(v); }); }

  /* ---------- sound ---------- */
  var AC = window.AudioContext || window.webkitAudioContext, ctx = null, out = null, buf = {}, mute = false, VOICE = 1, FX = .5;
  function wake() { if (!AC) return; if (!ctx) { ctx = new AC(); out = ctx.createGain(); out.gain.value = 1; out.connect(ctx.destination); } if (ctx.state !== 'running') ctx.resume().catch(function () {}); }
  function on() { return !!ctx && ctx.state === 'running'; }
  function load(n) { if (buf[n]) return buf[n].p; var b = buf[n] = {}; b.p = fetch((/^n\d/.test(n) ? 'vo/' : 'fx/') + n + '.mp3?v=3').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (a) { b.raw = a; return dec(b); }).catch(function () { delete buf[n]; }); return b.p; }
  function dec(b) { if (!ctx || !b.raw || b.a) return b.a; var r = b.raw; b.raw = null; return new Promise(function (ok) { ctx.decodeAudioData(r, function (a) { b.a = a; ok(a); }, function () { ok(null); }); }); }
  function ready(n) { return Promise.resolve(load(n)).then(function () { return buf[n] && dec(buf[n]); }); }
  function snd(n, vol) { var b = buf[n]; if (!on() || !b || !b.a) return null; var s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b.a; g.gain.value = vol; s.connect(g); g.connect(out); s.start(); return { s: s, g: g }; }
  function fx(n) { if (S) { var x = snd(n, FX); if (x) S.fx.push(x); } }
  var SFX = ['start', 'home', 'text', 'nope', 'memo', 'knock', 'paper', 'win', 'oops'].concat([1, 2, 3, 4, 5, 6, 7].map(function (i) { return 'day' + i; }), [1, 2, 3, 4].map(function (i) { return 'chat' + i; }));

  /* ---------- what happens at every stop: [word he says, what to do, which time he says it] ---------- */
  function chat(n, s) { return function () { $('.chat').setAttribute('data-n', n); if (s) fx(s); }; }
  function day(n) { return function () { $$('.days i').forEach(function (e, i) { e.className = i < n ? 'on' + (i === n - 1 ? ' now' : '') : ''; }); fx('day' + n); }; }
  function side(n) { return function () { $$('#side div').forEach(function (e, i) { e.className = i === n ? 'on' : ''; }); if (n >= 0) fx('day' + (n + 1)); }; }
  function pop(c, h, s) { return function () { unpop(); var e = document.createElement('div'); e.className = 'pop ' + c; e.setAttribute('aria-hidden', 'true'); e.innerHTML = h; ($('.card.lit .scr') || document.body).appendChild(e); e.offsetWidth; e.classList.add('on'); S.pop = e; fx(s); }; }
  function then(c, s) { return function () { if (S.pop) S.pop.classList.add(c); if (s) fx(s); }; }
  function unpop() { var e = S && S.pop; if (!e) return; S.pop = null; e.classList.remove('on'); setTimeout(function () { e.remove(); }, 250); }
  function lit(n) { return function () { $$('.card.lit .app').forEach(function (e, i) { e.classList.toggle('lit', n.indexOf(i) > -1); }); }; }
  var days = [1, 2, 3, 4, 5, 6, 7].map(function (n) { return ['Seven', day(n), 0, (n - 1) * .3]; }), rows = [0, 1, 2, 3, 4, 5, 6].map(function (n) { return ['top', side(n), 0, n * .27]; });
  var STOPS = [
    { id: 'n01', top: 1 },
    { id: 'n02', at: '#challenge', stay: 350, set: function () { $$('.days i').forEach(function (e) { e.className = ''; }); }, do: days.concat([['song.', function () { $$('.days i')[6].className = 'on now song'; fx('home'); }]]) },
    { id: 'n03', at: '#cafe', stay: 500, set: chat(0), do: [['say', chat(1, 'chat1')], ['post', chat(2, 'chat2')], ['eleven', chat(3, 'chat3')], ['dog', chat(4, 'win')], ['listen,', chat(5, 'chat4')]] },
    { id: 'n04', at: '#menu', stay: 250, set: side(-1), do: rows },
    { id: 'n05', at: '#s1', stay: 700, do: [['text', pop('box ex', '<b>to: your ex</b><p>hey. i heard this chord and</p><u>new song: untitled 1</u>', 'text')], ["Don't", then('b', 'nope')], ['Write', then('c', 'win')]] },
    { id: 'n06', at: '#s2', stay: 700, do: [['voice', pop('box memo', '<b>Voice memos</b><p>New Recording 47<small>0:09</small></p><p>humming in the car<small>0:31</small></p><p>3am idea DO NOT DELETE<small>1:12</small></p><u>hired.</u>', 'memo')], ['job.', then('b', 'win')]] },
    { id: 'n07', at: '#s3', stay: 800, do: [['neighbours', pop('nb', 'sounds good. one more?<small>your neighbour, flat 4</small>', 'knock')]] },
    { id: 'n08', at: '#lesson', stay: 500, do: [['sheets', pop('pdf', '<img src="a/sheet.webp" alt="">', 'paper')]] },
    { id: 'n09', at: '#tools', do: [['tools', lit([0, 1])]] },
    { id: 'n10', at: '#chill', stay: 600, do: [['radio', lit([0])], ['games.', lit([1, 2])], ['counts', pop('box pr', '<b>practice today</b><p>2 hours</p><u>0 minutes. nice try.</u>', 'win')], ["doesn't,", then('b', 'oops')]] },
    { id: 'n11', at: '#end', do: [['day', function () { $('#end .btn').classList.add('hey'); }]] }
  ];

  /* ---------- his words at the bottom ---------- */
  var S = null, bar = null, go = $('#go');
  function build() {
    if (bar) return; bar = document.createElement('div'); bar.className = 'g-bar';
    bar.innerHTML = '<p aria-hidden="true"><span></span></p><em role="status"></em><div><button type="button" class="mute" aria-pressed="false">Sound is on</button><button type="button" class="free">Let me look around</button></div>'; document.body.appendChild(bar);
    $('.mute', bar).addEventListener('click', function () { mute = !mute; if (out) out.gain.setTargetAtTime(mute ? 0 : 1, ctx.currentTime, .03); this.textContent = mute ? 'Sound is off' : 'Sound is on'; this.setAttribute('aria-pressed', mute); });
    $('.free', bar).addEventListener('click', function () { end('taken'); });
  }
  function chunks(t) {   // one thought per screen, two lines at most
    var o = []; (t.match(/[^.?]+[.?]+/g) || [t]).forEach(function (s) { s = s.trim(); if (o.length && o[o.length - 1].length + s.length < 46) o[o.length - 1] += ' ' + s; else o.push(s); });
    return o.reduce(function (r, s) { if (s.length < 80) return r.concat(s); var p = ['']; s.match(/[^,]+,?/g).forEach(function (x) { x = x.trim(); var l = p.length - 1; if (p[l] && p[l].length + x.length > 62) p.push(x); else p[l] += (p[l] ? ' ' : '') + x; }); return r.concat(p); }, []);
  }
  function say(c, w) { var o = $('span', bar), W = c.split(' '); o.innerHTML = W.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(' '); $('em', bar).textContent = c; $$('i', o).forEach(function (e, k) { if (CALM) e.className = 's'; else later(function () { e.className = 's'; }, Math.max(0, w[k] - w[0]) * 1000); }); }

  /* ---------- the wheel ---------- */
  function goal(e) { var r = e.getBoundingClientRect(), room = innerHeight - bar.offsetHeight - 12; return Math.max(0, Math.min(scrollY + r.top - 12 - Math.max(0, (room - r.height) / 2), root.scrollHeight - innerHeight)); }
  function move(e) {
    cancelAnimationFrame(S.raf); var me = S, from = scrollY, to = e ? goal(e) : 0, d = Math.max(600, Math.min(1300, 480 + Math.abs(to - from) * .45)), t0 = performance.now(); if (CALM || Math.abs(to - from) < 2) { scrollTo(0, to); return 0; }
    (function f(t) { if (S !== me) return; var k = Math.min(1, Math.max(0, (t - t0) / d)), s = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scrollTo({ top: from + ((e ? goal(e) : 0) - from) * s, behavior: 'instant' }); if (k < 1) S.raf = requestAnimationFrame(f); })(t0); return d;
  }
  function later(f, ms) { var me = S; me.T.push(setTimeout(function () { if (S === me) f(); }, ms)); }
  function unlit() { $$('.lit').forEach(function (e) { e.classList.remove('lit'); }); $('#end .btn').classList.remove('hey'); }
  function clear() { S.T.forEach(clearTimeout); S.T = []; }

  function play(i) {
    var me = S, s = STOPS[i]; if (!s) return end('end'); S.i = i; clear(); unpop(); unlit(); root.classList.toggle('top', !!s.top); if (STOPS[i + 1]) load(STOPS[i + 1].id);
    var e = s.at && $(s.at); if (e) e.classList.add('lit'); if (s.set) s.set(); var d = move(e), v = e && $('video', e); if (v) { try { v.currentTime = 0; } catch (x) {} if (!CALM) { var p = v.play(); if (p) p.catch(function () {}); } }
    later(function () {
      ready(s.id).then(function () {
        if (S !== me || S.i !== i || S.n) return; var t = L[s.id], W = t.split(' '), tm = TM[s.id], wi = 0, seen = {};
        S.n = snd(s.id, VOICE);
        chunks(t).forEach(function (c) { var k = c.split(' ').length, w = tm.slice(wi, wi + k); later(function () { say(c, w); }, Math.max(0, w[0] - .04) * 1000); wi += k; });
        (s.do || []).forEach(function (x) { var k = W.indexOf(x[0]); if (k > -1) later(x[1], Math.max(0, (tm[k] + (x[3] || 0)) * 1000 - 30)); });
        later(function () { S.n = null; play(i + 1); }, tm[W.length] * 1000 + 380 + (s.stay || 0));
      });
    }, Math.max(250, d * .75));
  }
  function start() {
    if (S) return; wake(); build(); S = { T: [], i: 0, fx: [] }; SFX.forEach(load); root.classList.add('on'); bar.offsetWidth; bar.classList.add('on');
    ready('start').then(function () { if (S) fx('start'); }); later(function () { play(0); }, on() ? 650 : 900);
  }
  function hush() { if (!S) return; S.fx.concat(S.n || []).forEach(function (x) { try { x.g.gain.setTargetAtTime(0, ctx.currentTime, .03); x.s.stop(ctx.currentTime + .2); } catch (e) {} }); S.fx = []; S.n = null; }
  function end(why) {
    if (!S) return; var last = S.i; hush(); unpop(); clear(); cancelAnimationFrame(S.raf); unlit(); S = null; root.classList.remove('on', 'top'); bar.classList.remove('on'); $('.chat').setAttribute('data-n', 9); $$('#side div').forEach(function (e) { e.className = ''; }); $('#goT').textContent = 'Show me again';
    if (why === 'end') { var b = $('#end .btn'); b.classList.add('hey'); setTimeout(function () { b.classList.remove('hey'); }, 6000); } return last;
  }
  var y0 = 0, last = 0, NO = { passive: false };
  function shake() { if (Date.now() - last < 900) return; last = Date.now(); var b = $('.free', bar); b.classList.remove('no'); b.offsetWidth; b.classList.add('no'); }
  addEventListener('wheel', function (e) { if (S && !e.ctrlKey) { if (e.cancelable) e.preventDefault(); shake(); } }, NO);
  addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', function (e) { if (S && e.touches.length < 2) { if (e.cancelable) e.preventDefault(); if (Math.abs(e.touches[0].clientY - y0) > 14) shake(); } }, NO);
  addEventListener('keydown', function (e) { if (!S) return; if (e.key === 'Escape') return end('taken'); if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(e.key) || e.key === ' ' && !/^(BUTTON|A)$/.test(document.activeElement.tagName)) { e.preventDefault(); shake(); } });
  addEventListener('resize', function () { if (S && STOPS[S.i].at) move($(STOPS[S.i].at)); });
  document.addEventListener('visibilitychange', function () { if (!S) return; if (document.hidden) { clear(); hush(); } else { var i = S.i; later(function () { play(i); }, 400); } });   // gone to another tab: he waits and says the line again

  go.addEventListener('click', start); ['start', 'n01', 'n02'].forEach(load);
  window.ncGuide = { stops: STOPS, len: function (i) { var t = TM[STOPS[i].id]; return t[t.length - 1]; }, start: start, end: end, jump: function (i) { if (!S) start(); clear(); hush(); play(i); }, get state() { return S && { i: S.i, id: STOPS[S.i].id, voice: !!S.n, ctx: ctx && ctx.state, text: $('span', bar).textContent }; }, loaded: function () { return Object.keys(buf).filter(function (k) { return buf[k].a; }); } };
})();
