/* ==== Loader: sayfa tam yüklenince perdeyi kaldırır (görünümü Custom CSS'in en sonunda) ==== */
(function () {
  if (window.__ttbLoader) return; window.__ttbLoader = 1;
  function hide() { document.documentElement.classList.add('page-loaded'); }
  function ready() { setTimeout(hide, 200); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(hide, 6000); /* güvenlik: en geç 6 sn'de kalkar */
})();

/* =====================================================================
   TimeToBetter - Uzmanlar (Team) sayfası
   - Bölüm başlıkları, konular, servisler, ünvanlar, diller, "Book Now",
     "Apply Filter" gibi metinler platformdan okunur.
   - Platformda karşılığı olmayan kısa metinler aşağıdaki T bloğundadır (en / es).
   ===================================================================== */
(function () {
  'use strict';
  if (window.__tuUzm) return; window.__tuUzm = 1;

  /* ▼▼▼ AYAR: fotoğrafın altındaki "Credential verified" yazısının gideceği sayfa ▼▼▼
     Tırnakların arasına adresi yazın, örn. en: '/en-US/s/credentials'
     Boş bırakılan dilde yazı görünür ama tıklanmaz. */
  var VERIFIED_URL = {
    en: '',
    es: ''
  };
  /* ▲▲▲ AYAR SONU ▲▲▲ */

  var T = {
    en: { loc: 'en-US', verified: 'Credential verified', verifiedUrl: VERIFIED_URL.en, all: 'All', today: 'Today', tomorrow: 'Tomorrow', pick: 'Pick a date',
      topicPh: 'Search topics', titlePh: 'Search titles',
      noMatch: 'No results for', clearAll: 'Clear all', one: 'professional', many: 'professionals', yrs: 'yrs experience',
      next: 'Earliest:', pickTime: 'Select a time', other: 'Other days and times ›', confirm: 'Confirm appointment', profile: 'View profile', helps: 'Can help with',
      naText: 'Visit the profile to see their areas of expertise and reviews.',
      emptyT: 'No professionals match these filters', emptyS: 'Try removing the last filter you added or reset your search.' },
    es: { loc: 'es-ES', verified: 'Credenciales verificadas', verifiedUrl: VERIFIED_URL.es, all: 'Todos', today: 'Hoy', tomorrow: 'Mañana', pick: 'Elegir fecha',
      topicPh: 'Buscar tema', titlePh: 'Buscar título',
      noMatch: 'Sin resultados para', clearAll: 'Borrar todo', one: 'profesional', many: 'profesionales', yrs: 'años de experiencia',
      next: 'Próxima:', pickTime: 'Seleccione una hora', other: 'Otros días y horarios ›', confirm: 'Confirmar cita', profile: 'Ver perfil', helps: 'Puede ayudar con',
      naText: 'Visite el perfil para ver sus especialidades y opiniones.',
      emptyT: 'Ningún profesional coincide con estos filtros', emptyS: 'Pruebe a quitar el último filtro o restablezca la búsqueda.' }
  };
  T = /^\/es(-|\/|$)/i.test(location.pathname) ? T.es : T.en;
  var CAL_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5E6B70" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M10 14l4 4M14 14l-4 4"/></svg>';

  function tr(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function fire(i, types) { (types || ['input', 'change']).forEach(function (t) { i.dispatchEvent(new Event(t, { bubbles: true })); }); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function labelText(i) { var sp = i.parentNode.querySelector('span:not(.av2-checkbox-icon)'); return sp ? sp.textContent.trim() : ''; }

  function txt(s, r) { var e = $(s, r); return e ? e.textContent.trim().replace(/\s+/g, ' ') : ''; }

  var form, aside, state = { chips: [], sync: [] };

  function groupOf(name) { var i = form.querySelector('[name="' + name + '"]'); return i ? i.closest('.av2-filter-group') : null; }

  /* ---------- Bölüm başlığı + gövde ---------- */
  function section(g, open, countFn) {
    if (!g || g.dataset.tus) return null; g.dataset.tus = 1;
    var lb = g.querySelector(':scope > .av2-filter-label'); if (!lb) return null;
    var title = lb.textContent.trim().replace(/\s*[;:.]$/, ''), body = el('div', 'tu-body');
    [].slice.call(g.children).forEach(function (c) { if (c !== lb) body.appendChild(c); });
    g.appendChild(body);
    lb.className = 'av2-filter-label tu-h'; lb.textContent = '';
    var t = el('span', 'tu-h-t', title), ch = el('span', 'tu-ch', open ? '−' : '+');
    var n = null;
    if (countFn) { n = el('span', 'tu-h-n'); t.appendChild(n); }
    lb.appendChild(t); lb.appendChild(ch);
    function upd() { if (n) { var c = countFn(); n.textContent = c; n.style.display = c ? '' : 'none'; } }
    if (!open) g.classList.add('tu-collapsed');
    lb.setAttribute('role', 'button'); lb.tabIndex = 0; lb.setAttribute('aria-expanded', open ? 'true' : 'false');
    function tog(e) { e.preventDefault(); var c = g.classList.toggle('tu-collapsed'); ch.textContent = c ? '+' : '−'; lb.setAttribute('aria-expanded', c ? 'false' : 'true'); }
    lb.addEventListener('click', tog);
    lb.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') tog(e); });
    if (countFn) { g.addEventListener('change', upd); upd(); }
    return body;
  }
  function addSearch(ul, ph) {
    var inp = el('input', 'tu-lsearch'); inp.type = 'text'; inp.placeholder = ph; inp.autocomplete = 'off';
    var host = ul.parentNode; host.insertBefore(inp, ul);
    var none = el('div', 'tu-none'); none.style.display = 'none'; host.appendChild(none);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.preventDefault(); });
    inp.addEventListener('input', function () {
      var q = tr(inp.value.trim()), total = 0;
      $$(':scope > li', ul).forEach(function (li) {
        var ok = !q || tr(labelText($('input', li))).indexOf(q) > -1;
        li.style.display = ok ? '' : 'none'; if (ok) total++;
      });
      none.style.display = total ? 'none' : ''; none.textContent = T.noMatch + ' "' + inp.value.trim() + '"';
    });
  }

  /* ---------- Konular ve ünvanlar: platformun listesi, platformun sırasıyla ---------- */
  function buildTopics() {
    var g = groupOf('category[]'); if (!g) return;
    var body = section(g, true, function () { return $$('input[name="category[]"]:checked', g).length; });
    var ul = $('.av2-multiselect-list', g); if (ul && body) addSearch(ul, T.topicPh);
  }
  function buildTitles() {
    var g = groupOf('title[]'); if (!g) return;
    var body = section(g, false, function () { return $$('input[name="title[]"]:checked', g).length; });
    var ul = $('.av2-multiselect-list', g); if (!ul || !body) return;
    g.classList.add('tu-title-list'); addSearch(ul, T.titlePh);
  }
  /* ---------- Kimin için: platformun seçim kutusu, konuların hemen altında ---------- */
  function buildFor() {
    var s = $('select[name="suitable_for"]', form); if (!s) return;
    var g = s.closest('.av2-filter-group'), tp = groupOf('category[]');
    section(g, true); if (tp) tp.parentNode.insertBefore(g, tp.nextSibling);
  }
  function buildLang() {
    var g = groupOf('language[]'); if (!g) return;
    section(g, false);
    var ms = $('.av2-multiselect', g); if (ms) ms.classList.add('tu-lang');
  }

  /* ---------- Hizmet servisi (segment): butonlar platformda görünen seçeneklerden üretilir ---------- */
  function buildService() {
    var g = groupOf('service[]'); if (!g) return;
    var inputs = $$('input[name="service[]"]', g);
    /* gizlenmemiş (custom.css vb. ile display:none yapılmamış) seçenekler */
    var vis = inputs.filter(function (i) { var l = i.closest('label') || i.parentNode; return getComputedStyle(l).display !== 'none'; });
    var body = section(g, true); if (!body) return;
    $$('.av2-checkbox-list', body).forEach(function (x) { x.classList.add('tu-native'); });
    var seg = el('div', 'tu-seg'), btns = [];
    /* birden fazla servis seçilebilir; "All" seçimi temizler */
    function add(label, inp) {
      var b = el('button', '', label); b.type = 'button'; b._inp = inp; btns.push(b); seg.appendChild(b);
      b.addEventListener('click', function () { if (inp) inp.checked = !inp.checked; else inputs.forEach(function (i) { i.checked = false; }); sync(); fire(inp || inputs[0], ['change']); });
    }
    add(T.all, null);
    vis.forEach(function (i) { add(labelText(i), i); });
    function sync() {
      var any = vis.some(function (i) { return i.checked; });
      btns.forEach(function (b) { var on = b._inp ? b._inp.checked : !any; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    }
    body.appendChild(seg); sync(); state.sync.push(sync);
  }

  /* ---------- Tarih ---------- */
  function buildDate() {
    var inp = $('input[name="filter_date"]', form); if (!inp) return;
    var g = inp.closest('.av2-filter-group'), body = section(g, true); if (!body) return;
    var t = new Date(), y = new Date(); y.setDate(t.getDate() + 1);
    var box = el('div', 'tu-pills'), btns = {}, showPick = false;
    var defs = [[T.today, iso(t)], [T.tomorrow, iso(y)], [T.pick, 'pick']];
    function sync() {
      var v = inp.value, known = v === defs[0][1] || v === defs[1][1];
      defs.forEach(function (d) { btns[d[0]].classList.toggle('on', d[1] === 'pick' ? (showPick || (v && !known)) : v === d[1]); });
      inp.classList.toggle('tu-native', !(showPick || (v && !known)));
    }
    defs.forEach(function (d) {
      var b = el('button', '', d[0]); b.type = 'button'; btns[d[0]] = b; box.appendChild(b);
      b.addEventListener('click', function () {
        if (d[1] === 'pick') { showPick = !showPick; if (!showPick) inp.value = ''; sync(); if (showPick) { void inp.getBoundingClientRect(); /* yerleşimi hesaplat: yoksa takvim sol üstte açılır */ try { inp.focus(); inp.showPicker && inp.showPicker(); } catch (e) {} } return; }
        showPick = false; inp.value = inp.value === d[1] ? '' : d[1]; sync(); fire(inp, ['change']);
      });
    });
    inp.classList.add('tu-date-in'); body.insertBefore(box, inp); inp.addEventListener('change', sync); sync(); state.sync.push(sync);
  }

  /* ---------- Saat aralığı: platformun kendi kaydırıcıları, yalnızca görünümü CSS ile uyarlandı ---------- */
  function buildTime() {
    var f = $('#av2-from-range', form); if (!f) return;
    var g = f.closest('.av2-filter-group'); if (section(g, true)) g.classList.add('tu-range');
  }

  /* ---------- Deneyim ---------- */
  function buildExp() {
    var r = $('input[name="min_experience"]', form); if (!r) return;
    var g = r.closest('.av2-filter-group'), body = section(g, true); if (!body) return;
    $$(':scope > *', body).forEach(function (c) { c.classList.add('tu-native'); });
    var wrap = el('div', 'tu-exp'), btns = [];
    [0, 3, 5, 10].forEach(function (n) {
      var b = el('button', '', n ? n + '+' : T.all); b.type = 'button'; b.dataset.n = n; btns.push(b); wrap.appendChild(b);
      b.addEventListener('click', function () { r.value = n; fire(r); sync(); fire(r, ['change']); });
    });
    function sync() { var v = +r.value; btns.forEach(function (b) { b.classList.toggle('on', +b.dataset.n === v); }); if (btns.every(function (b) { return !b.classList.contains('on'); })) btns[0].classList.add('on'); }
    body.appendChild(wrap); sync(); state.sync.push(sync);
  }

  /* ---------- Fiyat ---------- */
  function buildPrice() {
    var mn = $('input[name="price_min"]', form); if (!mn) return;
    var g = mn.closest('.av2-filter-group'), body = section(g, true); if (!body) return;
    var sel = $('select', body), mx = $('input[name="price_max"]', form);
    var w = el('div', 'tu-price');
    w.appendChild(mn); w.appendChild(mx);
    if (sel) { $$('option', sel).forEach(function (o) { var m = o.textContent.match(/\(([A-Z]{3})\)/); o.textContent = m ? m[1] : o.value; }); sel.removeAttribute('style'); w.appendChild(sel); }
    body.innerHTML = ''; body.appendChild(w);
  }

  /* ---------- Sidebar başlığı ---------- */
  function buildHeader() {
    var h = el('div', 'tu-sh'); aside.insertBefore(h, form); state.hdr = h;
    var lastG = $$('.av2-filter-group:not(.av2-filter-actions):not(.av2-agent-search-group)', form).pop(); if (lastG) lastG.classList.add('tu-last');
  }
  function paintHeader() {
    var h = state.hdr; h.innerHTML = ''; var l = el('div', 'tu-sh-l'); l.appendChild(el('span', 'tu-sh-t', txt('.av2-sidebar-title', form).replace(/[.;:]$/, '')));
    if (state.chips.length) l.appendChild(el('span', 'tu-sh-n', String(state.chips.length)));
    h.appendChild(l);
    if (state.chips.length) { var a = el('a', 'tu-sh-r', txt('.av2-reset-btn', form)); a.href = location.pathname; h.appendChild(a); }
  }

  /* ---------- Aktif filtreler ---------- */
  function collectChips() {
    var c = [];
    $$('input[type=checkbox]:checked', form).forEach(function (i) {
      if (/\[\]$/.test(i.name)) { var t = labelText(i); if (t) c.push({ t: t, rm: function () { i.checked = false; } }); }
    });
    var sf = $('select[name="suitable_for"]', form);
    if (sf && sf.value) c.push({ t: sf.options[sf.selectedIndex].text.trim(), rm: function () { sf.value = ''; } });
    var d = $('input[name="filter_date"]', form);
    if (d && d.value) {
      var tt = new Date(), yy = new Date(); yy.setDate(tt.getDate() + 1);
      c.push({ t: d.value === iso(tt) ? T.today : d.value === iso(yy) ? T.tomorrow : new Date(d.value + 'T00:00').toLocaleDateString(T.loc, { day: 'numeric', month: 'short', year: 'numeric' }), rm: function () { d.value = ''; } });
    }
    var f = $('#av2-from-range', form), t2 = $('#av2-to-range', form);
    if (f && t2) {
      var a = +f.value, b = +t2.value;
      if (a > 0 || b < 1440) {
        c.push({ t: hh(a) + '–' + hh(b), rm: function () { f.value = 0; t2.value = 1440; fire(f, ['input']); fire(t2, ['input']); } });
      }
    }
    var ex = $('input[name="min_experience"]', form);
    if (ex && +ex.value > 0) c.push({ t: ex.value + '+ ' + T.yrs, rm: function () { ex.value = 0; } });
    var pm = $('input[name="price_min"]', form), px = $('input[name="price_max"]', form), cu = $('select[name="price_currency"]', form);
    if ((pm && pm.value) || (px && px.value)) c.push({ t: (pm.value || 0) + ' – ' + (px.value || '∞') + ' ' + (cu ? cu.value : ''), rm: function () { pm.value = ''; px.value = ''; } });
    var q = $('#av2-agent-search');
    if (q && q.value.trim()) c.push({ t: '“' + q.value.trim() + '”', rm: function () { q.value = ''; } });
    return c;
  }
  function hh(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function submit() { var b = $('.av2-apply-btn', form); if (b) b.click(); else form.submit(); }

  /* ---------- Üst satır: sayaç + isim ara + çipler + boş durum ---------- */
  function buildTop() {
    var main = $('.av2-main'); if (!main) return;
    var top = el('div', 'tu-top'), cnt = el('div', 'tu-count'); cnt.innerHTML = '<b></b>'; top.appendChild(cnt);
    var q = $('#av2-agent-search');
    if (q) { var w = el('div', 'tu-name'); q.setAttribute('form', form.id || 'av2-filter-form'); q.placeholder = q.placeholder.replace(/\.$/, ''); w.appendChild(q); top.appendChild(w); var ag = $('.av2-agent-search-group', form); if (ag) ag.style.display = 'none'; }
    var bar = el('div', 'tu-chips');
    main.insertBefore(bar, main.firstChild); main.insertBefore(top, main.firstChild);
    state.cnt = $('b', cnt); state.bar = bar;
  }
  function paintTop() {
    var main = $('.av2-main'); if (!main) return;
    if (!$('.tu-top', main)) buildTop();
    state.sync.forEach(function (f) { try { f(); } catch (e) {} });
    state.chips = collectChips(); paintHeader();
    var bar = state.bar; bar.innerHTML = '';
    state.chips.forEach(function (it) {
      var c = el('button', 'tu-chip', it.t); c.type = 'button'; c.appendChild(el('i', '', '×'));
      c.addEventListener('click', function () { it.rm(); submit(); }); bar.appendChild(c);
    });
    if (state.chips.length) { var cl = el('button', 'tu-clear', T.clearAll); cl.type = 'button'; cl.addEventListener('click', function () { location.href = location.pathname; }); bar.appendChild(cl); }
    var grid = $('.av2-grid', main), n = $$('.av2-card', grid).length, old = $('.tu-empty', main); if (old) old.remove();
    var pg = $('.av2-pagination', main);
    state.cnt.textContent = nText(n);
    if (!n) {
      var em = el('div', 'tu-empty'); em.appendChild(el('b', '', T.emptyT));
      em.appendChild(el('span', '', T.emptyS));
      var a = el('a', '', txt('.av2-reset-btn', form)); a.href = location.pathname; em.appendChild(a); grid.parentNode.insertBefore(em, grid);
      if (pg) pg.style.display = 'none';
    } else { if (pg) pg.style.display = ''; totalCount(n); }
  }
  function nText(n) { return n + ' ' + (n === 1 ? T.one : T.many); }
  /* Birden fazla sayfa varsa toplam sayı son sayfadan hesaplanır */
  var tcTok = 0;
  function totalCount(n) {
    var tok = ++tcTok;
    var links = $$('#pagination a.page-link').filter(function (a) { return /page=/.test(a.getAttribute('href') || ''); });
    if (!links.length) return;
    var tpl = new URL(links[0].getAttribute('href'), location.href);
    /* sayfa linkleri filtreleri taşımıyorsa adresteki filtreler eklenir */
    new URLSearchParams(location.search).forEach(function (v, k) { if (k !== 'page' && !tpl.searchParams.has(k)) new URLSearchParams(location.search).getAll(k).forEach(function (x) { tpl.searchParams.append(k, x); }); });
    function maxLink(doc) { var m = 1; $$('#pagination a.page-link', doc).forEach(function (a) { var v = parseInt(a.textContent, 10); if (v > m) m = v; }); return m; }
    async function load(p) { var u = new URL(tpl.href); u.searchParams.set('page', p); return new DOMParser().parseFromString(await (await fetch(u.href, { credentials: 'same-origin' })).text(), 'text/html'); }
    var cur = parseInt(txt('#pagination .current-page'), 10) || 1, last = Math.max(maxLink(document), cur);
    (async function () {
      try {
        var per = cur < last ? n : $$('.av2-card', await load(1)).length;
        for (var k = 0; k < 8; k++) {
          var d = await load(last), m = maxLink(d);
          if (m > last) { last = m; continue; }
          var c = $$('.av2-card', d).length; if (tok === tcTok && c) state.cnt.textContent = nText((last - 1) * per + c); return;
        }
      } catch (e) {}
    })();
  }

  /* ---------- Kartlar ---------- */
  function relDay(dt) {
    var n = new Date(); n.setHours(0, 0, 0, 0); var d = new Date(dt); d.setHours(0, 0, 0, 0);
    var diff = Math.round((d - n) / 864e5), wd = d.toLocaleDateString(T.loc, { weekday: 'long' });
    return (diff === 0 ? T.today : diff === 1 ? T.tomorrow : wd.charAt(0).toUpperCase() + wd.slice(1)) + ', ' + d.toLocaleDateString(T.loc, { day: 'numeric', month: 'short' });
  }
  /* Saatin gerçek günü data-meta içinde: uzman-paket-haftanınGünü-yılınGünü(0'dan)-yıl-saat.
     Platform bazen ertesi günün saatini de ilk günün altında listeliyor; o saatlerde gün ayrıca yazılır. */
  function slotDate(s) {
    var p = (s.getAttribute('data-meta') || '').split('-');
    if (p.length < 6 || !/^\d+$/.test(p[3]) || !/^\d{4}$/.test(p[4])) return null;
    return new Date(+p[4], 0, 1 + +p[3]);
  }
  function ctaText(a, t) { a.textContent = t + ' '; a.appendChild(el('span', 'tu-ar', '→')); }
  function buildPanel(c, slots, dateTxt, url) {
    var book = txt('.av2-card-cta', c), av = slots.length ? txt('.av2-card-availability > b', c) : txt('.av2-card-availability', c);
    var R = el('div', 'tu-r');
    if (slots.length) {
      var m = dateTxt.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/), dt = m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
      slots.forEach(function (s) {
        var sd = slotDate(s), tm = s.textContent.trim(); s.__tu = { time: tm, dt: sd || dt };
        if (sd && dt && sd.getTime() !== dt.getTime()) { s.setAttribute('data-date', iso(sd)); /* randevu penceresi doğru günde açılsın */ s.textContent = ''; s.appendChild(el('small', '', sd.toLocaleDateString(T.loc, { weekday: 'short', day: 'numeric' }))); s.appendChild(document.createTextNode(tm)); }
      });
      var dh = el('div', 'tu-dh');
      if (dt) { var db = el('div', 'tu-db'); db.appendChild(el('small', '', dt.toLocaleDateString(T.loc, { month: 'short' }).slice(0, 3))); db.appendChild(el('em', '', String(dt.getDate()))); dh.appendChild(db); }
      var dtx = el('div', 'tu-dt'); dtx.setAttribute('data-l', T.next); dtx.appendChild(el('small', '', av.replace(/:$/, ''))); dtx.appendChild(el('b', '', dt ? relDay(dt) : dateTxt.trim())); dh.appendChild(dtx);
      R.appendChild(dh);
      var sl = el('div', 'tu-sl'); sl.appendChild(el('span', '', T.pickTime));
      var grid = el('div', 'tu-slots'); slots.forEach(function (s) { grid.appendChild(s); }); sl.appendChild(grid); R.appendChild(sl);
      var ba = el('div', 'tu-ba'), cta = el('a', 'tu-cta'); cta.href = url; ctaText(cta, book);
      ba.appendChild(cta); var ot = el('a', 'tu-other', T.other); ot.href = url; ba.appendChild(ot); R.appendChild(ba);
      c.__tu = { cta: cta, book: book };
    } else {
      var na = el('div', 'tu-na'), ic = el('div', 'tu-na-i'); ic.innerHTML = CAL_SVG; na.appendChild(ic);
      var tx = el('div'); tx.appendChild(el('b', '', av)); tx.appendChild(el('span', '', T.naText)); na.appendChild(tx);
      R.appendChild(na);
      var b2 = el('a', 'tu-cta tu-out'); b2.href = url; ctaText(b2, T.profile); R.appendChild(b2);
    }
    return R;
  }
  function buildCard(c) {
    if (c.dataset.tu2) return; c.dataset.tu2 = 1;
    var av = $('.av2-card-avatar-wrap', c), nmA = $('.av2-card-name a', c), nm = nmA ? nmA.textContent.trim() : '';
    var url = nmA ? nmA.getAttribute('href') : (av ? av.getAttribute('href') : '#');
    var title = ($('.av2-card-title', c) || {}).textContent || '';
    var exp = ($('.av2-badge-experience', c) || {}).textContent || '';
    /* fiyat, sitede CSS ile gizlenmediği sürece gösterilir */
    var prEl = $('.av2-badge-price', c), pr = (prEl && getComputedStyle(prEl).display !== 'none') ? prEl.textContent : '';
    var bio = $('.av2-card-bio', c), tags = $('.av2-card-tags', c), slots = $$('.av2-slot-btn', c);
    var dateTxt = ($('.av2-card-availability-date', c) || {}).textContent || '';
    var cats = $$('b', tags || document.createElement('div')).map(function (b) { return b.textContent.trim(); }).filter(Boolean);
    cats = cats.filter(function (x, i) { return cats.indexOf(x) === i; });

    var L = el('div', 'tu-l'), AV = el('a', 'tu-av'); AV.href = url;
    var img = $('img', c); if (img) AV.appendChild(img);
    /* onay işareti adın yanında, yazısı fotoğrafın altında; yalnızca platformun onaylı gösterdiği uzmanlarda */
    var bd = $('.av2-card-verified-badge', c), AC = el('div', 'tu-avc'); AC.appendChild(AV);
    if (bd) {
      var vu = (T.verifiedUrl || '').trim(), vf = el(vu ? 'a' : 'span', 'tu-vf', T.verified); if (vu) vf.href = vu;
      AC.appendChild(vf);
    }
    L.appendChild(AC);
    var info = el('div', 'tu-info'), head = el('div', 'tu-head');
    var a = el('a', 'tu-nm', nm), nr = el('div', 'tu-nmr'); a.href = url; nr.appendChild(a); if (bd) { bd.title = T.verified; nr.appendChild(bd); } head.appendChild(nr);
    var sub = el('div', 'tu-sub'); if (title.trim()) sub.appendChild(el('span', '', title.trim()));
    if (exp.trim()) { if (title.trim()) sub.appendChild(el('span', 'tu-dot')); sub.appendChild(el('span', 'tu-ex', exp.trim())); }
    if (pr.trim()) sub.appendChild(el('span', 'tu-pr', pr.trim()));
    if (sub.children.length) head.appendChild(sub); info.appendChild(head);
    if (bio && bio.textContent.trim()) {
      /* "Experience: 15+<br>Languages: English<br>..." gibi satır satır yazılanlar tek paragrafta toplanır, daha çok bilgi görünür */
      $$('br', bio).forEach(function (x) { x.parentNode.replaceChild(document.createTextNode(' · '), x); });
      bio.className = 'tu-bio'; bio.removeAttribute('style'); info.appendChild(bio);
    }
    if (cats.length) {
      var ct = el('div', 'tu-cats'); ct.appendChild(el('div', 'tu-cats-l', T.helps));
      var ci = el('div', 'tu-cats-i'); cats.forEach(function (x) { ci.appendChild(el('span', '', x)); }); ct.appendChild(ci); info.appendChild(ct);
    }
    var more = el('a', 'tu-more', txt('.av2-card-link', c)); more.href = url; info.appendChild(more);
    L.appendChild(info);

    var R = buildPanel(c, slots, dateTxt, url);
    [].slice.call(c.children).forEach(function (x) { x.classList.add('tu-orig'); });
    c.appendChild(L); c.appendChild(R); c.classList.add('tu2'); c.removeAttribute('onclick'); c.onclick = null;
  }
  function buildCards() { $$('.av2-card').forEach(buildCard); }

  /* ---------- Saat seç -> Randevuyu Onayla -> platformun kendi tıklaması ---------- */
  function setCta(card) {
    var z = card && card.__tu; if (!z) return; var sel = $('.av2-slot-btn.tu-sel', card);
    if (!sel) { z.cta.className = 'tu-cta'; ctaText(z.cta, z.book); return; }
    z.cta.className = 'tu-cta tu-pk';
    var sm = (sel.__tu.dt ? relDay(sel.__tu.dt) + ' · ' : '') + sel.__tu.time;
    z.cta.innerHTML = ''; var cs = el('span', 'tu-cs'); cs.appendChild(el('small', '', sm)); cs.appendChild(el('span', '', T.confirm));
    z.cta.appendChild(cs); z.cta.appendChild(el('span', 'tu-ar', '→'));
  }
  document.addEventListener('click', function (e) {
    if (window.__tuGo) return;
    var s = e.target.closest && e.target.closest('.av2-slot-btn');
    /* yalnızca bizim yeniden tasarladığımız kartlar; diğer her yerde platformun kendi davranışı çalışır */
    var c = s && s.closest('.av2-card.tu2');
    if (s && c) {
      e.preventDefault(); e.stopImmediatePropagation();
      var was = s.classList.contains('tu-sel');
      $$('.av2-slot-btn', c).forEach(function (x) { x.classList.remove('tu-sel'); });
      if (!was) s.classList.add('tu-sel'); setCta(c); return;
    }
    var b = e.target.closest && e.target.closest('a.tu-cta.tu-pk');
    if (b) {
      var card = b.closest('.av2-card.tu2'), sel = card && $('.av2-slot-btn.tu-sel', card);
      if (sel) { e.preventDefault(); e.stopImmediatePropagation(); window.__tuGo = true; try { sel.click(); } finally { window.__tuGo = false; } }
    }
  }, true);


  function sig() { return location.search + '|' + $$('.av2-card').map(function (c) { return c.id; }).join(',') + '|' + $$('#pagination a.page-link').length; }
  function init() {
    form = $('aside.av2-sidebar form'); aside = $('aside.av2-sidebar'); if (!form || !aside) return;
    buildTopics(); buildFor(); buildService(); buildDate(); buildTime(); buildExp(); buildPrice(); buildTitles(); buildLang();
    buildHeader(); buildTop(); paintTop(); buildCards();
    var last = sig(), lay = $('.av2-layout') || document.body;
    if (window.MutationObserver) {
      var t; new MutationObserver(function () {
        cancelAnimationFrame(t); t = requestAnimationFrame(function () { buildCards(); var s2 = sig(); if (s2 !== last || !$('.tu-top')) { last = s2; paintTop(); } });
      }).observe(lay, { childList: true, subtree: true });
    }
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();

/* =====================================================================
   TimeToBetter - Giriş, Kayıt ve Şifremi unuttum sayfaları
   Platformun formu, reCAPTCHA'sı ve Google girişi olduğu gibi çalışır;
   bu kod yalnızca formun etrafına tasarımı kurar. Girilen bilgileri okumaz,
   saklamaz, göndermez.
   ===================================================================== */
/* ▼▼▼ AYAR: admin panelindeki fotoğrafların adresleri (boşsa fotoğraf alanı görünmez) ▼▼▼ */
window.TTB_AUTH_IMG = window.TTB_AUTH_IMG || {
  login: '/images/202612/1336_1200x800.webp',
  forgot: '/images/202612/1337_1200x800.webp',
  signup: '/images/202612/1338_1200x800.webp'
};
/* ▲▲▲ AYAR SONU ▲▲▲ */
(function () {
  'use strict';
  if (window.__ttbAuth) return; window.__ttbAuth = 1;

  var es = /^\/es(-|\/|$)/i.test(location.pathname), P = es ? '/es-ES/' : '/en-US/';
  var U = {
    signup: P + 'signup', login: P + 'login', forgot: P + 'forgot-password',
    privacy: P + (es ? 's/politica-de-privacidad' : 's/privacy-policy'),
    terms: '/en-US/s/term-conditions',
    contact: P + (es ? 's/contacto' : 's/contact'),
    team: P + (es ? 'terapeutas-online' : 'online-therapists')
  };
  var T = es ? {
    show: 'Mostrar', hide: 'Ocultar', pw: 'contraseña',
    email: 'Correo electrónico', emailPh: 'tu@ejemplo.com', pass: 'Contraseña', passPh: 'Introduce tu contraseña',
    remember: 'Recordarme', forgot: '¿Olvidaste tu contraseña?', device: 'Usa esta opción solo en un dispositivo privado.',
    privA: 'Tu privacidad es importante. Conoce cómo recopilamos, usamos y protegemos tu información en nuestra ', privacy: 'Política de privacidad',
    rights: '© TimeToBetter Ltd. Todos los derechos reservados.', terms: 'Términos y condiciones', help: '¿Necesitas ayuda?',
    meet: 'Conoce a nuestros profesionales', all: 'Explora todos los perfiles', view: 'Ver perfil de ',
    login: { h1: 'Qué bueno tenerte de vuelta', sub: 'Inicia sesión para gestionar tus citas y seguir cuidando de tu bienestar.', btn: 'Iniciar sesión', or: 'o inicia sesión con', google: 'Continuar con Google', newq: '¿Aún no tienes cuenta?', create: 'Crear una cuenta',
      h2: ['Un espacio', 'para tu bienestar.'], intro: 'Tanto si continúas con tu terapia como si vuelves después de una pausa, da el siguiente paso a tu ritmo.', alt: 'Un hombre con su portátil en un hogar tranquilo con luz natural', why: '¿Por qué elegir TimeToBetter?',
      list: [['shield', 'Profesionales verificados', 'Consulta sus credenciales, experiencia y especialidades.'], ['user', 'Tú eliges a tu terapeuta', 'Encuentra a un profesional que se adapte a tus necesidades y hable tu idioma.'], ['chat', 'Empieza con una conversación', 'Sesiones iniciales gratuitas con profesionales participantes.'], ['cal', 'Terapia que se adapta a tu vida', 'Compara precios por sesión y elige el horario que mejor te convenga.']] },
    up: { h1: 'Crea tu cuenta', sub: 'Reserva y gestiona tus citas cuando lo necesites.', free: 'No necesitas datos de pago para registrarte.', have: '¿Ya tienes una cuenta? ', login: 'Iniciar sesión',
      name: 'Nombre o alias', namePh: '¿Cómo quieres que te llamemos?', passPh: '6–20 caracteres', pass2: 'Confirmar contraseña', pass2Ph: 'Repite tu contraseña', phone: 'Teléfono', phonePh: '+34 600 000 000', phoneHelp: 'Incluye el prefijo de tu país.',
      btn: 'Crear cuenta', or: 'o regístrate con', done: 'Gracias por registrarte', next: 'Tus próximos pasos', steps: [['userplus', 'Crea tu cuenta'], ['search', 'Elige a tu terapeuta'], ['cal', 'Reserva cuando quieras']],
      h2: ['Encuentra el apoyo', 'adecuado para ti.'], intro: 'Tu bienestar es un proceso personal. Elige a un profesional con quien te sientas a gusto y avanza a tu ritmo.', alt: 'Una mujer con su portátil en un hogar tranquilo y acogedor' },
    fp: { h1: '¿Olvidaste tu contraseña?', sub: 'Introduce el correo electrónico con el que creaste tu cuenta. Te enviaremos instrucciones para restablecer tu contraseña.', btn: 'Enviar enlace de recuperación', back: 'Volver a iniciar sesión', needA: '¿Necesitas ayuda para acceder a tu cuenta? ', needB: 'Contacta con nuestro equipo',
      sentT: 'Revisa tu correo', sent: 'Si hay una cuenta asociada a ese correo electrónico, recibirás instrucciones para restablecer tu contraseña.', spam: 'Si no encuentras el mensaje, revisa la carpeta de correo no deseado o spam.', again: 'Solicitar otro enlace',
      h2: ['Recupera el acceso', 'con tranquilidad.'], intro: 'Olvidar una contraseña es algo normal. Te ayudamos a recuperar el acceso a tu cuenta.', alt: 'Un espacio tranquilo con luz natural, un jarrón de cerámica y ramas verdes',
      list: [['mail', 'Revisa tu bandeja de entrada', 'Busca en tu correo las instrucciones para restablecer tu contraseña.'], ['q', 'Estamos aquí para ayudarte', 'Contacta con nuestro equipo si no tienes acceso al correo asociado a tu cuenta.']] }
  } : {
    show: 'Show', hide: 'Hide', pw: 'password',
    email: 'Email address', emailPh: 'you@example.com', pass: 'Password', passPh: 'Enter your password',
    remember: 'Remember me', forgot: 'Forgot password?', device: 'Only use Remember me on a private device.',
    privA: 'Your privacy matters. Learn how we collect, use and protect your information in our ', privacy: 'Privacy Policy',
    rights: '© TimeToBetter Ltd. All rights reserved.', terms: 'Terms & Conditions', help: 'Need help?',
    meet: 'Meet our professionals', all: 'Explore all therapist profiles', view: 'View ',
    login: { h1: 'Welcome back', sub: 'Log in to manage your appointments and continue your wellbeing journey.', btn: 'Log in', or: 'or log in with', google: 'Continue with Google', newq: 'New to TimeToBetter?', create: 'Create an account',
      h2: ['A little space', 'for your wellbeing.'], intro: 'Whether you are continuing therapy or returning after a break, take the next step at your own pace.', alt: 'A man using his laptop in a calm, naturally lit home', why: 'Why choose TimeToBetter?',
      list: [['shield', 'Verified professionals', 'Review qualifications, experience and areas of expertise.'], ['user', 'You choose your therapist', 'Find a professional who fits your needs and language.'], ['chat', 'Start with a conversation', 'Free introductory sessions with participating professionals.'], ['cal', 'Therapy that fits your life', 'Compare session fees and choose a time that suits you.']] },
    up: { h1: 'Create your account', sub: 'Book and manage your appointments whenever you’re ready.', free: 'No payment details needed to sign up.', have: 'Already have an account? ', login: 'Log in',
      name: 'Name or alias', namePh: 'What should we call you?', passPh: '6–20 characters', pass2: 'Confirm password', pass2Ph: 'Repeat password', phone: 'Phone number', phonePh: '+1 555 000 0000', phoneHelp: 'Include your country code.',
      btn: 'Create account', or: 'or sign up with', done: 'Thank you for signing up', next: 'Your next steps', steps: [['userplus', 'Create your account'], ['search', 'Choose your therapist'], ['cal', 'Book when ready']],
      h2: ['Find support that', 'feels right for you.'], intro: 'Your wellbeing journey is personal. Choose a professional you feel comfortable with, and move forward at your own pace.', alt: 'A woman using her laptop in a warm, peaceful home' },
    fp: { h1: 'Forgot your password?', sub: 'Enter the email address you used to create your account. We’ll send instructions to reset your password.', btn: 'Send reset link', back: 'Back to log in', needA: 'Need help accessing your account? ', needB: 'Contact support',
      sentT: 'Check your email', sent: 'If there is an account associated with that email address, you will receive password reset instructions.', spam: 'Check your spam or junk folder if you do not see the email.', again: 'Request another link',
      h2: ['Let’s get you', 'back on track.'], intro: 'Forgetting a password happens. We’ll help you return to your account.', alt: 'A peaceful sunlit interior with a ceramic vase and green branches',
      list: [['mail', 'Check your inbox', 'Look for the password reset instructions in your email.'], ['q', 'We’re here to help', 'Contact support if you cannot access the email address associated with your account.']] }
  };
  T.up.why = T.login.why; T.up.list = T.login.list;
  var ICON = {
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    userplus: '<circle cx="10" cy="7" r="3"/><path d="M3 21v-2a7 7 0 0 1 14 0v2m3-15v6m-3-3h6"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
    shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z"/><path d="m8 12 3 3 5-6"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    chat: '<path d="M21 4H3v13h5l4 4v-4h9Z"/><path d="M7 8h10M7 12h7"/>',
    cal: '<rect height="16" rx="2" width="18" x="3" y="5"/><path d="M7 3v4m10-4v4M3 10h18m5 5 3 3 5-5"/>',
    mail: '<rect height="14" rx="2" width="18" x="3" y="5"/><path d="m3 7 9 6 9-6"/>',
    q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.1 1.9c-1 .9-1.6 1.4-1.6 2.8M12 17h.01"/>',
    lock: '<rect height="10" rx="2" width="14" x="5" y="11"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
  };

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function link(h, x, c) { var a = el('a', c, x); a.href = h; return a; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(typeof arguments[i] === 'string' ? document.createTextNode(arguments[i]) : arguments[i]); return p; }
  function $(s, r) { return (r || document).querySelector(s); }
  function icon(n) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICON[n]; return s; }
  function arrow(t) { var s = el('span', '', t); s.setAttribute('aria-hidden', 'true'); return s; }
  function badge(n) { return add(el('div', 'ttb-auth-heading-icon'), icon(n)); }

  /* ---------- sol taraf ---------- */
  function aside(c, img, quiet) {
    var A = el('aside', 'ttb-register-welcome' + (quiet ? ' ttb-auth-quiet' : '')), I = el('div', 'ttb-register-welcome-inner'), h = el('h2');
    add(h, c.h2[0], el('br'), c.h2[1]); add(I, h, el('p', 'ttb-register-welcome-intro', c.intro));
    if (img) { var im = el('img'); im.alt = c.alt; im.width = 1200; im.height = 800; im.src = img; add(I, add(el('figure', 'ttb-register-photo'), im)); }
    if (c.why) add(I, el('h3', 'ttb-register-benefit-title', c.why));
    var ul = el('ul', 'ttb-register-benefits' + (img ? '' : ' ttb-nophoto'));
    c.list.forEach(function (x) { add(ul, add(el('li'), add(el('span', 'ttb-register-benefit-icon'), icon(x[0])), add(el('div', 'ttb-register-benefit-copy'), el('strong', '', x[1]), el('p', '', x[2])))); });
    add(I, ul); if (!quiet) people(I);
    return add(A, I);
  }
  /* uzman fotoğrafları sabit değil, uzmanlar listesinden gelir */
  function people(host) {
    fetch(U.team + '/ajax-filter?av2Submitted=1', { headers: { 'X-Requested-With': 'XMLHttpRequest' } }).then(function (r) { return r.json(); }).then(function (d) {
      var doc = new DOMParser().parseFromString(d.grid, 'text/html'), box = el('div', 'ttb-register-avatars');
      [].slice.call(doc.querySelectorAll('.av2-card')).slice(0, 3).forEach(function (c) {
        var a = $('.av2-card-name a', c), im = $('img.av2-card-avatar', c); if (!a || !im) return;
        var n = a.textContent.trim(), l = link(a.getAttribute('href'), null, 'ttb-register-avatar'), i = el('img');
        l.title = n; l.setAttribute('aria-label', T.view + n);
        i.alt = ''; i.width = i.height = 44; i.onerror = function () { i.remove(); }; i.src = im.getAttribute('src');
        add(box, add(l, arrow(n.split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join('')), i));
      });
      if (!box.children.length) return;
      add(host, add(el('div', 'ttb-register-people'), box, add(el('div', 'ttb-register-people-copy'), el('strong', '', T.meet), add(link(U.team, T.all + ' '), arrow('→')))));
    }).catch(function () {});
  }

  /* ---------- form parçaları ---------- */
  function field(inp, label, ph, ac) {
    var f = inp.closest('.field'), l = $('label', f); f.classList.add('ttb-register-field');
    if (l) { l.className = 'ttb-register-label'; l.textContent = label; }
    inp.placeholder = ph; inp.setAttribute('autocomplete', ac);
    if (inp.type !== 'password') return;
    var w = el('div', 'ttb-register-input-wrap'), b = el('button', 'ttb-register-show', T.show); b.type = 'button';
    b.setAttribute('aria-controls', inp.id); b.setAttribute('aria-label', T.show + ' ' + T.pw);
    inp.parentNode.insertBefore(w, inp); add(w, inp, b);
    b.addEventListener('click', function () { var s = inp.type === 'password'; inp.type = s ? 'text' : 'password'; b.textContent = s ? T.hide : T.show; b.setAttribute('aria-label', (s ? T.hide : T.show) + ' ' + T.pw); });
  }
  function submitBtn(form, text) {
    var b = $('button[type="submit"]', form); if (!b) return;
    b.classList.add('ttb-register-submit'); b.textContent = text + ' '; add(b, arrow('→')); b.closest('.field').classList.add('ttb-auth-send');
  }
  function google(form, or) {
    var gl = $('a[href*="glogin"]', form); if (!gl) return;
    gl.parentNode.insertBefore(add(el('div', 'ttb-register-divider'), el('span', '', or)), gl);
    gl.className = 'ttb-register-google'; gl.textContent = ''; var gm = arrow('G'); gm.className = 'ttb-register-google-mark'; add(gl, gm, ' ' + T.login.google);
  }
  function privacy(panel) { add(panel, add(el('div', 'ttb-register-privacy'), icon('lock'), add(el('p', '', T.privA), link(U.privacy, T.privacy), '.'))); }
  function heading(c, ic) { var h = el('div', 'ttb-register-form-heading'); if (ic) add(h, badge(ic)); return add(h, el('h1', '', c.h1), el('p', 'ttb-register-subtitle', c.sub)); }

  function init() {
    var lf = $('#login-form'), rf = $('#register-form'), ff = $('#forgot-password-form'), form = lf || rf || ff; if (!form) return;
    var root = form.closest('.users-wrapper'), panel = form.closest('.user-form'); if (!root || !panel) return;
    var msg = $('.m', root), old = $(':scope > footer', root), IMG = window.TTB_AUTH_IMG || {};
    document.documentElement.classList.add('ttb-auth-page');
    if (!$('link[data-ttb-inter]')) { var lk = el('link'); lk.rel = 'stylesheet'; lk.setAttribute('data-ttb-inter', 1); lk.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap'; document.head.appendChild(lk);
      /* ok işaretleri (← →) standart Inter paketinde yok */
      var l2 = lk.cloneNode(); l2.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap&text=%E2%86%90%E2%86%92'; document.head.appendChild(l2); }
    root.classList.add('ttb-register', 'ttb-register-v2', 'ttb-register-v3', 'ttb-auth', 'ttb-auth-root');
    panel.classList.add('ttb-register-panel'); form.classList.add('ttb-register-form'); if (!rf) form.noValidate = true;
    if (old) old.style.display = 'none';
    [].forEach.call(form.querySelectorAll('.field'), function (f) { if (!f.querySelector('input:not([type=hidden]):not(#hpsaggreement),button,.glogin-btn,.alert')) f.classList.add('ttb-auth-empty'); });

    if (lf) {
      panel.insertBefore(heading(T.login), form);
      field($('#email', form), T.email, T.emailPh, 'email'); field($('#password', form), T.pass, T.passPh, 'current-password');
      var rm = $('#remember-me', form), g = rm && rm.closest('.field');
      if (g) {
        g.classList.add('ttb-auth-options'); var rl = rm.closest('label'); rl.className = 'ttb-auth-remember';
        [].slice.call(rl.childNodes).forEach(function (n) { if (n !== rm) n.remove(); }); add(rl, T.remember);
        var fa = $('a', g); if (fa) fa.textContent = T.forgot;
        g.parentNode.insertBefore(el('p', 'ttb-register-help', T.device), g.nextSibling);
      }
      submitBtn(form, T.login.btn);
      google(form, T.login.or);
      add(panel, add(el('p', 'ttb-auth-switch', T.login.newq + ' '), link(U.signup, T.login.create)));
      privacy(panel);
      root.appendChild(aside(T.login, IMG.login, false));
    } else if (rf) {
      var c = T.up, hd = heading(c); panel.classList.add('ttb-auth-signup');
      add(hd, add(el('p', 'ttb-register-free-note'), icon('check'), ' ' + c.free), add(el('p', 'ttb-register-intro', c.have), link(U.login, c.login)));
      panel.insertBefore(hd, form);
      field($('#name', form), c.name, c.namePh, 'nickname'); field($('#email', form), T.email, T.emailPh, 'email');
      var p1 = $('#password', form), p2 = $('#password-repeat', form), ph = $('#custom_profile_1', form);
      field(p1, T.pass, c.passPh, 'new-password'); field(p2, c.pass2, c.pass2Ph, 'new-password');
      var f1 = p1.closest('.field'), row = el('div', 'ttb-register-password-row'); f1.parentNode.insertBefore(row, f1); add(row, f1, p2.closest('.field'));
      if (ph) { field(ph, c.phone, c.phonePh, 'tel'); ph.setAttribute('inputmode', 'tel'); var pf = ph.closest('.field'); pf.appendChild(el('p', 'ttb-register-help', c.phoneHelp)); }
      /* sözleşme onayları: metin, link ve işaretler platformdaki gibi kalır, yalnızca hizalanır */
      var n = 0; [].forEach.call(form.querySelectorAll('#user-aggreement,[name="license-aggreement[]"]'), function (i) { i.closest('.field').classList.add('ttb-auth-consent'); if (!n++) i.closest('.field').classList.add('ttb-auth-consent-first'); });
      submitBtn(form, c.btn); google(form, c.or);
      var ol = el('ol', 'ttb-register-next-list');
      c.steps.forEach(function (x) { add(ol, add(el('li'), add(el('span', 'ttb-register-next-icon'), icon(x[0])), el('span', '', x[1]))); });
      add(panel, add(el('section', 'ttb-register-next'), el('p', 'ttb-register-next-title', c.next), ol)); privacy(panel);
      root.appendChild(aside(c, IMG.signup, false));
      new MutationObserver(function (_, o) { if (!document.contains(form)) { o.disconnect(); setTimeout(function () { registered(panel, msg); }, 0); } }).observe(panel, { childList: true, subtree: true });
    } else {
      var back = link(U.login, null, 'ttb-auth-back'); add(back, arrow('←'), ' ' + T.fp.back);
      panel.insertBefore(back, form); panel.insertBefore(heading(T.fp, 'lock'), form);
      var al = $('.alert-info', form); if (al) al.closest('.field').classList.add('ttb-auth-empty');
      field($('#email', form), T.email, T.emailPh, 'email'); submitBtn(form, T.fp.btn);
      add(panel, add(el('div', 'ttb-auth-help'), add(el('p', '', T.fp.needA), link(U.contact, T.fp.needB), '.')));
      root.appendChild(aside(T.fp, IMG.forgot, true));
      /* platform gönderim başarılı olunca formu kaldırır: o anda "mailini kontrol et" ekranı gösterilir */
      new MutationObserver(function (_, o) { if (!document.contains(form)) { o.disconnect(); sent(panel, msg); } }).observe(panel, { childList: true, subtree: true });
    }
    if (msg) { msg.setAttribute('role', 'status'); msg.classList.add('ttb-auth-msg'); panel.insertBefore(msg, form); }
    add(root, add(el('div', 'ttb-register-bottom'), el('span', '', T.rights), add(el('div', 'ttb-register-bottom-links'), link(U.privacy, T.privacy), link(U.terms, T.terms), link(U.contact, T.help))));
  }
  /* kayıt başarılı: platform yönlendirme yapmıyorsa kendi mesajını yazar, o mesaj gösterilir */
  function registered(panel, msg) {
    if (!msg || !msg.textContent.trim()) return;
    var s = el('div', 'ttb-auth-state'), h = el('h1', '', T.up.done), ac = el('div', 'ttb-auth-actions'); h.tabIndex = -1;
    [].slice.call(panel.children).forEach(function (c) { if (c !== msg) c.remove(); });
    add(ac, add(link(U.login, T.up.login + ' ', 'ttb-register-submit'), arrow('→')));
    add(s, badge('mail'), h, msg, ac); add(panel, s); h.focus(); window.scrollTo(0, 0);
  }
  function sent(panel, msg) {
    var s = el('div', 'ttb-auth-state'), h = el('h1', '', T.fp.sentT), ac = el('div', 'ttb-auth-actions'); h.tabIndex = -1;
    [].slice.call(panel.children).forEach(function (c) { if (c !== msg) c.remove(); });
    add(ac, add(link(U.login, T.fp.back + ' ', 'ttb-register-submit'), arrow('→')), link(U.forgot, T.fp.again, 'ttb-register-google'));
    add(s, badge('mail'), h);
    /* platformun kendi mesajı varsa o gösterilir */
    if (msg && msg.textContent.trim()) add(s, msg); else add(s, el('p', '', T.fp.sent));
    add(s, el('p', 'ttb-register-help', T.fp.spam), ac); add(panel, s); h.focus();
    setTimeout(function () { if (msg && msg.textContent.trim() && msg.parentNode !== s) { s.insertBefore(msg, h.nextSibling); if (msg.nextSibling.tagName === 'P' && msg.nextSibling.className === '') msg.nextSibling.remove(); } }, 0);
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();
