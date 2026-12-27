/* ============================================================
   OPEN MIC (Dec 2026). The visitor writes a real 25-second song in about four minutes, hears it on the
   café's stage, then can finish it inside. Started by the home page's big button (openmic-home.js) or by a
   friend's link (#song=...). Everything happens in this page: no account, no upload, the microphone (only for
   "hum it") is analysed here and never recorded.
   Piano: Salamander Grand Piano by Alexander Holm, CC BY 3.0. All other sounds are our own mixes.
   Built by openmic/build.py: {"moods":{"good":{"bpm":96,"ch":["G","D","Em","C"],"end":"G","pads":[67,69,71,74,76],"pent":[2,4,7,9,11],"tri":[[7,11,2],[2,6,9],[4,7,11],[0,4,7]],"home":[7,11,2],"notes":[54,55,57,59,60,62,64,66,67,69,71,72,74,76,78,79,81,83,84,86,88,90,91]},"heavy":{"bpm":72,"ch":["Cm","Ab","Eb","Bb"],"end":"Eb","pads":[67,70,72,75,77],"pent":[0,3,5,7,10],"tri":[[0,3,7],[8,0,3],[3,7,10],[10,2,5]],"home":[3,7,10],"notes":[55,56,58,60,62,63,65,67,68,70,72,74,75,77,79,80,82,84,86,87,89,91]},"restless":{"bpm":112,"ch":["Em","C","G","D"],"end":"Em","pads":[64,67,69,71,74],"pent":[2,4,7,9,11],"tri":[[4,7,11],[0,4,7],[7,11,2],[2,6,9]],"home":[4,7,11],"notes":[52,54,55,57,59,60,62,64,66,67,69,71,72,74,76,78,79,81,83,84,86,88,90,91]},"miss":{"bpm":80,"ch":["Am","F","C","G"],"end":"C","pads":[67,69,72,74,76],"pent":[0,2,4,7,9],"tri":[[9,0,4],[5,9,0],[0,4,7],[7,11,2]],"home":[0,4,7],"notes":[55,57,59,60,62,64,65,67,69,71,72,74,76,77,79,81,83,84,86,88,89,91]}},"durs":{"fx_cafe":24.0,"fx_chalk":2.2,"fx_claps":7.9,"fx_count":0.3,"fx_move":1.6,"fx_paper":0.35,"fx_switch":0.5,"fx_tap":0.09,"fx_thud":1.3,"good_bed":13.3,"good_end":8.1,"good_full":13.3,"good_sing":48.4,"good_tap":48.4,"good_verse":13.3,"heavy_bed":16.6333,"heavy_end":8.9333,"heavy_full":16.6333,"heavy_sing":46.3,"heavy_tap":46.3,"heavy_verse":16.6333,"miss_bed":15.3,"miss_end":8.6,"miss_full":15.3,"miss_sing":46.3,"miss_tap":46.3,"miss_verse":15.3,"restless_bed":11.8714,"restless_end":7.7429,"restless_full":11.8714,"restless_sing":50.5,"restless_tap":50.5,"restless_verse":11.8714,"a01":2.7528,"a02":4.1617,"a03":2.7549,"a04":2.9744,"a05":1.6724,"b01":2.286,"b03":4.2116,"b0g":2.2111,"b0h":1.7921,"b0m":2.8796,"b0r":2.4207,"c01":4.3014,"c02":5.778,"c03":2.6551,"c04":2.24,"c05":2.127,"c06":2.32,"c07":2.1329,"c08":3.6429,"c09":1.9866,"d01":1.3481,"d02":0.9739,"d03":5.4637,"d04":4.5857,"d05":3.2887,"d06":2.9,"d07":2.7898,"d08":2.6837,"e01":2.9145,"e02":2.32,"f01":4.403,"f02":1.9946,"f03":3.1491,"f04":2.9745,"g01":6.7135,"g02":6.5163,"k01":1.9916,"k02":2.5151,"k03":2.4955,"k04":2.65,"s01":4.5059,"s02":1.8426,"v01":3.9372,"v02":1.73,"lesson":21.58},"talk":{"a01":2.353,"a02":3.762,"a03":2.355,"a04":2.574,"a05":1.272,"b01":1.886,"b0g":1.811,"b0h":1.392,"b0r":2.021,"b0m":2.48,"b03":3.812,"c01":3.901,"c02":5.378,"c03":2.255,"c04":1.84,"c05":1.727,"c06":1.92,"c07":1.733,"c08":3.243,"c09":1.587,"d01":0.948,"d02":0.574,"d03":5.064,"d04":4.186,"d05":2.889,"d06":2.5,"d07":2.39,"d08":2.284,"e01":2.515,"e02":1.92,"f01":3.353,"f02":1.545,"f03":2.699,"f04":2.525,"g01":6.314,"g02":6.116,"k01":1.592,"k02":2.115,"k03":2.095,"k04":2.25,"s01":4.106,"s02":1.443,"v01":3.537,"v02":1.33}} and {"a01":"Okay. Then let's write one.","a02":"This is my café. It's open mic night, and somebody just cancelled at nine.","a03":"So you're on. In about four minutes.","a04":"I know. That's fine. Come sit down, we'll make one.","a05":"You don't have a song, do you.","b01":"First question. How was today?","b0g":"Nice. That's what a good day sounds like.","b0h":"Yeah. That sounds about right.","b0r":"Two in the morning and wide awake. I know that one.","b0m":"Okay. Don't text them. Write this instead.","b03":"Those four chords are yours now. The whole song sits on top of them.","c01":"Now the melody. This is the part everybody says they can't do.","c02":"So tap the bowls. Four or five taps, any order. I already took the wrong notes off the table.","c03":"Stuck? Follow the light.","c04":"Give me a few more. At least three.","c05":"There it is. You just wrote a melody.","c06":"Hum anything. I'll count you in.","c07":"You hummed that. I just wrote it down.","c08":"I didn't catch that one. Try it a little louder, or just tap the bowls.","c09":"Go again. We've got time.","d01":"Let's hear it as a full line.","d02":"And again.","d03":"Yeah. It got boring. This is where most songs die, and it's where people decide they have no talent.","d04":"But there's a move for this. It's in one of my lessons. Watch, it's twenty seconds.","d05":"Your turn. Take bar three, and move it up or down.","d06":"Good. Now bar four. Pick how it lands.","d07":"Okay. Listen to it now.","d08":"That's a chorus. And you fixed it yourself.","e01":"It's almost nine. What do I write on the board?","e02":"That's a good title. Come on, you're up.","f01":"Okay, everyone. This next one has never been played before.","f02":"Wait. You wrote that?","f03":"Four minutes ago, you told me you didn't have a song.","f04":"And nobody cancelled, by the way. I saved you the slot.","g01":"So that's your hook. What's left is the words, a second part, and a real recording. I'll show you all of it, in order.","g02":"The first seven days are free. Finish this one. And if it's not for you, leave. The song stays yours.","k01":"Good. I'll leave the stage light on.","k02":"This is the only boring part. I promise.","k03":"No rush. Your song's still on the table.","k04":"Now we finish it. Welcome to the café.","s01":"It's yours. Send it to someone, and don't tell them who wrote it until the end.","s02":"You're back. Your song's still here.","v01":"Somebody wrote this one here, in about four minutes. Have a listen.","v02":"So. Do you want to write one?"} and 098e9f are filled in there. Edit openmic/src/, not the built file.
   ============================================================ */
