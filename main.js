/* Restoran Zlatna Mušmula — main.js (vanilla JS + GSAP) */
(function () {
  'use strict';
  var D = window.I18N || { sr: {}, en: {} };
  var M = window.MENU || null;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var PHONE = '381693300890';
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hooks = [];
  var lang = 'sr';

  try {
    var qp = new URLSearchParams(location.search).get('lang');
    if (qp === 'sr' || qp === 'en') { lang = qp; localStorage.setItem('zm-lang', qp); }
    else { var st = localStorage.getItem('zm-lang'); if (st === 'sr' || st === 'en') lang = st; }
  } catch (e) {}

  function t(k) { var d = D[lang] || {}; return d[k] != null ? d[k] : (D.sr && D.sr[k] != null ? D.sr[k] : ''); }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function wa(msg) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg); }
  function price(p) { return p == null ? t('menu.onReq') : String(p).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' din'; }

  var FRUIT = function (fill, eye) {
    return '<svg class="cv-fruit" viewBox="4 0 62 62" aria-hidden="true"><path fill="' + fill + '" d="M30 14c12.5 0 22 9 22 21s-9.5 21-22 21S8 47 8 35s9.5-21 22-21z"/><g fill="none" stroke="' + fill + '" stroke-width="3.4" stroke-linecap="round"><path d="M36 16c-2-7 1-12 8-13"/><path d="M43 18c0-7 4-11 11-10"/><path d="M49 23c2-7 7-9 13-7"/></g><path d="M33 20c6 5 13 6 19 2" fill="none" stroke="' + eye + '" stroke-width="1.8" stroke-linecap="round"/><path fill="' + fill + '" d="M11 51.5l3.4 3.4-3.4 3.4-3.4-3.4z"/></svg>';
  };
  var MEDLAR = '<svg class="mb" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="9.5" r="5"/><path d="M8.5 4.6c0-1.8 1-3 2.6-3.1M10.6 5.6c.6-1.5 1.9-2.1 3.4-1.7"/></svg>';
  var POT = '<svg class="ill" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="12" r="3"/><path d="M13 31c0-10 8.5-16 19-16s19 6 19 16z"/><path d="M10 31h44"/><path d="M15 31v7c0 9 7.6 14 17 14s17-5 17-14v-7"/><path d="M24 56h16"/></svg>';

  /* ---------- i18n ---------- */
  function apply() {
    root.lang = lang === 'en' ? 'en' : 'sr-Latn';
    $$('[data-i18n]').forEach(function (el) { var v = t(el.getAttribute('data-i18n')); if (v) el.textContent = v; });
    $$('[data-i18n-html]').forEach(function (el) { var v = t(el.getAttribute('data-i18n-html')); if (v) el.innerHTML = v; });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) {
        var kv = p.split(':'); if (kv.length < 2) return;
        var v = t(kv[1].trim()); if (v) el.setAttribute(kv[0].trim(), v);
      });
    });
    var page = document.body.getAttribute('data-page');
    if (page) {
      var tt = t('meta.' + page + '.title'); if (tt) document.title = tt;
      var md = $('meta[name="description"]'); var dd = t('meta.' + page + '.desc'); if (md && dd) md.setAttribute('content', dd);
    }
    $$('[data-wa="reserve"]').forEach(function (a) { a.href = wa(t('wa.reserve')); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    updateStatus();
    hooks.forEach(function (f) { f(); });
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem('zm-lang', l); } catch (e) {}
    try {
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u.pathname + u.search + u.hash); }
    } catch (e) {}
    apply();
  }
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });

  /* ---------- Live status (Europe/Belgrade) ---------- */
  function belgrade() {
    var o = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
        .formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
    } catch (e) { var n = new Date(); o = { weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][n.getDay()], hour: n.getHours(), minute: n.getMinutes() }; }
    var d = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(o.weekday) + 1;
    return { d: d || 1, m: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function openAt(d) { return d === 7 ? 720 : 480; }
  function hhmm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function getStatus() {
    var b = belgrade(), o = openAt(b.d);
    if (b.m >= o && b.m < 1380) return { open: true, text: t('status.open'), d: b.d };
    if (b.m < o) return { open: false, text: fmt(t('status.closedAt'), { t: hhmm(o) }), d: b.d };
    return { open: false, text: fmt(t('status.closedTomorrow'), { t: hhmm(openAt(b.d === 7 ? 1 : b.d + 1)) }), d: b.d };
  }
  function updateStatus() {
    var s = getStatus();
    $$('[data-status]').forEach(function (el) {
      el.classList.toggle('is-open', s.open);
      el.innerHTML = '<span class="dot" aria-hidden="true"></span><span>' + esc(s.text) + '</span>';
    });
    $$('[data-today-hours]').forEach(function (el) { el.textContent = hhmm(openAt(s.d)) + '–23:00'; });
    $$('.htable tr[data-day]').forEach(function (tr) { tr.classList.toggle('is-today', +tr.getAttribute('data-day') === s.d); });
  }
  setInterval(updateStatus, 60000);

  /* ---------- Header + mobile menu + bottom bar ---------- */
  var hdr = $('.hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = $('.burger'), mnav = $('#mnav'), lastFocus = null;
  function focusables(c) { return $$('a[href],button:not([disabled]),input,textarea,[tabindex]:not([tabindex="-1"])', c).filter(function (e) { return e.offsetParent !== null; }); }
  function openNav() {
    lastFocus = document.activeElement; mnav.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { mnav.classList.add('is-open'); }); });
    burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('no-scroll');
    setTimeout(function () { var c = $('.mnav-close', mnav); if (c) c.focus(); }, 40);
  }
  function closeNav() {
    mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('no-scroll');
    setTimeout(function () { if (!mnav.classList.contains('is-open')) mnav.hidden = true; }, 260);
    if (lastFocus) lastFocus.focus();
  }
  if (burger && mnav) {
    burger.addEventListener('click', openNav);
    $('.mnav-close', mnav).addEventListener('click', closeNav);
    mnav.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeNav(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(mnav); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    $$('.mnav-links a', mnav).forEach(function (a) { a.addEventListener('click', function () { if (a.getAttribute('href').charAt(0) === '#') closeNav(); }); });
  }

  var mbar = $('.mbar'), after = $('[data-mbar-after]');
  function setBar(on) { if (!mbar) return; mbar.classList.toggle('is-on', on); mbar.inert = !on; mbar.setAttribute('aria-hidden', String(!on)); }
  if (mbar) {
    if (after && 'IntersectionObserver' in window) {
      setBar(false);
      new IntersectionObserver(function (es) { es.forEach(function (e) { setBar(!e.isIntersecting); }); }).observe(after);
    } else setBar(true);
  }

  /* ---------- String of lights ---------- */
  var NS = 'http://www.w3.org/2000/svg', uid = 0;
  function mk(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function buildLights(svg) {
    var W = Math.round(svg.getBoundingClientRect().width || svg.parentNode.clientWidth || 1200); W = Math.max(320, W);
    var H = +(svg.getAttribute('data-h') || 120);
    var small = W < 600;
    var n = +(small ? (svg.getAttribute('data-bulbs-s') || 9) : (svg.getAttribute('data-bulbs') || 12));
    var spans = small ? 2 : (W < 1100 ? 3 : 4);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'xMidYMin slice');
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var id = 'zmglow' + (uid++);
    var defs = mk('defs', {}), rg = mk('radialGradient', { id: id });
    rg.appendChild(mk('stop', { offset: '0', 'stop-color': '#FBE3A0', 'stop-opacity': '.95' }));
    rg.appendChild(mk('stop', { offset: '.32', 'stop-color': '#D9B35A', 'stop-opacity': '.5' }));
    rg.appendChild(mk('stop', { offset: '1', 'stop-color': '#D9B35A', 'stop-opacity': '0' }));
    defs.appendChild(rg); svg.appendChild(defs);
    var sag = H * 0.36, pts = [];
    for (var i = 0; i <= spans; i++) pts.push([-8 + i * (W + 16) / spans, 6 + (i % 2 ? 12 : 2)]);
    var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1];
    for (i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      d += ' Q' + ((a[0] + b[0]) / 2).toFixed(1) + ',' + ((a[1] + b[1]) / 2 + 2 * sag).toFixed(1) + ' ' + b[0].toFixed(1) + ',' + b[1];
    }
    var wire = mk('path', { d: d, class: 'wire' }); svg.appendChild(wire);
    var len = wire.getTotalLength(), L = { wire: wire, groups: [], glows: [], cores: [] };
    for (var k = 0; k < n; k++) {
      var p = wire.getPointAtLength(len * (k + 0.5) / n);
      var g = mk('g', { class: 'bulb' });
      g.appendChild(mk('line', { x1: p.x, y1: p.y, x2: p.x, y2: p.y + 8, class: 'cord' }));
      var glow = mk('circle', { cx: p.x, cy: p.y + 14, r: small ? 15 : 19, fill: 'url(#' + id + ')', class: 'glow' });
      g.appendChild(glow);
      g.appendChild(mk('rect', { x: p.x - 2.5, y: p.y + 7, width: 5, height: 3.5, rx: 1, class: 'cap' }));
      var core = mk('circle', { cx: p.x, cy: p.y + 14.5, r: small ? 4 : 4.8, class: 'core' });
      g.appendChild(core);
      svg.appendChild(g);
      L.groups.push(g); L.glows.push(glow); L.cores.push(core);
    }
    return L;
  }
  function breathe(L) {
    if (!window.gsap || !L) return;
    L.glows.forEach(function (g) {
      gsap.to(g, { opacity: 0.55, duration: 2.2 + Math.random() * 2, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: Math.random() * 2 });
    });
  }

  function initMotion() {
    var svgs = $$('svg.lights');
    svgs.forEach(function (s) { s._L = buildLights(s); });
    var heroSvg = $('.hero svg.lights'), zone = $('.night-zone');
    if (!window.gsap) { root.classList.remove('hero-pending'); return; }
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      if (heroSvg) {
        var L = heroSvg._L, ins = $$('[data-hero-in]'), len = L.wire.getTotalLength();
        gsap.set(L.wire, { attr: { 'stroke-dasharray': len, 'stroke-dashoffset': len } });
        gsap.set(L.groups, { opacity: 0 }); gsap.set(L.glows, { opacity: 0 }); gsap.set(L.cores, { opacity: 0.35 });
        gsap.set(ins, { opacity: 0, y: 18 });
        root.classList.remove('hero-pending');
        var tl = gsap.timeline({ delay: 0.25 });
        tl.to(L.wire, { attr: { 'stroke-dashoffset': 0 }, duration: 1.2, ease: 'power1.inOut' }, 0);
        L.groups.forEach(function (g, i) { tl.to(g, { opacity: 1, duration: 0.2 }, (i + 0.5) / L.groups.length * 1.1); });
        var t0 = 1.3;
        L.glows.forEach(function (g, i) {
          var at = t0 + i * 0.08;
          tl.to(L.cores[i], { opacity: 1, duration: 0.1 }, at);
          tl.to(g, { keyframes: [{ opacity: 1, duration: 0.07 }, { opacity: 0.3, duration: 0.06 }, { opacity: 1, duration: 0.16 }] }, at);
        });
        tl.to(ins, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1 }, t0 + L.glows.length * 0.08 + 0.05);
        tl.add(function () { breathe(L); });
        setTimeout(function () { if (tl.progress() < 1) tl.progress(1); }, 4500);
      }
      svgs.forEach(function (s) { if (s !== heroSvg && !(zone && zone.contains(s))) breathe(s._L); });
      if (zone && window.ScrollTrigger) {
        var bg = $('.night-bg', zone), zs = $('svg.lights', zone), ZL = zs && zs._L;
        gsap.set(bg, { opacity: 0 }); gsap.set(zone, { color: '#2E1E14' });
        if (ZL) { gsap.set(ZL.glows, { opacity: 0 }); gsap.set(ZL.cores, { opacity: 0.35 }); }
        var zt = gsap.timeline({ scrollTrigger: { trigger: zone, start: 'top 85%', end: 'bottom 15%', scrub: 1 } });
        zt.to(bg, { opacity: 1, duration: 1, ease: 'none' }, 0).to(zone, { color: '#F7F0E3', duration: 1, ease: 'none' }, 0);
        if (ZL) ZL.glows.forEach(function (g, i) { var at = 0.6 + i * 0.12; zt.to(ZL.cores[i], { opacity: 1, duration: 0.1 }, at); zt.to(g, { opacity: 1, duration: 0.15 }, at); });
        zt.to({}, { duration: 4 });
        zt.to(bg, { opacity: 0, duration: 1, ease: 'none' }).to(zone, { color: '#2E1E14', duration: 1, ease: 'none' }, '<');
      }
      return function () { root.classList.remove('hero-pending'); };
    });
    mm.add('(prefers-reduced-motion: reduce)', function () { root.classList.remove('hero-pending'); });
    if (window.ScrollTrigger) {
      window.addEventListener('load', function () { ScrollTrigger.refresh(); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }
  }

  /* ---------- Menu page ---------- */
  function initMenu() {
    var list = $('#menuList'); if (!list || !M) return;
    var chips = $('#mchips'), q = $('#q'), none = $('#menuNone'), io = null;
    function norm(s, dj) { return String(s).toLowerCase().replace(/đ/g, dj ? 'dj' : 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function hay(it) { var s = [it.name, it.weight, it.ingredients, it.en].join(' '); return norm(s, true) + ' ' + norm(s, false); }
    function renderList() {
      var h = '';
      M.forEach(function (c) {
        h += '<section class="mcat" id="cat-' + c.id + '" aria-labelledby="h-' + c.id + '"><h3 class="bar bar--up" id="h-' + c.id + '">' + esc(c[lang]) + '</h3>';
        if (c.img) h += '<figure class="mbanner"><img src="' + c.img.src + '" width="' + c.img.w + '" height="' + c.img.h + '" loading="lazy" decoding="async" alt="' + esc(c.img[lang]) + '" style="object-position:' + c.img.pos + '"></figure>';
        h += '<ul class="mlist">';
        c.items.forEach(function (it) {
          var sub = lang === 'en' ? it.en : (it.tag ? '' : it.ingredients);
          h += '<li class="mi" data-s="' + esc(hay(it)) + '"><div class="mi-row"><span class="mi-name">' + esc(it.name) + (it.weight ? ' <span class="mi-w">' + esc(it.weight) + '</span>' : '') + '</span><span class="ld" aria-hidden="true"></span><span class="mi-p">' + price(it.price) + '</span></div>' +
            (sub ? '<p class="mi-sub">' + esc(sub) + '</p>' : '') + (it.tag ? '<span class="tag">' + esc(t('menu.tag')) + '</span>' : '') + '</li>';
        });
        h += '</ul>';
        if (c.note) h += '<p class="cnote">' + MEDLAR + '<span>' + esc(c.note[lang]) + '</span></p>';
        h += '</section>';
      });
      list.innerHTML = h;
      chips.innerHTML = M.map(function (c) { return '<a href="#cat-' + c.id + '" data-cat="' + c.id + '">' + esc(c[lang]) + '</a>'; }).join('');
      filter(); observe();
    }
    function filter() {
      var v = norm(q.value.trim(), true), any = false;
      $$('.mcat', list).forEach(function (sec) {
        var n = 0;
        $$('.mi', sec).forEach(function (li) { var ok = !v || li.getAttribute('data-s').indexOf(v) > -1; li.hidden = !ok; if (ok) n++; });
        sec.hidden = !n; var b = $('.mbanner', sec); if (b) b.hidden = !!v; if (n) any = true;
      });
      none.hidden = any;
    }
    function setActive(id) {
      $$('a', chips).forEach(function (a) {
        var on = a.getAttribute('data-cat') === id; a.classList.toggle('is-active', on);
        if (on) { a.setAttribute('aria-current', 'true'); chips.scrollTo({ left: a.offsetLeft - 24, behavior: reduceMQ.matches ? 'auto' : 'smooth' }); }
        else a.removeAttribute('aria-current');
      });
    }
    function observe() {
      if (!('IntersectionObserver' in window)) return;
      if (io) io.disconnect();
      io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id.slice(4)); }); }, { rootMargin: '-40% 0px -55% 0px' });
      $$('.mcat', list).forEach(function (s) { io.observe(s); });
    }
    q.addEventListener('input', filter);
    renderList();
    hooks.push(renderList);
    initBook();
  }

  function initBook() {
    var book = $('#book'), sec = $('#booklet'); if (!book || !M) return;
    var count = $('#bookCount'), prev = $('#bookPrev'), next = $('#bookNext'), openBtn = $('#openBook'), closeBtn = $('#closeBook');
    var byId = {}; M.forEach(function (c) { byId[c.id] = c; });
    var PAGES = [
      { type: 'cover' }, { cats: ['dorucak'] }, { cats: ['toplo', 'corba', 'hleb'] }, { cats: ['hladno'] },
      { cat: 'rostilj', from: 0, to: 9 }, { cat: 'rostilj', from: 9, cont: true },
      { cats: ['specijalitet'], note: true }, { cats: ['salate'] }, { cats: ['dezert'], end: true }, { type: 'back' }
    ];
    var els = PAGES.map(function (p, i) {
      var d = document.createElement('div');
      d.className = 'page ' + (i % 2 ? 'page--l' : 'page--r') + (p.type ? ' page--' + p.type : '');
      if (p.type) d.setAttribute('data-density', 'hard');
      d._cls = d.className;
      book.appendChild(d); return d;
    });
    function rows(items) {
      return '<ul class="pg-list">' + items.map(function (it) {
        var sub = lang === 'en' ? esc(it.en) : (it.tag ? '<i>' + esc(it.ingredients) + '</i>' : esc(it.ingredients));
        return '<li><div class="pg-row"><span class="pg-n">' + esc(it.name) + (it.weight ? ' <span class="pg-w">' + esc(it.weight) + '</span>' : '') + '</span><span class="ld"></span><span class="pg-p">' + price(it.price) + '</span></div>' + (sub ? '<div class="pg-ing">' + sub + '</div>' : '') + '</li>';
      }).join('') + '</ul>';
    }
    function pageHTML(p, i) {
      if (p.type === 'cover') return '<div class="cv">' + FRUIT('#F7F0E3', '#6E4B3A') + '<p class="cv-title">' + t('menu.h1') + '</p><p class="cv-sub">Restoran Zlatna Mušmula<br>Despotovac</p></div>';
      if (p.type === 'back') return '<div class="cv cv--back">' + FRUIT('#F7F0E3', '#6E4B3A') + '<p class="cv-sub">Restoran Zlatna Mušmula</p><p>Rudnička 40a<br>35213 Despotovac</p><p>' + esc(t('hours.monsat')) + ' 08:00–23:00<br>' + esc(t('hours.sun')) + ' 12:00–23:00</p><p class="cv-res">' + esc(t('book.res')) + '</p></div>';
      var h = '<div class="pg">';
      if (p.cat) {
        var c = byId[p.cat];
        h += '<h3 class="pg-bar">' + esc(c[lang]) + (p.cont ? ' · ' + esc(t('book.cont')) : '') + '</h3>' + rows(c.items.slice(p.from, p.to));
      } else {
        p.cats.forEach(function (id) { var c = byId[id]; h += '<h3 class="pg-bar">' + esc(c[lang]) + '</h3>' + rows(c.items); });
      }
      if (p.note) h += '<p class="pg-note">' + POT + '<span>' + esc(byId.specijalitet.note[lang]) + '</span></p>';
      if (p.end) h += '<div class="pg-end">' + MEDLAR + '<p>' + t('menu.enjoy') + '</p></div>';
      h += '<p class="pg-foot">— ' + (i + 1) + ' —</p></div>';
      return h;
    }
    function fill() { PAGES.forEach(function (p, i) { els[i].innerHTML = pageHTML(p, i); }); }
    fill(); hooks.push(fill);

    var pf = null, mode = null;
    function upd() {
      var n = els.length, i = 0;
      if (mode === 'flip') i = pf.getCurrentPageIndex();
      else if (mode === 'carousel') i = Math.round(book.scrollLeft / ((els[0].offsetWidth || 1) + 16));
      i = Math.max(0, Math.min(n - 1, i));
      count.textContent = (i + 1) + ' / ' + n;
      prev.disabled = i <= 0; next.disabled = i >= n - 1;
    }
    function start() {
      if (mode) return;
      if (reduceMQ.matches || window.innerWidth < 360 || !window.St || !St.PageFlip || /[?&]flat\b/.test(location.search)) {
        mode = 'carousel'; book.classList.add('is-carousel');
        book.addEventListener('scroll', upd, { passive: true });
        upd(); return;
      }
      mode = 'flip'; book.classList.add('is-ready');
      pf = new St.PageFlip(book, {
        width: 500, height: 700, size: 'stretch', minWidth: 260, maxWidth: 500, minHeight: 364, maxHeight: 700,
        showCover: true, usePortrait: true, mobileScrollSupport: true, maxShadowOpacity: 0.4, flippingTime: 850, autoSize: true
      });
      pf.loadFromHTML(els);
      pf.on('flip', upd); pf.on('changeOrientation', upd); pf.on('init', upd);
      upd();
      // Watchdog: if the flip renderer never paints (no animation frames), fall back to the plain carousel.
      setTimeout(function () {
        if (mode !== 'flip' || document.visibilityState !== 'visible') return;
        if (!els.every(function (e) { return getComputedStyle(e).display === 'none'; })) return;
        var nb = document.createElement('div'); nb.id = 'book'; nb.className = 'book is-carousel';
        els.forEach(function (e) { e.removeAttribute('style'); e.className = e._cls; nb.appendChild(e); });
        book.parentNode.replaceChild(nb, book); book = nb; pf = null; mode = 'carousel';
        book.addEventListener('scroll', upd, { passive: true });
        upd();
      }, 2500);
    }
    function step(dir) {
      if (mode === 'flip') { dir > 0 ? pf.flipNext() : pf.flipPrev(); }
      else if (mode === 'carousel') book.scrollBy({ left: dir * (els[0].offsetWidth + 16), behavior: reduceMQ.matches ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    function isMobile() { return window.innerWidth < 768; }
    function openBook() {
      sec.classList.add('is-open'); document.body.classList.add('no-scroll');
      requestAnimationFrame(function () { start(); if (pf) pf.update(); upd(); closeBtn.focus(); });
    }
    function closeBook() { sec.classList.remove('is-open'); document.body.classList.remove('no-scroll'); if (openBtn) openBtn.focus(); }
    if (openBtn) openBtn.addEventListener('click', openBook);
    closeBtn.addEventListener('click', closeBook);
    if (!isMobile()) start();
    window.addEventListener('resize', function () { if (!mode && !isMobile()) start(); });
    document.addEventListener('keydown', function (e) {
      if (!mode) return;
      if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
      var open = sec.classList.contains('is-open');
      if (open && e.key === 'Escape') { closeBook(); return; }
      if (!open) {
        if (getComputedStyle(sec).display === 'none') return;
        var r = book.getBoundingClientRect(); if (r.bottom < 80 || r.top > window.innerHeight - 80) return;
      }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  /* ---------- Celebration inquiry ---------- */
  function initForm() {
    var f = $('#inqForm'); if (!f) return;
    var fields = { date: $('#f-date'), guests: $('#f-guests'), type: $('#f-type'), name: $('#f-name'), note: $('#f-note') };
    var b = belgrade(), now = new Date(), today = new Date(now.getTime());
    var iso = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
    fields.date.min = iso;
    function setErr(k, key) {
      var el = fields[k], box = el.closest('.field'), msg = $('#e-' + k);
      box.classList.toggle('has-err', !!key); el.setAttribute('aria-invalid', String(!!key));
      msg.setAttribute('data-err', key || ''); msg.textContent = key ? t(key) : '';
    }
    hooks.push(function () { $$('.err', f).forEach(function (m) { var k = m.getAttribute('data-err'); m.textContent = k ? t(k) : ''; }); });
    function validate() {
      var ok = true, first = null;
      function chk(k, key) { setErr(k, key); if (key) { ok = false; if (!first) first = fields[k]; } }
      var dv = fields.date.value;
      chk('date', !dv ? 'err.date' : (dv < iso ? 'err.datePast' : ''));
      var g = parseInt(fields.guests.value, 10);
      chk('guests', !(g >= 1) ? 'err.guests' : '');
      chk('type', !fields.type.value.trim() ? 'err.type' : '');
      chk('name', !fields.name.value.trim() ? 'err.name' : '');
      if (first) first.focus();
      return ok;
    }
    ['date', 'guests', 'type', 'name'].forEach(function (k) { fields[k].addEventListener('input', function () { if (fields[k].closest('.field').classList.contains('has-err')) setErr(k, ''); }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var p = fields.date.value.split('-'), date = p[2] + '.' + p[1] + '.' + p[0] + '.';
      var msg = fmt(t('wa.inq'), { type: fields.type.value.trim(), date: date, guests: parseInt(fields.guests.value, 10), name: fields.name.value.trim() });
      var note = fields.note.value.trim(); if (note) msg += ' ' + fmt(t('wa.inqNote'), { note: note });
      window.open(wa(msg), '_blank', 'noopener');
    });
    void b;
  }

  /* ---------- Gallery ---------- */
  function initGallery() {
    var grid = $('.masonry'); if (!grid) return;
    var items = $$('.gi', grid), btns = $$('.gf'), lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount'), cur = 0, vis = items, opener = null;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-f');
        btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var instant = reduceMQ.matches;
        grid.classList.add('is-fading');
        setTimeout(function () {
          items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-cat').split(' ').indexOf(f) > -1); });
          vis = items.filter(function (it) { return !it.hidden; });
          grid.classList.remove('is-fading');
        }, instant ? 0 : 180);
      });
    });
    function show(i) {
      cur = (i + vis.length) % vis.length;
      var it = vis[cur], im = $('img', it);
      img.src = im.getAttribute('src'); img.alt = im.alt; img.width = im.width; img.height = im.height;
      cap.textContent = t(it.getAttribute('data-cap'));
      cnt.textContent = (cur + 1) + ' / ' + vis.length;
    }
    items.forEach(function (it) {
      it.addEventListener('click', function () {
        vis = items.filter(function (x) { return !x.hidden; });
        opener = it; show(vis.indexOf(it));
        if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
        document.body.classList.add('no-scroll');
      });
    });
    function close() { if (lb.close) lb.close(); else lb.removeAttribute('open'); }
    lb.addEventListener('close', function () { document.body.classList.remove('no-scroll'); if (opener) opener.focus(); });
    $('#lbClose').addEventListener('click', close);
    $('#lbPrev').addEventListener('click', function () { show(cur - 1); });
    $('#lbNext').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-fig')) close(); });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1));
    });
    hooks.push(function () { if (lb.open) show(cur); });
  }

  /* ---------- Boot ---------- */
  initMenu();
  initForm();
  initGallery();
  apply();
  initMotion();
})();
