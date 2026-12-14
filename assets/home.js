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
  function track(ev, page) {
    var body = JSON.stringify({ ev: ev, sheet: 'yt', page: page || 'home', src: src });
    if (local) { try { console.log('[counter test]', ev, src); } catch (e) {} return; }
    try { if (navigator.sendBeacon && navigator.sendBeacon(COUNTER + '/e', body)) return; } catch (e) {}
    try { fetch(COUNTER + '/e', { method: 'POST', body: body, keepalive: true, mode: 'no-cors' }); } catch (e) {}
  }
  function joinHref(medium) { return COUNTER + '/go?s=yt&p=' + encodeURIComponent(medium || 'home') + '&src=' + encodeURIComponent(src) + '&pg=home&o=t7'; }
  $$('a[data-join]').forEach(function (a) { a.href = joinHref(a.getAttribute('data-medium')); });
  track('view');

  /* ================= live YouTube numbers (counter /yt, cached 6 h; the typed-in numbers stay if it fails) ================= */
  (function () {
    var vEls = $$('[data-yt-v]'), ids = vEls.map(function (e) { return e.getAttribute('data-yt-v'); });
    if (!window.fetch || !$('[data-yt]')) return;
    var down = function (n, step) { return Math.floor(n / step) * step; };
    var short = function (n) {                       // always rounded DOWN, so the page never overstates
      if (n >= 1e6) return (Math.floor(n / 1e5) / 10) + 'M';
      if (n >= 1e3) return Math.floor(n / 1e3) + 'k';
      return String(n);
    };
    fetch(COUNTER + '/yt?v=' + ids.join(',')).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.ok || !d.views || !d.subs) return;
      $$('[data-yt="views"]').forEach(function (e) { e.textContent = short(d.views) + '+'; });
      $$('[data-yt="views-k"]').forEach(function (e) { e.textContent = short(d.views); });
      $$('[data-yt="subs"]').forEach(function (e) { e.textContent = down(d.subs, 100).toLocaleString('en-US'); });
      vEls.forEach(function (e) {
        var n = d.videos && d.videos[e.getAttribute('data-yt-v')];
        if (n >= 1000) e.textContent = short(n) + ' views';
      });
    }).catch(function () {});
  })();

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
    function soundOn(at) {
      tv.muted = false; tv.currentTime = typeof at === 'number' ? at : 0; userPaused = false;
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

    /* play bar: play/pause, a seek bar with chapter ticks, and "skip to" chapters (picking one turns the sound on) */
    var tbPlay = $('#tbPlay'), tbTrack = $('#tbTrack'), tbFill = $('#tbFill'), tbKnob = $('#tbKnob'), tbTime = $('#tbTime');
    var chapBtns = $$('#chaps button'), CH = chapBtns.map(function (b) { return parseFloat(b.getAttribute('data-t')); });
    var dur = function () { return isFinite(tv.duration) && tv.duration > 0 ? tv.duration : 136; };
    var mmss = function (t) { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
    function paint() {
      var k = Math.min(1, tv.currentTime / dur());
      if (tbFill) tbFill.style.width = (k * 100) + '%';
      if (tbKnob) tbKnob.style.left = (k * 100) + '%';
      if (tbTime) tbTime.textContent = mmss(tv.currentTime) + ' / ' + mmss(dur());
      if (tbTrack) { tbTrack.setAttribute('aria-valuenow', String(Math.round(tv.currentTime))); tbTrack.setAttribute('aria-valuetext', mmss(tv.currentTime)); tbTrack.setAttribute('aria-valuemax', String(Math.round(dur()))); }
      var on = 0; CH.forEach(function (t, i) { if (tv.currentTime >= t - 0.25) on = i; });
      chapBtns.forEach(function (b, i) { b.classList.toggle('on', i === on); });
    }
    var raf = null;
    function loop() { paint(); raf = tv.paused ? null : requestAnimationFrame(loop); }
    tv.addEventListener('play', function () { if (tbPlay) { tbPlay.classList.remove('paused'); tbPlay.setAttribute('aria-label', 'Pause the tour'); } if (!raf) raf = requestAnimationFrame(loop); });
    tv.addEventListener('pause', function () { if (tbPlay) { tbPlay.classList.add('paused'); tbPlay.setAttribute('aria-label', 'Play the tour'); } paint(); });
    var marked = false;
    function marks() {
      if (marked || !tbTrack || !tbTrack.children[0]) return; marked = true;
      CH.forEach(function (t) { if (t > 0) { var m = document.createElement('b'); m.className = 'tb-mark'; m.style.left = (t / dur() * 100) + '%'; tbTrack.children[0].appendChild(m); } });
    }
    if (tv.readyState >= 1) marks();
    tv.addEventListener('loadedmetadata', function () { marks(); paint(); });
    tv.addEventListener('seeked', paint);
    if (tbPlay) tbPlay.addEventListener('click', function () {
      if (tv.paused) { userPaused = false; var p = tv.play(); if (p && p.catch) p.catch(function () {}); } else { tv.pause(); userPaused = true; }
    });
    function seekTo(t, withSound) {
      t = Math.max(0, Math.min(dur() - 0.1, t));
      if (withSound && tv.muted) soundOn(t);
      else { tv.currentTime = t; if (tv.paused && !userPaused) { var p = tv.play(); if (p && p.catch) p.catch(function () {}); } }
      paint();
    }
    chapBtns.forEach(function (b, i) { b.addEventListener('click', function () { userPaused = false; seekTo(CH[i], true); }); });
    if (tbTrack) {
      var dragging = false;
      var atX = function (e) { var r = tbTrack.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * dur(); };
      tbTrack.addEventListener('pointerdown', function (e) { dragging = true; tbTrack.classList.add('drag'); try { tbTrack.setPointerCapture(e.pointerId); } catch (x) {} tv.currentTime = atX(e); paint(); });
      tbTrack.addEventListener('pointermove', function (e) { if (dragging) { tv.currentTime = atX(e); paint(); } });
      var up = function (e) { if (!dragging) return; dragging = false; tbTrack.classList.remove('drag'); seekTo(atX(e), true); };
      tbTrack.addEventListener('pointerup', up); tbTrack.addEventListener('pointercancel', function () { dragging = false; tbTrack.classList.remove('drag'); });
      tbTrack.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); seekTo(tv.currentTime + (e.key === 'ArrowRight' ? 5 : -5), false); }
        if (e.key === 'Home') { e.preventDefault(); seekTo(0, false); }
      });
    }
    paint();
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
    { pct: 0.2, label: '20% there', kicker: 'Step 1 · Understand', title: 'Finally understand the music you play.',
      text: 'Notes, scales, chords, keys and your ears, from zero. Three short courses, plus guitar guides if that\'s your thing.',
      cards: [
        { k: 'theory-1', cover: 'cv-theory-1', icon: 'theory-1-fundamentals', t: 'Theory 1 · Fundamentals', m: '24 video lessons · 9 cheat sheets', ch: ['Sound to Song', 'The Musician\'s Mindset', 'Train Your Ears'] },
        { k: 'theory-2', cover: 'cv-theory-2', icon: 'theory-2-melody', t: 'Theory 2 · Melody', m: '16 video lessons · 2 cheat sheets', ch: ['Scales and Modes', 'Beyond Major and Minor', 'Shaping a Melody'] },
        { k: 'theory-3', cover: 'cv-theory-3', icon: 'theory-3-harmony', t: 'Theory 3 · Harmony', m: '27 video lessons · 4 cheat sheets', ch: ['Chords in a Key', 'Melody Meets Harmony', 'Color Chords', 'Sevenths and Sixths', 'Extended Chords', '*The Final Project'] },
        { k: 'guitar', cover: null, icon: 'guitar-guides', t: 'Guitar Guides', m: '11 printable guides', ch: ['Fretboard Fluency', 'Every note in 7 tunings', 'The guitar theory cheatsheet'] }
      ] },
    { pct: 0.4, label: '40% there', kicker: 'Step 2 · Create', title: 'Write songs that sound like you.',
      text: 'Ideas, chords, melody, hooks, structure and lyrics, one piece at a time. It ends with you writing a whole song from scratch.',
      cards: [
        { wide: true, k: 'songs', cover: 'cv-songs', icon: 'write-better-songs', t: 'Write Better Songs', m: '54 video lessons · 18 worksheets and cheat sheets', ch: ['Just Enough Theory', 'Ideas and Creativity', 'Chord Progressions That Work', 'Melody and Hooks', 'Song Structure', 'Lyrics That Say Something', 'Rhyme, Rhythm and Prosody', 'Arranging and Demoing', 'Finish and Grow', '*Final Project: A Song From Scratch'] }
      ] },
    { pct: 0.6, label: '60% there', kicker: 'Step 3 · Produce', title: 'Record and mix it on your own computer.',
      text: 'Reaper from the very first click: recording, MIDI, editing, mixing and finishing. You end with your own song, recorded and mixed.',
      cards: [
        { wide: true, k: 'daw', cover: 'cv-daw', icon: 'master-your-daw', t: 'Master Your DAW', m: '32 video lessons · 11 downloads', ch: ['Meet Reaper', 'Getting Around', 'Tracks and Recording Audio', 'MIDI and Virtual Instruments', 'Editing Like a Pro', 'Mixing Basics', 'Space, Routing and Automation', '*Finishing and the Final Project'] }
      ] },
    { pct: 0.8, label: '80% there', kicker: 'Plus · the tools', title: '12 tools in your browser. No installs.',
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
    { pct: 1, label: '100%. that\'s a song 🎉', kicker: 'Plus · the people', title: 'A café full of people making music.',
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
        var cover = c.cover ? '<picture class="cv"><source srcset="/assets/home/' + c.cover + '.png" media="(prefers-reduced-motion: reduce)"><img src="/assets/home/' + c.cover + '.gif" alt="" width="192" height="108" loading="lazy"></picture>'
          : '<div class="cover-fb" aria-hidden="true"><img src="/assets/icons/' + c.icon + '.png" alt="" width="64" height="64"></div>';
        return '<article class="card' + (c.wide ? ' card-wide' : '') + '" data-course="' + c.k + '">' + cover + '<div class="card-b"><p class="card-t"><img src="/assets/icons/' + c.icon + '.png" alt="" width="26" height="26"><b>' + esc(c.t) + '</b></p><p class="card-m">' + esc(c.m) + '</p>' + chips(c.ch) +
          '<button type="button" class="see" data-course="' + c.k + '">' + (c.k === 'guitar' ? 'See all 11 guides' : 'See every lesson') + ' <span aria-hidden="true">→</span></button></div></article>';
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

  /* ================= what's inside a course (click a card) ================= */
  var dlg = $('#course'), coursesData = null;
  function loadCourses() {
    if (coursesData) return Promise.resolve(coursesData);
    return fetch('/assets/home/courses.json').then(function (r) { return r.json(); }).then(function (d) { coursesData = d; return d; });
  }
  function renderCourse(k, d) {
    var c = d[k]; if (!c) return '';
    var recaps = c.dl.filter(function (x) { return /^Recap Cards/.test(x); });
    var other = c.dl.filter(function (x) { return !/^Recap Cards/.test(x); });
    var meta = [];
    if (c.videos) meta.push(c.videos + ' video lessons');
    if (c.dl.length) meta.push(c.dl.length + (c.videos ? ' downloads' : ' printable guides'));
    var h = '<header class="cd-head">' +
      (c.cover ? '<img class="cd-cover" src="/assets/home/' + c.cover + (reduce ? '.png' : '.gif') + '" alt="" width="192" height="108">'
               : '<div class="cd-cover cd-cover-fb"><img src="/assets/icons/' + c.icon + '.png" alt="" width="56" height="56"></div>') +
      '<div class="cd-hd"><p class="kicker">What\'s inside</p><h3 id="cdTitle">' + esc(c.t) + '</h3><p class="cd-meta">' + meta.join(' · ') + '</p></div></header><div class="cd-body">';
    var part = '';
    c.ch.forEach(function (ch) {
      if (ch.part && ch.part !== part) { part = ch.part; h += '<p class="cd-part">' + esc(part) + '</p>'; }
      h += '<section class="cd-ch"><h4><span class="cd-n">' + esc(ch.n) + '</span><span class="cd-t">' + esc(ch.t) + '</span><small>' + ch.l.length + ' lessons</small></h4><ol>' + ch.l.map(function (l) {
        return '<li' + (l.free ? ' class="free"' : '') + '><span class="n">' + esc(l.n) + '</span><span class="t">' + esc(l.t) + '</span>' +
          (l.free ? '<a href="#lesson" class="free-tag" data-close>watch it free ▶</a>' : '') + '</li>';
      }).join('') + '</ol></section>';
    });
    if (c.dl.length) {
      h += '<section class="cd-ch cd-dl"><h4><span class="cd-t">' + (c.videos ? 'Downloads' : 'The guides') + '</span><small>PDF</small></h4><ul>' +
        other.map(function (x) { return '<li><span class="pdf" aria-hidden="true">PDF</span><span class="t">' + esc(x) + '</span></li>'; }).join('') +
        (recaps.length ? '<li><span class="pdf" aria-hidden="true">PDF</span><span class="t">Recap cards for every chapter <small>×' + recaps.length + '</small></span></li>' : '') + '</ul></section>';
    }
    h += '</div><footer class="cd-foot"><a class="btn" href="' + joinHref('course-' + k) + '">Start 7 days free <span aria-hidden="true">→</span></a><span class="aside">*all five courses, from day one</span></footer>';
    return h;
  }
  function openCourse(k) {
    if (!dlg) return;
    loadCourses().then(function (d) {
      var inner = $('.cd-in', dlg);
      inner.innerHTML = renderCourse(k, d);
      document.documentElement.classList.add('modal-open');
      if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
      var b = $('.cd-body', dlg); if (b) b.scrollTop = 0;
      var x = $('.cd-x', dlg); if (x) x.focus({ preventScroll: true });
    }).catch(function () {});
  }
  function closeCourse() {
    if (!dlg) return;
    if (typeof dlg.close === 'function') { if (dlg.open) dlg.close(); } else { dlg.removeAttribute('open'); document.documentElement.classList.remove('modal-open'); }
  }
  if (dlg) {
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) closeCourse();
    });
    dlg.addEventListener('close', function () { document.documentElement.classList.remove('modal-open'); });
  }
  if (panel) {
    panel.addEventListener('click', function (e) {
      var card = e.target.closest('[data-course]');
      if (card && !e.target.closest('a')) openCourse(card.getAttribute('data-course'));
    });
    panel.addEventListener('pointerover', function (e) { if (e.target.closest('[data-course]')) loadCourses().catch(function () {}); });
  }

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
    v.src = '/lesson/what-makes-a-hook/what-makes-a-hook.mp4'; v.poster = '/lesson/what-makes-a-hook/poster.jpg';
    v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('controlslist', 'nodownload noplaybackrate'); v.setAttribute('disablepictureinpicture', '');
    lp.replaceWith(v);
    if (tv && !tv.muted) { tv.muted = true; if (sound) { sound.classList.remove('on'); soundT.textContent = 'tap for sound'; } }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    track('view', 'lesson-home');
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