(function () {
  'use strict';
  if (window.OpenMic) return;
  var ME = document.currentScript.src, A = ME.replace(/openmic\.js.*$/, 'openmic/'), VER = '?v=098e9f';
  var DATA = {"moods":{"good":{"bpm":96,"ch":["G","D","Em","C"],"end":"G","pads":[67,69,71,74,76],"pent":[2,4,7,9,11],"tri":[[7,11,2],[2,6,9],[4,7,11],[0,4,7]],"home":[7,11,2],"notes":[54,55,57,59,60,62,64,66,67,69,71,72,74,76,78,79,81,83,84,86,88,90,91]},"heavy":{"bpm":72,"ch":["Cm","Ab","Eb","Bb"],"end":"Eb","pads":[67,70,72,75,77],"pent":[0,3,5,7,10],"tri":[[0,3,7],[8,0,3],[3,7,10],[10,2,5]],"home":[3,7,10],"notes":[55,56,58,60,62,63,65,67,68,70,72,74,75,77,79,80,82,84,86,87,89,91]},"restless":{"bpm":112,"ch":["Em","C","G","D"],"end":"Em","pads":[64,67,69,71,74],"pent":[2,4,7,9,11],"tri":[[4,7,11],[0,4,7],[7,11,2],[2,6,9]],"home":[4,7,11],"notes":[52,54,55,57,59,60,62,64,66,67,69,71,72,74,76,78,79,81,83,84,86,88,90,91]},"miss":{"bpm":80,"ch":["Am","F","C","G"],"end":"C","pads":[67,69,72,74,76],"pent":[0,2,4,7,9],"tri":[[9,0,4],[5,9,0],[0,4,7],[7,11,2]],"home":[0,4,7],"notes":[55,57,59,60,62,64,65,67,69,71,72,74,76,77,79,81,83,84,86,88,89,91]}},"durs":{"fx_cafe":24.0,"fx_chalk":2.2,"fx_claps":7.9,"fx_count":0.3,"fx_move":1.6,"fx_paper":0.35,"fx_switch":0.5,"fx_tap":0.09,"fx_thud":1.3,"good_bed":13.3,"good_end":8.1,"good_full":13.3,"good_sing":48.4,"good_tap":48.4,"good_verse":13.3,"heavy_bed":16.6333,"heavy_end":8.9333,"heavy_full":16.6333,"heavy_sing":46.3,"heavy_tap":46.3,"heavy_verse":16.6333,"miss_bed":15.3,"miss_end":8.6,"miss_full":15.3,"miss_sing":46.3,"miss_tap":46.3,"miss_verse":15.3,"restless_bed":11.8714,"restless_end":7.7429,"restless_full":11.8714,"restless_sing":50.5,"restless_tap":50.5,"restless_verse":11.8714,"a01":2.7528,"a02":4.1617,"a03":2.7549,"a04":2.9744,"a05":1.6724,"b01":2.286,"b03":4.2116,"b0g":2.2111,"b0h":1.7921,"b0m":2.8796,"b0r":2.4207,"c01":4.3014,"c02":5.778,"c03":2.6551,"c04":2.24,"c05":2.127,"c06":2.32,"c07":2.1329,"c08":3.6429,"c09":1.9866,"d01":1.3481,"d02":0.9739,"d03":5.4637,"d04":4.5857,"d05":3.2887,"d06":2.9,"d07":2.7898,"d08":2.6837,"e01":2.9145,"e02":2.32,"f01":4.403,"f02":1.9946,"f03":3.1491,"f04":2.9745,"g01":6.7135,"g02":6.5163,"k01":1.9916,"k02":2.5151,"k03":2.4955,"k04":2.65,"s01":4.5059,"s02":1.8426,"v01":3.9372,"v02":1.73,"lesson":21.58},"talk":{"a01":2.353,"a02":3.762,"a03":2.355,"a04":2.574,"a05":1.272,"b01":1.886,"b0g":1.811,"b0h":1.392,"b0r":2.021,"b0m":2.48,"b03":3.812,"c01":3.901,"c02":5.378,"c03":2.255,"c04":1.84,"c05":1.727,"c06":1.92,"c07":1.733,"c08":3.243,"c09":1.587,"d01":0.948,"d02":0.574,"d03":5.064,"d04":4.186,"d05":2.889,"d06":2.5,"d07":2.39,"d08":2.284,"e01":2.515,"e02":1.92,"f01":3.353,"f02":1.545,"f03":2.699,"f04":2.525,"g01":6.314,"g02":6.116,"k01":1.592,"k02":2.115,"k03":2.095,"k04":2.25,"s01":4.106,"s02":1.443,"v01":3.537,"v02":1.33}}, L = {"a01":"Okay. Then let's write one.","a02":"This is my café. It's open mic night, and somebody just cancelled at nine.","a03":"So you're on. In about four minutes.","a04":"I know. That's fine. Come sit down, we'll make one.","a05":"You don't have a song, do you.","b01":"First question. How was today?","b0g":"Nice. That's what a good day sounds like.","b0h":"Yeah. That sounds about right.","b0r":"Two in the morning and wide awake. I know that one.","b0m":"Okay. Don't text them. Write this instead.","b03":"Those four chords are yours now. The whole song sits on top of them.","c01":"Now the melody. This is the part everybody says they can't do.","c02":"So tap the bowls. Four or five taps, any order. I already took the wrong notes off the table.","c03":"Stuck? Follow the light.","c04":"Give me a few more. At least three.","c05":"There it is. You just wrote a melody.","c06":"Hum anything. I'll count you in.","c07":"You hummed that. I just wrote it down.","c08":"I didn't catch that one. Try it a little louder, or just tap the bowls.","c09":"Go again. We've got time.","d01":"Let's hear it as a full line.","d02":"And again.","d03":"Yeah. It got boring. This is where most songs die, and it's where people decide they have no talent.","d04":"But there's a move for this. It's in one of my lessons. Watch, it's twenty seconds.","d05":"Your turn. Take bar three, and move it up or down.","d06":"Good. Now bar four. Pick how it lands.","d07":"Okay. Listen to it now.","d08":"That's a chorus. And you fixed it yourself.","e01":"It's almost nine. What do I write on the board?","e02":"That's a good title. Come on, you're up.","f01":"Okay, everyone. This next one has never been played before.","f02":"Wait. You wrote that?","f03":"Four minutes ago, you told me you didn't have a song.","f04":"And nobody cancelled, by the way. I saved you the slot.","g01":"So that's your hook. What's left is the words, a second part, and a real recording. I'll show you all of it, in order.","g02":"The first seven days are free. Finish this one. And if it's not for you, leave. The song stays yours.","k01":"Good. I'll leave the stage light on.","k02":"This is the only boring part. I promise.","k03":"No rush. Your song's still on the table.","k04":"Now we finish it. Welcome to the café.","s01":"It's yours. Send it to someone, and don't tell them who wrote it until the end.","s02":"You're back. Your song's still here.","v01":"Somebody wrote this one here, in about four minutes. Have a listen.","v02":"So. Do you want to write one?"};
  var DEV = /^(localhost|127\.0\.0\.1|192\.168\.)/.test(location.hostname), Q = new URLSearchParams(location.search);
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, TOUCH = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var PAD = .1, SL = 2.1, FAST = DEV ? +Q.get('omfast') || 1 : 1, SITE = 'https://noodlecafemusic.com/', FONT = 'https://fonts.googleapis.com/css2?family=Covered+By+Your+Grace&display=swap';
  var MOODS = {
    good: { t: 'Good, actually', s: 'warm and bright', line: 'b0g', names: ['Good for Once', 'Windows Down', 'Leave It Like This'], hint: [[0, 1], [1, 2], [2, 4], [3, 3]] },
    heavy: { t: 'Kind of heavy', s: 'slow and low', line: 'b0h', names: ['Heavier Than It Looks', 'Tuesday Rain', 'Carry It Home'], hint: [[0, 2], [1, 3], [1.5, 2], [2, 1], [3, 0]] },
    restless: { t: 'Restless', s: 'late and wide awake', line: 'b0r', names: ['2 A.M. Again', 'Can\'t Sit Still', 'Last Train'], hint: [[0, 4], [.5, 3], [1.5, 2], [2, 3], [2.5, 1]] },
    miss: { t: 'I miss someone', s: 'quiet and close', line: 'b0m', names: ['Still Up, Thinking', 'Your Side of the Table', 'Not Texting You'], hint: [[0, 0], [.5, 1], [1, 2], [1.5, 3], [2.5, 2]] }
  };

  /* ============================================================
     THE DRAWN WORLD. Pencil on paper. Two canvases: the scene under the page's own text and buttons, and the ink
     on top of it (outlines, notes, bowls). Everything is redrawn a few times a second with a shaky hand.
     ============================================================ */
  var D = (function () {
    var INK = '#141216', PINK = '#E8336F', NOOD = '#F6D77A', GREY = '#bdb8c0', HAND = '"Covered By Your Grace"', HD = {"sit1":[480,600,240,334,0],"sit2":[480,600,240,306,0],"walk1":[480,660,240,232,0],"walk2":[480,660,240,232,0],"back":[480,660,240,232,0],"b_me":[480,660,240,232,0],"b_me_c":[480,660,240,232,0],"b_drum_c":[620,660,310,232,0],"b_bass_c":[520,660,240,232,0],"b_str_c":[480,660,240,232,0],"b_voice_c":[480,660,240,232,0],"m_good":[480,480,240,252,0],"m_heavy":[480,480,240,302,0],"m_restless":[480,480,240,252,0],"m_miss":[480,480,240,252,0],"t_open":[480,540,240,236,0],"t_b":[480,540,240,236,0],"t_smile":[480,540,240,236,0],"t_listen":[480,540,240,236,0],"t_half":[480,540,240,236,0],"t_sad":[480,540,240,236,0],"t_wow":[480,540,240,236,0],"t_look":[480,540,240,236,0],"st_c":[480,660,240,232,0],"st_c_b":[480,660,240,232,0],"sit2_b":[480,600,240,306,0],"m_good_b":[480,480,240,252,0],"m_heavy_b":[480,480,240,302,0],"m_restless_b":[480,480,240,252,0],"m_miss_b":[480,480,240,252,0],"b_drum_c_b":[620,660,310,232,0],"b_bass_c_b":[520,660,240,232,0],"b_str_c_b":[480,660,240,232,0],"b_me_m":[480,660,240,232,0],"b_me_c_m":[480,660,240,232,0],"b_voice_c_m":[480,660,240,232,0]}, IM = {}, WAIT = {}, W = 0, H = 0, k = 1, u = 1, port = false, BOIL = 0, T = 0, sg, ig, SN = null, fastT = 0, seeds = 0, HUE = { good: '#F2B705', heavy: '#2F6FDE', restless: '#E4572E', miss: '#8E5BD0' };
    function rnd(s) { var a = (s * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function cl(x, a, b) { return Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x)); }
    function pr(t, a, d) { return cl((t - a) / d); }
    function st(p, n) { return Math.floor(p * n + 1e-6) / n; }          // on "twos", like drawn frames
    function ez(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
    function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
    function size(w, h, a, b) {
      W = w; H = h; port = W / H < 1; u = port ? Math.min(H / 1500, W / 760) : Math.min(H / 1080, W / 1500); k = Math.min(2, window.devicePixelRatio || 1); if (W * H * k * k > 3.4e6) k = Math.max(1, Math.sqrt(3.4e6 / W / H)); TC = {}; if (SN) SN.fresh = true;
      if (a) { [a, b].forEach(function (c) { c.width = Math.round(W * k); c.height = Math.round(H * k); }); sg = a.getContext('2d'); ig = b.getContext('2d'); }
    }
    /* pictures: one file per pose; the three trembling versions are made here */
    function cut(i, n) {
      if (n === 'world' || n === 'tall') return [i]; var f = n === 'cafe' ? Math.min(1, Math.max(W / 1664, H / 928) * k * 1.05) : Math.min(1, Math.max(640 * u, 215) * k / i.height), w = Math.round(i.width * f), h = Math.round(i.height * f), V = [], q, y, x;
      for (q = 0; q < 3; q++) { var r = rnd(q * 7 + 11), P = [0, 1, 2, 3, 4, 5].map(function () { return r() * 6.28; }), a = mk(w, h), b = mk(w, h), ga = a.getContext('2d'), gb = b.getContext('2d'), A1 = 1.15 * Math.min(1, w / 420), wob = function (v, o) { return (Math.sin(v / 19 + P[o]) + Math.sin(v / 41 + P[o + 1]) + Math.sin(v / 9.5 + P[o + 2]) * .45) * A1 * .62; }; for (y = 0; y < h; y += 3) ga.drawImage(i, 0, y / f, i.width, 3 / f, wob(y, 0), y, w, 3); for (x = 0; x < w; x += 3) gb.drawImage(a, x, 0, 3, h, x, wob(x, 3), 3, h); a.width = 1; V.push(b); } return V;
    }
    function need(a) { if (!W) size(window.innerWidth, window.innerHeight); return Promise.all(a.map(function (n) { return IM[n] ? 1 : WAIT[n] || (WAIT[n] = new Promise(function (ok) { var i = new Image(), end = function () { delete WAIT[n]; ok(); }; i.onload = function () { IM[n] = cut(i, n); end(); }; i.onerror = end; i.src = A + 'd/' + n + '.webp' + VER; })); })); }
    function drop(re) { Object.keys(IM).forEach(function (n) { if (re.test(n)) { IM[n].forEach(function (c) { if (c.getContext) c.width = 1; }); delete IM[n]; } }); }
    /* pencil strokes, and the one way anything appears: a clean circle opens */
    function out(p) { return 1 - Math.pow(1 - p, 3); }
    function open(c, p, b, fn, o) { if (p <= 0) return; if (p >= 1) return fn(c); o = o || {}; var x = o.c ? o.c[0] : b[0] + b[2] / 2, y = o.c ? o.c[1] : b[1] + b[3] / 2, R = o.c ? far(x, y) * ez(p) : Math.hypot(b[2], b[3]) / 2 * out(p); c.save(); c.beginPath(); c.arc(x, y, R, 0, 7); c.clip(); fn(c); c.restore(); if (o.c) edge(c, x, y, R); }
    function far(x, y) { return Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 10; }
    function edge(c, x, y, R) { c.save(); round(c, port ? 5 : 7, PINK); c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.restore(); }
    function zig(b, gap, ang, seed) { var r = rnd(seed), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, ca = Math.cos(ang), sa = Math.sin(ang), P = [], i, s = 1, hw = Math.abs(ca) * b[2] / 2 + Math.abs(sa) * b[3] / 2, hh = Math.abs(sa) * b[2] / 2 + Math.abs(ca) * b[3] / 2, n = Math.ceil(2 * hh / gap) + 1; for (i = 0; i <= n; i++) { var y = -hh + i * gap + (r() - .5) * gap * .5, e = hw * (1.02 + r() * .06); s = -s; [[-e * s, y - gap * .2], [e * s, y + gap * .35]].forEach(function (p) { P.push([cx + p[0] * ca - p[1] * sa, cy + p[0] * sa + p[1] * ca]); }); } return P; }
    function run(g, P, p) { var L = 0, i, d = []; for (i = 1; i < P.length; i++) { d[i] = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) || .001; L += d[i]; } L *= p; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (i = 1; i < P.length && L > 0; i++) { var f = Math.min(1, L / d[i]), x = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, y = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f; g.quadraticCurveTo((P[i - 1][0] + x) / 2 + (P[i][1] - P[i - 1][1]) * .02, (P[i - 1][1] + y) / 2 - (P[i][0] - P[i - 1][0]) * .02, x, y); L -= d[i]; } g.stroke(); }
    function round(g, w, c) { g.lineCap = g.lineJoin = 'round'; g.lineWidth = w; if (c) g.strokeStyle = c; }
    /* coloured pencil, with the paper showing through */
    var GR = null, TC = {}; function grain() { if (GR) return GR; var n = 256, g = mk(n, n), x = g.getContext('2d'), d = x.createImageData(n, n), r = rnd(77), a = [], i; for (i = 0; i < n * n; i++) a[i] = r(); for (i = 0; i < n * n; i++) d.data[i * 4 + 3] = cl(((a[i] + a[(i + 1) % (n * n)] + a[(i + n) % (n * n)] + a[(i + n + 1) % (n * n)]) / 4 - .47) * 5.2) * 205; x.putImageData(d, 0, 0); return GR = g; }
    function tint(key, w, h, col, p, o) {
      o = o || {}; var kk = key + col + Math.round(w) + '|' + BOIL, c, g, i, z = Math.max(.55, u * 1.25); if (p >= 1 && TC[kk]) return TC[kk]; c = mk(w * k, h * k); g = c.getContext('2d'); g.scale(k, k); for (i = 0; i < (o.pass || 3); i++) { g.globalAlpha = (o.a || .62) * [1, .75, .6][i]; round(g, 9 * z * [1, .8, .65][i], col); run(g, zig([-8, -8, w + 16, h + 16], (o.gap || 9) * z * [1, 1.3, 1.7][i], -.75 + [0, .16, -.22][i], 50 + i * 5 + BOIL), cl(st(p, 15) * (o.pass || 3) - i)); }
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out'; g.fillStyle = g.createPattern(grain(), 'repeat'); g.fillRect(0, 0, c.width, c.height); if (p >= 1) TC[kk] = c; return c;
    }
    /* ---- the hero's noodle: one strand on top of the head, always moving. It hangs when the song is boring. ---- */
    var tf = { a: 0, v: 0, d: 0, to: 0 }, TP = [[7, -168], [24, -196], [6, -216], [-2, -238], [16, -253], [43, -251], [54, -237], [49, -221]];
    function spring(dt) { var n = Math.min(8, Math.ceil(dt / .012)), i; for (i = 0; i < n; i++) { tf.v += (-150 * tf.a - 6.5 * tf.v) * dt / n; tf.a += tf.v * dt / n; } tf.a = cl(tf.a, -1.1, 1.1); tf.d += (tf.to - tf.d) * (1 - Math.exp(-dt * 5)); }
    function noodle(g, x, y, s, col) {
      var r = rnd(BOIL * 5 + 3), P = [], i, px = TP[0][0], py = TP[0][1], b = tf.a + Math.sin(T * 1.7) * .05; P.push([x + px * s, y + py * s]); for (i = 1; i < TP.length; i++) { var th = b * (.35 + i * .12) + tf.d * (1.25 + i * .17), dx = TP[i][0] - TP[i - 1][0], dy = TP[i][1] - TP[i - 1][1], q = 1 + tf.d * .2; px += (dx * Math.cos(th) - dy * Math.sin(th)) * q; py += (dx * Math.sin(th) + dy * Math.cos(th)) * q; P.push([x + (px + (r() - .5) * 1.6) * s, y + (py + (r() - .5) * 1.6) * s]); }
      [[16, INK], [6.6, col ? NOOD : '#fff']].forEach(function (z) { round(g, z[0] * s, z[1]); g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (i = 1; i < P.length - 1; i++) g.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); g.lineTo(P[P.length - 1][0], P[P.length - 1][1]); g.stroke(); });
    }
    function spr(g, n, cx, by, h, o) {
      o = o || {}; var V = IM[n]; if (!V) return; var i = V[BOIL % V.length], w = i.width * h / i.height, q = HD[n]; g.save(); g.translate(cx, by); if (o.rot) g.rotate(o.rot); g.scale(o.sx || 1, o.sy || 1); if (o.a !== undefined) g.globalAlpha = o.a; g.drawImage(i, -w / 2, -h, w, h); if (q && /^(sit|walk|back|b_me|m_|t_|st_)/.test(n)) noodle(g, (q[2] - q[0] / 2) * h / q[1], q[3] * h / q[1] - h + (n[0] === 'm' ? 26 * h / q[1] * -1 + 0 : 0), h / q[1] * (n[0] === 'm' ? .85 : 1), /^(b_me_c|st_c)/.test(n)); g.restore();
    }
    function blink(n, t, ph) { var q = (t + ph) % 3.7; return (q < .14 || (q > .3 && q < .4 && ph > 2)) && IM[n + '_b'] ? n + '_b' : n; }
    function hand(g, s, x, y, z, o) {   // handwriting, letter by letter, never perfectly still
      o = o || {}; var n = Math.ceil(s.length * cl(o.p === undefined ? 1 : o.p)), i, r = rnd((o.seed || 1) * 97 + BOIL * 13); g.save(); g.font = z + 'px ' + HAND; g.fillStyle = o.col || INK; g.textBaseline = 'alphabetic'; var w = g.measureText(s).width; if (o.max && w > o.max) { z *= o.max / w; g.font = z + 'px ' + HAND; w = o.max; } if (o.al !== 'l') x -= w / 2;
      for (i = 0; i < n; i++) { var q = g.measureText(s.slice(0, i)).width; g.save(); g.translate(x + q + (r() - .5) * z * .018, y + (r() - .5) * z * .028); g.rotate((r() - .5) * .035); if (o.halo) { round(g, z * .3, o.halo); g.strokeText(s[i], 0, 0); } g.fillText(s[i], 0, 0); if (o.bold) { round(g, z * o.bold, g.fillStyle); g.strokeText(s[i], 0, 0); } g.restore(); } g.restore(); return w;
    }
    function rough(g, P, o) { o = o || {}; var r = rnd((o.seed || 1) * 31 + BOIL * 7), t, i, q, j = o.j === undefined ? 1.9 : o.j; g.save(); for (t = 0; t < (o.pass || 2); t++) { round(g, (o.w || 3) * (t ? .55 : 1), o.col || INK); g.beginPath(); for (i = 0; i < P.length; i++) { var a = P[i]; if (!i) g.moveTo(a[0] + (r() - .5) * j, a[1] + (r() - .5) * j); else { var b = P[i - 1], n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / 58)); for (q = 1; q <= n; q++) g.lineTo(b[0] + (a[0] - b[0]) * q / n + (r() - .5) * j, b[1] + (a[1] - b[1]) * q / n + (r() - .5) * j); } } g.stroke(); } g.restore(); }
    function rect(x, y, w, h, e) { e = e || 0; return [[x - e, y], [x + w + e, y], [x + w, y - e], [x + w, y + h + e], [x + w + e, y + h], [x - e, y + h], [x, y + h + e], [x, y - e]]; }
    function lw() { return port ? 2.7 : Math.max(2.6, 4.6 * u); }
    function sayTop() { return H - (port ? 128 : Math.max(98, H * .176)); }

    /* ---------- scenes (drawn under the page's text) ---------- */
    var SC = {}, AT = null;
    SC.blank = function (g) { AT = null; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); };
    /* the first picture: the headline of the page is still there, everything else is paper, and somebody small sits under it */
    function hg(o) { var by = sayTop() - (port ? 26 : 30 * u), h = Math.min(400 * u, by - o.low - 14); return { by: by, fig: Math.max(90, h) }; }
    SC.home = function (g, t, o) {
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); var G = hg(o); AT = [W / 2, G.by - G.fig * .5]; hand(g, 'You need a song.', W / 2, o.em[1] + o.em[3] * .86, o.em[3] * 1.16, { p: pr(t, .5, .6), col: PINK, seed: 3, bold: .012, max: W - 40 }); spr(g, t > 1.5 ? blink('sit2', t, 3.05) : 'sit1', W / 2, G.by + 18 * u, G.fig);
    };
    /* the café, in ink */
    function cm(o) { var z, x, y; if (port) { z = H / 928; var c = 268 + (770 - 268) * ez(pr(T, o.pan || 1e9, .8)); x = W / 2 - c * z; y = 0; } else { z = Math.max(W / 1664, H / 928); x = (W - 1664 * z) / 2; y = (H - 928 * z) * .4; } return { z: z, x: x, y: y }; }
    var ROWS = [['8:20', 'guy with ukulele'], ['8:40', 'same guy, again'], ['9:00', ''], ['9:20', 'closing, bring soup']], bc = null, QX = [109, 456], QT = [75, 208], QB = [504, 472];
    function board(t, o) {   // the list itself, flat, 900 x 860. t = seconds since it is being written
      bc = bc || mk(900, 860); var g = bc.getContext('2d'), i, a, P = [], y; g.clearRect(0, 0, 900, 860); hand(g, 'open mic tonight', 450, 118, 128, { col: '#fff', seed: 30 }); rough(g, [[110, 150], [790, 146]], { col: '#fff', w: 4, seed: 41, j: 2.4 });
      for (i = 0; i < 4; i++) { if (t < .25 + i * .1) break; y = 250 + i * 172; hand(g, ROWS[i][0], 60, y + 34, 96, { col: i === 2 ? '#ff7fa8' : '#fff', al: 'l', seed: 32 + i }); hand(g, i === 2 ? o.title || '' : ROWS[i][1], 262, y + 34, i === 2 ? 98 : 88, { col: '#fff', al: 'l', seed: 37 + i, max: 590, p: i === 2 ? o.wr : 1 }); }
      if (!o.title || o.typing) rough(g, [[262, 640], [800, 636]], { col: o.ask && Math.floor(T * 2.4) % 2 ? '#fff' : '#ff7fa8', w: o.ask ? 7 : 4, seed: 40, j: 2.4 });
      if (o.ring > 0) { round(g, 12, PINK); for (a = 0; a <= 26; a++) P.push([452 + Math.cos(-2.5 + a * .275) * (425 + a * .8), 604 + Math.sin(-2.5 + a * .275) * (82 + a * .7) + rnd(a + BOIL)() * 4]); run(g, P, ez(o.ring)); } return bc;
    }
    SC.cafe = function (g, t, o) {
      var M = cm(o), V = IM.cafe, i, n = 90; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); if (V) g.drawImage(V[BOIL], M.x, M.y, 1664 * M.z, 928 * M.z); var B = board(9, { ring: o.circ ? pr(T, o.circ, .45) : 0 }), h0 = QB[0] - QT[0], h1 = QB[1] - QT[1], sx = function (q) { return q * h1 / ((1 - q) * h0 + q * h1); };
      for (i = 0; i < n; i++) { var q = i / n, x0 = QX[0] + (QX[1] - QX[0]) * q, w = (QX[1] - QX[0]) / n, tp = QT[0] + (QT[1] - QT[0]) * q, b = QB[0] + (QB[1] - QB[0]) * q, s = sx(q); g.drawImage(B, s * 900, 0, Math.max(1, (sx(q + 1 / n) - s) * 900), 860, M.x + x0 * M.z, M.y + tp * M.z, w * M.z + .6, (b - tp) * M.z); }
      AT = [M.x + 693 * M.z, M.y + 564 * M.z]; spr(g, 'back', M.x + 693 * M.z, M.y + 750 * M.z, 372 * M.z);
    };
    /* the hero at the table. o.face, o.dull (0-3: how boring the song has become) */
    function cloud(g, x, y, w, h, p) { if (p <= 0) return; var r = rnd(5 + BOIL), P = [], i, n = 560, R = 1; for (i = 0; i < n; i++) { var a = i * .52, q = i / n, c = q * 4 % 2, e = c > 1 ? 2 - c : c; if (i % 12 === 0) R = .7 + r() * .6; P.push([x - w / 2 + w * (.1 + .8 * e) + Math.cos(a) * h * .3 * R, y + Math.sin(e * 9.4 + q * 5) * h * .14 + Math.sin(a) * h * .28 * R]); } round(g, Math.max(1.6, 4.4 * u), INK); run(g, P, st(p, 30)); }
    SC.table = function (g, t, o) {
      var G = o.geo ? o.geo() : { top: H * .3, line: H * .7 }, L = G.line, h = Math.min(L - G.top - 26 * u, port ? 470 * u : 455 * u), f = o.face || 't_open', d = o.dull || 0, x = W / 2; AT = [x, L - h * .5]; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); tf.to = o.sad ? .95 : d > 1 ? .5 : 0;
      if (h > 70) spr(g, f === 't_smile' ? (blink('t_b', t, 1.1) && (t + 1.1) % 3.7 < .14 ? 't_listen' : f) : /open|look/.test(f) && (t + 2.2) % 3.7 < .14 ? 't_b' : f, x, L + 2, h, { sy: 1 - (o.nod || 0) * .015 });
      g.fillRect(0, L, W, H - L); rough(g, [[18 * u, L + 2 * u], [W - 18 * u, L - 2 * u]], { w: 7 * u + .6, seed: 5 }); [[.04, 58, .22], [.78, 64, .96], [.64, 300, .94], [.03, 258, .1]].forEach(function (q, i) { rough(g, [[W * q[0], L + q[1] * u], [W * q[2], L + (q[1] - 3) * u]], { w: 2.4 * u + .4, seed: 9 + i, col: '#8f8a94', pass: 1 }); });
      if (o.cl && h > 70) { var ch = h * .3, cy = L - h * .93; cloud(g, x, cy, h * 1.05, ch, pr(T, o.cl, 2.2) * (o.clOut ? 1 - ez(pr(T, o.clOut, .5)) : 1)); if (d > 2 && !o.clOut) for (var i = 0; i < 12; i++) { var r = rnd(i + 3), rx = x + (r() - .5) * h * 1.15, ry = (r() + T * .9) % 1; rough(g, [[rx, cy + ch * .5 + ry * h * .62], [rx - 3, cy + ch * .5 + ry * h * .62 + 13 * u + 3]], { w: 1.6 + u, seed: i, pass: 1 }); } }
    };
    /* the coloured stage, and who stands where. Bulbs: places on the picture, 0..1 */
    var BL = [[.105, .023], [.168, .06], [.2326, .085], [.3047, .1056], [.396, .1218], [.4838, .125], [.583, .1196], [.6887, .0959], [.774, .069], [.839, .0463], [.888, .017]], BP = [[.125, .1273], [.1, .265], [.375, .1586], [.3, .2975], [.5, .3083], [.625, .1586], [.7, .2975], [.875, .1273], [.9, .265]];
    function world(g) { var V = IM[port ? 'tall' : 'world']; if (!V) return; var i = V[0], z = Math.max(W / i.width, H / i.height), w = i.width * z, h = i.height * z; g.drawImage(i, (W - w) / 2, port ? H - h : (H - h) * .5, w, h); }
    function bulb(j) { var iw = port ? 1080 : 1920, ih = port ? 1920 : 1080, z = Math.max(W / iw, H / ih), b = (port ? BP : BL)[j]; return [(W - iw * z) / 2 + b[0] * iw * z, (port ? H - ih * z : (H - ih * z) * .5) + b[1] * ih * z, (port ? 88 : 86) * z]; }
    function band() { if (port) { var h = Math.min(H * .255, W * .52), a = H * .742, b = H * .965; return { b_str: [W * .27, a, h * .96], b_drum: [W * .72, a, h * .96], b_voice: [W * .2, b, h], b_me: [W * .5, b + 2, h * 1.06], b_bass: [W * .81, b, h] }; } var q = Math.min(590 / 1080 * H, W * .315), y = H * .937; return { b_drum: [W * .137, y, q], b_voice: [W * .318, y - q * .012, q], b_me: [W * .4915, y, q], b_bass: [W * .683, y - q * .01, q], b_str: [W * .865, y - q * .01, q] }; }
    var WHO = [['b_str', 'strings', 8], ['b_drum', 'drums', 0], ['b_voice', 'a second voice', 12], ['b_bass', 'bass', 4]];
    function tag(g, s, x, y, seed) { var z = port ? 19 : Math.max(18, 33 * u); g.save(); g.font = z + 'px ' + HAND; var w = g.measureText(s).width + z * .9; x = cl(x, w / 2 + 6, W - w / 2 - 6); g.fillStyle = '#fff'; g.fillRect(x - w / 2, y - z * .82, w, z * 1.22); rough(g, rect(x - w / 2, y - z * .82, w, z * 1.22, 2), { w: 2.4, seed: seed }); hand(g, s, x, y + z * .12, z, { seed: seed }); g.restore(); }
    function player(g, n, z, p, sung, hop, t, i) { var m = SN && SN.o.mood || 'miss', name = n === 'b_bass' ? 'g_' + m + '1_c' : n === 'b_str' ? 'g_' + m + '2_c' : n === 'b_voice' || n === 'b_me' ? n + (sung ? '_c' : '_c_m') : blink(n + '_c', t, i * .9); open(g, p, [z[0] - z[2] * .55, z[1] - z[2] - 8, z[2] * 1.1, z[2] + 20], function (g) { spr(g, name, z[0], z[1], z[2], { sy: 1 - hop * .018, sx: 1 + hop * .008 }); }); }
    /* the chorus: each part of the song draws in somebody who plays it, and then the colours come */
    SC.band = function (g, t, o) {
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); var B = band(), x = o.t0 ? (D.now() - o.t0) / o.beat : -9, on = x >= 0, hop = on && x < 16.4 ? Math.max(0, 1 - (x % 1) * 4) : 0, sung = on && o.sung(x), full = cl((x - 8.6) / 1.9); if (x > 16) full = 1;
      var m = B.b_me; AT = [m[0], m[1] - m[2] * .5]; if (full > 0) open(g, full, 0, world, { c: AT }); WHO.forEach(function (w, i) { if (x >= w[2] - .05) player(g, w[0], B[w[0]], cl((x - w[2] + .05) * o.beat / .5), sung, hop, t, i); });
      if (x < .8) open(g, 1, [m[0] - m[2] * .4, m[1] - m[2], m[2] * .8, m[2] + 20], function (g) { spr(g, 'b_me_m', m[0], m[1], m[2]); }); if (on) open(g, cl(x * o.beat / .5), [m[0] - m[2] * .4, m[1] - m[2], m[2] * .8, m[2] + 20], function (g) { spr(g, sung ? 'b_me_c' : 'b_me_c_m', m[0], m[1], m[2], { sy: 1 - hop * .02 }); });
      WHO.forEach(function (w, i) { if (x >= w[2] + .5 && x < 18) { var q = B[w[0]]; tag(g, w[1], q[0], port ? (i < 2 ? q[1] - q[2] - 6 : q[1] + 3) : q[1] + 14 * u, 90 + i); } }); if (on && x < 18) tag(g, 'your melody', m[0], m[1] + (port ? 5 : 14 * u), 96);
    };
    /* the board, close */
    SC.board = function (g, t, o) {
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); if (!o.g || SN.fresh) { SN.fresh = false; var bot = o.low ? o.low() : H * .6, y0 = port ? 58 : 34 + 20 * u, av = bot - y0, bh = port ? Math.min((W - 84) * .955, Math.max(av * .62, av - Math.max(170, av * .32))) : Math.min(av - 26 - 56 * u, W * .5 * .955), bw = bh / .955; o.g = { x: port ? W / 2 - bw / 2 : H < 480 ? 44 : W * .46 - bw / 2, y: y0, w: bw, h: bh, bot: bot }; }
      var G = o.g, f = 15 * G.w / 460, P = zig([G.x, G.y, G.w, G.h], 9, -.5, 6); g.fillStyle = '#17141a'; g.fillRect(G.x, G.y, G.w, G.h); g.save(); g.beginPath(); g.rect(G.x, G.y, G.w, G.h); g.clip(); round(g, 1.1, 'rgba(255,255,255,.05)'); run(g, P, 1); g.restore(); rough(g, rect(G.x, G.y, G.w, G.h, 4), { w: 4, seed: 61 }); rough(g, rect(G.x - f, G.y - f, G.w + f * 2, G.h + f * 2, 5), { w: 4, seed: 62 }); g.drawImage(board(9, o), G.x + G.w * .03, G.y + G.h * .03, G.w * .94, G.h * .94);
      var h = port ? Math.min(330 * u, G.bot - G.y - G.h - f + 4) : G.h * (H < 480 ? .7 : .86), x = port ? W * .5 : G.x + G.w + f + h * .42, y = port ? G.bot - 8 : G.y + G.h + f + 14 * u; AT = [x, y - h * .5]; if (h > 60) spr(g, 'back', x, y, h); if (!port) rough(g, [[G.x - f - 60 * u, y - 4 * u], [x + h * .5, y - 6 * u]], { w: 3 * u + .8, seed: 63 });
      if (o.ask) { var q = [G.x - f - 6, G.y + G.h * (.03 + .94 * .7)]; if (!port && q[0] > 70) point(g, q[0], q[1], 1); }
    };
    /* the stage: the colours are already there, under black crayon. Every note opens a small round window in it. */
    function sdone(P, w, d) { return { P: P, w: w, d: d, t0: D.now() }; }
    function hole(g, q, p) { if (q.pink) { round(g, q.w, PINK); run(g, q.P, p); return; } var e = q.all ? ez(p) : out(p); g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(q.c[0], q.c[1], q.c[2] * e, q.c[3] * e, 0, 0, 7); g.fill(); g.restore(); }
    SC.stage = function (g, t, o) {
      var B = band(), m = B.b_me, now = D.now(), P = o.perf, x, lit = o.lit || (P && now >= P.chorus), sung = false, hop = 0, i, e, pit = 0; if (!o.blk || SN.fresh) { SN.fresh = false; o.blk = mk(W * k, H * k); var b = o.blk.getContext('2d'); b.fillStyle = '#0f0d12'; b.fillRect(0, 0, o.blk.width, o.blk.height); b.setTransform(k, 0, 0, k, 0, 0); round(b, 1.2, 'rgba(255,255,255,.055)'); run(b, zig([0, 0, W, H], 11, -.6, 9), 1); o.scr = (o.scr || []).filter(function (q) { return q.spot; }); o.scr.forEach(function (q) { var n = spotPath(m); q.c = n.c; q.done = false; }); }
      if (o.spot && !o.scr.length) { var n = spotPath(m); n.spot = true; o.scr.push(n); }
      if (P) { while (o.i < P.E.length && P.E[o.i].t <= now) { e = P.E[o.i++]; kick(.9 + (e.n % 3) * .5, o.i % 2); o.hits.push({ b: bulbOf(P, e.n), t: e.t, d: e.d }); if (o.hits.length > 9) o.hits.shift(); if (!e.p && !o.lit) { x = (e.t - P.t0) / (P.chorus - P.t0); var X0 = W * .06, X1 = W * .94, y = noteY(P, e.n), a = X0 + (X1 - X0) * x, z = a + Math.max(14, (X1 - X0) * Math.min(e.d, 1.2) / (P.chorus - P.t0) - 5), r = rnd(o.i), q = bulb(o.hits[o.hits.length - 1].b); var mq = sdone([[a, y + r() * 3], [(a + z) / 2, y + r() * 4 - 2], [z, y + r() * 3]], Math.max(6, 16 * u), Math.min(.3, e.d * .6)); mq.pink = 1; o.scr.push(mq); o.scr.push({ c: [q[0], q[1], q[2], q[2]], d: .26, t0: now }); } }
        for (i = Math.max(0, o.i - 5); i < o.i; i++) { e = P.E[i]; if (now < e.t + Math.min(e.d * .82, 1.6)) sung = true; } if (lit && now < P.end + .3) hop = Math.max(0, 1 - ((now - P.chorus) / P.beat % 1) * 4); if (lit && !o.all) { o.all = true; var ax = m[0], ay = m[1] - m[2] * .5, ar = far(ax, ay); o.scr.push(o.big = { c: [ax, ay, ar, ar], all: 1, d: 1, t0: P.chorus }); } }
      world(g); (o.hits || []).forEach(function (h) { var a = now - h.t; if (a > .5) return; var q = bulb(h.b), n = 9, R = q[2]; for (var j = 0; j < n; j++) { var an = j / n * 6.28 + h.b, r1 = R * (1.02 + a * .5), r2 = R * (1.3 + a * .9); rough(g, [[q[0] + Math.cos(an) * r1, q[1] + Math.sin(an) * r1], [q[0] + Math.cos(an) * r2, q[1] + Math.sin(an) * r2]], { col: '#FFDF7A', w: Math.max(2.5, 5.5 * u), seed: j, pass: 1 }); } });
      if (lit) WHO.forEach(function (w, i) { player(g, w[0], B[w[0]], 1, sung, hop, t, i); });
      var me = function () { spr(g, sung ? 'b_me_c' : P || !o.spot ? 'b_me_c_m' : blink('st_c', t, 1.6), m[0], m[1], m[2], { sy: 1 - hop * .02 }); }, up = lit || o.scr.some(function (q) { return q.spot && q.done; }); if (o.spot && !up) me(); var bg = o.blk.getContext('2d'), busy = false; o.scr.forEach(function (q) { if (q.done) return; busy = true; var p = q.t0 ? cl((now - q.t0) / q.d) : 1; hole(bg, q, p); if (p >= 1) q.done = true; }); if (!(o.all && !busy) && !(o.lit && !P)) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(o.blk, 0, 0); g.restore(); }
      AT = [m[0], m[1] - m[2] * .5]; if (o.big && !o.big.done && now > o.big.t0) edge(g, o.big.c[0], o.big.c[1], o.big.c[2] * ez(cl((now - o.big.t0) / o.big.d))); if (up) me();
      if (o.clap) for (i = 0; i < 11; i++) { var c = rnd(i + 40), ct = o.clap + i * .27 + c() * .2, ag = T - ct; if (ag > 0 && ag < .62) hand(g, i % 4 === 3 ? 'woo' : 'clap', W * (.07 + .86 * c()), H * (port ? .52 + .44 * c() : .6 + .36 * c()) - ag * 16, (port ? 30 : 56 * u + 6) * (.8 + c() * .5), { seed: i, halo: '#fff' }); }
    };
    function spotPath(m) { var h = m[2]; return { c: [m[0], m[1] - h * .44, h * (port ? .52 : .5), h * .62], d: .5, t0: D.now() }; }
    function rng(P) { if (P.lo === undefined) { P.lo = 200; P.hi = 0; P.E.forEach(function (e) { P.lo = Math.min(P.lo, e.n); P.hi = Math.max(P.hi, e.n); }); } return P; }
    function bulbOf(P, n) { rng(P); return Math.round((n - P.lo) / Math.max(1, P.hi - P.lo) * ((port ? BP : BL).length - 1)); }
    function noteY(P, n) { rng(P); var a = port ? H * .69 : H * .66, b = port ? H * .5 : H * .36; return a + (b - a) * (n - P.lo) / Math.max(1, P.hi - P.lo); }
    function kick(v, s) { tf.v += (s ? -1 : 1) * v * 4.2; }

    /* ---------- the ink over the page's own elements ---------- */
    function point(g, x, y, dir) { var o = [0, 4, 8, 4][Math.floor(T * 6) % 4], h = port ? 32 : Math.max(32, 54 * u), V = IM.hand; if (!V) return; g.save(); g.translate(x, y); if (dir === 2) g.rotate(-Math.PI / 2); var i = V[BOIL], w = i.width * h / i.height; g.drawImage(i, -w - 12 + o, -h / 2, w, h); g.restore(); }
    var K = {
      btn: function (g, e, r) { rough(g, rect(r.left + 1, r.top + 1, r.width - 2, r.height - 2, 3), { w: lw() * (e.matches(':hover') ? 1.35 : 1), seed: e._s }); if (e.dataset.i) { var x = r.left + r.width / 2, y = r.top + r.height / 2, s = Math.min(r.height, r.width) * .26, d = e.dataset.i === 'up' ? -1 : 1; if (e.dataset.i === 'play') { g.save(); g.fillStyle = INK; g.beginPath(); g.moveTo(x - s * .7, y - s); g.lineTo(x + s, y); g.lineTo(x - s * .7, y + s); g.closePath(); g.fill(); g.restore(); } else { rough(g, [[x, y - s * d], [x, y + s * d]], { w: 4, col: '#fff', seed: e._s }); rough(g, [[x - s * .75, y + s * .3 * d], [x, y + s * d], [x + s * .75, y + s * .3 * d]], { w: 4, col: '#fff', seed: e._s + 1 }); } } },
      box: function (g, e, r) { rough(g, rect(r.left, r.top, r.width, r.height, 4), { w: lw() * 1.15, seed: e._s }); if (r.width > 260 && !e.classList.contains('cho')) rough(g, rect(r.left + 8, r.top + 8, r.width - 16, r.height - 16), { w: 1.6, seed: e._s + 1, pass: 1 }); },
      line: function (g, e, r) { rough(g, rect(r.left, r.top, r.width, r.height, 3), { w: lw() * .8, seed: e._s }); },
      bar: function (g, e, r) {
        var n = e._n || (e._n = JSON.parse(e.dataset.n || '[]')), i, x = r.left, y = r.top, w = r.width, h = r.height, pick = e.parentNode.classList.contains('pick'), fix = !pick && e.closest('.fix'), cho = e.closest('.cho'), d = SN && SN.o.dull || 0, big = e.classList.contains('big'), col = d ? ['#E8336F', '#C75A80', '#A08490', '#8d8890'][d] : PINK, px = e._x === undefined ? -1 : e._x; g.save(); if (fix) g.globalAlpha = .5;
        rough(g, rect(x + 1, y + 1, w - 2, h - 2, 3), { w: lw() * (pick || e.classList.contains('rec') ? 1.5 : e._now ? 1.25 : 1), seed: e._s, col: pick || e.classList.contains('rec') ? PINK : INK }); for (i = 1; i < 4; i++) rough(g, [[x + w * (.03 + .94 * i / 4), y + h * .1], [x + w * (.03 + .94 * i / 4), y + h * .9]], { w: 1.4, seed: e._s + i, col: GREY, pass: 1 }); g.restore();
        if (e.dataset.n === undefined && !n.length) return; g.save(); if (fix) g.globalAlpha = .55; var pp = px / 4 * 94 + 3, lwd = cl(h * .085, 6, 17); n.forEach(function (q, i) { if (e._hide === i) return; var hot = px >= 0 && px < 4 && pp >= q[0] - .4 && pp < q[0] + q[2] + 1, r = rnd(e._s * 3 + i + BOIL * 40), a = x + w * q[0] / 100 + lwd / 2, z = x + w * (q[0] + q[2]) / 100 - lwd / 2, yy = y + h * q[1] / 100, pop = e._pop === i && T - e._pt < .16; round(g, lwd * (hot || pop ? 1.5 : 1), cho && !(px >= 0 && pp >= q[0] - .4) ? INK : col); g.beginPath(); g.moveTo(a + r() * 2 - 1, yy + r() * 3 - 1.5); g.lineTo(Math.max(a + 1, z), yy + r() * 3 - 1.5); g.stroke(); }); g.restore();
        if (px >= 0 && px < 4) rough(g, [[x + w * pp / 100, y + 5], [x + w * pp / 100, y + h - 5]], { w: 3, seed: e._s + 8, pass: 1 });
        if (e._hum && e._hum.length > 1) { round(g, 5, PINK); g.beginPath(); e._hum.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](x + w * q[0] / 400, y + h * q[1] / 100); }); g.stroke(); }
      },
      bowl: function (g, e, r) {
        var i = +e.dataset.i, a = T - (e._hit || -9), hint = T - (e._hint || -9), h = r.height, cx = r.left + r.width / 2, by = r.bottom, sq = a < .16 ? .94 : 1, on = a < .9 || hint < .55; if (!SN || !SN.o.bowls) return; open(g, cl((T - SN.o.bowls - i * .09) / .35), [r.left - 6, r.top - 10, r.width + 12, h + 16], function (g) {
          spr(g, 'bowl', cx, by, h, { sy: sq }); if (on) { g.save(); g.translate(cx, by); g.beginPath(); g.moveTo(-.416 * h, -.477 * h); g.bezierCurveTo(-.402 * h, -.682 * h, .374 * h, -.682 * h, .393 * h, -.477 * h); g.bezierCurveTo(.393 * h, -.29 * h, .262 * h, -.178 * h, .168 * h, -.103 * h); g.lineTo(-.187 * h, -.103 * h); g.bezierCurveTo(-.299 * h, -.178 * h, -.411 * h, -.29 * h, -.416 * h, -.477 * h); g.closePath(); g.clip(); g.globalCompositeOperation = 'multiply'; g.drawImage(tint('bw', .84 * h, .62 * h, PINK, 1), -.43 * h, -.68 * h, .84 * h, .62 * h); g.restore(); }
        }); var ag = Math.min(a, hint); if (ag < .42) [-1, 0, 1].forEach(function (q) { var o = ag * h * .22; rough(g, [[cx + q * h * .39, by - h * (.96 - (q ? 0 : -.075)) - o], [cx + q * h * .53, by - h * (1.11 - (q ? 0 : -.12)) - o]], { w: Math.max(3, 6 * u), seed: 20 + q, col: PINK }); });
      },
      pic: function (g, e, r) {   // one of the four small pictures: how was today?
        var m = e.dataset.m, bt = e.parentNode, w = r.width, h = r.height, i = +e.dataset.i, on = bt.classList.contains('on'), any = bt.parentNode.classList.contains('sel'), dim = any && !on, hv = !on && bt.matches(':hover') && !TOUCH; if (hv && !e._h) e._h = T; if (!hv) e._h = 0; if (on && !e._o) e._o = T; if (!on) e._o = 0; var p = on ? cl((T - e._o) / .7) : hv ? cl((T - e._h) / .35) : 0;
        g.save(); g.beginPath(); g.rect(r.left, r.top, w, h); g.clip(); if (p > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(tint(on ? 'p' : 'h', w, h, HUE[m], p, on ? 0 : { pass: 1, a: .42, gap: 15 }), r.left, r.top, w, h); g.restore(); } var z = Math.min(w * 1.06, h) * .985; spr(g, dim ? 'm_' + m : blink('m_' + m, T, [1.2, 2.4, .4, 3.1][i]), r.left + w / 2, r.top + h + 2, z, { a: dim ? .22 : 1 }); g.restore(); rough(g, rect(r.left, r.top, w, h, 4), { w: lw() * (on ? 1.7 : 1.1), seed: e._s, col: dim ? '#c9c5cc' : INK });
      },
      cov: function (g, e, r) { var m = e.dataset.m, w = r.width, h = r.height; g.save(); g.beginPath(); g.rect(r.left, r.top, w, h); g.clip(); g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(tint('c', w, h, HUE[m], 1), r.left, r.top, w, h); g.restore(); var z = Math.min(h, w * 1.05); spr(g, blink('m_' + m, T, 1.2), r.left + w / 2, r.bottom + 2, z); g.restore(); rough(g, rect(r.left, r.top, w, h, 4), { w: lw() * 1.2, seed: e._s }); },
      /* the lesson player: a window into the community */
      win: function (g, e, r) {
        var x = r.left, y = r.top, w = r.width, h = r.height, d = port ? 7 : 15 * u, q = e.querySelector('.om-wt').getBoundingClientRect(), l = e.querySelector('.om-ll').getBoundingClientRect(), i, z = q.height * .15;
        round(g, port ? 2.4 : 3.4 * u, PINK); g.save(); g.beginPath(); g.rect(x + d, y + h + 1, w, d); g.rect(x + w + 1, y + d, d, h); g.clip(); run(g, zig([x + d, y + d, w, h], port ? 5 : 8 * u, -.8, 21 + BOIL), 1); g.restore(); rough(g, rect(x, y, w, h, 5), { w: lw() * 1.35, seed: e._s }); rough(g, [[x + 2, q.bottom], [x + w - 2, q.bottom]], { w: lw() * .8, seed: 4 });
        for (i = 0; i < 3; i++) { var cx = x + w - q.height * (.5 + i * .46), cy = q.top + q.height / 2, P = [], a; for (a = 0; a <= 8; a++) P.push([cx + Math.cos(a * .785) * z, cy + Math.sin(a * .785) * z]); rough(g, P, { w: port ? 1.8 : 2.6 * u, seed: 30 + i, j: 1, pass: 1, col: i ? INK : PINK }); }
        if (l.width) rough(g, l.top > q.bottom + 20 ? [[x + 2, l.top], [x + w - 2, l.top]] : [[l.left, q.bottom + 2], [l.left, y + h - 2]], { w: lw() * .7, seed: 6 });
      },
      vid: function (g, e, r) { rough(g, [[r.left - 2, r.bottom + 1], [r.right + 2, r.bottom + 1]], { w: lw() * .7, seed: e._s }); },
      mini: function (g, e, r) { spr(g, 'bowl', r.left + r.width / 2, r.bottom, r.height); },
      pp: function (g, e, r) { var x = r.left + r.width / 2, y = r.top + r.height / 2, s = Math.min(r.width, r.height) * .25, c = e.matches(':hover') ? PINK : INK; g.save(); g.fillStyle = c; if (e.dataset.on) [-1, 1].forEach(function (q) { rough(g, [[x + q * s * .55, y - s], [x + q * s * .55, y + s]], { w: s * .62, col: c, seed: 3 + q, pass: 1, j: 1 }); }); else { g.beginPath(); g.moveTo(x - s * .75, y - s * 1.1); g.lineTo(x + s * 1.1, y); g.lineTo(x - s * .75, y + s * 1.1); g.closePath(); g.fill(); rough(g, [[x - s * .75, y - s * 1.1], [x + s * 1.1, y], [x - s * .75, y + s * 1.1], [x - s * .75, y - s * 1.1]], { w: 2.4, col: c, seed: 5, j: 1.2 }); } g.restore(); },
      nd: function (g, e, r) {   // how far along: a noodle, and the bowl that eats it
        var p = cl(e._p || 0), y = r.top + r.height / 2, bh = r.height * .92, a = r.left + bh * .3, z = r.right - bh * .3, m = a + (z - a) * p, A1 = r.height * .085, L = port ? 26 : 40 * u, wv = function (f, t, w, c, on) { var x, P = []; for (x = f; x < t; x += 5) P.push([x, y + Math.sin(x / L * 6.283 + (on ? BOIL * .5 : 0)) * A1]); P.push([t, y + Math.sin(t / L * 6.283 + (on ? BOIL * .5 : 0)) * A1]); round(g, w, c); g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }, w = port ? 5 : 8.5 * u;
        g.save(); if (z - m > 6) { wv(m, z, w, INK); wv(m, z, w * .5, '#fff'); } if (m - a > 3) wv(a, m, w, PINK, 1); g.restore(); spr(g, 'bowl', m, y + bh * .46, bh);
      },
      now: function (g, e, r) {   // the lesson that is playing: pink pencil behind it, three small bars moving
        var x = r.left, y = r.top, w = r.width, h = r.height, i, v = root0 && root0.querySelector('.om-pp'), on = v && v.dataset.on; var R = rnd(e._s + BOIL * 5), t, j; round(g, port ? 2.4 : 3.6 * u, PINK); g.beginPath(); for (j = 0; j < 2; j++) for (i = 0; i <= 40; i++) { t = i / 40 * 6.283 - 2.2 + j * .2; var cs = Math.cos(t), sn = Math.sin(t), px = x + w / 2 + Math.sign(cs) * Math.pow(Math.abs(cs), .28) * (w / 2 - j * 1.5) + R() * 1.2, py = y + h / 2 + Math.sign(sn) * Math.pow(Math.abs(sn), .42) * (h / 2 + j * 1.5) + R() * 1.2; g[i || j ? 'lineTo' : 'moveTo'](px, py); } g.stroke();
        for (i = 0; i < 3; i++) { var b = h * (on ? .16 + .3 * Math.abs(Math.sin(T * (3.1 + i * 1.3) + i * 2)) : .12), bx = x + w - h * (.62 - i * .16); rough(g, [[bx, y + h * .7], [bx, y + h * .7 - b]], { w: port ? 3 : 5 * u, col: PINK, seed: i + 2, pass: 1, j: .8 }); }
      },
      ins: function (g, e, r) {   // "this lesson is inside the community", and the arrow that shows where
        var q = e.firstChild.getBoundingClientRect(), wn = e.parentNode.querySelector('.om-win').getBoundingClientRect(), n = e.parentNode.querySelector('.now').getBoundingClientRect(), side = n.width > 0 && n.left > wn.left + wn.width * .5, P, i, t; if (!e._a) e._a = T; var p = st(ez(cl((T - e._a - .5) / .55)), 14), S0, C1, C2, E1; if (p <= 0) return;
        if (side) { S0 = [q.right + 14 * u, q.top + q.height * .48]; E1 = [wn.right + 22 * u, n.top + n.height * .5]; C1 = [wn.right + 150 * u, S0[1] - 14 * u]; C2 = [wn.right + 170 * u, E1[1] - 30 * u]; if (W - wn.right < 150 * u) { E1 = [n.left + n.width * .8, wn.top + 6]; C1 = [E1[0] + 10 * u, S0[1] - 4]; C2 = [E1[0] + 14 * u, E1[1] - 30 * u]; } }
        else { S0 = [q.right + 8, q.top + q.height * .5]; E1 = [Math.min(wn.right - 24, q.right + 34), wn.top - 5]; C1 = [E1[0] + 4, S0[1] - 5]; C2 = [E1[0] + 5, E1[1] - 16]; }
        P = []; for (i = 0; i <= 22; i++) { t = i / 22; var m = 1 - t; P.push([m * m * m * S0[0] + 3 * m * m * t * C1[0] + 3 * m * t * t * C2[0] + t * t * t * E1[0], m * m * m * S0[1] + 3 * m * m * t * C1[1] + 3 * m * t * t * C2[1] + t * t * t * E1[1]]); }
        var w = port ? 4 : 7 * u, r0 = rnd(BOIL * 9 + 4); P = P.map(function (z) { return [z[0] + r0() * 1.4, z[1] + r0() * 1.4]; }); round(g, w, PINK); run(g, P, p); if (p >= 1) { var b = P[P.length - 1], c = P[P.length - 4], an = Math.atan2(b[1] - c[1], b[0] - c[0]), s = port ? 13 : 30 * u; rough(g, [[b[0] - Math.cos(an - .55) * s, b[1] - Math.sin(an - .55) * s], b, [b[0] - Math.cos(an + .6) * s, b[1] - Math.sin(an + .6) * s]], { w: w, col: PINK, seed: 8, j: 1.4 }); }
      },
      tick: function (g, e, r) { var lh = Math.min(r.height, parseFloat(getComputedStyle(e).fontSize) * 1.3), s = lh * .3, x = r.left + s + 1, y = r.top + lh / 2; rough(g, rect(x - s, y - s, s * 2, s * 2, 1), { w: 2, seed: e._s, col: e.classList.contains('y') ? INK : '#8f8a94', j: 1.2 }); if (e.classList.contains('y')) rough(g, [[x - s * .8, y - s * .1], [x - s * .1, y + s * .8], [x + s * 1.5, y - s * 1.5]], { w: 3.6, seed: e._s + 1, col: PINK, j: 1.2 }); }
    };
    function sayBox(g, e, r) { var b = e.firstChild.getBoundingClientRect(); g.clearRect(r.left - 5, r.top - 5, r.width + 10, r.height + 10); K.box(g, e, r); g.clearRect(b.left, b.top, b.width, b.height); rough(g, rect(b.left, b.top, b.width, b.height, 3), { w: lw() * .8, seed: 6 }); }
    var root0 = null; function ink(root, S) { root0 = root;
      var L = root.querySelectorAll('[data-k]'), say = null, i, e, r; ig.setTransform(k, 0, 0, k, 0, 0); ig.clearRect(0, 0, W, H); for (i = 0; i < L.length; i++) { e = L[i]; r = e.getBoundingClientRect(); if (!r.width || r.bottom < -40 || r.top > H + 40) continue; e._s = e._s || (++seeds % 60) * 9 + 5; if (e.dataset.k === 'say') { say = [e, r]; continue; } if (K[e.dataset.k]) K[e.dataset.k](ig, e, r); }
      if (S.pt && S.pt.isConnected) { r = S.pt.getBoundingClientRect(); if (r.width) { if (r.left > (port ? 64 : 80)) point(ig, r.left, r.top + r.height / 2, 1); else point(ig, r.left + r.width / 2, r.bottom + 2, 2); } }
      if (say) sayBox(ig, say[0], say[1]);
    }
    function fast(s) { fastT = Math.max(fastT, T + s); }
    var lastT = 0;
    function frame(t, root, S) { var dt = cl(t - lastT, 0, .2); lastT = T = t; BOIL = REDUCE ? 0 : Math.floor(t * 5) % 3; spring(dt); sg.setTransform(k, 0, 0, k, 0, 0); sg.clearRect(0, 0, W, H); if (SN) SC[SN.n](sg, T - SN.t0, SN.o); ink(root, S); }
    return { size: size, need: need, drop: drop, frame: frame, fast: fast, kick: kick, hot: function () { return T < fastT || !!(SN && /home|band|stage/.test(SN.n)); }, scene: function (n, o) { SN = { n: n, t0: T, o: o || {}, fresh: true }; if (n !== 'table') tf.to = 0; return SN.o; }, get sc() { return SN; }, get T() { return T; }, get boil() { return BOIL; }, get port() { return port; }, get u() { return u; }, off: function () { SN = AT = null; T = lastT = fastT = 0; tf.a = tf.v = tf.d = tf.to = 0; }, get at() { return AT; }, now: null, IM: IM };
  })();

  /* ---------- small tools ---------- */
  var S = null, root = null, el = {}, STOP = { stop: true };
  function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function $(q, r) { return (r || root).querySelector(q); }
  function $$(q, r) { return [].slice.call((r || root).querySelectorAll(q)); }
  function on(e, t, f, o) { e.addEventListener(t, f, o); if (S) S.off.push(function () { e.removeEventListener(t, f, o); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ev(n, v) { try { if (typeof window.pulse === 'function') window.pulse('click', 'om_' + n, v); } catch (e) {} if (DEV) (window.omLog = window.omLog || []).push({ ev: n, t: performance.now() }); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function mod(a, n) { return ((a % n) + n) % n; }

  /* one clock for the whole story. It stops while the tab is hidden (so does the sound), so nobody comes back to a finished show. */
  var clk = { t: 0, last: 0, jobs: [], id: 0 };
  function tick() {
    var n = performance.now(), d = n - clk.last; clk.last = n; if (document.hidden) return; clk.t += Math.min(d, 400) * FAST;
    for (var i = 0; i < clk.jobs.length; i++) { var j = clk.jobs[i]; if (j.at <= clk.t) { clk.jobs.splice(i--, 1); if (j.s === S && S) j.f(); } }
  }
  function later(ms, f) { var j = { at: clk.t + ms, f: f, s: S }; clk.jobs.push(j); return function () { var i = clk.jobs.indexOf(j); if (i >= 0) clk.jobs.splice(i, 1); }; }
  function sleep(ms) { return new Promise(function (ok) { later(ms, ok); }); }
  /* waiting for the visitor: until('x') resolves when hit('x') is called, even if it was called before */
  function until(n) { var s = S; return s.did[n] !== undefined ? Promise.resolve(s.did[n]) : new Promise(function (ok) { (s.wait[n] = s.wait[n] || []).push(ok); }); }
  function hit(n, v) { if (!S) return; S.did[n] = v === undefined ? true : v; (S.wait[n] || []).forEach(function (f) { f(S.did[n]); }); S.wait[n] = []; }
  function redo(n) { if (S) { delete S.did[n]; S.wait[n] = []; } }
  function nudge(list) { var ids = list.map(function (n) { return later(n[0], n[1]); }), f = function () { ids.forEach(function (c) { c(); }); }; S.off.push(f); return f; }

  /* ---------- sound ---------- */
  D.now = function () { return now(); };
  var AC = window.AudioContext || window.webkitAudioContext, snd = { ctx: null, buf: {}, bus: {} };
  function silence() {   // one second of nothing, as a real sound file: an empty file on repeat freezes the page
    var n = 8000, v = new DataView(new ArrayBuffer(44 + n)), w = function (o, t) { for (var j = 0; j < 4; j++) v.setUint8(o + j, t.charCodeAt(j)); }; w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (var i = 0; i < n; i++) v.setUint8(44 + i, 128);
    return URL.createObjectURL(new Blob([v], { type: 'audio/wav' }));
  }
  function unlock() {
    if (!AC) return;
    if (!snd.ctx) {
      try { snd.ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return; }
      var c = snd.ctx, lim = c.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 2; lim.ratio.value = 18; lim.attack.value = .002; lim.release.value = .14; snd.out = c.createGain(); var post = c.createGain(); post.gain.value = .715; snd.out.connect(lim); lim.connect(post); post.connect(c.destination); snd.lim = post;
      ['mus', 'mel', 'vox', 'room', 'fx'].forEach(function (k) { snd.bus[k] = c.createGain(); snd.bus[k].connect(snd.out); });
      snd.tone = c.createBiquadFilter(); snd.tone.type = 'lowpass'; snd.tone.frequency.value = 20000; snd.tone.Q.value = .4; snd.bus.mus.disconnect(); snd.bus.mus.connect(snd.tone); snd.tone.connect(snd.out);
      // iPhone: sound must play even with the ring switch on silent
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
      if (TOUCH) { try { snd.tag = new Audio(silence()); snd.tag.loop = true; snd.tag.setAttribute('playsinline', ''); snd.tag.play().catch(function () {}); } catch (e) {} }
    }
    if (snd.ctx.state !== 'running') { var p = snd.ctx.resume(); if (p && p.catch) p.catch(function () {}); }
  }
  function load(n) {
    if (snd.buf[n]) return snd.buf[n];
    return (snd.buf[n] = fetch(A + 'a/' + n + '.mp3' + VER).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
      unlock(); if (!snd.ctx) return null;
      return new Promise(function (ok) { snd.ctx.decodeAudioData(b, function (x) { snd.buf[n].now = x; snd.buf[n].off = x.duration - (DATA.durs[n] || x.duration) > .02 ? .0251 : 0; ok(x); }, function () { ok(null); }); });   // .off: some decoders keep the mp3's silent start
    }).catch(function () { delete snd.buf[n]; return null; }));
  }
  function loads(a) { return Promise.all(a.map(load)); }
  function ready(n) { return snd.buf[n] && snd.buf[n].now; }
  function off(n) { return snd.buf[n] ? snd.buf[n].off || 0 : 0; }
  function now() { return snd.ctx && snd.ctx.state === 'running' ? snd.ctx.currentTime : clk.t / 1000; }
  function log(o) { if (DEV) { o.t = performance.now(); o.c = now(); (window.omLog = window.omLog || []).push(o); } }
  function src(n, to, t, o) {   // o: {from, len, vol, fade, rate, in}
    var b = ready(n), c = snd.ctx; if (!b || !c) return null; o = o || {}; var s = c.createBufferSource(), g = c.createGain(), v = o.vol === undefined ? 1 : o.vol; s.buffer = b; s.playbackRate.value = o.rate || 1; s.connect(g); g.connect(to); t = Math.max(t || c.currentTime, c.currentTime);
    g.gain.setValueAtTime(o['in'] ? 0 : v, t); if (o['in']) g.gain.linearRampToValueAtTime(v, t + o['in']);
    var from = off(n) + (o.from || 0); if (o.len) { var f = o.fade || .05; g.gain.setValueAtTime(v, Math.max(t + (o['in'] || 0), t + o.len - f)); g.gain.linearRampToValueAtTime(0, t + o.len); s.start(t, from, o.len + .02); } else s.start(t, from);
    return { s: s, g: g, stop: function (f) { try { var n = c.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, (f || .1) / 3); s.stop(n + (f || .1) * 1.6 + .02); } catch (e) {} },
      stopAt: function (r, f) { try { var n = c.currentTime + r; g.gain.setValueAtTime(v, n); g.gain.linearRampToValueAtTime(0, n + f); s.stop(n + f + .02); } catch (e) {} } };
  }
  function fx(n, vol, o) { log({ fx: n }); var go = function () { return snd.ctx && src('fx_' + n, snd.bus.fx, 0, Object.assign({ vol: vol === undefined ? 1 : vol }, o || {})); }; return ready('fx_' + n) ? go() : (load('fx_' + n).then(function (b) { if (b && S) go(); }), null); }
  function bus(k, v, tc) { if (snd.ctx) snd.bus[k].gain.setTargetAtTime(v, snd.ctx.currentTime, tc || .12); }
  function tone(f, tc) { if (snd.ctx) snd.tone.frequency.setTargetAtTime(f, snd.ctx.currentTime, tc || .2); }
  function room(v, tc) { load('fx_cafe').then(function (b) { if (!b || !S || !snd.ctx) return; if (!S.room) { var s = snd.ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .06; s.loopEnd = b.duration - .06; s.connect(snd.bus.room); snd.bus.room.gain.value = 0; s.start(0, .06); S.room = s; } bus('room', v, tc || .6); }); }
  function duck(yes) { bus('mus', yes ? .42 : 1, .1); bus('mel', yes ? .5 : 1, .1); }

  /* ---------- the song ----------
     A song is { m: mood, n: [[beat, step]...] (one bar, step = place in the 5-note scale, 0 = lowest bowl), k: how far bar three moves, l: landing note (midi), t: title } */
  function mood(k) { var m = DATA.moods[k]; if (!m.P) { m.P = []; for (var n = 36; n < 100; n++) if (m.pent.indexOf(n % 12) >= 0) m.P.push(n); m.base = m.P.indexOf(m.pads[0]); m.beat = 60 / m.bpm; m.bar = 4 * m.beat; } return m; }
  function midi(m, i) { return m.P[m.base + i]; }
  function below(n, tri) { for (var k = n - 3; k > 30; k--) if (tri.indexOf(k % 12) >= 0) return k; return n - 12; }
  function near(n, tri, lo, hi) { var b = null; for (var k = lo; k <= hi; k++) if (tri.indexOf(k % 12) >= 0 && (b === null || Math.abs(k - n) < Math.abs(b - n))) b = k; return b; }
  function line(song, bar) {   // the notes of one bar as [beat, midi, length in beats]
    var m = mood(song.m), a = song.n.map(function (x) { return [x[0], midi(m, x[1] + (bar === 2 ? song.k || 0 : 0))]; }); if (bar === 3 && song.l) a[a.length - 1][1] = song.l;
    return a.map(function (x, i) { return [x[0], x[1], Math.min(2.5, (i < a.length - 1 ? a[i + 1][0] : 4) - x[0])]; });
  }
  function note(c, to, k, t, n, d, tap, sing) {
    var N = DATA.moods[k].notes, i = N.indexOf(n); if (i < 0) return; var len = Math.min(SL - .06, d + .5);
    [['_tap', tap], ['_sing', sing]].forEach(function (x) { var b = ready(k + x[0]); if (!b || !x[1]) return; var s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.setValueAtTime(x[1], t); g.gain.setValueAtTime(x[1], t + Math.max(.02, len - .45)); g.gain.linearRampToValueAtTime(0, t + len); s.connect(g); g.connect(to); s.start(t, off(k + x[0]) + .048 + i * SL, len + .03); });
  }
  /* the whole performance, on the speakers or into a file. Returns what happens when, for the lights. */
  function perform(c, mus, mel, t0, song) {
    var m = mood(song.m), E = [], B = m.bar, put = function (n, t) { var b = ready(song.m + n); if (!b) return; var s = c.createBufferSource(); s.buffer = b; s.connect(mus); s.start(Math.max(0, t - PAD), off(song.m + n)); };
    put('_verse', t0); put('_full', t0 + 4 * B); put('_end', t0 + 8 * B);
    for (var p = 0; p < 2; p++) for (var b = 0; b < 4; b++) line(song, b).forEach(function (x) {
      var t = t0 + (p * 4 + b) * B + x[0] * m.beat, d = x[2] * m.beat, a = x[0] % 1 ? .94 : 1.08, n = x[1]; E.push({ t: t, n: n, d: d, p: p });
      if (!p) note(c, mel, song.m, t, n, d, .68 * a, .24); else { note(c, mel, song.m, t, n, d, .74 * a, .46); note(c, mel, song.m, t, n + 12, d, .44 * a, .28); note(c, mel, song.m, t, below(n, m.tri[b]), d, .3, .34); }
    });
    var f = near(song.l || midi(m, song.n[song.n.length - 1][1]), m.home, m.pads[0] - 2, m.pads[4] + 2); note(c, mel, song.m, t0 + 8 * B, f, 4, .9, .6); note(c, mel, song.m, t0 + 8 * B, f + 12, 4, .45, .3); E.push({ t: t0 + 8 * B, n: f, d: 3, p: 2 });
    return { E: E, end: t0 + 8 * B, len: 8 * B + 5.2, chorus: t0 + 4 * B };
  }
  function secs(song) { return Math.round(8 * mood(song.m).bar + 3); }

  /* the chords going round while they choose and tap */
  var bed = null;
  function bedOn(k, vol) {
    bedOff(.25); var m = mood(k), b = bed = { k: k, m: m, t0: now() + .12, n: 0, list: [], vol: vol || 1 };
    load(k + '_bed').then(function () { if (bed !== b || !S) return; b.t0 = now() + .12; b.go = true; pump(); }); return b;
  }
  function pump() { var b = bed; if (!b || !b.go) return; while (b.t0 + b.n * 4 * b.m.bar < now() + 1.4) { var x = snd.ctx && src(b.k + '_bed', snd.bus.mus, Math.max(now(), b.t0 + b.n * 4 * b.m.bar - PAD), { vol: b.vol }); if (x) b.list.push(x); b.n++; if (b.list.length > 3) b.list.shift(); } }
  function bedOff(f) { if (bed) { bed.list.forEach(function (x) { x.stop(f || .5); }); bed = null; } }
  function beats() { return bed && bed.go ? (now() - bed.t0) / bed.m.beat : 0; }
  function nextBar(min) { var B = bed.m.bar, n = Math.ceil((now() + (min || .12) - bed.t0) / B); return { t: bed.t0 + n * B, i: mod(n, 4) }; }
  function at(t, f) { var s = S, id = setInterval(function () { if (s !== S) return clearInterval(id); if (now() >= t) { clearInterval(id); f(); } }, 12); S.off.push(function () { clearInterval(id); }); return function () { clearInterval(id); }; }
  function till(t) { return new Promise(function (ok) { at(t, ok); }); }

  /* ---------- Noodle's voice + subtitles ---------- */
  var cur = null;
  function chunks(t) {   // wide screens show a whole line of his at once, phones in pieces
    var big = D.port ? 64 : 108, out = []; (t.match(/[^.?]+[.?]+/g) || [t]).forEach(function (s) {
      s = s.trim(); if (s.length > big && s.indexOf(', ') > 14) { var i = s.lastIndexOf(', ', big - 2); if (i > 14) { out.push(s.slice(0, i + 1)); s = s.slice(i + 2); } }
      if (out.length && out[out.length - 1].length + s.length < (D.port ? 60 : 108)) out[out.length - 1] += ' ' + s; else out.push(s);
    }); return out;
  }
  function cap(c, secs, who) {   // secs = how long the typing takes
    var b = S && S.bub; if (S) S.typ = null; if (!c || b) el.cap.innerHTML = ''; if (b) { if (c) b.lastChild.textContent = c; b.classList.toggle('on', !!c); return; } if (!c) return;
    el.cap.innerHTML = '<div class="om-box' + (who ? ' les' : '') + '" data-k="say"' + (who ? ' data-b="0"' : '') + '><b>' + (who || 'noodle') + '</b><p aria-label="' + esc(c) + '"><span></span><i></i></p></div>'; var x = el.cap.firstChild, p = x.lastChild; if (!secs || REDUCE) { p.firstChild.textContent = c; return; } p.lastChild.textContent = c; S.typ = { x: x, a: p.firstChild, b: p.lastChild, t: c, t0: clk.t, d: secs * 1000, n: 0 }; type();
  }
  function type() { var y = S && S.typ; if (!y) return; var n = Math.min(y.t.length, Math.ceil(y.t.length * (clk.t - y.t0) / y.d) + 1); if (n !== y.n) { y.n = n; y.a.textContent = y.t.slice(0, n); y.b.textContent = y.t.slice(n); } y.x._talk = n < y.t.length; if (n >= y.t.length) S.typ = null; }
  function hush(quick) { if (cur) cur.end(true, quick); }
  /* a click may come in the middle of a word: he finishes that word first. Seconds until the next quiet spot in the recording (.7 at most). */
  function rest(me) {
    var b = me.b, x = b.getChannelData(0), n = Math.round(b.sampleRate * .012), p = Math.max(0, snd.ctx.currentTime - me.t0 + off(me.id)), i0 = Math.floor(p * b.sampleRate / n), N = Math.floor(x.length / n), e = [], i, j, v, top = 0, best = 0, low = 9;
    for (i = 0; i < N; i++) { v = 0; for (j = 0; j < n; j += 2) v += x[i * n + j] * x[i * n + j]; e[i] = Math.sqrt(v * 2 / n); if (e[i] > top) top = e[i]; }
    for (i = i0; i < Math.min(N, i0 + 58); i++) { v = Math.max(e[i], e[i + 1] || 0, e[i + 2] || 0, e[i + 3] || 0); if (v < top * .022) return (i - i0) * .012; if (v < low) { low = v; best = i - i0; } }
    return i0 + 58 >= N ? Math.max(0, (N - i0) * .012) : best * .012;
  }
  function say(id, o) {
    if (!S) return new Promise(function () {});
    hush(); o = o || {}; var text = o.text || L[id], parts = chunks(text), me = {}, ids = [], s = S; cur = me;
    return new Promise(function (ok) {
      me.end = function (cut, quick) { if (me.done) return; me.done = true; ids.forEach(function (c) { c(); }); var r = 0; if (me.n && cut) { if (quick) me.n.stop(.3); else { r = rest(me); me.n.stopAt(r, .07); s.quiet = snd.ctx.currentTime + r + .16; } } if (cur === me) { cur = null; cap(''); if (r > .05) later(r * 1000, function () { if (!cur) duck(false); }); else duck(false); } ok(!cut); };
      var go = function () {
        if (me.done || s !== S) return; me.on = true; var b = ready(id), d = (b ? DATA.talk[id] || DATA.durs[id] : text.length * .06 + .5) * 1000, tot = parts.join('').length, p = 0;
        log({ say: id, d: d }); if (b && snd.ctx) { me.n = src(id, snd.bus.vox); me.b = b; me.id = id; me.t0 = snd.ctx.currentTime; if (!o.over) duck(true); }
        parts.forEach(function (c) { ids.push(later(p, function () { if (cur === me) cap(c, d * c.length / tot * .84 / 1000); })); p += d * c.length / tot; });
        ids.push(later(d + (o.tail === undefined ? 170 : o.tail), function () { me.end(false); }));
      };
      var go2 = function () { var l = snd.ctx && s.quiet ? s.quiet - snd.ctx.currentTime : 0; if (l > .01) later(l * 1000, go); else go(); };   // not on top of the word he is still finishing
      if (ready(id)) go2(); else { var w = later(1200, go); load(id).then(function () { w(); if (!me.on && s === S) go2(); }); }
    });
  }

  /* ---------- what is on the screen: the drawn scene, and the page's own text and buttons ---------- */
  var PIC = { home: ['sit1', 'sit2', 'sit2_b', 'bowl'], cafe: ['cafe', 'back', 'bowl', 'hand'], today: ['m_good', 'm_heavy', 'm_restless', 'm_miss', 'm_good_b', 'm_heavy_b', 'm_restless_b', 'm_miss_b', 'hand', 'bowl'], table: ['t_open', 't_b', 't_smile', 't_listen', 't_half', 't_sad', 't_wow', 't_look', 'bowl', 'hand'],
    band: ['b_me_m', 'b_me_c', 'b_me_c_m', 'b_drum_c', 'b_drum_c_b', 'b_voice_c', 'b_voice_c_m', 'bowl', 'st_c', 'st_c_b'], board: ['back', 'bowl', 'hand'] };
  function feel() { return S && S.song && S.song.m || 'miss'; }   // the two on the right of the band belong to the feeling: sun and flower, cloud and umbrella, moon and clock, letter and leaf
  function pics(n) { return D.need(PIC[n].concat(n === 'band' ? [window.innerWidth / window.innerHeight < 1 ? 'tall' : 'world', 'g_' + feel() + '1_c', 'g_' + feel() + '2_c'] : [])); }
  function view(v, scene, o) { S.view = v; root.setAttribute('data-v', v); if (scene) { o = o || {}; o.mood = feel(); return D.scene(scene, o); } }
  function fit() { if (!root) return; D.size(root.clientWidth, root.clientHeight, el.cv, el.ink); D.fast(.5); if (el.h1 && S && S.view === 'start' && D.sc) { var c = el.h1, o = D.sc.o, e; c.style.width = root.clientWidth - 40 + 'px'; c.style.left = '20px'; c.style.top = root.clientHeight * .1 + 'px'; e = c.querySelector('em').getBoundingClientRect(); var z = parseFloat(getComputedStyle(c.querySelector('em')).fontSize) * 1.25; o.em = [e.left, e.top, e.width, z]; o.low = e.top + z * 1.1; } }
  function loop() { var s = S, last = 0; (function go(n) { if (s !== S) return; requestAnimationFrame(go); if (n - last < (D.hot() || S.bowlsOn || S.play || S.fol || S.typ ? 30 : 80)) return; last = n; type(); D.frame(clk.t / 1000, root, s); if (root.dataset.q !== '' + D.boil) root.dataset.q = D.boil; })(0); }
  /* the one transition, without a sound: a clean circle opens where the visitor pressed, and the next picture is already inside it.
     The old picture is copied under the page first, so nothing is ever blank. It never waits for ever: if the page cannot draw, it cuts. */
  function snap() {
    var n = document.createElement('div'); n.className = root.className + ' om-old'; if (root.dataset.v) n.dataset.v = root.dataset.v; n.setAttribute('aria-hidden', 'true');
    [].forEach.call(root.children, function (c) { var x = c.cloneNode(true); if (c.tagName === 'CANVAS') { x.width = c.width; x.height = c.height; if (c.width && c.height) x.getContext('2d').drawImage(c, 0, 0); } n.appendChild(x); });
    var a = $$('video'), b = n.querySelectorAll('video'), i, r, q; for (i = 0; i < b.length; i++) { q = a[i].getBoundingClientRect(); r = document.createElement('canvas'); r.width = a[i].videoWidth || 16; r.height = a[i].videoHeight || 9; r.style.cssText = 'position:absolute;z-index:5;left:' + q.left + 'px;top:' + q.top + 'px;width:' + q.width + 'px;height:' + q.height + 'px'; try { r.getContext('2d').drawImage(a[i], 0, 0, r.width, r.height); } catch (e) {} b[i].removeAttribute('src'); b[i].style.cssText = 'visibility:hidden;width:' + a[i].offsetWidth + 'px;height:' + a[i].offsetHeight + 'px'; n.appendChild(r); }
    a = $$('input'); b = n.querySelectorAll('input'); for (i = 0; i < b.length; i++) b[i].value = a[i].value; [].forEach.call(n.querySelectorAll('[id],[data-pt],[data-join],[for]'), function (e) { ['id', 'data-pt', 'data-join', 'for'].forEach(function (k) { e.removeAttribute(k); }); });
    return n;
  }
  /* the sound of the circle: three soft notes opening upwards, in the key of the visitor's song. Too late is worse than none. */
  function chime(k) { var s = S, n = 'turn_' + (k || s.song && s.song.m || 'good'), t = clk.t, v = k ? .5 : .38; if (ready('fx_' + n)) return void fx(n, v); load('fx_' + n).then(function (b) { if (b && S === s && clk.t - t < 260) fx(n, v); }); }
  async function turn(f, o) {
    o = o || {}; S.pt = null; var s = S; if (REDUCE) { await f(); return; } if (D.sc) D.frame(clk.t / 1000, root, s); var old = snap(), line = h('<div class="om-iris"></div>'), R0 = root, over = false, ok, all = new Promise(function (x) { ok = x; }), end = function () { if (over) return; over = true; R0.style.clipPath = R0.style.webkitClipPath = ''; line.remove(); old.remove(); [].forEach.call(old.querySelectorAll('canvas'), function (c) { c.width = 1; }); ok(); };
    var clip = function (e, r) { e.style.clipPath = e.style.webkitClipPath = 'circle(' + Math.max(0, r).toFixed(1) + 'px at ' + at[0].toFixed(1) + 'px ' + at[1].toFixed(1) + 'px)'; }, W = root.clientWidth, H = root.clientHeight, at = o.at || (S.px && clk.t - S.pxT < 2500 && S.px) || D.at || [W / 2, H * .45]; s.off.push(end); R0.parentNode.insertBefore(old, R0); R0.parentNode.insertBefore(line, R0); clip(line, 0); clip(R0, 0);
    await f(); if (s !== S) return; log({ turn: S.view }); chime(o.snd); D.fast(1.2); D.frame(clk.t / 1000, root, s); var R = Math.hypot(Math.max(at[0], W - at[0]), Math.max(at[1], H - at[1])) + 10, d = (o.d || .7) * 1000 / FAST, t0 = 0, w = D.port ? 5 : 7;
    var go = function (t) { if (over) return; t0 = t0 || t; var p = clamp((t - t0) / d, 0, 1), r = R * (1 - Math.pow(1 - Math.pow(p, 1.4), 2.4)); if (p >= 1) return end(); clip(R0, r); clip(line, r + Math.min(w, r)); requestAnimationFrame(go); }; requestAnimationFrame(function () { requestAnimationFrame(go); }); setTimeout(end, d + 900); await all;
  }
  function face(f, ms, then) { var o = D.sc && D.sc.o, me = S.fc = {}; if (!o) return; o.face = f; if (ms) later(ms, function () { if (S.fc === me && D.sc && D.sc.o === o) o.face = then || 't_open'; }); }
  function geo() { var t = el.table.getBoundingClientRect(), p = el.paper.getBoundingClientRect(), b = el.bowls.getBoundingClientRect(), on = b.height > 0; return { top: p.bottom, line: on ? b.top + b.height * (D.port ? .3 : .5) : t.bottom - 6 }; }
  function mid(q) { var e = $(q), r = e && e.getBoundingClientRect(); return r && r.width ? [r.left + r.width / 2, r.top + r.height / 2] : 0; }
  function lowTop() { var c = el.choice.getBoundingClientRect(); if (!D.port && root.clientHeight < 480) return root.clientHeight - 84; return c.height ? c.top : root.clientHeight * .62; }

  /* the lights and the band follow the song that is really playing */
  function lights(show) { var o = D.sc.o; show.beat = mood(show.song.m).beat; show.t0 = show.start; o.perf = show; o.i = 0; o.hits = []; o.scr = o.scr || []; o.lit = false; S.show = show; }

  /* ---------- the paper ---------- */
  var MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>';
  function btn(t, a, c) { return '<button type="button" class="om-b ' + (c || '') + '" data-k="btn" ' + (a || '') + '>' + t + '</button>'; }
  function paper(html, cls) { if (cls === 'cho') el.paper.setAttribute('data-k', 'box'); else el.paper.removeAttribute('data-k'); el.paper.className = 'om-paper ' + (cls || ''); el.paper.innerHTML = html; el.paper.scrollTop = 0; }
  function ny(m, big) { var lo = midi(m, big ? -2 : -4), hi = midi(m, big ? 6 : 8); return function (n) { return 88 - (n - lo) / (hi - lo) * 76; }; }
  function barEl(notes, o) {   // notes: [beat, midi, len]; drawn like a tiny piano roll. data-n = [left, top, width] in percent
    o = o || {}; var y = ny(mood(S.song.m), /big/.test(o.cls)); return '<div class="om-bar ' + (o.cls || '') + '" data-k="bar" data-b="' + (o.b === undefined ? '' : o.b) + '" data-n="' + JSON.stringify((notes || []).map(function (n) { return [+(n[0] / 4 * 94 + 3).toFixed(1), +y(n[1]).toFixed(1), +Math.max(5, Math.min(n[2], 1.6) / 4 * 94 - 1.6).toFixed(1)]; })) + '"></div>';
  }
  /* the lesson, shown the way it sits inside: the course, its real list of lessons, and this one playing */
  var LIST = [['5.01', 'What Makes a Hook'], ['5.02', 'Writing Melody From the Scale'], ['5.03', 'The Rhythm of a Melody'], ['5.04', 'Shape: Steps, Leaps and Climax'], ['5.05', 'Repeat, Then Change Something'], ['5.06', 'Verse vs. Chorus Melodies']];
  function player() {
    var f = A + 'lesson' + (window.innerWidth / window.innerHeight < 1 ? '_p' : '');
    return '<div class="om-les"><p class="om-ins" data-k="ins"><span>this lesson is <em>inside the community</em></span></p><div class="om-win" data-k="win"><div class="om-wt"><i data-k="mini"></i><b>Noodlecaf\u00e9 Sessions</b><span>Write Better Songs</span></div><div class="om-wv"><video data-k="vid" playsinline muted preload="auto" poster="' + f + '.webp' + VER + '" src="' + f + '.mp4' + VER + '"></video></div>' +
      '<div class="om-ctl"><button type="button" class="om-pp" data-k="pp" aria-label="Play or pause"></button><div class="om-nd" data-k="nd" role="slider" tabindex="0" aria-label="Where you are in the lesson" aria-valuemin="0" aria-valuemax="21" aria-valuenow="0"></div><span class="om-tm">0:00 / 0:21</span><button type="button" class="om-skip" data-pt="om_skip">skip</button></div>' +
      '<div class="om-ll"><h4>Melody and Hooks</h4><ol>' + LIST.map(function (l) { var n = l[0] === '5.05'; return '<li class="' + (n ? 'now' : '') + '"' + (n ? ' data-k="now"' : '') + '><i>' + l[0] + '</i>' + l[1] + '</li>'; }).join('') + '</ol><small>one of 153 lessons</small></div></div></div>';
  }
  function chordsRow(k) { return '<div class="om-ch">' + DATA.moods[k].ch.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>'; }
  function follow(f) { var s = S, me = s.fol = {}; (function go() { if (s !== S || s.fol !== me) return; requestAnimationFrame(go); f(now()); })(); return me; }
  function chordLight(t) { var i = bed && bed.go && t >= bed.t0 ? mod(Math.floor((t - bed.t0 + .02) / bed.m.bar), 4) : -1; if (i === S.chI && $('.om-ch .on')) return; S.chI = i; $$('.om-ch span').forEach(function (c, k) { c.classList.toggle('on', k === i); }); }
  function barLight(b, notes, x) { if (b) b._x = x < 0 ? -1 : Math.min(4, x); }   // x = beats inside this bar

  /* ---------- the bowls ---------- */
  function bowls(show) { var o = D.sc && D.sc.o; if (o) o.bowls = show ? o.bowls || clk.t / 1000 : 0; el.bowls.classList.toggle('on', show); el.bowls.setAttribute('aria-hidden', show ? 'false' : 'true'); $$('button', el.bowls).forEach(function (b) { b.tabIndex = show ? 0 : -1; }); }
  function ring(i, hint) { var b = $$('button', el.bowls)[i]; if (b) b[hint ? '_hint' : '_hit'] = clk.t / 1000; }
  function tapBowl(i) {
    if (!S || !S.bowlsOn) return; var m = mood(S.song.m); unlock(); ring(i); if (snd.ctx) note(snd.ctx, snd.bus.mel, S.song.m, snd.ctx.currentTime, midi(m, i), 1.4, .95, .12); if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} log({ tap: i }); D.kick(1.1, i % 2); if (S.onTap) S.onTap(i);
  }
  /* taps -> one bar on the grid. The first tap decides where the bar starts and slow tapping is fitted into the bar,
     so nobody has to know what a bar is. Order and rhythm stay theirs. */
  function toBar(taps) {
    var t0 = taps[0][0], span = taps[taps.length - 1][0] - t0, z = span > 3.6 ? 3 / span : 1, f = mod(t0, 1), st = z === 1 && span < 3.1 && f > .3 && f < .75 ? .5 : 0, out = [], used = {};
    taps.forEach(function (x, i) { var r = (x[0] - t0) * z + st, close = z < 1 || (i && x[0] - taps[i - 1][0] < .37) || (i < taps.length - 1 && taps[i + 1][0] - x[0] < .37), g = close ? 4 : 2, q = Math.round(r * g) / g; while (used[q]) q += .25; if (q <= 3.75) { used[q] = 1; out.push([q, x[1]]); } });
    return out;
  }

  /* ---------- humming: pitch found here in the page, nothing is recorded ---------- */
  function canHum() { return !!(AC && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.isSecureContext); }
  function pitchOf(b, sr) {   // normalised autocorrelation (McLeod), 70-900 Hz
    var n = b.length, r = 0, i, k; for (i = 0; i < n; i++) r += b[i] * b[i]; r = Math.sqrt(r / n); if (r < .006) return [0, r, 0];
    var lo = Math.floor(sr / 900), hi = Math.min(Math.floor(sr / 70), n / 2 | 0), N = [], w = n - hi; for (k = 0; k <= hi; k++) { var a = 0, e = 0; for (i = 0; i < w; i += 1) { a += b[i] * b[i + k]; e += b[i] * b[i] + b[i + k] * b[i + k]; } N[k] = e ? 2 * a / e : 0; }
    var mx = 0; k = 1; while (k < hi && N[k] > 0) k++; for (i = Math.max(k, lo); i < hi; i++) if (N[i] > mx) mx = N[i]; if (mx < .72) return [0, r, mx]; for (i = Math.max(k, lo); i < hi; i++) if (N[i] > mx * .92 && N[i] >= N[i - 1] && N[i] >= N[i + 1]) break;
    var d = (N[i - 1] - N[i + 1]) / (2 * (N[i - 1] - 2 * N[i] + N[i + 1]) || 1); return [sr / (i + d), r, mx];
  }
  function humToBar(F, m) {   // F: [beat, midi or 0, level]. -> notes in this song's scale, keeping the shape and rhythm they hummed
    var top = 0, seg = [], c = null; F.forEach(function (f) { top = Math.max(top, f[2]); });
    F.forEach(function (f, i) {
      var good = f[1] && f[2] > top * .12, dip = i > 1 && f[2] < F[i - 2][2] * .55 && f[2] < top * .4;
      if (!good || dip) { if (c && f[0] - c.b > .12) c = null; return; }
      if (c && Math.abs(f[1] - c.m) > .75) { c.x = (c.x || 0) + 1; if (c.x < 3) return; c = null; } if (c) c.x = 0;
      if (!c) { c = { a: f[0], b: f[0], v: [] }; seg.push(c); } c.b = f[0]; c.v.push(f[1]); var q = c.v.slice(-9).sort(function (a, b) { return a - b; }); c.m = q[q.length >> 1];
    });
    seg = seg.filter(function (s) { return s.v.length >= 3 && s.b - s.a > .1; }).slice(0, 7); if (seg.length < 2) return null; seg.forEach(function (s) { var q = s.v.slice().sort(function (a, b) { return a - b; }); s.m = q[q.length >> 1]; });
    var mean = seg.reduce(function (a, s) { return a + s.m; }, 0) / seg.length, mid = midi(m, 2), best = null; for (var t = Math.round(mid - mean) - 6; t <= Math.round(mid - mean) + 6; t++) { var e = 0; seg.forEach(function (s) { var d = 9; for (var i = -2; i < 7; i++) d = Math.min(d, Math.abs(midi(m, i) - s.m - t)); e += d * d; }); e = e / seg.length + Math.abs(t - (mid - mean)) * .02; if (!best || e < best[0]) best = [e, t]; }
    var used = {}, st = seg[0].a, out = []; seg.forEach(function (s) { var i = 0, d = 99; for (var k = -2; k < 7; k++) { var x = Math.abs(midi(m, k) - s.m - best[1]); if (x < d) { d = x; i = k; } } var q = Math.round((s.a - st) * 2) / 2; if (used[q]) q += .25; if (used[q] || q > 3.75) return; used[q] = 1; out.push([q, i]); });
    return out.length >= 2 ? out : null;
  }
  async function hum() {
    var s = S, m = mood(S.song.m), st; try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }); } catch (e) { ev('hum_no'); return 'no'; }
    var free = function () { st.getTracks().forEach(function (t) { t.stop(); }); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} }; s.off.push(free); if (s !== S) { free(); return; }
    bedOff(.4); D.fast(20); await say('c06', { tail: 80 }); var c = snd.ctx, an = c.createAnalyser(), mic = c.createMediaStreamSource(st); an.fftSize = 2048; mic.connect(an); var B = new Float32Array(2048), t0 = now() + .25, bt = clamp(m.beat, .56, .8), big = $('.om-count');
    for (var i = 0; i < 4; i++) { src('fx_count', snd.bus.fx, t0 + i * bt, { vol: .8, rate: i ? 1 : 1.5 }); (function (i) { at(t0 + i * bt, function () { big.textContent = 4 - i; big.classList.add('on'); }); })(i); }
    await till(t0 + 4 * bt - .04); big.textContent = 'hum'; var F = [], T = t0 + 4 * bt, bar = $('.om-bar'), pts = []; bar.classList.add('rec');
    bar._hum = pts;
    await new Promise(function (ok) { (function f() { if (s !== S) return; var t = now(), x = (t - T) / bt; if (x > 4.15) return ok(); requestAnimationFrame(f); if (x < -.1) return; an.getFloatTimeDomainData(B); var p = pitchOf(B, c.sampleRate), n = p[0] ? 69 + 12 * Math.log2(p[0] / 440) : 0; F.push([x, n, p[1]]); if (n) { s.hc = s.hc || n; pts.push([x * 100, clamp(50 - (n - s.hc) * 5, 6, 94)]); } })(); });
    big.classList.remove('on'); bar.classList.remove('rec'); s.hc = 0; bar._hum = null; try { mic.disconnect(); } catch (e) {} free(); log({ hum: F.length }); return humToBar(F, m);
  }

  /* ---------- the story ---------- */
  function clock(t) { el.clock.textContent = t; }
  function choice(html, k) { el.choice.innerHTML = html || ''; el.choice.classList.toggle('on', !!html); S.pt = null; return el.choice; }
  function mus(k) { return ['_bed', '_verse', '_full', '_end', '_tap', '_sing'].map(function (x) { return k + x; }).concat('fx_turn_' + k); }

  var LESSON = [[0, 1.85, 'Move three, change it.'], [1.85, 4.05, 'Play the motif again, but shifted.'], [4.05, 6.9, 'Up a step, or down a step, with the same rhythm.'], [6.95, 9.1, 'Listen to all four moves together.']];

  /* 1. a circle opens from the button. Inside it only "You don't need more tutorials." is still there, and somebody small sits under it. */
  async function home(pg) {
    var s = S, h1 = pg.h1, r = h1.getBoundingClientRect(), hh = root.clientHeight, b = pg.btn.getBoundingClientRect(), eq = h1.querySelector('em'), er = eq.getBoundingClientRect(), el1 = Math.max(1, Math.round(er.height / (parseFloat(getComputedStyle(eq).fontSize) * 1.25))), em = { left: er.left, top: er.top, width: er.width, height: er.height / el1, bottom: er.top + er.height / el1 * 1.1 }, vis = r.top > 8 && r.bottom < hh * .62, c = h1.cloneNode(true), dy = vis ? 0 : hh * .16 - r.top;
    c.classList.add('om-h1'); c.removeAttribute('id'); var cs = getComputedStyle(h1); c.style.cssText = 'font:' + cs.font + ';letter-spacing:' + cs.letterSpacing + ';color:' + cs.color + ';text-wrap:' + (cs.textWrap || 'wrap') + ';left:' + r.left + 'px;top:' + (r.top + dy) + 'px;width:' + r.width + 'px'; c.querySelector('em').style.visibility = 'hidden'; 
    await Promise.race([Promise.all([pics('home'), load('a01'), load('fx_turn_open'), document.fonts.load('80px "Covered By Your Grace"')]), sleep(3500)]); if (s !== S) return; loads(['a02', 'a03', 'fx_turn_good']); pics('cafe'); fx('tap', .2);
    await turn(function () { root.insertBefore(c, el.table); el.h1 = c; view('start', 'home', { em: [em.left, em.top + dy, em.width, em.height], low: em.bottom + dy }); document.documentElement.classList.add('om-lock'); }, { at: [b.left + b.width / 2, b.top + b.height / 2], d: .85, snd: 'open' }); await sleep(350); await say('a01', { tail: 350 });
  }

  async function story() {
    var s = S, song = s.song, m, i;
    if (s.jump) { ['cafe', 'today', 'melody', 'wall', 'lesson', 'fix', 'chorus', 'name', 'stage', 'end'].some(function (n) { if (n === s.jump) return true; s.skip[n] = 1; }); if (!song.m) Object.assign(song, { m: Q.get('omm') || 'miss', n: MOODS[Q.get('omm') || 'miss'].hint, k: s.skip.fix ? 1 : 0, l: 0, t: s.skip.name ? 'Still Up, Thinking' : '' }); if (s.skip.fix) song.l = near(midi(mood(song.m), song.n[song.n.length - 1][1]) + 1, mood(song.m).tri[3], 60, 80); await loads(mus(song.m)); }
    if (s.o.page && !s.jump) await home(s.o.page); else document.documentElement.classList.add('om-lock');
    /* 2. the door, the seat */
    if (!s.skip.cafe) {
      ev('cafe'); clock('8:56'); loads(['a02', 'a03', 'a04', 'a05', 'b01', 'fx_tap']); var sc;
      await turn(async function () { await pics('cafe'); if (el.h1) { el.h1.remove(); el.h1 = null; } D.drop(/^sit/); sc = view('cafe', 'cafe', {}); pics('today'); room(.75, .5); }); await sleep(200); await say('a02', { tail: 160 }); if (D.port) sc.pan = clk.t / 1000; later(D.port ? 0 : 200, function () { if (!D.port) { sc.circ = clk.t / 1000; } }); await say('a03');
      s.pt = choice(btn('I don\'t have a song', 'data-pt="om_nosong"', 'w')).firstChild; s.pt.onclick = function () { hit('sit', 1); };
      var n0 = nudge([[6500, function () { say('a05'); }], [13500, function () { hit('sit', 0); }]]); s.told = await until('sit'); n0(); choice(); fx('tap', .28); await say('a04', { tail: 0 });
    } else room(.55);
    room(.5, 1);
    /* 3. how was today? */
    if (!s.skip.today) {
      ev('today'); Object.keys(MOODS).forEach(function (k) { load(k + '_bed'); }); loads(['b0g', 'b0h', 'b0r', 'b0m', 'b03']);
      await turn(async function () { await pics('today'); view('table', 'blank'); D.drop(/^(cafe|back)$/); paper('<h3>How was <em>today?</em></h3><div class="om-moods">' + Object.keys(MOODS).map(function (k, i) { return '<button type="button" data-m="' + k + '" data-pt="om_mood"><i data-k="pic" data-i="' + i + '" data-m="' + k + '"></i><b>' + MOODS[k].t + '</b><small>' + MOODS[k].s + '</small></button>'; }).join('') + '</div><div class="om-foot"></div>', 'today'); el.table.classList.add('on'); say('b01'); });
      pics('table'); var first = true;
      $('.om-moods').onclick = function (e) {
        var b = e.target.closest('button'); if (!b || s.did.chords) return; var k = b.getAttribute('data-m'); if (song.m === k && bed) return; song.m = k; s.pt = null; $$('.om-moods button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); $('.om-moods').classList.add('sel'); hush(); D.kick(1); D.fast(1); bedOn(k); ev('mood_' + k);
        $('.om-foot').innerHTML = chordsRow(k) + btn('Use these chords', 'data-pt="om_chords"'); el.paper.style.setProperty('--hue', { good: '#B98700', heavy: '#2F6FDE', restless: '#D6431A', miss: '#8E5BD0' }[k]); $('.om-foot .om-b').onclick = function () { hit('chords'); }; follow(chordLight); loads(mus(k)); var mine = k;
        later(first ? 1700 : 1100, function () { if (song.m === mine && !s.did.chords) say(MOODS[k].line); }); first = false;
      };
      var n1 = nudge([[14000, function () { if (!song.m) { say('b01'); s.pt = $('.om-moods button:nth-child(4)'); } }]]); await until('chords'); n1(); hush(); fx('tap', .28); $('.om-foot .om-b').disabled = true; await say('b03'); clock('8:57');
    } m = mood(song.m); loads(['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'fx_count']);
    var one = null, scn = function (o) { return view('table', 'table', Object.assign({ geo: geo, face: 't_open' }, o || {})); };
    /* 4. the melody */
    if (!s.skip.melody) {
      ev('melody'); await loads([song.m + '_tap', song.m + '_bed']); if (!bed) bedOn(song.m);
      var draw = function (n, cls) { $('.om-one').innerHTML = barEl(n, { cls: 'big ' + (cls || '') }) + '<div class="om-count"></div>'; };
      await turn(async function () { await pics('table'); D.drop(/^m_/); el.table.classList.add('on'); el.bowls.classList.add('keep'); paper('<h3>Your <em>melody</em></h3><div class="om-one"></div>' + chordsRow(song.m) + '<div class="om-foot"></div>', 'mel'); draw([], 'empty'); s.play = null; scn({ face: 't_half' }); say('c01', { tail: 60 }).then(function () { hit('c01'); }); }, { at: mid('.om-moods .on i') }); follow(function (t) { chordLight(t); if (s.play) barLight($('.om-bar'), s.play.l, (t - s.play.t) / m.beat); });
      var foot = function (x) { $('.om-foot').innerHTML = x === 'try' ? (canHum() ? btn(MIC + 'or hum it', 'data-a="hum" data-pt="om_hum"', 'g') : '<small>any five taps will do</small>') : x === 'keep' ? btn('Keep it', 'data-a="keep" data-pt="om_keep"') + btn('Go again', 'data-a="again" data-pt="om_again"', 'g') : ''; };
      el.paper.onclick = function (e) { var a = e.target.closest('[data-a]'); if (a) hit('mel', a.getAttribute('data-a')); };
      await until('c01'); face('t_open'); bowls(true); foot('try'); var heard = say('c02'), got = null, hints = 0, spoke = false;
      for (;;) {
        redo('mel'); got = null; s.bowlsOn = true; var taps = [], close = null;
        s.onTap = function (i) {
          if (taps.length >= 8) return;
          var x = beats(), y = ny(m, 1); hintOff(); if (!taps.length) { if (cur && heard) hush(); draw([], 'live'); } taps.push([x, i]); face('t_smile', 1600);
          var z = Math.max(4, x - taps[0][0] + .7), b = $('.om-bar'); b._n = taps.map(function (t) { return [(t[0] - taps[0][0]) / z * 94 + 3, y(midi(m, t[1])), 30 / z]; }); b._pop = taps.length - 1; b._pt = clk.t / 1000;
          if (close) close(); close = later(taps.length >= 8 ? 350 : 1000 * m.beat * (taps.length < 3 ? 4 : 2.1), function () { hit('mel', 'done'); });
        };
        var hintOff = nudge([[spoke ? 9000 : 15000, function show() { if (taps.length) return; if (!hints++) say('c03'); $('.om-foot').insertAdjacentHTML('beforeend', btn('play one for me', 'data-a="give" data-pt="om_give"', 'g')); (function rep() { if (taps.length || s.did.mel) return; MOODS[song.m].hint.forEach(function (x) { later(x[0] * m.beat * 1000, function () { if (!taps.length && !s.did.mel) ring(x[1], 1); }); }); later(m.bar * 1000 + 1500, rep); })(); }]]);
        var a = await until('mel'); hintOff(); if (close) close(); s.onTap = null;
        if (a === 'hum') { s.bowlsOn = false; bowls(false); foot(''); hush(); draw([], 'empty'); face('t_listen'); ev('humming'); got = await hum(); face('t_open'); if (!got || got === 'no') { bedOn(song.m); bowls(true); foot('try'); draw([], 'empty'); if (got === 'no') cap('No microphone, no problem. Tap the bowls.', 1.4), later(3600, function () { if (!cur) cap(''); }); else say('c08'); spoke = true; continue; } s.hummed = true; }
        else if (a === 'give') got = MOODS[song.m].hint.slice(); else if (a === 'done') { got = toBar(taps); if (got.length < 3) { draw([], 'empty'); say('c04'); spoke = true; continue; } } else continue;
        song.n = got; song.k = 0; song.l = 0; var ln = line(song, 0); foot(''); s.bowlsOn = false; draw(ln); face('t_listen'); if (!bed) { bedOn(song.m); await load(song.m + '_bed'); await sleep(200); }
        var nb = nextBar(.15), sing = function (t, tv, sv) { ln.forEach(function (x) { if (snd.ctx) note(snd.ctx, snd.bus.mel, song.m, t + x[0] * m.beat, x[1], x[2] * m.beat, tv, sv); var bi = [0, 1, 2, 3, 4].filter(function (q) { return midi(m, q) === x[1]; })[0]; at(t + x[0] * m.beat, function () { D.kick(.9, x[1] % 2); if (bi !== undefined && el.bowls.classList.contains('on')) ring(bi); }); }); }; s.play = { t: nb.t, l: ln }; sing(nb.t, .92, .25); await till(nb.t + m.bar * .96);
        redo('mel'); foot('keep'); face('t_wow', 1300, 't_smile'); say(a === 'hum' ? 'c07' : 'c05'); var b2 = nextBar(.15); s.play = { t: b2.t, l: ln }; sing(b2.t, .8, .22);
        a = await until('mel'); fx('tap', .28); if (a === 'keep') break; ev('again'); face('t_open'); say('c09'); bowls(true); foot('try'); draw([], 'empty'); s.play = null; spoke = true;
      }
      el.paper.onclick = null; s.onTap = null; s.bowlsOn = false; hush(); ev('kept_' + (s.hummed ? 'hum' : 'tap'), song.n.length);
    } one = line(song, 0); var four = function (cls) { return '<div class="om-four">' + [0, 1, 2, 3].map(function (b) { return '<div>' + barEl(b < (cls === 'grow' ? 1 : 4) ? line(song, b) : [], { b: b, cls: cls === 'grow' && b ? 'empty' : '' }) + '<small>' + DATA.moods[song.m].ch[b] + '</small></div>'; }).join('') + '</div>'; }, noBowls = function () { bowls(false); el.bowls.classList.remove('keep'); s.play = null; };
    var strip = function (t0, from, to, tap, sing) { for (var b = from; b < to; b++) (function (b) { line(song, b).forEach(function (x) { var t = t0 + (b - from) * m.bar + x[0] * m.beat; if (snd.ctx) note(snd.ctx, snd.bus.mel, song.m, t, x[1], x[2] * m.beat, tap, sing); at(t, function () { D.kick(s.dullN > 1 ? .3 : .9, x[1] % 2); }); }); })(b); };
    var run = function (t0, from) { follow(function (t) { var x = (t - t0) / m.beat + from * 4; $$('.om-four .om-bar').forEach(function (b, i) { barLight(b, 0, x - i * 4); b._now = x >= i * 4 && x < i * 4 + 4; if (b.parentNode.classList.contains('now') !== b._now) b.parentNode.classList.toggle('now', b._now); }); }); }, stopRun = function () { s.fol = null; $$('.om-bar').forEach(function (b) { b._x = -1; b._now = false; b.parentNode.classList.remove('now'); }); };
    /* 5. the wall: the same bar four times. The colour goes out of it, and something grows over their head. */
    if (!s.skip.wall) {
      ev('wall'); loads(['d01', 'd02', 'd03', 'd04', 'd05', 'd06', 'd07', 'd08', 'lesson']); var wl; bedOff(.6);
      await turn(async function () { await pics('table'); noBowls(); el.table.classList.add('on'); paper('<h3>Your song <em>so far</em></h3>' + four('grow') + '<div class="om-foot"></div>', 'om-wall'); wl = scn({ face: 't_open' }); say('d01', { tail: 0 }).then(function () { hit('d01'); }); }); await until('d01');
      bedOn(song.m); await load(song.m + '_bed'); await sleep(140); var t0 = bed.t0; strip(t0, 0, 4, .9, .2); run(t0, 0); face('t_listen');
      for (i = 1; i < 4; i++) (function (i) { at(t0 + i * m.bar - .05, function () { var d = $$('.om-four > div')[i]; d.innerHTML = barEl(one, { b: i }) + '<small>' + m.ch[i] + '</small>'; wl.dull = s.dullN = i; face(['', 't_open', 't_half', 't_sad'][i]); if (i === 2) wl.cl = clk.t / 1000; if (i === 3) { say('d02', { over: 1 }); tone(900, 1.1); wl.sad = 1; } }); })(i);
      await till(t0 + 4 * m.bar - .1); bedOff(1.1); stopRun(); await sleep(900); tone(20000, .1); clock('8:58'); await say('d03'); later(500, function () { wl.clOut = clk.t / 1000; wl.sad = 0; wl.dull = s.dullN = 0; face('t_look'); D.fast(1); D.kick(2.4); }); await say('d04', { tail: 60 });
    }
    /* 6. twenty real seconds of a real lesson */
    if (!s.skip.lesson) {
      ev('lesson'); room(.25); var v, done = function () { hit('lesson'); }; await turn(async function () { await pics('table'); noBowls(); el.table.classList.add('on'); view('table', 'blank'); paper(player(), 'les'); v = $('video'); v.onended = done; v.onerror = done; $('.om-skip').onclick = function () { ev('lesson_skip'); done(); }; }); if (FAST > 1) v.playbackRate = 4; D.fast(2); var pp = $('.om-pp'), nd = $('.om-nd'), tm = $('.om-tm'), flip = function () { v.paused ? v.play() : v.pause(); }; v.onclick = pp.onclick = flip;
      nd.onpointerdown = function (e) { var r = nd.getBoundingClientRect(); if (v.duration) v.currentTime = clamp((e.clientX - r.left) / r.width, 0, .985) * v.duration; }; nd.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 3 : e.key === 'ArrowLeft' ? -3 : 0; if (d) { e.preventDefault(); v.currentTime = clamp(v.currentTime + d, 0, (v.duration || 21) - .4); } };
      follow(function () { if (!v.isConnected) return; var t = v.currentTime, n = v.duration || 21.5, z = Math.floor(t); nd._p = t / n; pp.dataset.on = v.paused ? '' : 1; if (tm._z !== z) { tm._z = z; tm.textContent = '0:' + ('0' + z).slice(-2) + ' / 0:' + ('0' + Math.floor(n)).slice(-2); nd.setAttribute('aria-valuenow', z); } });
      var au = null, quiet = function () { if (au) { au.stop(.3); au = null; } }; v.muted = true; v.onplaying = function () { quiet(); if (snd.ctx && ready('lesson')) au = src('lesson', snd.bus.vox, 0, { from: v.currentTime, vol: 1 }); else if (!snd.ctx) v.muted = false; }; v.onpause = v.onwaiting = v.onseeking = quiet; v.onseeked = function () { if (!v.paused) v.onplaying(); };
      await load('lesson'); var pr = v.play(); if (pr && pr.catch) pr.catch(done); s.off.push(quiet); s.vis = v; var was = '';
      v.ontimeupdate = function () { var t = v.currentTime, x = LESSON.filter(function (c) { return t >= c[0] && t < c[1]; })[0], c = x ? x[2] : ''; if (!cur && c !== was) { was = c; cap(c, 0, 'the lesson'); } }; await until('lesson'); v.ontimeupdate = v.onseeked = null; s.fol = null; quiet(); cap(''); s.vis = null; v.pause(); room(.5);
    }
    /* 7. the fix: change bar three, land bar four */
    if (!s.skip.fix) {
      ev('fix'); loads(['e01', 'e02', 'fx_chalk', 'f01']); song.k = 0; song.l = 0; await turn(async function () { await pics('table'); noBowls(); el.table.classList.add('on'); paper('<h3>Now <em>change it</em></h3>' + four() + '<div class="om-foot"></div>', 'fix'); scn({ face: 't_look' }); var b3 = $$('.om-four > div')[2]; b3.classList.add('pick'); b3.insertAdjacentHTML('beforeend', '<div class="om-ud">' + btn('', 'data-i="up" data-d="1" aria-label="Move bar three up" data-pt="om_up"') + btn('', 'data-i="down" data-d="-1" aria-label="Move bar three down" data-pt="om_down"') + '</div>'); say('d05'); }); var bars = $$('.om-four > div'), max = Math.max.apply(0, song.n.map(function (x) { return x[1]; })), min = Math.min.apply(0, song.n.map(function (x) { return x[1]; }));
      var bar = function (b, h) { $('.om-bar', bars[b]).outerHTML = barEl(line(song, b), { b: b }); var e = $('.om-bar', bars[b]); e._s = 40 + b * 9; if (h) e._hide = h; return e; };
      var solo = function (b) { var t = now() + .06; if (s.so) s.so.stop(.08); s.so = snd.ctx && src(song.m + '_bed', snd.bus.mus, t, { from: PAD + b * m.bar - .02, len: m.bar + .9, fade: .9, 'in': .02 }); strip(t + .02, b, b + 1, .92, .25); var e = $('.om-bar', bars[b]); follow(function (x) { barLight(e, 0, (x - t) / m.beat); }); };
      var move = function (d) { var k = song.k + d; if (k === 0) k += d; if (Math.abs(k) > 3 || max + k > 7 || min + k < -3) { bars[2].classList.remove('no'); void bars[2].offsetWidth; bars[2].classList.add('no'); if (!song.k) return move(-d); return; } song.k = k; hush(); s.pt = null; bar(2); drag(); solo(2); face('t_smile', 2200, 't_look'); $('.om-foot').innerHTML = btn('That\'s it', 'data-pt="om_bar3"'); $('.om-foot .om-b').onclick = function () { hit('bar3'); }; };
      var drag = function () { var b = $('.om-bar', bars[2]), y0 = null; b.onpointerdown = function (e) { y0 = e.clientY; try { b.setPointerCapture(e.pointerId); } catch (x) {} }; b.onpointermove = function (e) { if (y0 === null) return; var d = y0 - e.clientY; if (Math.abs(d) > 22) { y0 = null; move(d > 0 ? 1 : -1); } }; b.onpointerup = b.onpointercancel = function () { y0 = null; }; };
      drag(); bars[2].addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) move(+b.getAttribute('data-d')); }); var n2 = nudge([[3200, function () { if (!song.k) s.pt = $('.om-ud .om-b'); }], [11000, function () { if (!song.k) say('d05'); }], [24000, function () { if (!song.k) move(1); }]]); await until('bar3'); n2(); hush(); fx('tap', .28);
      s.fol = null; bar(2); bars[2].classList.remove('pick'); $('.om-ud').remove(); $('.om-foot').innerHTML = ''; $('.om-paper h3', root).innerHTML = 'Now <em>land it</em>';
      var last = midi(m, song.n[song.n.length - 1][1]), tr = m.tri[3], ops = [], lo = Math.max(m.pads[0] - 3, m.notes[0]), hi = m.pads[4] + 3; for (var z = lo; z <= hi; z++) if (tr.indexOf(z % 12) >= 0 && z !== last) ops.push(z); ops.sort(function (a, b) { return Math.abs(a - last) - Math.abs(b - last); }); ops = ops.slice(0, 3).sort(function (a, b) { return b - a; });
      var land = function (n) { song.l = n; hush(); s.pt = null; bar(3); solo(3); face('t_smile'); $$('.om-land button').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-n') === n); }); $('.om-foot').innerHTML = btn('Listen to it', 'data-pt="om_bar4"'); $('.om-foot .om-b').onclick = function () { hit('bar4'); }; };
      bars[3].classList.add('pick'); bar(3, song.n.length - 1); bars[3].insertAdjacentHTML('beforeend', '<div class="om-land" role="group" aria-label="Choose the last note">' + ops.map(function (n, i) { return '<button type="button" data-k="line" data-n="' + n + '" data-pt="om_land">' + ['high', 'mid', 'low'][i] + '</button>'; }).join('') + '</div>');
      $('.om-land').onclick = function (e) { var b = e.target.closest('button'); if (b) land(+b.getAttribute('data-n')); }; say('d06'); var n3 = nudge([[4200, function () { if (!song.l) s.pt = $('.om-land button'); }], [11000, function () { if (!song.l) say('d06'); }], [24000, function () { if (!song.l) land(ops[1]); }]]); await until('bar4'); n3(); hush(); fx('tap', .28); s.fol = null;
    } song.l = song.l || near(midi(m, song.n[song.n.length - 1][1]) + 1, m.tri[3], m.pads[0], m.pads[4]);
    /* 8. the band comes in: every part of the song draws in the one who plays it */
    if (!s.skip.chorus) {
      ev('chorus'); var bo, sung = []; for (i = 0; i < 4; i++) line(song, i).forEach(function (x) { sung.push([i * 4 + x[0], i * 4 + x[0] + Math.min(x[2] * .8, 1.4)]); }); room(.15);
      await turn(async function () { await pics('band'); noBowls(); el.table.classList.add('on'); D.drop(/^t_/); paper('<h3>Your <em>chorus</em></h3>' + four(), 'cho'); bo = view('table', 'band', { beat: m.beat, sung: function (x) { return sung.some(function (q) { return x >= q[0] && x < q[1]; }); } }); say('d07', { tail: 60 }).then(function () { hit('d07'); }); }); await loads(mus(song.m)); await until('d07'); var t1 = now() + .25; if (snd.ctx) { src(song.m + '_verse', snd.bus.mus, t1, { from: PAD + 3 * m.bar - .02, len: m.bar + 1, fade: 1, 'in': .03 }); src(song.m + '_full', snd.bus.mus, t1 + m.bar - PAD); }
      var t2 = t1 + m.bar; bo.t0 = t2; at(t2 + 10.2 * m.beat, function () { root.classList.add('om-dk'); }); strip(t2, 0, 4, .8, .46); for (i = 0; i < 4; i++) line(song, i).forEach(function (x) { if (snd.ctx) { note(snd.ctx, snd.bus.mel, song.m, t2 + i * m.bar + x[0] * m.beat, x[1] + 12, x[2] * m.beat, .42, .26); note(snd.ctx, snd.bus.mel, song.m, t2 + i * m.bar + x[0] * m.beat, below(x[1], m.tri[i]), x[2] * m.beat, .3, .32); } });
      run(t2, 0); await till(t2 + 4 * m.bar + .5); s.fol = null; await sleep(500); await say('d08'); clock('8:59');
    }
    /* 9. the name, in chalk */
    if (!s.skip.name) {
      ev('name'); var bd; await turn(async function () { await pics('board'); root.classList.remove('om-dk'); el.table.classList.remove('on'); paper(''); bd = view('board', 'board', { title: '', typing: 1, ask: 1, low: lowTop }); nameForm(); say('e01'); }); pics('band'); loads(['fx_chalk']);
      song.t = await until('named'); hush(); s.pt = null; choice(); bd.title = song.t; bd.ask = 0; bd.typing = 0; bd.wr = 0; fx('chalk', .5); D.fast(2.2); var w0 = clk.t; await new Promise(function (ok) { (function f() { if (S !== s) return; bd.wr = Math.min(1, (clk.t - w0) / 1450); if (bd.wr < 1) requestAnimationFrame(f); else ok(); })(); }); await sleep(300); await say('e02');
    } else el.table.classList.remove('on');
    keep(song); if (s.skip.stage) { await pics('band'); view('stage', 'stage', { lit: 1, spot: 1, scr: [], hits: [], i: 0 }); return card(song); } await stage(song, true); return finale(song);
    function nameForm() {
      var f = choice('<form class="om-name"><label for="omT">Name your song</label><div><span data-k="line"><input id="omT" maxlength="28" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Name your song"></span>' + btn('Write it', 'data-pt="om_named"').replace('type="button"', 'type="submit"') + '</div><p>' + MOODS[song.m].names.map(function (n) { return '<button type="button" class="om-chip" data-k="line" data-pt="om_nameit">' + esc(n) + '</button>'; }).join('') + '</p></form>').firstChild, inp = $('input', f);
      if (!TOUCH) later(900, function () { inp.focus({ preventScroll: true }); }); inp.oninput = function () { bd.title = inp.value; bd.ask = !inp.value; }; f.onmousedown = function (e) { if (e.target.closest('button')) e.preventDefault(); }; f.onclick = function (e) { var c = e.target.closest('.om-chip'); if (c) { inp.value = c.textContent; inp.oninput(); } }; f.onsubmit = function (e) { e.preventDefault(); var t = inp.value.replace(/\s+/g, ' ').trim(); if (!t) { inp.value = MOODS[song.m].names[0]; inp.oninput(); return; } inp.blur(); hit('named', t); };
    }
  }

  /* 10. the stage. Used by the story, by "play it again" and by a friend's link. */
  async function stage(song, mc) {
    var s = S, o; clock('9:00'); ev('stage'); room(.3, .8); await turn(async function () { await Promise.all([loads(mus(song.m)), pics('band')]); el.table.classList.remove('on'); o = view('stage', 'stage', { scr: [], hits: [], i: 0 }); }, { d: .8 }); room(.12, .4); if (mc) { await sleep(500); await say('f01', { tail: 0 }); } fx('switch', .4); o.spot = 1; D.fast(1); room(.05, .3); await sleep(900);
    el.title.innerHTML = '<div data-k="box"><b>' + esc(song.t) + '</b><span>' + (s.friend ? 'written here by a friend of yours' : s.o.song ? 'written here, by you' : 'written tonight, by you') + '</span></div>'; el.title.classList.add('on'); root.classList.add('om-playing');
    var c = snd.ctx, t0 = now() + .5, P = c && c.state === 'running' ? perform(c, snd.bus.mus, snd.bus.mel, t0, song) : (function () { var m = mood(song.m), E = []; for (var p = 0; p < 2; p++) for (var b = 0; b < 4; b++) line(song, b).forEach(function (x) { E.push({ t: t0 + (p * 4 + b) * m.bar + x[0] * m.beat, n: x[1], d: x[2] * m.beat, p: p }); }); return { E: E, end: t0 + 8 * m.bar, chorus: t0 + 4 * m.bar }; })(); P.song = song; P.start = t0; lights(P); s.perf = P; log({ perform: P.end - t0 });
    await till(P.end + 4.4); root.classList.remove('om-playing'); el.title.classList.remove('on'); s.played = true;
  }
  /* 11 + 12. silence, a few people clap, and the offer */
  async function finale(song) {
    var s = S; loads(['f02', 'f03', 'f04', 'g01', 'g02', 'k01', 'k02', 'k03', 'k04', 's01', 'fx_claps']); pics('today'); await sleep(900); clap(); await sleep(3900); await say('f02', { tail: 700 }); if (s.told !== 0) await say('f03', { tail: 420 }); await say('f04', { tail: 300 }); card(song); say('g01').then(function (ok) { if (ok && S === s && !s.sheet && !s.left) say('g02'); });
  }
  function clap() { fx('claps', .9); room(.35, 1.5); if (D.sc && !REDUCE) D.sc.o.clap = clk.t / 1000 + .15; }

  /* ---------- the end card ---------- */
  function card(song) {
    var s = S, l = [['chords', 1], ['melody', 1], ['hook', 1], ['words'], ['a second part'], ['a real recording']]; ev('end'); s.ended = true; pics('today'); D.fast(1); clock('9:02'); choice(); root.classList.add('om-over');
    el.end.innerHTML = '<div class="om-card" data-k="box"><div class="om-cov"><i data-k="cov" data-m="' + song.m + '"></i><div><p><b>' + esc(song.t) + '</b><span>by you, 0:' + ('0' + secs(song)).slice(-2) + '</span></p><button type="button" class="om-re" data-k="btn" data-i="play" data-a="replay" data-pt="om_replay" aria-label="Play it again"></button></div></div>' +
      '<div class="om-of"><h3>The hook is done. <em>Want to finish it?</em></h3><ul>' + l.map(function (x) { return '<li data-k="tick" class="' + (x[1] ? 'y' : '') + '">' + x[0] + '</li>'; }).join('') + '</ul><p>Inside, 153 short lessons take you from here to a finished, recorded song, in order. Post it in the café and I\'ll tell you what to do next.</p>' +
      '<a class="om-b xl" data-k="btn" data-join data-medium="openmic" data-pt="join_openmic" href="https://whop.com/checkout/plan_to1DKGThLQor6">Finish my song</a><small>$0 today. 7 days free, then $10/month. Cancel anytime.</small><div class="om-keep"><button type="button" class="om-lk" data-a="save" data-pt="om_save">Just save my clip</button></div></div></div><p class="om-cr">Piano: Salamander Grand Piano by Alexander Holm, CC BY 3.0</p>';
    el.end.classList.add('on'); el.end.onclick = function (e) { var a = e.target.closest('[data-a]'); if (e.target.closest('[data-join]')) { hush(); s.kept = true; setTimeout(sheet, 90); return; } if (!a) return; a = a.getAttribute('data-a'); if (a === 'save') saved(song); if (a === 'file') file(song); if (a === 'link') link(song); if (a === 'replay') replay(song); if (a === 'bye') leave(); };
  }
  async function replay(song) { hush(); if (S.rep) { S.rep(); return; } ev('replay'); el.end.classList.remove('on'); root.classList.remove('om-over'); S.ended = false; await stage(song, false); if (S) { S.ended = true; el.end.classList.add('on'); root.classList.add('om-over'); } }
  function saved(song) { hush(); S.left = true; $('.om-keep').innerHTML = '<div class="om-sv"><button type="button" class="om-b g" data-k="btn" data-a="link" data-pt="om_link">' + (TOUCH && navigator.share ? 'Send it to someone' : 'Copy a link to it') + '</button><button type="button" class="om-b g" data-k="btn" data-a="file" data-pt="om_file">Save the audio</button></div><button type="button" class="om-lk" data-a="bye" data-pt="om_bye">Back to the page</button>'; $('.om-keep').scrollIntoView({ block: 'end', behavior: REDUCE ? 'auto' : 'smooth' }); say('s01'); }
  function code(song) { return [song.m[0], song.n.map(function (x) { return Math.round(x[0] * 4).toString(16) + String.fromCharCode(100 + x[1]); }).join(''), String.fromCharCode(100 + (song.k || 0)), song.l, encodeURIComponent(song.t).replace(/~/g, '%7E')].join('~'); }
  function decode(c) {
    try { var p = c.split('~'), k = Object.keys(MOODS).filter(function (x) { return x[0] === p[0]; })[0], n = [], i; for (i = 0; i + 1 < p[1].length && n.length < 8; i += 2) n.push([parseInt(p[1][i], 16) / 4, p[1].charCodeAt(i + 1) - 100]); var t = decodeURIComponent(p[4] || '').replace(/[\u0000-\u001f<>]/g, '').replace(/https?:|www\.|\.(com|net|org|io|ru|xyz)\b/gi, '').slice(0, 28).trim();
      var s = { m: k, n: n, k: clamp(p[2].charCodeAt(0) - 100, -3, 3), l: +p[3], t: t || 'Untitled' }; if (!k || n.length < 2 || n.some(function (x, j) { return !(x[0] >= 0 && x[0] < 4) || !(x[1] >= -2 && x[1] < 7) || (j && x[0] <= n[j - 1][0]); }) || !(s.l > 50 && s.l < 90)) return null; return s; } catch (e) { return null; }
  }
  function url(song) { return SITE + '#song=' + code(song); }
  function toast(t) { var b = h('<div class="om-toast" data-k="line" role="status">' + esc(t) + '</div>'); root.appendChild(b); later(3200, function () { b.remove(); }); }
  function link(song) { ev('link'); var u = url(song); if (TOUCH && navigator.share) { navigator.share({ title: song.t, text: 'Listen to this and tell me what you think.', url: u }).catch(function () {}); return; } (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('Link copied. It plays your song on the stage.'); }, function () { window.prompt('Copy this link:', u); }); }
  async function bounce(song) {   // the same performance, into a WAV
    var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, m = mood(song.m), len = .15 + 8 * m.bar + 5.4, c = new OC(2, Math.ceil(len * 44100), 44100), g = c.createGain(), k = c.createDynamicsCompressor(); k.threshold.value = -9; k.ratio.value = 3; k.attack.value = .01; k.release.value = .16; g.gain.value = .92; g.connect(k); k.connect(c.destination); perform(c, g, g, .15, song); var b = await c.startRendering(), l = b.getChannelData(0), r = b.getChannelData(1), n = b.length, pk = 0, i; for (i = 0; i < n; i++) pk = Math.max(pk, Math.abs(l[i]), Math.abs(r[i])); var q = pk ? .93 / pk : 1, v = new DataView(new ArrayBuffer(44 + n * 4)), w = function (o, s) { for (var j = 0; j < s.length; j++) v.setUint8(o + j, s.charCodeAt(j)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 4, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, 44100, true); v.setUint32(28, 176400, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 4, true); var f = n - 26000; for (i = 0; i < n; i++) { var e = i > f ? Math.max(0, (n - i) / 26000) : 1; v.setInt16(44 + i * 4, clamp(l[i] * q * e, -1, 1) * 32767, true); v.setInt16(46 + i * 4, clamp(r[i] * q * e, -1, 1) * 32767, true); }
    return new Blob([v], { type: 'audio/wav' });
  }
  async function file(song) {
    ev('file'); var b = $('[data-a="file"]'); if (b) { b.disabled = true; b.textContent = 'Making it...'; } await loads(mus(song.m)); try { var w = await bounce(song), nm = (song.t.replace(/[^\w '-]+/g, '').trim() || 'My song') + ' (Noodlecafe Open Mic).wav', f = window.File && new File([w], nm, { type: 'audio/wav' }); if (TOUCH && f && navigator.canShare && navigator.canShare({ files: [f] })) { if (b) { b.disabled = false; b.textContent = 'Save it'; b.onclick = function (e) { e.stopPropagation(); navigator.share({ files: [f], title: song.t }).catch(function () {}); }; } } else { var a = document.createElement('a'); a.href = URL.createObjectURL(w); a.download = nm; document.body.appendChild(a); a.click(); a.remove(); later(20000, function () { URL.revokeObjectURL(a.href); }); if (b) { b.disabled = false; b.textContent = 'Save the audio'; } toast('Saved as ' + nm); } } catch (e) { if (b) { b.disabled = false; b.textContent = 'Save the audio'; } toast('That didn\'t work here. The link still plays it.'); }
  }
  function keep(song) { ls('nc-song', JSON.stringify(song)); }
  function kept() { try { var s = JSON.parse(ls('nc-song') || 'null'); return s && MOODS[s.m] && s.n && s.n.length > 1 && s.t && s.l ? s : null; } catch (e) { return null; } }

  /* ---------- the payment window is open (join.js). Noodle says one or two things, and goes quiet as soon as they touch the form. ---------- */
  function sheet() {
    var c = document.querySelector('.nj'), s = S; if (!s || s.sheet || !c || c.hidden) return; s.sheet = true; s.opens = (s.opens || 0) + 1; ev('form_open', s.opens); room(.08, 1); var busy = false, t = [], b = s.bub = h('<div class="om-say" role="status"><b>noodle</b><span></span></div>'); document.body.appendChild(b);
    var says = function (id) { if (S === s && s.sheet && !busy && !s.paid && !cur) say(id, { tail: 700 }); }, stop = function () { t.forEach(function (x) { x(); }); t = []; }; if (s.opens === 1) { t.push(later(700, function () { says('k01'); })); t.push(later(9000, function () { says('k02'); })); }
    var form = function () { setTimeout(function () { var a = document.activeElement; if (S !== s || !s.sheet || busy || !a || a.tagName !== 'IFRAME' || !c.contains(a)) return; busy = true; stop(); hush(); ev('form'); }, 0); }, end = function () { stop(); eye.disconnect(); window.removeEventListener('blur', form); b.remove(); if (s.bub === b) s.bub = null; s.sheet = false; };
    var eye = new MutationObserver(function () { if (S !== s) return end(); if (c.classList.contains('nj-is-done') && !s.paid) { s.paid = true; stop(); hush(); later(500, function () { if (S === s && s.sheet) say('k04', { tail: 900 }); }); } if (c.hidden || !c.classList.contains('nj-in')) { hush(); end(); room(.3, 1); if (!s.paid) later(450, function () { if (S === s && !s.sheet && !cur && s.opens === 1) say('k03'); }); } });
    eye.observe(c, { attributes: true, attributeFilter: ['class', 'hidden'] }); window.addEventListener('blur', form); s.off.push(end);
  }

  /* ---------- a friend's link, and coming back to your own song ---------- */
  async function friend(song) {
    var s = S; s.friend = true; s.song = song; ev('friend'); document.documentElement.classList.add('om-lock'); clock('8:59'); load('v01'); await pics('board'); view('cafe', 'board', { title: song.t, wr: 1, low: lowTop }); choice('<div class="om-fr" data-k="box"><p>Somebody sent you a song.</p><b>' + esc(song.t) + '</b>' + btn('Hear it', 'data-pt="om_friend_play"', 'xl') + '</div>'); $('.om-fr button').onclick = function () { unlock(); hit('hear'); }; pics('band'); await until('hear'); choice(); room(.6); loads(mus(song.m)); await say('v01'); await stage(song, true); load('v02'); load('fx_claps'); await sleep(700); clap(); await sleep(3600); ev('friend_end'); say('v02');
    choice('<div class="om-fr" data-k="box"><p>Your turn?</p>' + btn('Write my own', 'data-a="mine" data-pt="om_mine"', 'xl') + '<button type="button" class="om-lk" data-a="bye" data-pt="om_bye">Look around first</button></div>'); el.choice.onclick = function (e) { var a = e.target.closest('[data-a]'); if (!a) return; el.choice.onclick = null; if (a.getAttribute('data-a') === 'bye') return leave(); choice(); s.friend = false; s.song = { m: '', n: [], k: 0, l: 0, t: '' }; s.did = {}; s.skip = { cafe: 1 }; s.told = 0; clock('8:56'); go(story); };
  }
  async function back(song) { var s = S; s.song = song; ev('back'); document.documentElement.classList.add('om-lock'); await Promise.all([pics('band'), pics('today')]); if (S !== s) return; loads(mus(song.m)); await turn(function () { view('stage', 'stage', { lit: 1, spot: 1, scr: [], hits: [], i: 0 }); room(.3); load('s02').then(function () { say('s02'); }); card(song); }, { at: s.o.at }); }

  /* ---------- open and close ---------- */
  function shell() {
    if (!document.getElementById('omHand')) { var fl = document.createElement('link'); fl.id = 'omHand'; fl.rel = 'stylesheet'; fl.href = FONT; document.head.appendChild(fl); }
    root = h('<div class="om" role="dialog" aria-modal="true" aria-label="Open Mic: write your first song"><canvas class="om-cv" aria-hidden="true"></canvas>' +
      '<div class="om-table"><div class="om-paper"></div><div class="om-bowls" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" tabindex="-1" aria-label="Bowl ' + i + '" data-k="bowl" data-i="' + (i - 1) + '"></button>'; }).join('') + '</div></div>' +
      '<div class="om-title" aria-live="polite"></div><div class="om-end"></div><div class="om-low"><div class="om-choice"></div><div class="om-cap" aria-live="polite"></div></div>' +
      '<div class="om-top"><span class="om-clock" aria-hidden="true">8:56</span><span class="om-snd">sound on for this one</span><button type="button" class="om-x" data-pt="om_x" aria-label="Leave the café"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4.6l12 11M16 4l-12 12"/></svg></button></div><canvas class="om-ink" aria-hidden="true"></canvas></div>');
    el = { cv: $('.om-cv'), ink: $('.om-ink'), table: $('.om-table'), paper: $('.om-paper'), bowls: $('.om-bowls'), title: $('.om-title'), end: $('.om-end'), choice: $('.om-choice'), cap: $('.om-cap'), clock: $('.om-clock') };
    document.body.appendChild(root); fit(); if (document.fonts) document.fonts.load('80px "Covered By Your Grace"');
  }
  function go(f) { var s = S; f().catch(function (e) { if (e !== STOP && S === s) { if (DEV) { console.error(e); (window.omLog = window.omLog || []).push({ err: String(e && e.stack || e) }); } if (s.song && s.song.l && !s.ended) card(Object.assign(s.song, { t: s.song.t || 'My first song' })); } }); }
  function start(o) {
    if (S) return; o = o || {}; S = { off: [], did: {}, wait: {}, vids: {}, skip: {}, song: { m: '', n: [], k: 0, l: 0, t: '' }, jump: DEV && Q.get('omat'), o: o, last: document.activeElement, t: Date.now() }; var s = S; clk.last = performance.now(); clk.id = setInterval(function () { tick(); pump(); }, 24); s.off.push(function () { clearInterval(clk.id); }); unlock(); if (snd.ctx) { ['mus', 'mel', 'vox', 'fx'].forEach(function (k) { snd.bus[k].gain.cancelScheduledValues(0); snd.bus[k].gain.value = 1; }); tone(20000, .01); } shell(); loop();
    on(window, 'resize', fit); on(el.end, 'scroll', function () { D.fast(.4); }, { passive: true }); on($('.om-x'), 'click', function () { leave(); }); on(document, 'visibilitychange', function () { if (!snd.ctx) return; if (document.hidden) { snd.ctx.suspend(); if (s.vis) s.vis.pause(); } else { clk.last = performance.now(); snd.ctx.resume(); if (s.vis) s.vis.play().catch(function () {}); } }); on(root, 'pointerdown', unlock, { passive: true }); on(root, 'click', function (e) { var r = e.target.getBoundingClientRect(); s.px = e.clientX || e.clientY ? [e.clientX, e.clientY] : [r.left + r.width / 2, r.top + r.height / 2]; s.pxT = clk.t; }, true);
    $$('button', el.bowls).forEach(function (b, i) { on(b, 'pointerdown', function (e) { e.preventDefault(); tapBowl(i); }); on(b, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); tapBowl(i); } }); });
    on(document, 'keydown', function (e) { if (s.sheet) return; if (e.key === 'Escape') { e.preventDefault(); return leave(); } if (/^[1-5]$/.test(e.key) && s.bowlsOn && !e.repeat) tapBowl(+e.key - 1); if (e.key === 'Tab') { var f = $$('button,a[href],input,video').filter(function (x) { return x.offsetParent !== null && x.tabIndex >= 0 && !x.disabled; }); if (!f.length) return; var i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); } } });
    if (window.visualViewport) { var vv = function () { root.style.setProperty('--kb', Math.max(0, window.innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px'); }; visualViewport.addEventListener('resize', vv); visualViewport.addEventListener('scroll', vv); s.off.push(function () { visualViewport.removeEventListener('resize', vv); visualViewport.removeEventListener('scroll', vv); }); }
    later(9000, function () { var x = $('.om-snd'); if (x) x.remove(); });
    if (!o.friend) { try { history.pushState({ om: 1 }, ''); s.hist = true; } catch (e) {} } on(window, 'popstate', function (e) { if (s === S && s.hist && !(e.state && (e.state.om || e.state.nj))) { s.hist = false; leave(); } }); try { $('.om-x').focus({ preventScroll: true }); document.activeElement.blur(); } catch (e) {}
    if (o.friend) { $('.om-snd').remove(); go(function () { return friend(o.friend); }); } else if (o.song) back(o.song); else go(story);
  }
  function leave() {
    var s = S; if (!s) return; ev(s.ended || s.friend ? 'leave' : 'quit_' + (s.view || 'start'), (Date.now() - s.t) / 1000); hush(true); bedOff(.2); if (s.room) try { s.room.stop(snd.ctx.currentTime + .3); } catch (e) {} if (s.perf || s.so) { if (snd.ctx) { ['mus', 'mel'].forEach(function (k) { var o = snd.bus[k]; o.gain.setTargetAtTime(0, snd.ctx.currentTime, .06); setTimeout(function () { o.disconnect(); }, 400); snd.bus[k] = snd.ctx.createGain(); snd.bus[k].connect(k === 'mus' ? snd.tone : snd.out); }); } }
    s.off.forEach(function (f) { try { f(); } catch (e) {} }); if (snd.tag) try { snd.tag.pause(); snd.tag = null; } catch (e) {} S = null; clk.jobs = []; D.off(); D.drop(/./); $$('video').forEach(function (v) { try { v.onended = v.onerror = v.onpause = null; v.pause(); } catch (e) {} }); if (s.hist && history.state && history.state.om) try { history.back(); } catch (e) {} root.remove(); root = null; document.documentElement.classList.remove('om-lock'); if (s.o.onLeave) s.o.onLeave({ song: kept(), ended: s.ended }); if (s.last && s.last.focus) try { s.last.focus({ preventScroll: true }); } catch (e) {}
  }
  window.OpenMic = { start: start, leave: leave, unlock: unlock, load: load, fx: function (n, v) { unlock(); load('fx_' + n).then(function (b) { if (b && snd.ctx) src('fx_' + n, snd.bus.fx, 0, { vol: v }); }); }, text: L, decode: decode, kept: kept, preload: function (all) { (all ? ['a01', 'a02', 'fx_tap', 'fx_turn_open', 'fx_cafe'] : ['a01']).forEach(function (n) { if (!snd.buf[n]) fetch(A + 'a/' + n + '.mp3' + VER).catch(function () {}); }); if (all) pics('home'); }, get state() { return S; }, _: DEV ? { toBar: toBar, humToBar: humToBar, pitchOf: pitchOf, mood: mood, bounce: bounce, code: code, decode: decode, loads: loads, mus: mus, line: line, now: now, snd: snd, D: D, say: say, hush: hush, load: load } : 0 };
})();
