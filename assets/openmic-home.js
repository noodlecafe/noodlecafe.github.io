/* The home page's side of Open Mic: the big button, a friend's link (#song=...), and coming back to your own song.
   The button is a normal link to the 7 free days. If anything here fails to load, it simply opens that. */
(function () {
  'use strict';
  var V = '?v=098e9f', b = document.getElementById('omStart'); if (!b) return;
  var u = document.getElementById('omUnder'), h1 = document.querySelector('.hero .h1'), sc = null;
  function kept() { try { var s = JSON.parse(localStorage.getItem('nc-song') || 'null'); return s && s.t && s.n && s.l ? s : null; } catch (e) { return null; } }
  function engine() { return sc || (sc = new Promise(function (ok, no) { if (window.OpenMic) return ok(window.OpenMic); var s = document.createElement('script'); s.src = '/assets/openmic.js' + V; s.onload = function () { window.OpenMic ? ok(window.OpenMic) : no(); }; s.onerror = function () { sc = null; no(); }; document.head.appendChild(s); var f = document.createElement('link'); f.rel = 'stylesheet'; f.id = 'omHand'; f.href = 'https://fonts.googleapis.com/css2?family=Covered+By+Your+Grace&display=swap'; document.head.appendChild(f); })); }
  function warm(all) { engine().then(function (o) { o.preload(all); }).catch(function () {}); }
  function label() { var s = kept(), hi = document.querySelector('.go-hint span'); if (hi) hi.textContent = s ? '*this one\'s yours' : '*start here'; b.querySelector('.go-t').textContent = s ? 'Open my song' : 'Write my first song'; if (!u) return; u.firstElementChild.textContent = s ? 'It\'s still on the table. ' : 'Free, 4 minutes, no sign-up, no instrument.'; u.querySelector('[data-new]').hidden = !s; }
  var busy = false;
  function open(how) {
    if (busy) return; busy = true; var o = window.OpenMic, go = function (o) {
      o.unlock(); if (typeof window.pulse === 'function') try { window.pulse('click', 'om_open'); } catch (e) {}
      if (how && how.song) { busy = false; return (function (r) { return o.start({ song: how.song, at: [r.left + r.width / 2, r.top + r.height / 2], onLeave: label }); })(b.getBoundingClientRect()); }
      busy = false; o.start({ page: { h1: h1, btn: b }, onLeave: label });   // a circle opens from the button
    };
    if (o) return go(o); var late = setTimeout(function () { busy = false; location.href = b.href; }, 6000); engine().then(function (o) { clearTimeout(late); go(o); }, function () { clearTimeout(late); busy = false; location.href = b.href; });
  }
  b.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); e.stopPropagation(); open({ song: kept() }); });
  ['pointerenter', 'focus', 'touchstart'].forEach(function (n) { b.addEventListener(n, function () { warm(true); }, { once: true, passive: true }); });
  if (u) u.querySelector('[data-new]').addEventListener('click', function () { open(); });
  label(); if ('requestIdleCallback' in window) requestIdleCallback(function () { setTimeout(function () { warm(false); }, 2500); }); else setTimeout(function () { warm(false); }, 4500);
  /* the menu stays quiet while the big button is on the screen, and comes back after it */
  var hd = document.getElementById('top'), ct = document.querySelector('.hero .cta');
  if (hd && ct && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { var e = es[es.length - 1]; hd.classList.toggle('past', !e.isIntersecting && e.boundingClientRect.top < 0); }).observe(ct); else if (hd) hd.classList.add('past');
  /* the tour under it wakes up (its pink note, its video) only when the button has moved up out of the way (same numbers as in home.js) */
  var tour = document.getElementById('tour'), tv = document.getElementById('tourVideo');
  if (tour && tv && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { tour.classList.toggle('on', es[es.length - 1].isIntersecting); }, { rootMargin: '0px 0px -28% 0px', threshold: 0.5 }).observe(tv); else if (tour) tour.classList.add('on');
  /* a friend's link plays their song on the stage */
  function hash() { var m = /^#song=(.+)$/.exec(location.hash); if (!m) return; engine().then(function (o) { var s = o.decode(m[1]); if (s) o.start({ friend: s, onLeave: function () { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} label(); } }); }).catch(function () {}); }
  hash(); window.addEventListener('hashchange', hash);
})();
