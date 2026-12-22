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
