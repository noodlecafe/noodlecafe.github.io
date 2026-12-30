/* ============================================================
   Noodlecafé on-site checkout (Whop Elements), 23 Dec 2026. Ported from CyberFlow's js/join.js.
   Every "Start free" button stays a real link (go.noodlecafemusic.com/go -> whop.com). This file only takes over
   the click and opens Whop's own checkout form in a sheet on our page. If Whop's script can't load, the sheet
   offers the normal whop.com checkout, so nobody is ever stuck. Without this file the links work like before.

   Deep link: noodlecafemusic.com/#join (also ?v=<tag>#join) opens it straight away.
   Tracking (needs no Worker change):
     - the button's own click (data-pt="join_...") is counted by pulse.js like before
     - goPing() still tells /go, so a click counts even when an ad blocker stops pulse.js
     - extra Pulse clicks: co_ready (form loaded), co_paid (finished: a new member), co_close, co_slow / co_sdk
       (form didn't load), co_whop (went to whop.com instead), co_failed / co_canceled (came back unpaid)
     - Whop gets the same utm_source as the old links (v:piano~pin -> vpianopin)
   ============================================================ */
(function () {
  'use strict';
  if (window.njJoin) return;

  var PLAN = 'plan_to1DKGThLQor6';        // 7 days free, then $10/month (hidden plan, same one /go?o=t7 opens)
  // The same plan, plus "after paying, come back to noodlecafemusic.com/?nj=1&status=succeeded" (made in Whop 31 Dec 2026). With the bare plan
  // Whop takes buyers straight to its own site, before they can read which email to sign in with.
  var CONFIG = 'ch_luhPcfj7oFp39eA';
  var SDK = 'https://cdn.whop.com/elements/amber/elements.js';
  var COUNTER = 'https://go.noodlecafemusic.com';
  // Whop's form in our colours. The parts are Whop's documented class names (docs.whop.com/elements/latest/checkout/checkout, "Styling").
  // Without these the price block comes in black, from the Whop account's own checkout colours.
  var INK = '#111111', LINE = '#E6E6EB', R = '12px';
  var LOOK = {
    theme: { appearance: 'light', accentColor: 'crimson', grayColor: 'gray' },
    variables: { '--radius': R },
    classes: {
      'whop-Checkout': { background: 'transparent', backgroundColor: 'transparent', color: INK },
      'whop-CheckoutLayout': { background: 'transparent', backgroundColor: 'transparent' },
      'whop-CheckoutCollection': { background: 'transparent', backgroundColor: 'transparent', paddingTop: window.innerWidth <= 380 ? '142px' : '124px' },   // the gap for the note (.nj-mail)
      // the account's black is a background COLOUR that beats ours (and gradients are refused), so an inset shadow covers it
      'whop-CheckoutDetails': { boxShadow: 'inset 0 0 0 600px #FFF5F8', borderRadius: '18px', outline: '4px solid #FFF5F8', outlineOffset: '-3px' },
      'whop-CheckoutSeller': { color: INK },
      'whop-CheckoutDetailsToggle': { color: '#4a4a52' },
      'whop-CheckoutItem': { display: 'none' },             // the sheet already says what this is
      'whop-CheckoutItemHeadline': { display: 'none' },
      'whop-CheckoutTotal': { color: '#E8336F', fontStyle: 'italic', fontWeight: '800' },
      'whop-CheckoutTotalOriginal': { color: '#6a6a73' },
      'whop-CheckoutPriceContext': { color: '#4a4a52' },
      'whop-CheckoutQuantity': { color: INK },
      'whop-EmailInput': { borderRadius: R, borderColor: LINE },
      'whop-PaymentMethods': { borderRadius: '16px', borderColor: LINE },
      'whop-CardFieldGroup': { borderRadius: R },
      'whop-CheckoutPayButton': { background: '#E8336F', backgroundColor: '#E8336F', borderRadius: '14px', fontStyle: 'italic', fontWeight: '700' }
    }
  };
  // The note about the email sits in a gap inside Whop's form, right above the email box. The form is see-through there and lies ON TOP of
  // the note, so if Whop's own box above it grows (it warns people who already had a free trial), it covers our note and never the other way round.
  var MAIL = '<div class="nj-mail"><p><b>Check this email twice.</b>You\'ll sign in with it. Already on Whop? Use that account\'s email.</p>' +
    '<svg class="nj-arr" viewBox="0 0 80 70" aria-hidden="true"><path d="M8 8C40 4 64 22 62 56"/><path d="M50 46L62 60L72 44"/></svg></div>';
  var SLOW = 15000;                       // no form after this long: offer whop.com
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // everything here is already said on the page: keep the two in step
  var INCL = [
    ['theory-1-fundamentals', '153 short lessons, in order', 'theory, your own songs, then recording them'],
    ['noodlehub', '12 music tools', 'right in your browser'],
    ['guitar-guides', '11 guitar guides + 44 cheat sheets', ''],
    ['the-cafe', 'The Café, with me in it', 'post a recording, I reply myself']
  ];
  var COMMENTS = [
    ['H', 20, '@harrylyme3969', 'The Entire Guitar Explained', 'I\'ve been playing since February 9th 1964 (Beatles/Ed Sullivan) This is the best micro guitar lesson I\'ve run across. Good job.'],
    ['Q', 300, '@Q.Wade10', 'The Entire Music Theory You Need', 'I\'ve been making music for a while now but it\'s always good for refreshers and I love this simplified format and very logical explanations!']
  ];

  var ev = function (n, v) { try { if (typeof window.pulse === 'function') window.pulse('click', 'co_' + n, v); } catch (e) {} };
  var ss = function (k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };
  var clean = function (v, d) { return String(v || d).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || d; };   // same rule as the Worker's /go
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Whop's script, loaded only when someone shows intent ---------- */
  var sdkP = null;
  function loadSdk() {
    if (window.WhopElements) return Promise.resolve(window.WhopElements);
    if (sdkP) return sdkP;
    sdkP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = SDK; s.async = true; s.setAttribute('data-whop-elements', '');
      s.onload = function () { window.WhopElements ? res(window.WhopElements) : rej(new Error('no WhopElements')); };
      s.onerror = function () { rej(new Error('sdk')); };
      document.head.appendChild(s);
    });
    sdkP.catch(function () { sdkP = null; });
    return sdkP;
  }

  /* ---------- which links are ours: the home page's join links and nothing else ---------- */
  function mediumOf(a) {
    if (!a || !a.getAttribute) return null;
    var href = a.getAttribute('href') || '';
    if (href.indexOf(COUNTER + '/go?') === 0 && /[?&]o=t7\b/.test(href)) { var m = /[?&]p=([^&]+)/.exec(href); return m ? decodeURIComponent(m[1]) : 'home'; }
    if (href.indexOf('whop.com/checkout/' + PLAN) >= 0) return a.getAttribute('data-medium') || 'home';
    return null;
  }
  function goUrl(medium) {
    return COUNTER + '/go?s=yt&p=' + encodeURIComponent(medium) + '&src=' + encodeURIComponent(window.pulseSrc || 'direct') +
      (window.pulseSid ? '&sid=' + window.pulseSid : '') + (window.pulseMe ? '&me=1' : '') + (window.pulseTest ? '&test=1' : '') + '&pg=home&o=t7';
  }
  // /go saves the click, then answers with a redirect to whop.com. "manual" = the row is saved, whop.com is never opened.
  function goPing(medium) {
    if (window.pulseMe || !window.fetch) return;
    try { fetch(goUrl(medium), { redirect: 'manual', credentials: 'omit', keepalive: true, cache: 'no-store' }).catch(function () {}); } catch (e) {}
  }

  /* ---------- the sheet ---------- */
  var root, panel, coBox, failBox, doneBox, gridBox;
  var whop = null, co = null, tok = null, medium = 'home', openedAt = 0, lastFocus = null, pushed = false, slowT = 0;

  function build() {
    if (root) return;
    root = h('div', 'nj');
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'njTitle');
    root.innerHTML =
      '<div class="nj-scrim" data-nj-close></div>' +
      '<div class="nj-panel" tabindex="-1">' +
        '<div class="nj-bar"><a class="nj-home" href="/" data-nj-close data-pt="co_x" aria-label="Back to noodlecafemusic.com"><img src="/assets/brand/logo.png" alt="Noodlecafé Sessions"></a>' +
          '<button type="button" class="nj-x" data-nj-close data-pt="co_x"><span aria-hidden="true">←</span> Back</button></div>' +
        '<div class="nj-grid">' +
          '<aside class="nj-side">' +
            '<p class="nj-kick"><img src="/assets/logo.png" alt="" width="30" height="30">Noodlecafé Sessions</p>' +
            '<h2 class="nj-h" id="njTitle">Come on in. <em>Your first <span class="nj-nw">7 days</span> are on me.</em></h2>' +
            '<ol class="nj-days">' +
              '<li class="on"><b>Today</b><span>Everything unlocks. You pay $0.</span></li>' +
              '<li><b>Days 1 to 7</b><span>Try all of it. Cancel and it stays $0.</span></li>' +
              '<li><b>Day 8</b><span>$10/month starts, only if you stay.</span></li>' +
            '</ol>' +
            '<ul class="nj-incl">' + INCL.map(function (x) {
              return '<li><img src="/assets/icons/' + x[0] + '.png" alt="" width="34" height="34"><span><b>' + esc(x[1]) + '</b>' + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</span></li>';
            }).join('') + '</ul>' +
            '<div class="nj-says"><p class="nj-says-k">From my YouTube comments</p>' + COMMENTS.map(function (c) {
              return '<figure><blockquote>' + esc(c[4]) + '</blockquote><figcaption><i style="--h:' + c[1] + '" aria-hidden="true">' + c[0] + '</i><b>' + esc(c[2]) + '</b><span>on ' + esc(c[3]) + '</span></figcaption></figure>';
            }).join('') + '</div>' +
          '</aside>' +
          '<section class="nj-main" aria-label="Checkout">' +
            '<p class="nj-safe"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 9V6.5a4.5 4.5 0 0 1 9 0V9M4 9h12v8.5H4z"/></svg>Whop handles the card. I never see it.</p>' +
            '<div class="nj-fail" hidden><p><b>The checkout didn\'t load here.</b> Your browser or an ad blocker may be blocking it. It\'s the same deal on Whop:</p><a class="btn nj-fail-a" href="#" rel="noopener" data-pt="co_whop">Open it on Whop <span aria-hidden="true">→</span></a></div>' +
            '<div class="nj-co" aria-live="polite"></div>' +
            '<ul class="nj-trust">' +
              '<li>Nothing is charged for 7 days. Cancel before then and you pay $0.</li>' +
              '<li>Cancel anytime from your Whop account, in one click.</li>' +
              '<li>Charged and it\'s not for you? Email me within 7 days and I\'ll refund you.</li>' +
            '</ul>' +
            '<p class="nj-alt">Rather do this on whop.com? <a class="nj-alt-a" href="#" rel="noopener" data-pt="co_whop">Open the same checkout there</a></p>' +
          '</section>' +
        '</div>' +
        '<div class="nj-done" hidden>' +
          '<img class="nj-done-ico" src="/assets/logo.png" alt="" width="76" height="76">' +
          '<h2 class="nj-h" tabindex="-1">You\'re in. <em>Welcome to the café.</em></h2>' +
          '<div class="nj-step"><p class="nj-step-k">One last step</p>' +
            '<p class="nj-step-t">Sign in to Whop with <b>the same email you just used here</b>.</p>' +
            '<p class="nj-step-s">Only use the Google or Apple button if it\'s that same email.</p></div>' +
          '<a class="btn btn-lg" href="https://whop.com/login/?next=/noodlehub/" rel="noopener" data-pt="co_open_cafe">Open the café <span aria-hidden="true">→</span></a>' +
          '<p class="nj-done-fine">Then open "Welcome" in the sidebar and start there. It\'s in the Whop app too.</p>' +
          '<p class="nj-done-fine nj-done-lost"><b>Lessons still locked?</b> You\'re in a different account. Log out and sign in with the email you used here. Don\'t enter your card again.</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);
    panel = root.querySelector('.nj-panel');
    coBox = root.querySelector('.nj-co');
    failBox = root.querySelector('.nj-fail');
    doneBox = root.querySelector('.nj-done');
    gridBox = root.querySelector('.nj-grid');

    root.addEventListener('click', function (e) { if (e.target.closest('[data-nj-close]')) { e.preventDefault(); close(); } });
    document.addEventListener('keydown', function (e) {
      if (root.hidden || bankOpen()) return;          // Escape during the bank's check must not close the form: it would cancel the payment
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(panel.querySelectorAll('button, a[href], iframe')).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === panel)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* Whop keeps its bank check (3-D Secure) window in the page all the time, switched off until a bank asks for it */
  function bankOpen() {
    return [].some.call(document.querySelectorAll('dialog[data-element-challenge]'), function (d) { return d.open && getComputedStyle(d).pointerEvents !== 'none'; });
  }

  function show() {
    var url = goUrl(medium), mine = tok = {};
    root.querySelector('.nj-alt-a').href = url;
    root.querySelector('.nj-fail-a').href = url;
    failBox.hidden = true;
    root.classList.remove('nj-failed');
    if (co) { try { co.destroy(); } catch (e) {} co = null; }
    coBox.innerHTML = '<div class="nj-skel" aria-label="Loading the checkout"><i class="t"></i><i></i><i class="w"></i><i></i><i class="b"></i></div>' + MAIL;
    root.classList.add('nj-loading');
    clearTimeout(slowT);
    slowT = setTimeout(function () { if (tok === mine && root.classList.contains('nj-loading')) fail('slow'); }, SLOW);
    loadSdk().then(function (WE) {
      if (tok !== mine) return;
      if (!whop) whop = WE({ appearance: LOOK });
      var src = window.pulseSrc || 'direct', back = location.origin + location.pathname + '?nj=1';
      co = whop.checkout.create({
        checkoutConfiguration: CONFIG,
        returnUrl: /^https:|^http:\/\/(localhost|127\.0\.0\.1)/.test(back) ? back : undefined,
        attribution: { utmSource: clean(src, 'direct'), utmMedium: clean(medium, 'home'), utmCampaign: 'yt' },
        metadata: { site_src: String(src).slice(0, 60), site_sid: window.pulseSid || 'none', site_button: medium.slice(0, 40), site_checkout: 'onsite' },
        onLoadingChange: function (s) { var l = s && typeof s === 'object' ? s.loading : s; if (tok === mine && l === false) ready(); },
        onComplete: function (c) { paid(c && (c.paymentId || c.setupIntentId || c.sessionId)); }
      });
      var slot = h('div', 'nj-slot');
      coBox.appendChild(slot);
      var note = coBox.querySelector('.nj-mail'), showNote = function () { if (note) note.classList.add('on'); };   // only once Whop's form is really painted: before that its grey blocks would lie over the note
      co.create('checkout', { onReady: showNote }).mount(slot);
      setTimeout(showNote, 9000);
      var poll = setInterval(function () {          // onLoadingChange can stay quiet: a tall iframe means the form is there
        if (tok !== mine || !root.classList.contains('nj-loading')) { clearInterval(poll); return; }
        var f = slot.querySelector('iframe'); if (f && f.offsetHeight > 300) { clearInterval(poll); setTimeout(function () { if (tok === mine) ready(); }, 400); }
      }, 250);
    }).catch(function () { if (tok === mine) fail('sdk'); });
  }

  function endLoading() {
    root.classList.remove('nj-loading');
    clearTimeout(slowT);
    var sk = coBox.querySelector('.nj-skel'); if (sk) sk.remove();
  }
  function ready() {
    if (!root.classList.contains('nj-loading')) { failBox.hidden = true; root.classList.remove('nj-failed'); return; }   // it did arrive, just late
    endLoading();
    ev('ready', (Date.now() - openedAt) / 1000);
  }
  function fail(why) { endLoading(); failBox.hidden = false; root.classList.add('nj-failed'); ev(why); }

  function paid(id) {
    var key = 'nj-paid-' + (id || 'x');
    if (!ss('nj-paid')) { ss('nj-paid', '1'); ev('paid'); }        // once per visit, even when Whop sends them back with ?payment=
    ss(key, '1');
    gridBox.hidden = true;
    doneBox.hidden = false;
    root.classList.add('nj-is-done');
    panel.scrollTop = 0;
    try { doneBox.querySelector('.nj-h').focus({ preventScroll: true }); } catch (e) {}
  }

  function open(m, opts) {
    build();
    opts = opts || {};
    medium = m || 'home';
    var dlg = document.querySelector('dialog[open]');                 // a course window sits in the browser's top layer: close it first
    if (dlg && dlg.close) dlg.close();
    lastFocus = document.activeElement;
    var bar = window.innerWidth - document.documentElement.clientWidth;
    gridBox.hidden = false; doneBox.hidden = true; root.classList.remove('nj-is-done');
    root.hidden = false;
    document.documentElement.classList.add('nj-lock');
    if (bar > 0) document.body.style.paddingRight = bar + 'px';       // the page must not jump when its scrollbar goes
    void root.offsetWidth;
    root.classList.add('nj-in');
    openedAt = Date.now();
    if (!opts.noHistory && !pushed) { try { history.pushState({ nj: 1 }, '', '#join'); pushed = true; } catch (e) {} }
    var old = root.querySelector('.nj-note'); if (old) old.remove();
    if (opts.note) coBox.parentNode.insertBefore(h('p', 'nj-note', esc(opts.note)), coBox);
    if (!opts.done) show();
    panel.scrollTop = 0;
    setTimeout(function () { try { panel.focus({ preventScroll: true }); } catch (e) {} }, 30);
  }

  function close(fromPop) {
    if (!root || root.hidden || !root.classList.contains('nj-in')) return;
    ev(root.classList.contains('nj-is-done') ? 'close_done' : 'close', (Date.now() - openedAt) / 1000);
    tok = null;
    clearTimeout(slowT);
    root.classList.remove('nj-in');
    document.documentElement.classList.remove('nj-lock');
    document.body.style.paddingRight = '';
    var gone = function () {
      if (root.classList.contains('nj-in')) return;                   // opened again before the closing animation ended
      root.hidden = true;
      root.classList.remove('nj-loading');
      if (co) { try { co.destroy(); } catch (e) {} co = null; }
      coBox.innerHTML = '';
    };
    reduce ? gone() : setTimeout(gone, 220);
    if (pushed && !fromPop) { pushed = false; try { history.back(); } catch (e) {} }
    else if (!pushed && location.hash === '#join') { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
    pushed = false;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  window.addEventListener('popstate', function () { if (root && !root.hidden && location.hash !== '#join') close(true); });

  /* ---------- take over the "Start free" clicks (new tab / middle click still go to whop.com) ---------- */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'), m = mediumOf(a);
    if (!m || (root && root.contains(a))) return;
    e.preventDefault();
    goPing(m);
    open(m);
  });
  var warm = function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && mediumOf(a)) loadSdk().catch(function () {}); };
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('focusin', warm);
  document.addEventListener('touchstart', warm, { passive: true });

  /* ---------- deep link (#join) and coming back from the bank's check (3-D Secure) ---------- */
  function boot() {
    var q = new URLSearchParams(location.search);
    if (q.get('nj') === '1') {
      var status = q.get('status'), id = q.get('payment');
      ['nj', 'status', 'payment', 'setup', 'setup_intent_id'].forEach(function (k) { q.delete(k); });
      try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } catch (e) {}
      if (status === 'succeeded' || (!status && ss('nj-paid'))) { open('return', { noHistory: true, done: true }); paid(id); return; }
      if (status === 'failed' || status === 'canceled') {
        ev(status);
        open('return', { noHistory: true, note: status === 'failed' ? 'That card didn\'t go through, so nothing was charged. Try again, or use another card.' : 'No worries, nothing was charged. It\'s still here when you want it.' });
        return;
      }
    }
    if (location.hash === '#join') { goPing('link'); open('link', { noHistory: true }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.njJoin = { open: open, close: close };
})();
