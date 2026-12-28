/* ============================================================
   ONLINEFALCAFE — SAYFA AÇILIŞ LOADER'I
   Head'deki özel kodun EN BAŞINDA durmalı (ilk boyamadan önce çalışsın diye).
   Overlay CSS'i custom.css'te (html.kb-ofc-loader).
   ============================================================ */
(function () {
  var H = document.documentElement;
  H.classList.add('kb-ofc-loader');
  try {
    var logo = document.createElement('img');
    logo.className = 'kb-loader-logo';
    logo.src = '/images/logo.png';
    logo.alt = '';
    logo.setAttribute('aria-hidden', 'true');
    logo.style.display = 'none';            /* CSS gelmezse görünmesin */
    H.appendChild(logo);
  } catch (e) {}

  var done = false, tries = 0;
  function reveal() {
    if (done) return;
    /* Uzman detay sayfasında yeni tasarım kurulana kadar bekle (en fazla ~3 sn) */
    if (H.classList.contains('kb-agent-detail') && !H.classList.contains('kb-uzman-built') && tries++ < 60) {
      setTimeout(reveal, 50); return;
    }
    done = true;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { H.classList.add('kb-ready'); });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(reveal, 0); });
  } else reveal();
  window.addEventListener('load', function () { setTimeout(function () { H.classList.add('kb-ready'); }, 300); });
  /* geri tuşu (bfcache) ile dönülünce overlay takılı kalmasın */
  window.addEventListener('pageshow', function (e) { if (e.persisted) H.classList.add('kb-ready'); });
})();


/* ============================================================
   ONLINEFALCAFE — /uzmanlar (Yorumcular) + kategori sayfaları
   Kaynak: Claude Design "Onlinefalcafe Uzman Kartlari.dc.html"

   PRENSİP: içerik NATIVE'den, görünüm CSS'ten. JS sadece HTML'in yapamadığını yapar:
     - foto + (isim, yıldız) yatay grubu  → CSS order ile yapılamaz, gerçek sarmalayıcı gerek
     - alt bilgi satırı (durum + N yorum) → native'de yok
     - breadcrumb, filtre çipleri, sayaç  → native'de yok
     - iç içe geçmiş kart onarımı         → bozuk açıklama HTML'ine karşı

   Buton metni/rengi, isim, açıklama, etiketler, yıldız, foto: hepsi native.
   ============================================================ */
