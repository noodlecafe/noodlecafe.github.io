/* Noodlecafé home (YouTube), 14 Dec 2026.
   - every [data-join] goes through the Noodle Counter (/go counts the click, then opens the Whop checkout with NOODLE499 + UTM)
   - ?v=<video> in a YouTube description tags the visit as yt-<video>; a youtube.com referrer as "youtube"
   - the tour plays muted with our own captions, "tap for sound" restarts it with sound
   - the path tabs fill the dotted guitar; three working NoodleHub tools with sound made in the browser */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= tracking ================= */
  var COUNTER = 'https://go.noodlecafemusic.com';
  var q = new URLSearchParams(location.search);
  var clean = function (v) { return (v || '').toString().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 36); };
  var src = '';
  try { src = sessionStorage.getItem('nc_src') || ''; } catch (e) {}
  var fresh = q.get('v') ? 'yt-' + clean(q.get('v')) : clean(q.get('src') || q.get('r'));
  if (!fresh && /(^|\.)(youtube\.com|youtu\.be)$/.test((function () { try { return new URL(document.referrer).hostname; } catch (e) { return ''; } })())) fresh = 'youtube';
  if (fresh) src = fresh;
  if (!src) src = 'direct';
  try { sessionStorage.setItem('nc_src', src); } catch (e) {}
  var local = /^(localhost|127\.|\[::1\]|$)/.test(location.hostname);
  function track(ev) {
    var body = JSON.stringify({ ev: ev, sheet: 'yt', page: 'home', src: src });
    if (local) { try { console.log('[counter test]', ev, src); } catch (e) {} return; }
    try { if (navigator.sendBeacon && navigator.sendBeacon(COUNTER + '/e', body)) return; } catch (e) {}
    try { fetch(COUNTER + '/e', { method: 'POST', body: body, keepalive: true, mode: 'no-cors' }); } catch (e) {}
  }
  $$('a[data-join]').forEach(function (a) {
    a.href = COUNTER + '/go?s=yt&p=' + encodeURIComponent(a.getAttribute('data-medium') || 'home') + '&src=' + encodeURIComponent(src) + '&pg=home';
  });
  track('view');

  /* ================= header + dock ================= */
  var top = $('#top'), dock = $('#dock');
  var heroCta = $('.hero .cta'), pastHero = false, nearEnd = false;
  function dockState() { if (dock) dock.classList.toggle('show', pastHero && !nearEnd); }
  window.addEventListener('scroll', function () { if (top) top.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });
  if ('IntersectionObserver' in window) {
    if (heroCta) new IntersectionObserver(function (es) { es.forEach(function (e) { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; dockState(); }); }).observe(heroCta);
    var ends = $$('#pricing, #final'), vis = {};
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; }); nearEnd = vis.pricing || vis.final; dockState(); }, { rootMargin: '0px 0px -30% 0px' });
    ends.forEach(function (el) { io.observe(el); });
  }

  /* ================= YouTube thumbnails: maxres, else hq ================= */
  $$('.tv img').forEach(function (img) {
    function swap() { var alt = img.getAttribute('data-alt'); if (alt && img.src !== alt) img.src = alt; }
    img.addEventListener('error', swap);
    img.addEventListener('load', function () { if (img.naturalWidth && img.naturalWidth <= 120) swap(); });
    if (img.complete && img.naturalWidth && img.naturalWidth <= 120) swap();
  });

  /* ================= the tour ================= */
  var tv = $('#tourVideo'), caps = $('#caps'), sound = $('#sound'), soundT = sound && $('.sound-t', sound);
  var tourCounted = false, userPaused = false;
  if (tv) {
    var tr = tv.textTracks && tv.textTracks[0];
    function hookTrack(t) {
      if (!t) return;
      t.mode = 'hidden';
      t.addEventListener('cuechange', function () {
        var c = t.activeCues && t.activeCues[0];
        caps.textContent = c ? c.text : '';
      });
    }
    hookTrack(tr);
    if (tv.textTracks) tv.textTracks.addEventListener && tv.textTracks.addEventListener('addtrack', function (e) { hookTrack(e.track); });
    function soundOn() {
      tv.muted = false; tv.currentTime = 0; userPaused = false;
      var p = tv.play(); if (p && p.catch) p.catch(function () {});
      sound.classList.add('on'); soundT.textContent = 'mute'; sound.setAttribute('aria-label', 'Mute the tour');
      if (!tourCounted) { tourCounted = true; track('video_play'); }
    }
    function soundOff() { tv.muted = true; sound.classList.remove('on'); soundT.textContent = 'tap for sound'; sound.setAttribute('aria-label', 'Play the tour with sound'); }
    sound.addEventListener('click', function () { if (tv.muted) soundOn(); else soundOff(); });
    tv.addEventListener('click', function () { if (tv.muted) soundOn(); else if (tv.paused) { tv.play(); userPaused = false; } else { tv.pause(); userPaused = true; } });
    var tb = $('#tourBtn');
    if (tb) tb.addEventListener('click', function () {
      $('#tour').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      soundOn();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { if (!userPaused && tv.paused) { var p = tv.play(); if (p && p.catch) p.catch(function () {}); } }
          else if (!tv.paused) tv.pause();
        });
      }, { threshold: 0.15 }).observe(tv);
    }
  }

  /* ================= sound engine (piano + plucked string, made live) ================= */
  var AC = null, master = null;
  function ac() {
    if (!AC) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      AC = new C(); master = AC.createDynamicsCompressor();
      master.threshold.value = -14; master.ratio.value = 4;
      var g = AC.createGain(); g.gain.value = 0.85; master.connect(g); g.connect(AC.destination);
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function piano(midi, when, dur, vel) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (when || 0), d = dur || 1.9, v = vel || 1, f = 440 * Math.pow(2, (midi - 69) / 12);
    var out = c.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.linearRampToValueAtTime(0.26 * v, t + 0.006);
    out.gain.exponentialRampToValueAtTime(0.09 * v, t + 0.4);
    out.gain.exponentialRampToValueAtTime(0.0006, t + d);
    var lp = c.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(9000, f * 10), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(700, f * 2.4), t + 0.9);
    lp.connect(out); out.connect(master);
    [[1, 1, 'triangle'], [2, 0.42, 'sine'], [3, 0.16, 'sine'], [4, 0.08, 'sine'], [1.002, 0.35, 'sine']].forEach(function (h) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = h[2]; o.frequency.value = f * h[0]; g.gain.value = h[1];
      o.connect(g); g.connect(lp); o.start(t); o.stop(t + d + 0.05);
    });
  }
  var ksCache = {};
  function pluck(midi) {
    var c = ac(); if (!c) return;
    var sr = c.sampleRate, f = 440 * Math.pow(2, (midi - 69) / 12);
    if (!ksCache[midi]) {
      var n = Math.floor(sr * 1.8), buf = c.createBuffer(1, n, sr), dd = buf.getChannelData(0);
      var p = Math.max(2, Math.round(sr / f)), ring = new Float32Array(p), idx = 0, last = 0, i;
      for (i = 0; i < p; i++) ring[i] = Math.random() * 2 - 1;
      for (i = 0; i < n; i++) {
        var cur = ring[idx], nx = ring[(idx + 1) % p], val = 0.996 * 0.5 * (cur + nx);
        ring[idx] = val; idx = (idx + 1) % p; last = last * 0.25 + val * 0.75; dd[i] = last * 0.55;
      }
      ksCache[midi] = buf;
    }
    var s = c.createBufferSource(), g = c.createGain();
    s.buffer = ksCache[midi]; g.gain.value = 0.6; s.connect(g); g.connect(master); s.start();
  }

  var SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  var FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var MIX = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

  /* ================= the path ================= */
  var STEPS = [
    { pct: 0.34, label: '33% there', kicker: 'Step 1 · Understand', title: 'Finally understand the music you play.',
      text: 'Notes, scales, chords, keys and your ears, from zero. Three short courses, plus guitar guides if that\'s your thing.',
      cards: [
        { cover: 'c-theory-1', icon: 'theory-1-fundamentals', t: 'Theory 1 · Fundamentals', m: '24 video lessons · 9 cheat sheets', ch: ['Sound to Song', 'The Musician\'s Mindset', 'Train Your Ears'] },
        { cover: 'c-theory-2', icon: 'theory-2-melody', t: 'Theory 2 · Melody', m: '16 video lessons · 2 cheat sheets', ch: ['Scales and Modes', 'Beyond Major and Minor', 'Shaping a Melody'] },
        { cover: 'c-theory-3', icon: 'theory-3-harmony', t: 'Theory 3 · Harmony', m: '27 video lessons · 4 cheat sheets', ch: ['Chords in a Key', 'Melody Meets Harmony', 'Color Chords', 'Sevenths and Sixths', 'Extended Chords', '*The Final Project'] },
        { cover: null, icon: 'guitar-guides', t: 'Guitar Guides', m: '11 guides', ch: ['Fretboard Fluency', 'Every note in 7 tunings', 'The guitar theory cheatsheet'] }
      ] },
    { pct: 0.68, label: '66% there', kicker: 'Step 2 · Create', title: 'Write songs that sound like you.',
      text: 'Ideas, chords, melody, hooks, structure and lyrics, one piece at a time. It ends with you writing a whole song from scratch.',
      cards: [
        { wide: true, cover: 'c-songs', icon: 'write-better-songs', t: 'Write Better Songs', m: '54 video lessons · 18 worksheets and cheat sheets', ch: ['Just Enough Theory', 'Ideas and Creativity', 'Chord Progressions That Work', 'Melody and Hooks', 'Song Structure', 'Lyrics That Say Something', 'Rhyme, Rhythm and Prosody', 'Arranging and Demoing', 'Finish and Grow', '*Final Project: A Song From Scratch'] }
      ] },
    { pct: 1, label: '100%. that\'s a song 🎉', kicker: 'Step 3 · Produce', title: 'Record and mix it on your own computer.',
      text: 'Reaper from the very first click: recording, MIDI, editing, mixing and finishing. You end with your own song, recorded and mixed.',
      cards: [
        { wide: true, cover: 'c-daw', icon: 'master-your-daw', t: 'Master Your DAW', m: '32 video lessons · 11 downloads', ch: ['Meet Reaper', 'Getting Around', 'Tracks and Recording Audio', 'MIDI and Virtual Instruments', 'Editing Like a Pro', 'Mixing Basics', 'Space, Routing and Automation', '*Finishing and the Final Project'] }
      ] },
    { pct: 1, label: '+ tools for every step', kicker: 'Plus · the tools', title: '12 tools in your browser. No installs.',
      text: 'NoodleHub is the thing I\'m most proud of. Plus NoodleSplit to pull any song apart, and flashcards so the theory actually sticks.',
      tiles: [
        ['🎹', 'Chord finder', 'click notes, it names the chord'], ['🧭', 'Scale explorer', 'major, modes, and ones you\'ve never heard of'],
        ['⭕', 'Circle of fifths', 'the interactive kind'], ['🔁', 'Chord progressions', 'play them back, never start blank'],
        ['🔑', 'Key finder', 'for when you\'re lost'], ['👂', 'Interval trainer', 'sharpen your ear'],
        ['⏱️', 'Metronome', 'one that\'s actually precise'], ['👆', 'BPM tapper', 'tap along to any song'],
        ['〰️', 'Note frequency', 'notes to hertz and back'], ['🔤', 'Note name converter', 'every spelling of every note'],
        ['🎸', 'Guitar chord library', 'diagrams and audio'], ['🗺️', 'Fretboard visualizer', 'any scale across the whole neck'],
        ['@noodlesplit', 'NoodleSplit', 'split a song into vocals, drums, bass and the rest'], ['@flashcards', 'Flashcards', 'theory you actually remember']
      ] },
    { pct: 1, label: '+ people for every step', kicker: 'Plus · the people', title: 'A café full of people making music.',
      text: 'Ask anything, post what you\'re making, get honest feedback. And yes, there\'s a chill zone.',
      tiles: [
        ['@the-cafe', 'The Café', 'questions, feedback, what you\'re working on'], ['@chat', 'Chat', 'hang out with the others'],
        ['@noodle-wins', 'Noodle Wins', 'post your wins, big or tiny'], ['@noodle-goals', 'Noodle Goals', 'say what you\'re grinding on'],
        ['@song-challenge', '7 Days Song Challenge', 'a week-long challenge to get you making'], ['@member-directory', 'Member Directory', 'find people to make music with'],
        ['@lofi-radio', 'Lofi Radio', 'beats while you practice'], ['@chess', 'Chess and Retro Snake', 'yes, really']
      ] }
  ];
  var rows = $$('.row'), panel = $('#panel'), nextHint = $('#nextHint'), fillRect = $('#fillRect'), songPct = $('#songPct');
  var fillNow = 0, fillAnim = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function setFill(target) {
    if (!fillRect) return;
    var from = fillNow, t0 = null, dur = reduce ? 1 : 650;
    if (fillAnim) cancelAnimationFrame(fillAnim);
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      fillNow = from + (target - from) * e;
      fillRect.setAttribute('y', String(440 - 420 * fillNow));
      if (k < 1) fillAnim = requestAnimationFrame(step);
    }
    fillAnim = requestAnimationFrame(step);
  }
  function chips(list) {
    return '<div class="chips">' + list.map(function (c) { var hot = c.charAt(0) === '*'; return '<span class="chip' + (hot ? ' hot' : '') + '">' + esc(hot ? c.slice(1) : c) + '</span>'; }).join('') + '</div>';
  }
  function renderStep(i) {
    var s = STEPS[i], h = '<div class="p-head"><p class="kicker">' + esc(s.kicker) + '</p><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
    if (s.cards) {
      h += '<div class="cards' + (s.cards[0].wide ? ' cards-wide' : '') + '">' + s.cards.map(function (c) {
        var cover = c.cover ? '<img src="/assets/home/' + c.cover + '.webp" alt="" width="640" height="360" loading="lazy">'
          : '<div class="cover-fb" aria-hidden="true"><img src="/assets/icons/' + c.icon + '.png" alt="" width="64" height="64"></div>';
        return '<article class="card' + (c.wide ? ' card-wide' : '') + '">' + cover + '<div class="card-b"><p class="card-t"><img src="/assets/icons/' + c.icon + '.png" alt="" width="26" height="26"><b>' + esc(c.t) + '</b></p><p class="card-m">' + esc(c.m) + '</p>' + chips(c.ch) + '</div></article>';
      }).join('') + '</div>';
    } else {
      h += '<div class="tiles">' + s.tiles.map(function (t) {
        var ic = t[0].charAt(0) === '@' ? '<img src="/assets/icons/' + t[0].slice(1) + '.png" alt="" width="34" height="34">' : '<span class="emo" aria-hidden="true">' + t[0] + '</span>';
        return '<div class="tile">' + ic + '<div><b>' + esc(t[1]) + '</b><span>' + esc(t[2]) + '</span></div></div>';
      }).join('') + '</div>';
    }
    panel.innerHTML = h;
    setFill(s.pct);
    if (songPct) songPct.textContent = s.label;
  }
  function placeHint(i) {
    if (!nextHint) return;
    var nx = rows[i + 1];
    if (!nx) { nextHint.style.visibility = 'hidden'; return; }
    nextHint.style.visibility = '';
    nextHint.style.top = (nx.offsetTop + nx.offsetHeight / 2 - nextHint.offsetHeight / 2) + 'px';
  }
  function select(i, focus) {
    rows.forEach(function (r, k) { var on = k === i; r.setAttribute('aria-selected', on ? 'true' : 'false'); r.tabIndex = on ? 0 : -1; });
    if (focus) rows[i].focus();
    renderStep(i); placeHint(i);
  }
  rows.forEach(function (r, i) {
    r.addEventListener('click', function () { select(i); });
    r.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % rows.length, true); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + rows.length) % rows.length, true); }
    });
  });
  if (panel && rows.length) { select(0); window.addEventListener('resize', function () { var a = rows.findIndex(function (r) { return r.getAttribute('aria-selected') === 'true'; }); placeHint(a); }); }

  /* ================= chord finder ================= */
  var pianoEl = $('#piano');
  if (pianoEl) {
    var LOW = 48, HIGH = 71, held = {}, whites = [];
    var WHITE_PC = [0, 2, 4, 5, 7, 9, 11];
    for (var m = LOW; m <= HIGH; m++) if (WHITE_PC.indexOf(m % 12) >= 0) whites.push(m);
    var ww = 100 / whites.length, html = '';
    whites.forEach(function (m) { html += '<button type="button" class="wk" data-m="' + m + '" aria-label="' + SHARP[m % 12] + (Math.floor(m / 12) - 1) + '" aria-pressed="false"><span>' + SHARP[m % 12] + '</span></button>'; });
    for (var b = LOW; b <= HIGH; b++) {
      if (WHITE_PC.indexOf(b % 12) >= 0) continue;
      var wi = whites.indexOf(b - 1);
      html += '<button type="button" class="bk" data-m="' + b + '" aria-label="' + MIX[b % 12] + (Math.floor(b / 12) - 1) + '" aria-pressed="false" style="left:' + ((wi + 1) * ww - ww * 0.31) + '%;width:' + (ww * 0.62) + '%"></button>';
    }
    pianoEl.innerHTML = html;
    var nameEl = $('#chordName'), notesEl = $('#chordNotes');
    var QUAL = [
      [[0, 4, 7], ' major'], [[0, 3, 7], ' minor'], [[0, 3, 6], 'dim'], [[0, 4, 8], 'aug'], [[0, 5, 7], 'sus4'], [[0, 2, 7], 'sus2'],
      [[0, 4, 7, 10], '7'], [[0, 4, 7, 11], 'maj7'], [[0, 3, 7, 10], 'm7'], [[0, 3, 6, 10], 'm7b5'], [[0, 3, 6, 9], 'dim7'],
      [[0, 3, 7, 11], 'm(maj7)'], [[0, 4, 7, 9], '6'], [[0, 3, 7, 9], 'm6'], [[0, 2, 4, 7], 'add9'], [[0, 2, 3, 7], 'm(add9)'],
      [[0, 2, 4, 7, 10], '9'], [[0, 2, 4, 7, 11], 'maj9'], [[0, 2, 3, 7, 10], 'm9'], [[0, 5, 7, 10], '7sus4'], [[0, 4, 6, 10], '7b5'], [[0, 4, 8, 10], 'aug7']
    ];
    var ROLE = { 0: 'root', 1: 'b9', 2: '9', 3: 'b3', 4: '3', 5: '4', 6: 'b5', 7: '5', 8: '#5', 9: '6', 10: 'b7', 11: '7' };
    var IV2 = { 0: 'an octave', 1: 'a half step', 2: 'a whole step', 3: 'a minor 3rd', 4: 'a major 3rd', 5: 'a perfect 4th', 6: 'a tritone', 7: 'a perfect 5th', 8: 'a minor 6th', 9: 'a major 6th', 10: 'a minor 7th', 11: 'a major 7th' };
    function same(a, b) { if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
    function detect(midis) {
      var bass = midis[0] % 12, pcs = [];
      midis.forEach(function (x) { if (pcs.indexOf(x % 12) < 0) pcs.push(x % 12); });
      var order = [bass].concat(pcs.filter(function (p) { return p !== bass; }));
      for (var r = 0; r < order.length; r++) {
        var root = order[r], set = pcs.map(function (p) { return (p - root + 12) % 12; }).sort(function (a, b) { return a - b; });
        for (var k = 0; k < QUAL.length; k++) if (same(set, QUAL[k][0])) return { root: root, q: QUAL[k][1], bass: bass };
      }
      return null;
    }
    function show() {
      var ms = Object.keys(held).map(Number).sort(function (a, b) { return a - b; });
      $$('.wk,.bk', pianoEl).forEach(function (k) { var on = !!held[k.getAttribute('data-m')]; k.classList.toggle('on', on); k.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      nameEl.classList.remove('empty');
      if (!ms.length) { nameEl.classList.add('empty'); nameEl.innerHTML = '<span class="ph">tap three keys</span>'; notesEl.innerHTML = ''; return; }
      var res = ms.length >= 2 ? detect(ms) : null, root = res ? res.root : ms[0] % 12;
      if (ms.length === 1) { nameEl.textContent = MIX[root]; notesEl.innerHTML = '<span class="aside">*now add two more</span>'; return; }
      var pcsU = []; ms.forEach(function (x) { if (pcsU.indexOf(x % 12) < 0) pcsU.push(x % 12); });
      if (pcsU.length === 2 && !res) {
        var iv = (pcsU[1] - pcsU[0] + 12) % 12;
        nameEl.textContent = iv === 7 ? MIX[pcsU[0]] + '5' : MIX[pcsU[0]] + ' + ' + MIX[pcsU[1]];
        notesEl.innerHTML = '<span class="aside">*' + (iv === 7 ? 'a power chord. add a third for the full thing' : IV2[iv] + '. add one more') + '</span>';
        return;
      }
      if (!res) { nameEl.textContent = 'no name yet'; notesEl.innerHTML = '<span class="aside">*a cluster. jazz people would call it a vibe</span>'; return; }
      var nm = MIX[res.root] + res.q + (res.bass !== res.root ? '/' + MIX[res.bass] : '');
      nameEl.textContent = nm;
      notesEl.innerHTML = pcsU.map(function (p) { return '<span class="nchip">' + MIX[p] + '<small>' + ROLE[(p - res.root + 12) % 12] + '</small></span>'; }).join('');
    }
    pianoEl.addEventListener('click', function (e) {
      var k = e.target.closest('.wk,.bk'); if (!k) return;
      var m = k.getAttribute('data-m');
      if (held[m]) delete held[m]; else { held[m] = 1; piano(+m, 0, 1.6); }
      show();
    });
    $$('.presets button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        held = {};
        btn.getAttribute('data-notes').split(',').forEach(function (n, i) { held[n] = 1; piano(+n, i * 0.035, 2.2); });
        show();
      });
    });
    var clr = $('#clearKeys'); if (clr) clr.addEventListener('click', function () { held = {}; show(); });
    show();
  }

  /* ================= fretboard ================= */
  var fb = $('#fb');
  if (fb) {
    var STR = [{ n: 'e', m: 64, w: 1.2 }, { n: 'B', m: 59, w: 1.4 }, { n: 'G', m: 55, w: 1.7 }, { n: 'D', m: 50, w: 2 }, { n: 'A', m: 45, w: 2.3 }, { n: 'E', m: 40, w: 2.7 }];
    var DOTS = { 3: [2], 5: [2], 7: [2], 9: [2], 12: [1, 3] };
    var fh = '';
    STR.forEach(function (s, si) {
      fh += '<div class="sl">' + s.n + '</div>';
      for (var fr = 0; fr <= 12; fr++) {
        var mm = s.m + fr, nm = MIX[mm % 12];
        var cls = 'fc' + (fr ? ' fr' : '') + (fr === 1 ? ' f1' : '') + (fr && si === 0 ? ' top' : '') + (fr && si === 5 ? ' bot' : '');
        var dot = DOTS[fr] && DOTS[fr].indexOf(si) >= 0 ? '<span class="dot" style="top:100%"></span>' : '';
        fh += '<div class="' + cls + '" style="--sw:' + s.w + 'px">' + dot + '<button type="button" class="nt" data-m="' + mm + '" data-pc="' + (mm % 12) + '" aria-label="' + nm + ' on the ' + (si === 0 ? 'high e' : s.n) + ' string, ' + (fr ? 'fret ' + fr : 'open') + '">' + nm + '</button></div>';
      }
    });
    fh += '<div></div><div class="num">open</div>';
    for (var f2 = 1; f2 <= 12; f2++) fh += '<div class="num">' + f2 + '</div>';
    fb.innerHTML = fh;
    var fbNow = $('#fbNow');
    fb.addEventListener('click', function (e) {
      var bt = e.target.closest('.nt'); if (!bt) return;
      var pc = bt.getAttribute('data-pc');
      pluck(+bt.getAttribute('data-m'));
      $$('.nt', fb).forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-pc') === pc); x.classList.remove('hit'); });
      bt.classList.add('hit');
      var n = $$('.nt.on', fb).length;
      fbNow.innerHTML = 'every <b>' + MIX[+pc] + '</b> on the neck · ' + n + ' of them <span class="aside">*same 12 notes, over and over</span>';
    });
  }

  /* ================= chords in a key ================= */
  var degEl = $('#degrees');
  if (degEl) {
    var STEPS_MAJ = [0, 2, 4, 5, 7, 9, 11], QUALS = ['', 'm', 'm', '', '', 'm', '°'], NUMS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
    var keyPc = 0, chordsNow = [];
    function nameIn(pc) { return (keyPc === 5 ? FLAT : SHARP)[pc]; }
    function renderKey() {
      chordsNow = STEPS_MAJ.map(function (st, i) { var r = (keyPc + st) % 12; return { root: r, q: QUALS[i], num: NUMS[i], name: nameIn(r) + QUALS[i] }; });
      degEl.innerHTML = chordsNow.map(function (c, i) { return '<button type="button" class="deg" data-i="' + i + '" aria-label="' + c.num + ', ' + c.name + '"><small>' + c.num + '</small><b>' + c.name + '</b></button>'; }).join('');
      var pn = $('#progNote'); if (pn) pn.textContent = '*' + [0, 4, 5, 3].map(function (i) { return chordsNow[i].name; }).join(' · ') + ', the four chords behind a scary number of hits';
    }
    function playChord(i, when) {
      var c = chordsNow[i], base = 48 + c.root, third = c.q === 'm' || c.q === '°' ? 3 : 4, fifth = c.q === '°' ? 6 : 7;
      if (base > 54) base -= 12;
      [base - 12, base + 12, base + 12 + third, base + 12 + fifth].forEach(function (n, k) { piano(n, (when || 0) + k * 0.012, 1.9, k === 0 ? 0.8 : 0.75); });
    }
    function hot(i) { $$('.deg', degEl).forEach(function (d) { d.classList.toggle('hot', +d.getAttribute('data-i') === i); }); }
    degEl.addEventListener('click', function (e) { var d = e.target.closest('.deg'); if (!d) return; var i = +d.getAttribute('data-i'); playChord(i); hot(i); });
    $$('.keypick button').forEach(function (bt) {
      bt.addEventListener('click', function () {
        $$('.keypick button').forEach(function (x) { x.setAttribute('aria-selected', x === bt ? 'true' : 'false'); });
        keyPc = +bt.getAttribute('data-key'); renderKey(); hot(-1);
      });
    });
    var timers = [], pp = $('#playProg');
    if (pp) pp.addEventListener('click', function () {
      timers.forEach(clearTimeout); timers = [];
      [0, 4, 5, 3].forEach(function (i, k) { timers.push(setTimeout(function () { playChord(i); hot(i); }, k * 750)); });
      timers.push(setTimeout(function () { hot(-1); }, 4 * 750 + 400));
    });
    renderKey();
  }

  /* ================= free lesson, plays in place ================= */
  var lp = $('#lessonPlay');
  if (lp) lp.addEventListener('click', function () {
    var v = document.createElement('video');
    v.src = '/lesson/why-chords-pull/why-chords-pull.mp4'; v.poster = '/lesson/why-chords-pull/poster.jpg';
    v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('controlslist', 'nodownload noplaybackrate'); v.setAttribute('disablepictureinpicture', '');
    lp.replaceWith(v);
    if (tv && !tv.muted) { tv.muted = true; if (sound) { sound.classList.remove('on'); soundT.textContent = 'tap for sound'; } }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    track('lesson');
  });

  /* ================= next goal: your first song ================= */
  var goal = $('.goal'), bar = $('#goalBar'), pct = $('#goalPct');
  if (goal && 'IntersectionObserver' in window) {
    var done = false;
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || done) return; done = true;
        setTimeout(function () {
          bar.style.width = '3%'; pct.textContent = '1%';
          setTimeout(function () { pct.textContent = '2%'; }, 450);
          setTimeout(function () {
            pct.textContent = '3%';
            var s = document.createElement('p'); s.className = 'aside goal-s'; s.textContent = '*reading this far counts. the next 97% is inside.';
            goal.appendChild(s);
          }, 900);
        }, 300);
      });
    }, { threshold: 0.6 }).observe(goal);
  }

  try { console.log('%c🍜 Noodlecafé', 'font:italic 800 20px sans-serif;color:#E8336F', '\nreading the source? respect. free loop: Am F C G. now go write something.'); } catch (e) {}
})();
