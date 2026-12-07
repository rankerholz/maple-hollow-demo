/* City of Maple Hollow site behaviors. window.LAB lists the broken behaviors active in this test state. */
(function () {
  var LAB = new Set(window.LAB || []);
  var on = function (id) { return LAB.has(id); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Welcome audio: keep volume low if it does autoplay (1.4.2) */
  $$('audio[data-quiet]').forEach(function (a) { a.volume = 0.15; });

  /* Flashing LIVE badge (2.3.1): small element toggled ~4 times per second */
  if (on('2.3.1-a')) {
    $$('.flash').forEach(function (el) {
      var t = false; setInterval(function () { t = !t; el.style.background = t ? '#fff' : '#a4161a'; el.style.color = t ? '#a4161a' : '#fff'; }, 125);
    });
  }

  /* Character key shortcuts (2.1.4) */
  if (on('2.1.4-a')) {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
      if (e.key === 'h') location.href = 'index.html';
      if (e.key === 's') { var q = $('#q') || $('input'); if (q) q.focus(); }
    });
  }

  /* "I want to..." navigation (3.2.2) */
  var iw = $('#iwant');
  if (iw) {
    if (on('3.2.2-a')) iw.addEventListener('change', function () { if (iw.value) location.href = iw.value; });
    var f = iw.closest('form');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); if (iw.value) location.href = iw.value; });
  }

  /* Departments menu: accessible disclosure when fixed (2.1.1-b) */
  var mb = $('button.menu-btn');
  if (mb) {
    var menu = document.getElementById(mb.getAttribute('aria-controls'));
    mb.addEventListener('click', function () { var open = mb.getAttribute('aria-expanded') === 'true'; mb.setAttribute('aria-expanded', String(!open)); menu.hidden = open; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; mb.setAttribute('aria-expanded', 'false'); mb.focus(); } });
    document.addEventListener('click', function (e) { if (!mb.parentNode.contains(e.target)) { menu.hidden = true; mb.setAttribute('aria-expanded', 'false'); } });
  }

  /* Site search (2.4.5 fixed state) */
  var sf = $('form[data-search]');
  if (sf) {
    var pages = [['Home', 'index.html', 'welcome city maple hollow'], ['Pay Utility Bill', 'pay-bill.html', 'pay bill utility water sewer trash autopay rates'], ['Council Meetings, Agendas & Minutes', 'meetings.html', 'council meeting agenda minutes video ward polling'], ['News & Events', 'news.html', 'news snow emergency rink events gallery'], ['Contact & Report a Concern', 'contact.html', 'contact report pothole streetlight departments hours']];
    var qi = $('#q', sf), out = $('#search-results', sf);
    var run = function () {
      var q = qi.value.trim().toLowerCase(); out.innerHTML = '';
      if (!q) { out.hidden = true; return; }
      var hits = pages.filter(function (p) { return (p[0] + ' ' + p[2]).toLowerCase().indexOf(q) > -1; });
      if (!hits.length) hits = [['No results. Try “pay”, “agenda” or “snow”.', null]];
      hits.forEach(function (h) { var li = document.createElement('li'); if (h[1]) { var a = document.createElement('a'); a.href = h[1]; a.textContent = h[0]; li.appendChild(a); } else { li.textContent = h[0]; li.style.padding = '8px 14px'; } out.appendChild(li); });
      out.hidden = false;
    };
    sf.addEventListener('submit', function (e) { e.preventDefault(); run(); var first = $('a', out); if (first) first.focus(); });
    qi.addEventListener('input', run);
    qi.addEventListener('keydown', function (e) { if (e.key === 'Escape') { out.hidden = true; } });
  }

  /* Tooltip (1.4.13) */
  var tb = $('.tip-btn');
  if (tb) {
    var box = tb.parentNode.querySelector('.tip-box');
    if (tb.dataset.tip === 'hover-only') {
      tb.addEventListener('mouseenter', function () { box.hidden = false; });
      tb.addEventListener('mouseleave', function () { box.hidden = true; });
    } else {
      var wrap = tb.parentNode;
      var show = function () { box.hidden = false; tb.setAttribute('aria-expanded', 'true'); };
      var hide = function () { box.hidden = true; tb.setAttribute('aria-expanded', 'false'); };
      tb.addEventListener('click', function () { box.hidden ? show() : hide(); });
      wrap.addEventListener('mouseenter', show); wrap.addEventListener('mouseleave', hide);
      tb.addEventListener('focus', show);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
    }
  }

  /* Carousel (2.2.2) */
  var car = $('[data-carousel]');
  if (car) {
    var slides = $$('.slide', car), i = 0;
    var go = function (n) { slides[i].classList.remove('active'); i = (n + slides.length) % slides.length; slides[i].classList.add('active'); var st = $('[data-slide-status]', car); if (st) st.textContent = 'Slide ' + (i + 1) + ' of ' + slides.length; };
    if (on('2.2.2-a')) setInterval(function () { go(i + 1); }, 4000);
    var p = $('[data-prev]', car), n = $('[data-next]', car);
    if (p) p.addEventListener('click', function () { go(i - 1); });
    if (n) n.addEventListener('click', function () { go(i + 1); });
  }

  /* Tabs (fixed state) */
  var tl = $('[role="tablist"][aria-label]');
  if (tl) {
    var tabs = $$('[role="tab"]', tl);
    var sel = function (t) { tabs.forEach(function (x) { var s = x === t; x.setAttribute('aria-selected', String(s)); x.tabIndex = s ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !s; }); t.focus(); };
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') sel(tabs[(k + 1) % tabs.length]); if (e.key === 'ArrowLeft') sel(tabs[(k - 1 + tabs.length) % tabs.length]); });
    });
  }

  /* Cookie banner (2.4.11) */
  var ck = $('[data-cookie]');
  if (ck) {
    try { if (!localStorage.getItem('mh-cookie')) ck.hidden = false; } catch (e) { ck.hidden = false; }
    $$('[data-cookie-choice]', ck).forEach(function (b) { b.addEventListener('click', function () { ck.hidden = true; try { localStorage.setItem('mh-cookie', '1'); } catch (e) {} }); });
  }

  /* Pay form */
  var pf = $('form[data-pay]');
  if (pf) {
    /* 2.2.1 silent timeout */
    if (on('2.2.1-a')) {
      var timer; var arm = function () { clearTimeout(timer); timer = setTimeout(function () { pf.reset(); }, 120000); };
      pf.addEventListener('input', arm); arm();
    }
    /* 2.5.7 drag-only slider */
    var sl = $('[data-slider]', pf);
    if (sl) {
      var h = $('.handle', sl), outAmt = $('[data-amt-out]', pf), hid = $('#amt', pf), drag = false;
      var setX = function (x) { var r = sl.getBoundingClientRect(); var p = Math.max(0, Math.min(1, (x - r.left - 15) / (r.width - 30))); h.style.left = (p * (r.width - 30)) + 'px'; var v = (p * 500).toFixed(2); outAmt.textContent = v; hid.value = v; };
      h.addEventListener('pointerdown', function (e) { drag = true; h.setPointerCapture(e.pointerId); });
      h.addEventListener('pointermove', function (e) { if (drag) setX(e.clientX); });
      h.addEventListener('pointerup', function () { drag = false; });
    }
    /* 4.1.2-f fake checkbox */
    $$('[data-fakecheck]', pf).forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); }); });
    /* 3.3.7 same-address checkbox */
    var same = $('[data-same]', pf), billing = $('[data-billing]', pf);
    if (same && billing) same.addEventListener('change', function () { billing.hidden = same.checked; });

    var review = $('[data-review]', pf), paid = $('[data-paid]', pf);
    var validate = function () {
      var ok = true;
      [['acct', function (v) { return /^\d{10}$/.test(v); }, 'Enter your 10-digit account number, for example 2048100317.'], ['pname', function (v) { return v.trim().length > 1; }, 'Enter the name on the account.']].forEach(function (r) {
        var inp = $('#' + r[0], pf); if (!inp) return; var fld = inp.closest('.field'); var err = $('.error-text', fld); var good = r[1](inp.value);
        if (good) { fld.classList.remove('invalid'); inp.removeAttribute('aria-invalid'); if (err) err.hidden = true; return; }
        ok = false; fld.classList.add('invalid');
        if (on('3.3.1-a')) { /* red border only */ }
        else { inp.setAttribute('aria-invalid', 'true'); if (err) { err.hidden = false; err.textContent = on('3.3.3-a') ? 'Invalid input' : r[2]; } }
      });
      if (!ok && on('3.3.3-a') && on('3.3.1-a')) { /* nothing visible beyond red border */ }
      if (!ok && !on('3.3.1-a')) { var firstBad = $('.invalid input', pf); if (firstBad) firstBad.focus(); }
      return ok;
    };
    var finish = function () { review.hidden = true; paid.hidden = false; paid.textContent = 'Payment received (demo). Confirmation number MH-' + Math.floor(100000 + Math.random() * 900000) + '.'; };
    pf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      if (on('3.3.4-a')) { finish(); return; }
      var amt = $('#amt', pf).value || '0.00';
      $('[data-review-text]', pf).textContent = 'Account ' + $('#acct', pf).value + ', ' + $('#pname', pf).value + ', payment of $' + amt + ' by ' + $('#method', pf).value + '.';
      review.hidden = false; review.focus();
    });
    var cf = $('[data-confirm]', pf), ed = $('[data-edit]', pf);
    if (cf) cf.addEventListener('click', finish);
    if (ed) ed.addEventListener('click', function () { review.hidden = true; $('#acct', pf).focus(); });
  }

  /* 3.3.8 paste blocked */
  $$('[data-nopaste]').forEach(function (i) { i.addEventListener('paste', function (e) { e.preventDefault(); }); });

  /* Contact page */
  var cfm = $('form[data-contact]');
  if (cfm) {
    var sent = $('[data-sent]', cfm), send = $('[data-send]', cfm);
    var doSend = function (e) { if (e) e.preventDefault(); sent.hidden = false; sent.textContent = 'Message sent. Public Works will respond within 2 business days. Reference #' + Math.floor(10000 + Math.random() * 90000) + '.'; };
    if (send && send.hasAttribute('data-mousedown')) send.addEventListener('mousedown', doSend);
    else if (send && send.tagName !== 'BUTTON') send.addEventListener('click', doSend);
    cfm.addEventListener('submit', doSend);
  }
  var survey = $('[data-survey]');
  if (survey) {
    var opener = null;
    var openS = function () {
      opener = document.activeElement;
      if (survey.tagName === 'DIALOG') { survey.showModal(); }
      else { survey.hidden = false; /* 2.4.3-b: focus is not moved into the dialog */ }
    };
    var closeS = function () { if (survey.tagName === 'DIALOG') { survey.close(); if (opener) opener.focus(); } else { survey.hidden = true; } };
    $$('[data-close-survey]').forEach(function (b) { b.addEventListener('click', closeS); });
    var once = false;
    $$('[data-survey-onfocus]').forEach(function (i) { i.addEventListener('focus', function () { if (!once) { once = true; openS(); } }); });
    $$('[data-open-survey]').forEach(function (b) { b.addEventListener('click', openS); });
  }
  /* 2.1.2 keyboard trap */
  $$('[data-trap]').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); i.focus(); } }); });
  /* Chat replies */
  var ci = $('#chat-in'), log = $('[data-chat-log]');
  if (ci && log) ci.addEventListener('keydown', function (e) { if (e.key === 'Enter') { log.textContent = 'Maple: Trash and recycling are picked up Thursdays. Holiday weeks shift one day.'; ci.value = ''; } });
  /* 2.5.4 motion */
  if (on('2.5.4-a') && window.DeviceMotionEvent) {
    window.addEventListener('devicemotion', function (e) { var a = e.accelerationIncludingGravity; if (a && Math.abs(a.x) > 25) alert('Pothole report started at your location.'); });
  }
  var ph = $('[data-pothole]');
  if (ph) ph.addEventListener('click', function () { var m = $('#msg'); if (m) { m.value = 'Pothole near my location: '; m.focus(); } });

  /* Gallery */
  var gal = $('[data-gallery]');
  if (gal) {
    var track = $('.gallery-track', gal), figs = $$('figure', gal), gi = 0;
    var gto = function (n) { gi = (n + figs.length) % figs.length; track.style.transform = 'translateX(' + (-100 * gi) + '%)'; var s = $('[data-gstatus]', gal); if (s) s.textContent = 'Photo ' + (gi + 1) + ' of ' + figs.length; };
    var sx = null;
    gal.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    gal.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) gto(gi + (dx < 0 ? 1 : -1)); sx = null; });
    var gp = $('[data-gprev]', gal), gn = $('[data-gnext]', gal);
    if (gp) gp.addEventListener('click', function () { gto(gi - 1); });
    if (gn) gn.addEventListener('click', function () { gto(gi + 1); });
  }
})();