(function () {

  /* ---------- düzenlenebilir metinler ---------- */
  var TXT = {
    home: 'Ana Sayfa',
    countSuffix: 'uzman bulundu',
    status: {                         /* alt satırdaki durum metni (native'de yok) */
      online:  'Uzman müsait',
      busy:    'Uzman görüşmede',
      offline: 'Randevu ile müsait'
    },
    reviewSuffix: 'yorum'
  };

  /* filtre çipleri — native ?servicefilters= (public/js/main.js, client-side .hide()) */
  var CHIPS = [
    { sf: 'message',     label: 'Yazılı Fal' },
    { sf: 'phone',       label: 'Hemen telefonda fal' },
    { sf: 'appointment', label: 'Randevulu fal' }
  ];

  /* ---------- TEST KAPISI ----------
     Tasarım SADECE ?kbtest=1 varken devreye girer. CANLIYA ALIRKEN sil. */
 /* function testMode() {
    return /(?:^|[?&])kbtest=1(?:&|$)/.test(location.search);
  }*/

  /* ---------- yardımcılar ---------- */
  /* Tespit YOLA DEĞİL DOM'a bakar: /uzmanlar slug'ı dile göre değişiyor (tr /uzmanlar,
     en /agents…) ve aynı kart 3 yüzeyde çıkıyor. Kart grid'i = içinde
     `.item > .item-c.agent-status` olan ilk `.list.flex`.
     Anasayfada expert_home_view_type carousel/v2/v2grid ise bu DOM oluşmaz → hiç dokunmayız. */
  function grid() {
    var lists = document.querySelectorAll('.list.flex:not(.order-flex-list)');
    for (var i = 0; i < lists.length; i++) {
      if (lists[i].querySelector(':scope > .item > .item-c.agent-status')) return lists[i];
    }
    return null;
  }

  function isCategoryPage() {
    try { return typeof isCategory !== 'undefined' && !!isCategory; } catch (e) { return false; }
  }

  /* hangi yüzeydeyiz: 'home' | 'list' | 'category' | null */
  function surface() {
    var g = grid();
    if (!g) return null;
    if (g.closest('[data-name="agents"]')) return 'home';        /* home.php agents widget'ı */
    if (g.closest('.page.agents')) return isCategoryPage() ? 'category' : 'list';
    return 'category';                                           /* bilinmeyen yüzey: sadece kartlar */
  }

  function injectFonts() {
    if (document.querySelector('link[data-kb-font="uzmanlar"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,600;1,700&family=Manrope:wght@400;500;600;700;800&display=swap';
    l.setAttribute('data-kb-font', 'uzmanlar');
    document.head.appendChild(l);
  }

  function mark(surf) {
    var h = document.documentElement;
    h.classList.add('kb-onlinefalcafe', 'kb-agents-list');
    if (!document.body) return;
    if (surf === 'list') document.body.classList.add('kb-page-uzmanlar');
    else if (surf === 'home') document.body.classList.add('kb-page-home');
  }

  /* ---------- ONARIM: iç içe geçmiş kartlar ----------
     Bir uzmanın açıklamasında kapanmamış etiket varsa tarayıcı .item-c'yi kapatamıyor ve
     sonraki .item bu kartın içine gömülüyor. İç içe .item'leri grid'e geri taşı. */
  function unnestStray() {
    var g = grid();
    if (!g) return;
    var stray = g.querySelectorAll('.item .item');
    for (var i = 0; i < stray.length; i++) g.appendChild(stray[i]);
  }

  /* ---------- kart dekorasyonu ---------- */
  function statusOf(c) {
    if (c.classList.contains('online')) return 'online';
    if (c.classList.contains('busy')) return 'busy';
    return 'offline';
  }

  function decorateCard(c) {
    if (c.dataset.kbAg === '1') return;
    c.dataset.kbAg = '1';

    var img   = c.querySelector('.item-image');
    var title = c.querySelector('.item-title');
    var stars = c.querySelector('.profile-review-stars');

    /* --- foto + (isim, yıldız) yatay grubu --- */
    if (img && title && !c.querySelector('.kb-head')) {
      var head = document.createElement('div');
      head.className = 'kb-head';
      var idbox = document.createElement('div');
      idbox.className = 'kb-idbox';
      c.insertBefore(head, img);
      head.appendChild(img);
      head.appendChild(idbox);
      idbox.appendChild(title);
      if (stars) idbox.appendChild(stars);
    }

    /* --- alt bilgi satırı: durum + N yorum --- */
    if (!c.querySelector('.kb-foot')) {
      var foot = document.createElement('div');
      foot.className = 'kb-foot';
      var st = document.createElement('span');
      st.className = 'kb-st';
      st.textContent = TXT.status[statusOf(c)] || '';
      foot.appendChild(st);

      var cc = c.querySelector('.comment-count');
      var n = cc ? (cc.textContent || '').replace(/[^\d]/g, '') : '';
      if (n !== '') {
        var rv = document.createElement('span');
        rv.className = 'kb-rv';
        rv.textContent = n + ' ' + TXT.reviewSuffix;
        foot.appendChild(rv);
      }
      c.appendChild(foot);
    }
  }

  /* ---------- sayfa chrome'u (sadece /uzmanlar) ---------- */
  function injectCrumb() {
    var page = document.querySelector('.page.agents');
    if (!page || document.querySelector('.kb-crumb')) return;
    var h1 = document.querySelector('.page-title h1');
    var cur = h1 ? (h1.textContent || '').trim() : '';
    var d = document.createElement('div');
    d.className = 'kb-crumb';
    d.innerHTML = '<a href="/">' + TXT.home + '</a><span class="sep">/</span>' +
                  '<span class="cur"></span>';
    d.querySelector('.cur').textContent = cur;
    page.insertBefore(d, page.firstChild);
  }

  function injectBar() {
    var g = grid();
    if (!g || document.querySelector('.kb-uzbar')) { updateCount(); return; }

    /* locale önekini KORU (/tr-TR/uzmanlar) — soyarsan platform 307 ile geri ekler */
    var base = (location.pathname || '/').replace(/\/+$/, '') || '/';
    var cur = (location.search.match(/[?&]servicefilters=([^&]+)/) || [])[1] || '';
    /* test kapısı açıkken link'lerde ?kbtest=1 korunmalı, yoksa tasarım kapanır */
   /* var keep = testMode() ? 'kbtest=1' : '';*/

    function href(sf) {
      var qs = [];
     /* if (keep) qs.push(keep);*/
      if (sf) qs.push('servicefilters=' + sf);
      return base + (qs.length ? '?' + qs.join('&') : '');
    }

    var bar = document.createElement('div');
    bar.className = 'kb-uzbar';
    var chips = document.createElement('div');
    chips.className = 'kb-chips';
    CHIPS.forEach(function (f) {
      var active = f.sf === cur;
      var a = document.createElement('a');
      a.className = 'kb-chip' + (active ? ' kb-active' : '');
      a.setAttribute('data-kb-sf', f.sf);
      a.href = href(active ? '' : f.sf);     /* aktifken tekrar tıkla → filtreyi temizle */
      a.textContent = f.label;
      chips.appendChild(a);
    });
    var cnt = document.createElement('div');
    cnt.className = 'kb-uzcount';
    bar.appendChild(chips);
    bar.appendChild(cnt);
    g.parentNode.insertBefore(bar, g);
    updateCount();
  }

  /* görünür kart sayısı — ?servicefilters= client-side .hide() ile gizliyor */
  function updateCount() {
    var el = document.querySelector('.kb-uzcount');
    var g = grid();
    if (!el || !g) return;
    var items = g.querySelectorAll(':scope > .item');
    var vis = 0;
    for (var i = 0; i < items.length; i++) if (items[i].offsetParent !== null) vis++;
    el.innerHTML = '<strong></strong> ' + TXT.countSuffix;
    el.querySelector('strong').textContent = vis;
  }

  /* ---------- çalıştır ---------- */
  function run() {
   /* if (!testMode()) return;*/
    var surf = surface();
    if (!surf) return;

    mark(surf);
    injectFonts();
    unnestStray();

    var g = grid();
    var cards = g.querySelectorAll('.item > .item-c.agent-status');
    for (var i = 0; i < cards.length; i++) decorateCard(cards[i]);

    /* breadcrumb / filtre çipleri / sayaç SADECE liste sayfasına ait —
       anasayfada ve kategori sayfasında sadece kartlar dekore edilir */
    if (surf === 'list') { injectCrumb(); injectBar(); updateCount(); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  /* native ?servicefilters= filtresi jQuery ready'de çalışıyor → sayacı sonradan tazele */
  window.addEventListener('load', function () { run(); setTimeout(run, 400); setTimeout(run, 1200); });
})();





/* ============================================================
   ONLINEFALCAFE — /paketler  (Kredi Paketleri tasarımı)
   Kaynak: Claude Design "Onlinefalcafe Kredi Paketleri.dc.html"

   PRENSİP: içerik NATIVE'den (admin ne girdiyse o), görünüm buradan.
     - başlık, açıklama, fiyat/indirim, buton, detay linki  → native DOM
     - rozet, ikon, bonus, featured                          → POS config (pozisyon bazlı)

   Pozisyon = admin ordinal'i. İlk 5 karta POS[0..4] uygulanır, index 2 featured.
   ============================================================ */
(function () {

  /* ---------- düzenlenebilir metinler ---------- */
  var TXT = {
    h1:   'Hangi paketle başlamak istersin?',
    sub:  'Krediyi bir kez al; telefonda, görüntülü ya da yazılı olarak kullan.',
    pill: 'Kullanıcıların çoğu <strong>en çok tercih edilen</strong> paketi seçiyor.',
    buy:  'Satın Al',                 /* sadece ÇIKIŞ YAPMIŞ kullanıcıda kullanılır */
    trust: [
      { strong: true, t: '1 TL = 2 Kredi, üst paketlerde bonus kredi hediye' },
      { t: 'Kredilerin süresi dolmaz' },
      { t: 'Kişisel bilgileriniz %100 güvende' }
    ]
  };

  /* ---------- pozisyon bazlı: rozet + ikon + bonus ---------- */
  /* bonus: null → şerit görünmez (yer tutar, kartlar hizalı kalır) */
  var POS = [
    { badge: 'Giriş Paketi',          bonus: null, tone: 1, icon: 'ball'  },
    { badge: 'Popüler',               bonus: 100,  tone: 2, icon: 'glass' },
    { badge: 'En çok tercih edilen',  bonus: 250,  tone: 3, icon: 'heart', featured: true },
    { badge: 'Çok kullananlar',       bonus: 500,  tone: 4, icon: 'crown' },
    { badge: 'En kapsamlı',           bonus: 1000, tone: 5, icon: 'door'  }
  ];

  var SHOW_CREDITS = true;   /* açıklamadaki "X Kredi" ifadesini başlığın altına ayrı satır olarak da bas */
  var BONUS_LABEL  = 'Bonus Kredi';

  /* ---------- ikonlar (inline SVG — ek medya deploy'u gerekmez) ---------- */
  var SPARK = '<path d="M52 14l1.6 4.2 4.2 1.6-4.2 1.6L52 25.6l-1.6-4.2-4.2-1.6 4.2-1.6z" fill="#b39bf2"/>';
  function svg(id, from, to, body, size) {
    return '<svg viewBox="0 0 64 64" width="' + size + '" height="' + size + '" fill="none" aria-hidden="true">' +
           '<defs><radialGradient id="' + id + '" cx="35%" cy="30%" r="75%">' +
           '<stop offset="0" stop-color="' + from + '"/><stop offset="1" stop-color="' + to + '"/>' +
           '</radialGradient></defs>' + body + SPARK + '</svg>';
  }
  var ICONS = {
    ball: function (id, s) {
      return svg(id, '#a58ce8', '#5a3caf',
        '<path d="M20 52h24l-4 6H24z" fill="#3b2775"/>' +
        '<circle cx="32" cy="29" r="19" fill="url(#' + id + ')"/>' +
        '<ellipse cx="25" cy="22" rx="6" ry="4" fill="#fff" opacity=".35" transform="rotate(-25 25 22)"/>', s);
    },
    glass: function (id, s) {
      return svg(id, '#9d84e4', '#4f3aa8',
        '<circle cx="28" cy="26" r="17" fill="url(#' + id + ')"/>' +
        '<ellipse cx="22" cy="19" rx="5.5" ry="3.5" fill="#fff" opacity=".35" transform="rotate(-25 22 19)"/>' +
        '<circle cx="28" cy="26" r="17" stroke="#3b2775" stroke-width="3"/>' +
        '<path d="M41 39l13 13" stroke="#3b2775" stroke-width="6" stroke-linecap="round"/>', s);
    },
    heart: function (id, s) {
      return svg(id, '#b39bf2', '#4a2f96',
        '<path d="M20 52h24l-4 6H24z" fill="#3b2775"/>' +
        '<circle cx="32" cy="29" r="20" fill="url(#' + id + ')"/>' +
        '<path d="M32 40c-6-4.4-10-7.7-10-12a5.4 5.4 0 0110-2.6A5.4 5.4 0 0142 28c0 4.3-4 7.6-10 12z" fill="#fff" opacity=".92"/>', s);
    },
    crown: function (id, s) {
      return svg(id, '#8f75d9', '#3f2589',
        '<path d="M10 46l-3-26 13 10L32 14l12 16 13-10-3 26z" fill="url(#' + id + ')"/>' +
        '<rect x="10" y="46" width="44" height="7" rx="3" fill="#3b2775"/>' +
        '<circle cx="32" cy="30" r="3.4" fill="#fff" opacity=".85"/>', s);
    },
    door: function (id, s) {
      return svg(id, '#7f63d2', '#331d72',
        '<path d="M20 14h24l10 12-22 26L10 26z" fill="url(#' + id + ')"/>' +
        '<path d="M20 14l-10 12h44L44 14z" fill="#fff" opacity=".22"/>' +
        '<path d="M32 52L22 26h20z" fill="#fff" opacity=".14"/>', s);
    }
  };

  /* ---------- TEST KAPISI ----------
     Tasarım SADECE URL'de ?kbtest=1 varken devreye girer; normal ziyaretçi native sayfayı görür.
     Hiçbir yere kaydedilmez — link'ten çıkınca (veya başka sayfaya geçince) kapanır.
     CANLIYA ALIRKEN: testMode()'u sil, onPage()'teki ilk satırı da kaldır. */
 /* function testMode() {
    return /(?:^|[?&])kbtest=1(?:&|$)/.test(location.search);
  }*/

  /* ---------- yardımcılar ---------- */
  function onPage() {
  /*  if (!testMode()) return false;*/
    var p = (location.pathname || '/').replace(/^\/[a-z]{2}-[A-Z]{2}(?=\/|$)/, '').replace(/\/+$/, '');
    return p === '/paketler' || !!document.querySelector('.packages.gtm-packages-list');
  }
  function tr(n) { return String(Math.round(parseFloat(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  function injectFont() {
    if (document.querySelector('link[data-kb-font="manrope"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap';
    l.setAttribute('data-kb-font', 'manrope');
    document.head.appendChild(l);
  }

  function markPage() {
    document.documentElement.classList.add('kb-onlinefalcafe');
    if (document.body) document.body.classList.add('kb-page-paketler');
  }

  /* açıklamayı liste hâline getir — metne DOKUNMAZ, sadece böler ve sarmalar.
     Ayraçlar: VİRGÜL, <br>, satır sonu, <p>/<div> bloğu.
     - Ondalık virgül korunur: virgülden hemen sonra rakam geliyorsa bölünmez ("1,5 dakika").
     - Etiket içindeki virgüller (style="a, b") ayraç sayılmaz — etiketler maskelenir.
     - Admin zaten <ul>/<li> girdiyse hiç karışılmaz. */
  function asList(el) {
    if (el.querySelector('li')) return;

    var tags = [];
    var html = el.innerHTML.replace(/<[^>]+>/g, function (t) {
      if (/^<\s*(br|\/?p|\/?div)\b/i.test(t)) return '\n';   /* blok etiketleri → ayraç */
      tags.push(t);
      return '@@KBT' + (tags.length - 1) + '@@';        /* diğer etiketler → maskele */
    });

    var parts = html
      .split(/\n|,(?!\d)/)
      .map(function (s) {
        return s.replace(/@@KBT(\d+)@@/g, function (m, i) { return tags[i]; }).trim();
      })
      .filter(function (s) { return s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim() !== ''; });

    if (!parts.length) return;
    el.innerHTML = '<ul>' + parts.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>';
  }

  /* native fiyat bloğu: inline style'ları temizle, indirim/eski fiyatı SINIFLA (silme) */
  function cleanPrice(pr) {
    if (pr.dataset.kbPrice === '1') return;
    pr.dataset.kbPrice = '1';
    Array.prototype.forEach.call(pr.querySelectorAll('*'), function (n) {
      var s = n.getAttribute('style') || '';
      if (/line-through/.test(s)) n.classList.add('kb-old');
      else if (/background-color/.test(s)) n.classList.add('kb-off');
      n.removeAttribute('style');
    });
    pr.removeAttribute('style');
  }

  /* ---------- kart dekorasyonu ---------- */
  function decorate(item, idx) {
    item.style.order = idx;
    if (item.dataset.kbPkg === '1') return;
    item.dataset.kbPkg = '1';

    var cfg = POS[idx] || POS[POS.length - 1];
    item.classList.add('kb-pkg', 'kb-tone-' + cfg.tone);
    if (cfg.featured) item.classList.add('kb-featured');

    var content = item.querySelector('.item-content') || item;
    var excerpt = item.querySelector('.item-excerpt');
    var price   = item.querySelector('.item-price');
    var action  = item.querySelector('.item-action');
    content.removeAttribute('style');

    /* --- rozet --- */
    if (cfg.featured) {
      if (!item.querySelector('.kb-top-badge')) {
        var tb = document.createElement('span');
        tb.className = 'kb-top-badge';
        tb.innerHTML = '<span class="kb-star">★</span> ' + cfg.badge;
        item.insertBefore(tb, item.firstChild);
      }
    } else if (!content.querySelector('.kb-badge')) {
      var b = document.createElement('span');
      b.className = 'kb-badge';
      b.textContent = cfg.badge;
      content.appendChild(b);
    }

    /* --- ikon --- */
    if (!content.querySelector('.kb-ic')) {
      var ic = document.createElement('div');
      ic.className = 'kb-ic';
      var size = cfg.featured ? 74 : 66;
      ic.innerHTML = (ICONS[cfg.icon] || ICONS.ball)('kbg' + idx, size);
      content.appendChild(ic);
    }

    /* --- kredi satırı (açıklamadan okunur; yoksa hiç basılmaz) --- */
    if (SHOW_CREDITS && excerpt && !content.querySelector('.kb-credits')) {
      var m = (excerpt.textContent || '').match(/([\d.,]+)\s*[Kk]redi/);
      if (m) {
        var cr = document.createElement('div');
        cr.className = 'kb-credits';
        cr.textContent = tr(m[1].replace(/[.,]/g, '')) + ' Kredi';
        content.appendChild(cr);
        item.classList.add('kb-has-credits');
      }
    }

    /* --- bonus şeridi (yoksa görünmez yer tutucu — kartlar hizalı kalsın) --- */
    if (!content.querySelector('.kb-bonus')) {
      var bs = document.createElement('div');
      bs.className = 'kb-bonus' + (cfg.bonus ? '' : ' kb-bonus-ghost');
      bs.textContent = '+ ' + tr(cfg.bonus || 0) + ' ' + BONUS_LABEL;
      if (!cfg.bonus) bs.setAttribute('aria-hidden', 'true');
      content.appendChild(bs);
    }

    /* --- açıklama → liste --- */
    if (excerpt) {
      excerpt.removeAttribute('style');
      excerpt.classList.add('kb-feats');
      asList(excerpt);
    }

    /* --- fiyat (indirim/eski fiyat korunur) --- */
    if (price) { price.classList.add('kb-price'); cleanPrice(price); }

    /* --- buton --- */
    if (action && action.dataset.kbBtn !== '1') {
      action.dataset.kbBtn = '1';
      var buy = action.querySelector('a.btn-primary-package');
      if (!buy) {
        /* çıkış yapmış: "Devam etmek için giriş yapın" uyarısı → linki butona çevir */
        var box = action.querySelector('.alert');
        var lnk = box && box.querySelector('a');
        if (lnk) {
          lnk.className = '';
          lnk.textContent = TXT.buy;
          action.insertBefore(lnk, box);
          box.parentNode.removeChild(box);
          buy = lnk;
        }
      }
      if (buy) {
        buy.classList.add('kb-buy');
        if (!buy.querySelector('.kb-arw')) {
          var a = document.createElement('span');
          a.className = 'kb-arw';
          a.textContent = '→';
          buy.appendChild(a);
        }
      }
    }
  }

  /* ---------- hero / trust ---------- */
  function injectHero() {
    var pkgs = document.querySelector('.packages');
    if (!pkgs || document.querySelector('.kb-hero')) return;
    var h = document.createElement('div');
    h.className = 'kb-hero';
    h.innerHTML = '<h1>' + TXT.h1 + '</h1><p>' + TXT.sub + '</p><span class="kb-hero-pill">' + TXT.pill + '</span>';
    pkgs.parentNode.insertBefore(h, pkgs);
  }

  function injectTrust() {
    var pkgs = document.querySelector('.packages');
    if (!pkgs || document.querySelector('.kb-trust')) return;
    var t = document.createElement('div');
    t.className = 'kb-trust';
    t.innerHTML = TXT.trust.map(function (r) {
      return '<span' + (r.strong ? ' class="s"' : '') + '>' + r.t + '</span>';
    }).join('');
    pkgs.parentNode.appendChild(t);
  }

  /* ---------- çalıştır ---------- */
  function run() {
    if (!onPage()) return;
    markPage();
    injectFont();
    injectHero();
    var items = document.querySelectorAll('.packages .item.gtm-package-item');
    Array.prototype.forEach.call(items, decorate);
    injectTrust();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 400); setTimeout(run, 1200); });
})();






jQuery(function ($) {
  var parts = window.location.pathname.split('/').filter(Boolean);

  // Sadece blog DETAY sayfası: path'te "blog" var VE sonrasında bir slug var
  var blogIdx = parts.indexOf('blog');
  if (blogIdx === -1 || blogIdx === parts.length - 1) return;

  var slug = parts[blogIdx + 1];  // blog'dan sonraki parça = detay slug'ı

  var utm = {
    utm_source: 'ofcblog',
    utm_medium: 'internal',
    utm_campaign: 'blog_uzman',
    utm_content: slug
  };

  $('.post-author-name a, .post-author-action a, .post-author-image a').each(function () {
    var href = $(this).attr('href');
    if (!href) return;

    var url = new URL(href, window.location.origin);
    if (url.searchParams.has('utm_source')) return;  // tekrar ekleme

    Object.keys(utm).forEach(function (key) {
      url.searchParams.set(key, utm[key]);
    });

    $(this).attr('href', url.pathname + url.search + url.hash);
  });
});




$(document).ready(function(){

      $('.agents.bg .container').prepend('<div class="uzman-main-wrapper"><div class="uzman-main-container"><div class="uzman-main-item"><div class="uzman-main-content"><h2 class="ofc-h2">Öne Çıkan Falcılarımız</h2><p class="ofc-p">Online Fal Cafe, yorumcular ve danışanların kişisel bilgilerini  koruyarak, müşterilerin merak ettikleri sorulara anında ve interaktif  şekilde yanıt alabildiği  Türkiye nin en iyi danışmanlık platformudur.</p></div></div></div></div>');

 if (window.location.pathname === '/' || window.location.pathname === '') {

        $('.categories .container').prepend(
        '<div class="uzman-main-wrapper"><div class="uzman-main-container"><div class="uzman-main-item"><div class="uzman-main-content"><h2 class="ofc-h2">Fal Çeşitlerimiz</h2><p class="ofc-p">Tek bir fal çeşidine bağlı kalmayın, Online Fal Cafe’de çeşit çeşit fal seçeneğiyle sorularınıza cevap bulun.</p></div></div></div></div>'
        );

    }


      $('.pv.txt-c a').text('Tüm yorumcuları keşfet');

    if (window.location.pathname == "/paketler") {

     $('.page').append('<div class="widget-reason-wrapper"><div class="widget-reason-container"><div class="widget-reason-item"><div class="reason-items"><div class="reason-content"><div class="reason-img"><img src="/images/202603/707_1080x1080.png" alt="" width="1080" height="1080" /></div></div></div><div class="reason-items"><div class="reason-content"><div class="reason-row"><div class="reason-text"><h2 class="ofc-h2">Neden Online Fal Cafe?</h2><p class="ofc-p">Çünkü burada kişisel bilgileriniz tamamen güvende, merak ettiğiniz sorulara anında yanıt alabilir, Türkiye’nin en iyi falcılarıyla canlı sohbet edebilirsiniz. Güvenilir, hızlı ve samimi bir danışmanlık deneyimi sizi bekliyor!</p></div></div><div class="reason-row"><div class="reason-box"><div class="reason-col"><p class="ofc-p">Kişisel Bilgileriniz %100 Güvendedir!</p></div><div class="reason-col"><p class="ofc-p">Ücretsiz Üyelik, Gerçek Yorumlar ve Yorumcular</p></div></div></div></div></div></div></div></div>');
     
    }

if (window.location.pathname =="/s/yorumcu-ol"){

  $('.form-container.contact-form').prepend('<div><p class="ofc-p">Online Fal Cafe nin yorumcu ailesine katıl, sen de yeteneklerini kullanarak para kazan.</p><p class="ofc-p"> Formu doldurduktan sonra yorumcu ekibiniz iletişim bilgilerin üzerinden sana ulaşacak. </p></div>');

$('.section-head').append('<div class="uzm-wrapper"><div class="uzm-container"><div class="uzm-item"><div class="uzm-title"><h2 class="ofc-h2">Öne Çıkan Falcılarımız</h2><p class="ofc-p">Online Fal Cafe, yorumcular ve danışanların kişisel bilgilerini  koruyarak, müşterilerin merak ettikleri sorulara anında ve interaktif  şekilde yanıt alabildiği  Türkiye nin en iyi danışmanlık platformudur.</p></div></div></div></div>');
   
$('.page-body').append('<div class="yorumcu-ol-wrapper"><div class="yorumcu-ol-container"><div class="yorumcu-ol-item"><div class="yorumcu-ol-items"><div class="yorumcu-ol-image"><img src="/images/202603/729_462x462.webp" alt=""></div></div><div class="yorumcu-ol-items"><div class="yorumcu-ol-box"></div></div></div></div></div>');

$('.form-container.contact-form').appendTo('.yorumcu-ol-box');
$('label[for="name"]').hide();
$('label[for="email"]').hide();
$('label[for="phone"]').hide();
$('label[for="message"]').hide();

$("#name").attr("placeholder", "İsim Soyisim");
$("#email").attr("placeholder", "Eposta Adresiniz");
$("#phone").attr("placeholder", "Telefon Numaranız");
$("#message").attr("placeholder", "Mesajınız");

}



});




/* =========================================================================
   ONLINEFALCAFE — Uzman detay sayfası (/tr-TR/yorumcular/{slug})
   Kaynak tasarım: kalpbahcem.com uzman detay (kbnew.js → "Uzman detay" modülü)
   Native elemanlar .kb-uzman iskeletine TAŞINIR (kopyalanmaz) → platformun
   kendi JS'i (randevu, mesaj, arama, socket durum güncellemesi) çalışmaya devam eder.

   Kalpbahçem sürümüne göre farklar:
     • Durum noktası CANLI: socket "statusUpdate" ile değişen .agent-status
       class'ı izlenir (online / busy / offline). Orijinalde sayfa açılışında
       bir kez okunuyordu.
     • Hemen Ara / Görüntülü Konuş butonları, platformun servis butonundaki
       durum metnini ve rengini (btn-online / btn-busy / btn-offline) yansıtır.
     • "En Yakın Uygunluk Takvimi" ve "Son Yazılarım" kaybolmaz (orijinalde gizli kalıyordu).
     • Profil listesindeki uzmanlıklar (Tarot Falı, Yıldızname…) kategori şeridine eklenir.
     • Kalpbahçem'e özel kodlar (Astrobahçem bandı, Fal GPT, kredi metinleri) YOK.
   ========================================================================= */
(function () {
  'use strict';

  var CFG = {
    listLabel: 'Yorumcular',
    callTitle: 'Benimle hemen görüşmeye başla',
    lockText: 'Telefon numaran gizli kalır',
    verifiedTitle: 'Onaylı Yorumcu',
    reviewerName: 'Danışan',
    aboutIllu: '',                 // Hakkında panelinin sağındaki görsel (ör. '/images/2026xx/illu.png'). Boşsa gösterilmez.
    excludeCat: /talep/i,          // kategori şeridine alınmayacak kategoriler
    statusText: { online: 'Çevrimiçi', busy: 'Görüşmede', offline: 'Çevrimdışı' },
    pkgSort: 'asc',                // paketleri krediye göre sırala: 'asc' | 'desc' | '' (kapalı)
    pkgLabels: { phone: 'Telefon', audio: 'Sesli', video: 'Görüntülü', chat: 'Yazılı' }   // paket etiketleri (platform İngilizce basıyor)
  };

  function isDetail() { return typeof isAgentDetail !== 'undefined' && !!isAgentDetail; }

  var H = document.documentElement;
  if (isDetail()) H.classList.add('kb-agent-detail');   // loader'ı ilk boyamadan önce aç

  // Poppins
  (function () {
    var href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap';
    if (document.querySelector('link[data-kb-font]')) return;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.setAttribute('data-kb-font', '1');
    (document.head || H).appendChild(l);
  })();

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function mv(el, parent) { if (el && parent) parent.appendChild(el); }
  function txt(el) { return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }

  var LANG = (location.pathname.match(/^\/[a-z]{2}-[A-Z]{2}(?=\/|$)/) || [''])[0];
  var LIST_HREF = location.pathname.replace(/\/+$/, '').replace(/\/[^\/]+$/, '') || (LANG + '/');

  function catIcon(name) {
    var n = (name || '').toLocaleLowerCase('tr');
    if (/kahve/.test(n)) return 'fas fa-mug-hot';
    if (/tarot|kart|katina/.test(n)) return 'fas fa-clone';
    if (/aşk|ask|ilişk|ilisk|sevgi|gönül|gonul/.test(n)) return 'fas fa-heart';
    if (/yıldız|yildiz|astro|burç|burc|gezegen/.test(n)) return 'fas fa-star';
    if (/enerji|spirit|şifa|sifa|çakra|cakra|reiki/.test(n)) return 'fas fa-bolt';
    if (/durugör|durugor|medyum|sezgi|görü|goru/.test(n)) return 'fas fa-eye';
    if (/rüya|ruya/.test(n)) return 'fas fa-moon';
    if (/su fal/.test(n)) return 'fas fa-tint';
    if (/el fal|avuç|avuc/.test(n)) return 'fas fa-hand-sparkles';
    if (/numero|sayı|sayi/.test(n)) return 'fas fa-calculator';
    if (/mesaj|yazılı|yazili/.test(n)) return 'far fa-comment-dots';
    return 'fas fa-gem';
  }

  /* ---------------- PAKETLER ---------------- */
  function translatePkgLabels() {
    $$('.appointment-packages .package-info-utitle-text').forEach(function (el) {
      if (el.dataset.trDone) return;
      var tr = CFG.pkgLabels[txt(el).toLowerCase()];
      if (tr) el.textContent = tr;
      el.dataset.trDone = '1';
    });
  }
  function parseCredit(item) {
    var d = item.getAttribute('data-credit');
    if (d && !isNaN(parseFloat(d))) return parseFloat(d);
    var t = txt($('.package-credits', item)) || txt(item);
    var m = t.match(/([\d.,]+)\s*(?=kredi)/i);
    if (!m) return null;
    var n = parseFloat(m[1].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'));
    return isNaN(n) ? null : n;
  }
  function sortPackages(ap) {
    if (!CFG.pkgSort || !ap) return;
    var items = $$(':scope > .package-item', ap);
    if (items.length < 2) return;
    var rows = items.map(function (el, i) { return { el: el, c: parseCredit(el), i: i }; });
    rows.sort(function (a, b) {
      if (a.c === null && b.c === null) return a.i - b.i;
      if (a.c === null) return 1;
      if (b.c === null) return -1;
      return CFG.pkgSort === 'desc' ? (b.c - a.c) || (a.i - b.i) : (a.c - b.c) || (a.i - b.i);
    });
    if (rows.some(function (r, i) { return r.i !== i; })) rows.forEach(function (r) { ap.appendChild(r.el); });
  }
  function placePackages() {
    var mount = $('#kb-pkg .kb-pkg-mount');
    if (!mount) return false;
    var aps = $$('.appointment-packages');
    if (!aps.length) return false;
    aps.sort(function (a, b) { return $$('.package-item', b).length - $$('.package-item', a).length; });
    var ap = aps[0];
    if (ap.parentNode !== mount) mount.appendChild(ap);
    if (!ap.classList.contains('kb-pkg-native')) ap.classList.add('kb-pkg-native');   // add() aynı class'ta da mutation üretir
    var h2 = $('.profile-content-title, h2', ap); if (h2) h2.style.display = 'none';
    aps.slice(1).forEach(function (x) { if (x !== ap && !$('.package-item', x)) x.remove(); });
    // Kredi rozeti başlığın altına (fiyat satırı CSS ile gizli — kredi platform parası)
    $$('.package-item', ap).forEach(function (it) {
      var title = $('.package-title', it), cr = $('.package-meta-price .package-credits', it);
      if (!title || !cr || cr.parentNode === title) return;
      if (!$('i', cr)) cr.insertBefore(document.createElement('i'), cr.firstChild).className = 'far fa-gem';
      title.appendChild(cr);
    });
    $$('.package-item .package-button a', ap).forEach(function (a) {
      if (a.getAttribute('data-kb-lbl')) return;
      a.setAttribute('data-kb-lbl', '1');
      if (!txt(a)) a.insertBefore(document.createTextNode('Randevu Al '), a.firstChild);
    });
    translatePkgLabels();
    sortPackages(ap);
    tidyPkgSections();
    return $$('.package-item', ap).length > 0;
  }

  /* ---------------- HİZMET PAKETLERİ (#actdiv) ---------------- */
  function placeMsg() {
    var mount = $('#kb-pkg .kb-msg-mount');
    var act = document.getElementById('actdiv');
    if (!mount || !act) return false;
    if (act.parentNode !== mount) mount.appendChild(act);
    setupServiceTabs(act);
    tidyPkgSections();
    return !!$('.service-tab-content', act);
  }
  function setupServiceTabs(act) {
    if (act.getAttribute('data-kb-svc')) return;
    var tabs = $$('.service-icon', act), contents = $$('.service-tab-content', act);
    if (!tabs.length || !contents.length) return;
    act.setAttribute('data-kb-svc', '1');
    function show(rel) {
      contents.forEach(function (c) { c.style.display = (c.id === rel) ? 'block' : 'none'; });
      tabs.forEach(function (t) { t.classList.toggle('kb-svc-active', t.getAttribute('rel') === rel); });
    }
    tabs.forEach(function (t) {
      var rel = t.getAttribute('rel');
      var a = $('a', t); if (a) a.removeAttribute('href');
      t.addEventListener('click', function (e) { e.preventDefault(); if (rel) show(rel); });
    });
    var msgTab = tabs.filter(function (t) { return t.getAttribute('rel') === 'service-message'; })[0];
    var defRel = msgTab ? 'service-message' : (tabs[0].getAttribute('rel') || (contents[0] && contents[0].id));
    if (defRel) show(defRel);
  }
  function tidyPkgSections() {
    var msgMount = $('#kb-pkg .kb-msg-mount'), pkgMount = $('#kb-pkg .kb-pkg-mount');
    var msgSec = $('#kb-pkg .kb-msg-sec'), aptSec = $('#kb-pkg .kb-apt-sec');
    if (msgSec) msgSec.style.display = (msgMount && $('.service-tab-content, .category-item', msgMount)) ? '' : 'none';
    if (aptSec) aptSec.style.display = (pkgMount && $('.package-item', pkgMount)) ? '' : 'none';
  }

  /* ---------------- SEKMELER ---------------- */
  var PANEL_IDS = ['#kb-about', '#kb-pkg', '#kb-rev'];
  function scrollToEl(el, offset) {
    if (!el) return;
    var r = el.getBoundingClientRect();
    window.scrollTo({ top: r.top + window.pageYOffset - (offset || 90), behavior: 'smooth' });
  }
  function showPanel(id, doScroll) {
    PANEL_IDS.forEach(function (pid) { var p = $(pid); if (p) p.style.display = (pid === id) ? '' : 'none'; });
    $$('.kb-tabs .kb-tab').forEach(function (x) { x.classList.toggle('active', x.getAttribute('href') === id); });
    if (doScroll) scrollToEl($('.kb-tabs'));
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}   // owl-carousel vb. yeniden ölçsün
  }
  function goService(rel) {
    showPanel('#kb-pkg', false);
    var icon = $('.service-icon[rel="' + rel + '"]');
    if (icon) icon.click();
    setTimeout(function () { scrollToEl($('#kb-pkg .kb-msg-mount') || $('.kb-tabs')); }, 60);
  }
  function goAppointment(apptA) {
    var href = apptA ? (apptA.getAttribute('href') || '') : '';
    if (apptA && href && href.charAt(0) !== '#') { apptA.click(); return; }   // gerçek bir link/aksiyon
    showPanel('#kb-pkg', false);
    setTimeout(function () { scrollToEl($('#kb-pkg .kb-apt-sec') || $('.kb-tabs')); }, 60);
  }

  /* ---------------- CANLI DURUM ---------------- */
  function readStatus(top) {
    var c = ' ' + ((top && top.className) || '') + ' ';
    if (/\sbusy\s/.test(c)) return 'busy';
    if (/\sonline\s/.test(c)) return 'online';
    return 'offline';
  }
  function syncStatus() {
    var top = $('.container.flex.pv.agent-status');
    var wrap = $('.kb-uzman');
    if (!top || !wrap) return;
    var s = readStatus(top);
    if (wrap.getAttribute('data-kb-status') === s) return;
    wrap.setAttribute('data-kb-status', s);
    var dot = $('.kb-photo-status', wrap);
    if (dot) { dot.className = 'kb-photo-status kb-' + s; dot.title = CFG.statusText[s]; dot.setAttribute('aria-label', CFG.statusText[s]); }
    syncCallButtons();
  }
  // Hemen Ara / Görüntülü Konuş: platformun servis butonundaki durum metni + rengi
  function syncCallButtons() {
    $$('.call-card .cc-btn[data-rel]').forEach(function (b) {
      var rel = b.getAttribute('data-rel');
      if (rel === 'service-message') return;
      var nat = $('#' + rel + ' .action-btn .btn');
      var state = '';
      if (nat) { var m = (nat.className || '').match(/\bbtn-(online|busy|offline)\b/); if (m) state = m[1]; }
      if (!state) state = readStatus($('.container.flex.pv.agent-status'));
      if (b.getAttribute('data-state') !== state) b.setAttribute('data-state', state);
      var lbl = $('.cc-lbl', b);
      var natTxt = nat ? txt(nat) : '';
      var want = (state !== 'online' && natTxt) ? natTxt : b.getAttribute('data-label');
      if (lbl && lbl.textContent !== want) lbl.textContent = want;   // sadece değişince yaz (observer döngüsü olmasın)
    });
    syncSticky();
  }
  // Mobil alt bar butonu = çağrı kartındaki İLK buton (Hemen Ara / Görüntülü Konuş / Mesaj Gönder / Randevu Al)
  function syncSticky() {
    var sb = $('.kb-sticky'); if (!sb) return;
    var sbBtn = $('.kb-sb-btn', sb);
    var first = $('.call-card .cc-actions .cc-btn');
    if (!first) { if (sb.style.display !== 'none') sb.style.display = 'none'; return; }
    if (sb.style.display) sb.style.display = '';
    var icon = $('i', first), lbl = $('.cc-lbl', first);
    var ic = icon ? icon.className : '', tx = lbl ? lbl.textContent : txt(first);
    var st = first.getAttribute('data-state') || '';
    if (sbBtn.getAttribute('data-sig') === ic + '|' + tx + '|' + st) return;
    sbBtn.setAttribute('data-sig', ic + '|' + tx + '|' + st);
    sbBtn.innerHTML = '<i></i> <span></span>';
    $('i', sbBtn).className = ic;
    $('span', sbBtn).textContent = tx;
    if (st) sbBtn.setAttribute('data-state', st); else sbBtn.removeAttribute('data-state');
  }

  /* ---------------- ÇAĞRI KARTI ---------------- */
  function buildCallButtons() {
    var callCard = $('.call-card'); if (!callCard) return;
    var apptA = $('.profile-appointment-btn a', callCard) || $('.profile-appointment-btn a');
    var rels = $$('.service-icon').map(function (t) { return t.getAttribute('rel'); });
    var hasPhone = rels.indexOf('service-phone') > -1;
    var hasVideo = rels.indexOf('service-video') > -1;
    var hasMsg = rels.indexOf('service-message') > -1;
    var hasAppt = !!apptA || $$('.package-item').length > 0;
    var sig = [hasPhone, hasVideo, hasMsg, hasAppt].join(',');
    if (callCard.getAttribute('data-kb-btns') === sig) { syncCallButtons(); return; }
    callCard.setAttribute('data-kb-btns', sig);
    var old = $('.cc-actions', callCard); if (old) old.remove();
    var box = document.createElement('div'); box.className = 'cc-actions';
    var defs = [];
    if (hasPhone) defs.push({ label: 'Hemen Ara', icon: 'fas fa-phone', rel: 'service-phone' });
    if (hasVideo) defs.push({ label: 'Görüntülü Konuş', icon: 'fas fa-video', rel: 'service-video' });
    if (hasMsg) defs.push({ label: 'Mesaj Gönder', icon: 'far fa-envelope', rel: 'service-message' });
    if (hasAppt) defs.push({ label: 'Randevu Al', icon: 'far fa-calendar-check', appt: true });
    defs.forEach(function (d, i) {
      var a = document.createElement('a'); a.href = '#';
      a.className = 'cc-btn ' + (i === 0 ? 'cc-primary' : 'cc-outline');
      a.setAttribute('data-label', d.label);
      if (d.rel) a.setAttribute('data-rel', d.rel);
      a.innerHTML = '<i class="' + d.icon + '"></i> <span class="cc-lbl"></span>';
      $('.cc-lbl', a).textContent = d.label;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        if (d.appt) goAppointment(apptA); else goService(d.rel);
      });
      box.appendChild(a);
    });
    var anchor = $('.kb-slots', callCard) || $('.cc-lock', callCard);
    if (anchor) callCard.insertBefore(box, anchor); else callCard.appendChild(box);
    syncCallButtons();
  }
  function phonePriceText() {
    var tab = document.getElementById('service-phone');
    if (!tab) return null;
    var t = txt($('.service-price', tab));
    if (!t) {
      var best = null;
      $$('.category-price', tab).forEach(function (c) {
        var ct = txt(c), m = ct.match(/[\d.,]+/); if (!m) return;
        var v = parseFloat(m[0].replace(/\./g, '').replace(',', '.'));
        if (!isNaN(v) && (best === null || v < best.v)) best = { v: v, t: ct };
      });
      t = best ? best.t : '';
    }
    return t || null;
  }
  function buildCallPrice() {
    var callCard = $('.call-card'); if (!callCard) return;
    var t = phonePriceText();
    var old = $('.cc-price', callCard);
    callCard.classList.toggle('kb-noprice', !t);
    if (!t) { if (old) old.remove(); callCard.removeAttribute('data-kb-price'); return; }
    if (callCard.getAttribute('data-kb-price') === t) return;
    callCard.setAttribute('data-kb-price', t);
    if (old) old.remove();
    var el = document.createElement('div'); el.className = 'cc-price';
    var m = t.match(/^([\d.,]+)\s*(.*)$/);
    var val = document.createElement('span'); val.className = 'cc-price-val'; val.textContent = m ? m[1] : t; el.appendChild(val);
    if (m && m[2]) { var u = document.createElement('span'); u.className = 'cc-price-unit'; u.textContent = ' ' + m[2]; el.appendChild(u); }
    var h3 = $('h3', callCard);
    if (h3 && h3.nextSibling) callCard.insertBefore(el, h3.nextSibling); else callCard.insertBefore(el, callCard.firstChild);
  }

  /* ---------------- YORUMLAR ---------------- */
  function decorateOneReview(r) {
    var head = $('.review-head', r);
    if (!head || $('.kb-rev-av', head)) return;
    var av = document.createElement('span'); av.className = 'kb-rev-av'; av.innerHTML = '<i class="fas fa-user"></i>';
    var col = document.createElement('div'); col.className = 'kb-rev-col';
    var nm = document.createElement('div'); nm.className = 'kb-rev-name'; nm.textContent = CFG.reviewerName;
    col.appendChild(nm);
    Array.prototype.slice.call(head.childNodes).forEach(function (n) { col.appendChild(n); });
    head.appendChild(av); head.appendChild(col);
  }
  var _revP = null;
  function reviewsEndpointUrl() {
    var btn = document.getElementById('show-more-review');
    var id = btn ? btn.getAttribute('data-id') : null;
    return id ? location.pathname.replace(/\/+$/, '').replace(/\/[^\/]+$/, '/reviews/' + id) : null;
  }
  function fetchAllReviews() {
    if (_revP) return _revP;
    var url = reviewsEndpointUrl();
    if (!url) { _revP = Promise.resolve(null); return _revP; }
    _revP = fetch(url, { credentials: 'same-origin' })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var tmp = document.createElement('div'); tmp.innerHTML = html;
        var revs = $$('.review', tmp).filter(function (r) { return $('.review-comment', r); });
        return revs.length ? revs : null;
      })
      .catch(function () { return null; });
    return _revP;
  }
  function updateReviewCounts(fallback) {
    fetchAllReviews().then(function (revs) {
      var total = revs ? revs.length : fallback;
      var rc = $('.kb-rc'); if (rc) rc.textContent = '(' + total + ')';
      var ml = $('.kb-meta .kb-meta-rev'); if (ml) ml.innerHTML = '<i class="far fa-star"></i> ' + total + ' değerlendirme';
      var tab = $('.kb-tab[href="#kb-rev"]'); if (tab) tab.innerHTML = '<i class="far fa-comments"></i> Yorumlar (' + total + ')';
    });
  }
  function openReviewsModal() {
    var ov = $('.kb-rev-modal-overlay');
    if (!ov) {
      ov = document.createElement('div'); ov.className = 'kb-rev-modal-overlay';
      ov.innerHTML = '<div class="kb-rev-modal" role="dialog" aria-modal="true">'
        + '<div class="kb-rev-modal-head"><h3><span class="sp">✦</span> Danışan Yorumları</h3>'
        + '<button type="button" class="kb-rev-modal-close" aria-label="Kapat"><i class="fas fa-times"></i></button></div>'
        + '<div class="kb-rev-modal-body"><div class="kb-rev-modal-grid"></div></div></div>';
      document.body.appendChild(ov);
      var close = function () { ov.classList.remove('open'); document.body.style.overflow = ''; };
      $('.kb-rev-modal-close', ov).addEventListener('click', close);
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    var grid = $('.kb-rev-modal-grid', ov);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { ov.classList.add('open'); });
    function fill(nodes) {
      grid.innerHTML = '';
      nodes.forEach(function (n) { var c = n.cloneNode(true); decorateOneReview(c); grid.appendChild(c); });
    }
    if (ov._kbReviews) { fill(ov._kbReviews); return; }
    grid.innerHTML = '<div class="kb-rev-loading"><i class="fas fa-spinner fa-spin"></i> Yorumlar yükleniyor…</div>';
    fetchAllReviews().then(function (revs) {
      ov._kbReviews = revs || $$('#kb-rev .reviews .review');
      fill(ov._kbReviews);
    });
  }

  /* ---------------- KURULUM ---------------- */
  function refresh() { placePackages(); placeMsg(); tidyPkgSections(); buildCallButtons(); buildCallPrice(); syncStatus(); }

  function build() {
    if (!isDetail()) return;
    H.classList.add('kb-agent-detail');
    if ($('.kb-uzman')) { refresh(); return; }

    var top = $('.container.flex.pv.agent-status');
    var left = $('.profile-left');
    var right = $('.profile-right');
    var pageContent = right ? $('.page-content', right) : null;
    if (!top || !left || !pageContent) { H.classList.add('kb-uzman-built'); return; }   // yapı farklıysa native sayfayı göster

    var titleEl0 = $('.profile-title', left);
    var h1_0 = titleEl0 ? $('h1', titleEl0) : null;
    var name = txt(h1_0 || titleEl0);
    if (!name) { H.classList.add('kb-uzman-built'); return; }
    var unvan = '';
    if (titleEl0) {
      var ex = txt(titleEl0).replace(name, '').trim().replace(/^[\(（]\s*/, '').replace(/\s*[\)）]\s*$/, '').trim();
      if (ex && ex.length < 60) unvan = ex;
    }

    // Kategori şeridi: profil listesindeki uzmanlıklar + platform kategorileri
    var seen = {};
    var cats = [];
    function addCat(t) {
      t = (t || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
      var k = t.toLocaleLowerCase('tr');
      if (!t || t.length > 40 || seen[k] || CFG.excludeCat.test(t)) return;
      seen[k] = 1; cats.push(t);
    }
    var plist = $('.profile-list', pageContent);
    if (plist) $$('p, li', plist).forEach(function (p) { addCat(txt(p)); });
    $$('.profile-categories .pcategory-btn').forEach(function (b) { addCat(txt(b)); });

    var wrap = document.createElement('div');
    wrap.className = 'kb-uzman';
    wrap.innerHTML =
      '<nav class="kb-bc" aria-label="breadcrumb"><a href="' + (LANG || '') + '/">Anasayfa</a><span class="sep">›</span>'
      + '<a href="' + LIST_HREF + '">' + CFG.listLabel + '</a><span class="sep">›</span><span class="cur"></span></nav>'
      + '<div class="prof-header"><div class="ph-main"><div class="ph-photo"></div><div class="ph-id"></div></div>'
      + '<div class="call-card"></div></div>'
      + '<div class="kb-spec-bar"></div>'
      + '<div class="kb-panels"></div>';
    $('.kb-bc .cur', wrap).textContent = name;
    top.parentNode.insertBefore(wrap, top);

    var phPhoto = $('.ph-photo', wrap), phId = $('.ph-id', wrap),
        callCard = $('.call-card', wrap), specBar = $('.kb-spec-bar', wrap), panels = $('.kb-panels', wrap);

    // Foto + canlı durum noktası
    mv($('.profile-image', left), phPhoto);
    var dot = document.createElement('span'); dot.className = 'kb-photo-status'; phPhoto.appendChild(dot);

    // İsim + onay rozeti
    mv(titleEl0, phId);
    var movedTitle = $('.profile-title', phId);
    if (movedTitle) Array.prototype.slice.call(movedTitle.childNodes).forEach(function (n) { if (n.nodeType === 3) movedTitle.removeChild(n); });
    var titleH1 = movedTitle ? ($('h1', movedTitle) || movedTitle) : null;
    if (titleH1 && !$('.kb-verified', titleH1)) {
      var vb = document.createElement('span'); vb.className = 'kb-verified'; vb.title = CFG.verifiedTitle;
      vb.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.2l-3.5-3.5 1.4-1.4 2.1 2.1 4.8-4.8 1.4 1.4-6.2 6.2z"/></svg>';
      titleH1.appendChild(vb);
    }

    // Yıldız + yorum sayısı
    var rc = $$('.profile-content.comments .review').filter(function (r) { return $('.review-comment', r); }).length;
    var rateRow = document.createElement('div'); rateRow.className = 'kb-rate'; phId.appendChild(rateRow);
    mv($('.profile-review-stars.pv', left), rateRow);
    var rcEl = document.createElement('span'); rcEl.className = 'kb-rc'; rcEl.textContent = '(' + rc + ')'; rateRow.appendChild(rcEl);

    var tagText = unvan || cats[0] || '';
    if (tagText) { var tag = document.createElement('span'); tag.className = 'kb-spec-tag'; tag.textContent = tagText; phId.appendChild(tag); }
    mv($('.profile-excerpt', left), phId);

    var lang = txt($('.profile-left-languages', left));
    var meta = document.createElement('div'); meta.className = 'kb-meta';
    meta.innerHTML = (lang ? '<span class="kb-meta-lang"><i class="far fa-comment-dots"></i> <b></b></span>' : '')
      + '<span class="kb-meta-rev"><i class="far fa-star"></i> ' + rc + ' değerlendirme</span>';
    if (lang) $('.kb-meta-lang b', meta).textContent = lang;
    phId.appendChild(meta);

    // Çağrı kartı
    var cch = document.createElement('h3'); cch.textContent = CFG.callTitle; callCard.appendChild(cch);
    mv($('.agent-profile-price', left), callCard);
    mv($('.profile-buttons', left), callCard);
    mv($('.inform-when-online'), callCard);
    var slot = $$('.slot-availability', left)[0];
    if (slot) {   // "En Yakın Uygunluk Takvimi" bloğu
      var blk = slot; while (blk.parentElement && blk.parentElement !== left) blk = blk.parentElement;
      if (blk.parentElement === left) { var sw = document.createElement('div'); sw.className = 'kb-slots'; sw.appendChild(blk); callCard.appendChild(sw); }
    }
    var lock = document.createElement('span'); lock.className = 'cc-lock'; lock.innerHTML = '<i class="fas fa-lock"></i> ' + CFG.lockText; callCard.appendChild(lock);

    // Kategori şeridi
    if (cats.length) {
      cats.forEach(function (t) {
        var c = document.createElement('span'); c.className = 'kb-cat';
        c.innerHTML = '<i class="' + catIcon(t) + '"></i> ';
        c.appendChild(document.createTextNode(t));
        specBar.appendChild(c);
      });
    } else specBar.style.display = 'none';
    if (plist) plist.classList.add('kb-moved-to-spec');

    // Sekmeler
    var tabs = document.createElement('div'); tabs.className = 'kb-tabs';
    tabs.innerHTML = '<a class="kb-tab" href="#kb-about"><i class="far fa-user"></i> Hakkında</a>'
      + '<a class="kb-tab active" href="#kb-pkg"><i class="far fa-gem"></i> Paketler</a>'
      + '<a class="kb-tab" href="#kb-rev"><i class="far fa-comments"></i> Yorumlar (' + rc + ')</a>';
    panels.appendChild(tabs);
    updateReviewCounts(rc);

    // Hakkında
    var about = $('.profile-content.about', pageContent);
    if (about) {
      about.id = 'kb-about'; panels.appendChild(about);
      if (CFG.aboutIllu && !$('.kb-about-illu', about)) {
        var illu = document.createElement('div'); illu.className = 'kb-about-illu';
        illu.innerHTML = '<img src="' + CFG.aboutIllu + '" alt="" onerror="this.parentNode.style.display=\'none\'">';
        about.appendChild(illu); about.classList.add('kb-about-grid');
      }
    }

    // Paketler
    var pkgSec = document.createElement('div'); pkgSec.id = 'kb-pkg'; pkgSec.className = 'kb-pkg-sec';
    pkgSec.innerHTML =
      '<div class="kb-msg-sec"><div class="kb-sec-head"><h2><span class="sp">✦</span> Hizmet Paketleri</h2></div><div class="kb-msg-mount"></div></div>'
      + '<div class="kb-apt-sec"><div class="kb-sec-head"><h2><span class="sp">✦</span> Randevu Paketleri</h2></div><div class="kb-pkg-mount"></div></div>';
    panels.appendChild(pkgSec);
    placeMsg();

    // Yorumlar
    var comments = $('.profile-content.comments', pageContent);
    if (comments) {
      comments.id = 'kb-rev'; comments.classList.add('kb-rev-sec');
      panels.appendChild(comments);
      var revWrap = $('.reviews', comments);
      var revTitle = $('.profile-content-title', comments) || $('h2', comments);
      var sh = document.createElement('div'); sh.className = 'kb-sec-head';
      comments.insertBefore(sh, comments.firstChild);
      if (revTitle) { revTitle.innerHTML = '<span class="sp">✦</span> Danışan Yorumları'; sh.appendChild(revTitle); }
      if (revWrap) {
        $$('.review', revWrap).forEach(decorateOneReview);
        revWrap.classList.add('kb-rev-cap');
        Array.prototype.slice.call(revWrap.children).forEach(function (c) {
          if (!c.classList.contains('review')) { c.classList.add('kb-rev-more'); comments.appendChild(c); }
        });
        var allLink = document.createElement('a'); allLink.className = 'kb-rev-all'; allLink.href = '#';
        allLink.innerHTML = 'Tüm Yorumlar <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 11h11.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4 4.6-4.6H5z"/></svg>';
        allLink.addEventListener('click', function (e) { e.preventDefault(); openReviewsModal(); });
        sh.appendChild(allLink);
      }
    }

    // Son Yazılarım (blog) — panellerin altında, her sekmede görünür
    var blogs = $('.agent-recent-blogs', pageContent);
    if (blogs) { blogs.classList.add('kb-blogs-sec'); wrap.appendChild(blogs); }

    // Mobil sabit bar
    var pImg = $('.ph-photo .profile-image img');
    var apptA = $('.call-card .profile-appointment-btn a');
    var sb = document.createElement('div'); sb.className = 'kb-sticky';
    sb.innerHTML = '<img src="" alt=""><div class="sb-info"><div class="sb-name"></div></div>';
    $('img', sb).src = (pImg && pImg.src) || '/common/user-circle-solid.svg';
    $('.sb-name', sb).textContent = name + ' ile görüşmeye başla';
    var sbBtn = document.createElement('a'); sbBtn.className = 'kb-sb-btn'; sbBtn.href = '#';
    sbBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var first = $('.call-card .cc-actions .cc-btn');
      if (first) first.click(); else goAppointment(apptA);
    });
    sb.appendChild(sbBtn); wrap.appendChild(sb);

    $$('.kb-tab', tabs).forEach(function (t) {
      t.addEventListener('click', function (e) { e.preventDefault(); showPanel(t.getAttribute('href'), true); });
    });

    top.style.display = 'none';
    placePackages();
    showPanel('#kb-pkg', false);
    buildCallButtons();
    buildCallPrice();
    syncStatus();
    H.classList.add('kb-uzman-built');

    // Canlı güncellemeler:
    //  • durum: main.js socket "statusUpdate" → .agent-status class'ını değiştirir
    //  • servis butonları: main.js metin/class'ı günceller
    try {
      new MutationObserver(syncStatus).observe(top, { attributes: true, attributeFilter: ['class'] });
      var tm;
      new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(refresh, 80); })
        .observe(document.getElementById(top.parentNode.id) || top.parentNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
    } catch (e) {}
    [500, 1200, 2500, 4000].forEach(function (d) { setTimeout(refresh, d); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  window.addEventListener('load', function () { build(); setTimeout(build, 600); });
})();



/* ============================================================
   ONLINEFALCAFE — INSTAGRAM "ÇEVRİMİÇİ DESTEK" BUTONU (sağ alt, tüm sayfalar)
   Stil: custom.css → .ofc-ig-support
   ============================================================ */
(function () {
  var IG_URL = 'https://www.instagram.com/onlinefalcafem';
  var LABEL = 'Çevrimiçi Destek';
  function add() {
    if (!document.body || document.querySelector('.ofc-ig-support')) return;
    var a = document.createElement('a');
    a.className = 'ofc-ig-support';
    a.href = IG_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.title = 'Instagram';
    a.setAttribute('aria-label', 'Instagram üzerinden çevrimiçi destek');
    a.innerHTML = '<svg viewBox="0 0 28 28" fill="none" aria-hidden="true">'
      + '<rect x="4" y="4" width="20" height="20" rx="6" stroke="#fff" stroke-width="2.2"/>'
      + '<circle cx="14" cy="14" r="4.6" stroke="#fff" stroke-width="2.2"/>'
      + '<circle cx="19.6" cy="8.4" r="1.4" fill="#fff"/></svg><span></span>';
    a.querySelector('span').textContent = LABEL;
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();


/* ============================================================
   ONLINEFALCAFE — BLOG ETİKETLERİ
   • Etiketleri alfabetik (Türkçe) sıralar
   • İlk LIMIT kadarını gösterir, altına "Daha fazla göster" ekler
   • Seçili etiket (?tags=...) her zaman görünür kalır
   Stil: custom.css → .kb-tags-card
   ============================================================ */
(function () {
  var LIMIT = 20;
  var TITLE = 'Etiketler';
  var MORE = 'Daha fazla göster';
  var LESS = 'Daha az göster';

  function run() {
    var box = document.querySelector('.blog-all-tags');
    if (!box || box.getAttribute('data-kb-tags')) return;
    box.setAttribute('data-kb-tags', '1');

    var coll = (window.Intl && Intl.Collator) ? new Intl.Collator('tr', { sensitivity: 'base', numeric: true }) : null;
    function name(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
    function cmp(a, b) { var x = name(a), y = name(b); return coll ? coll.compare(x, y) : x.localeCompare(y, 'tr'); }

    var items = Array.prototype.filter.call(box.children, function (c) { return c.classList.contains('tag-item'); });
    items.sort(cmp).forEach(function (it) { box.appendChild(it); });

    // seçili etiket: platformun class'ı (selectedBlogTag) ya da URL'deki ?tags=
    var cur = '';
    try { cur = new URLSearchParams(location.search).get('tags') || ''; } catch (e) {}
    items.forEach(function (it) {
      if (cur && (coll ? coll.compare(name(it), cur) === 0 : name(it) === cur)) it.classList.add('kb-tag-active');
    });

    // kart
    var card = document.createElement('div');
    card.className = 'kb-tags-card';
    var title = document.createElement('h2');
    title.className = 'kb-tags-title';
    title.textContent = TITLE;
    box.parentNode.insertBefore(card, box);
    card.appendChild(title);
    card.appendChild(box);

    if (items.length > LIMIT) {
      items.forEach(function (it, i) {
        var active = it.classList.contains('selectedBlogTag') || it.classList.contains('kb-tag-active');
        if (i >= LIMIT && !active) it.classList.add('kb-tag-extra');
      });
      var hidden = items.filter(function (it) { return it.classList.contains('kb-tag-extra'); }).length;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kb-tags-more';
      btn.setAttribute('aria-expanded', 'false');
      function label(open) { btn.textContent = open ? LESS : MORE + ' (' + hidden + ')'; }
      label(false);
      card.classList.add('kb-tags-collapsed');
      btn.addEventListener('click', function () {
        var open = card.classList.toggle('kb-tags-collapsed') === false;
        btn.setAttribute('aria-expanded', String(open));
        label(open);
      });
      card.appendChild(btn);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
