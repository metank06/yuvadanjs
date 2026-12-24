jQuery(function ($) {
  var parts = window.location.pathname.split('/').filter(Boolean);

  // Sadece blog DETAY sayfası: path'te "blog" var VE sonrasında bir slug var
  var blogIdx = parts.indexOf('blog');
  if (blogIdx === -1 || blogIdx === parts.length - 1) return;

  var slug = parts[blogIdx + 1];  // blog'dan sonraki parça = detay slug'ı

  var utm = {
    utm_source: 'fitkulturblog',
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



/* ============================================================
   FİT KÜLTÜR — Loader kontrolü  (v2)
   Panel: Özel JS alanına, tags bloklarının DIŞINA (ayrı <script> bloğu)

   v2 değişiklikleri:
   - Tıklama dinleyicisi capture -> bubble fazına alındı
   - e.defaultPrevented ile AJAX linkleri otomatik dışlanıyor
     (get-appointment-v2, phone-call, video-call, write-message,
      payment-options, toggle-inline-form ... hepsi tek kontrolle)
   - Perde takılırsa 2.5sn sonra kendini açıyor
   ============================================================ */

(function () {

    if (window.__fitLoader) return;
    window.__fitLoader = true;

    var html = document.documentElement;
    var stuckTimer = null;

    function hide() {
        clearTimeout(stuckTimer);
        html.classList.add('page-loaded');
    }

    function show() {
        html.classList.remove('page-loaded');
        // Navigasyon bir sebeple gerçekleşmezse ekran beyaz kilitlenmesin
        clearTimeout(stuckTimer);
        stuckTimer = setTimeout(hide, 2500);
    }

    /* --- 1) Tam yükleme sonrası perdeyi kaldır -------------------- */
    function afterLoad() { setTimeout(hide, 200); }

    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad);

    setTimeout(hide, 5000);   // ilk yükleme güvenlik ağı


    /* ============================================================
       2) OPSİYONEL — Sayfa geçişlerinde loader'ı geri göster
       İstemiyorsan bu bloğu sil.
       ============================================================ */

    document.addEventListener('click', function (e) {

        /* AJAX / modal / toggle handler'ı navigasyonu iptal ettiyse çık.
           Bubble fazında olduğumuz için element handler'ları bizden önce
           çalışmış oluyor ve bu kontrol güvenilir. */
        if (e.defaultPrevented) return;

        var a = e.target.closest ? e.target.closest('a') : null;
        if (!a) return;

        // Değiştirici tuşlar / orta tık: yeni sekmede açılır
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

        var href = a.getAttribute('href');
        if (!href) return;

        if (a.target === '_blank') return;
        if (a.hasAttribute('download')) return;
        if (href.charAt(0) === '#') return;                  // sayfa içi bağlantı
        if (/^(mailto:|tel:|javascript:|whatsapp:)/i.test(href)) return;

        // Bootstrap 5 tetikleyicileri (bu sayfada bootstrap.bundle yüklü)
        if (a.hasAttribute('data-bs-toggle')) return;
        if (a.getAttribute('role') === 'button') return;

        // Sadece aynı origin
        var url;
        try { url = new URL(a.href, location.href); } catch (err) { return; }
        if (url.origin !== location.origin) return;

        // Aynı sayfanın farklı bir kısmına atlıyorsa perde açma
        if (url.pathname === location.pathname &&
            url.search === location.search) return;

        show();
    }, false);   /* <- bubble fazı. capture (true) OLMAMALI. */

    /* Geri/ileri tuşu ile cache'ten dönüşte perde açık kalmasın */
    window.addEventListener('pageshow', function (e) {
        if (e.persisted) hide();
    });

})();



/* Misafir kullanıcıda paket kartlarına "Satın Al" butonu bas -> /login'e yönlendir */
(function () {
  if (window.__fitGuestBuyBtn) return;   // idempotency guard
  window.__fitGuestBuyBtn = true;

  function render() {
    var ret = encodeURIComponent(location.pathname + location.search);

    $('.item.gtm-package-item .item-action').each(function () {
      var $action = $(this);

      if ($action.data('fitGuestDone')) return;
      // Sadece login uyarısı basılmış kartlara dokun (yani misafir durumundakilere)
      if (!$action.find('.alert-info a[href*="/login"]').length) return;

      $action.data('fitGuestDone', true);
      $action.html(
        '<a class="fit-p fit-color-2 fit-button fit-bg-mor fit-guest-buy" href="/login?return=' +
        ret + '">SATIN AL</a>'
      );
    });
  }

  $(function () {
    render();

    // Kartlar özel JS ile .fit-abonelik-top içine taşındığı için kısa süre izle
    var target = document.querySelector('.packages');
    if (!target || !window.MutationObserver) return;

    var obs = new MutationObserver(render);
    obs.observe(target, { childList: true, subtree: true });
    setTimeout(function () { obs.disconnect(); }, 5000);
  });
})();

/* ============================================================
   FİT KÜLTÜR — İletişim Sayfası
   /tr-TR/s/iletisim
   Panel: Özel JS alanına, tags bloklarının DIŞINA (ayrı <script> bloğu)
   ============================================================ */

(function () {

    if (window.__fitContactPage) return;   // iki kez çalışmayı engelle
    window.__fitContactPage = true;

    $(function () {

        /* --- Sadece iletişim sayfasında çalış --------------------------
           /tr-TR/s/iletisim ve /s/iletisim ikisini de yakalar         */
        if (!/\/s\/iletisim\/?$/.test(window.location.pathname)) return;

        var $body = $('.page-body');
        if (!$body.length) return;
        if ($body.find('.fit-contact-wp').length) return;   // zaten kurulmuş

        /* --- İskeleti bas ------------------------------------------- */
        $body.append(
            '<div class="fit-contact-wp">' +
                '<div class="fit-contact-head">' +
                    '<h2 class="fit-h2 fit-color-1">Fit Kültür İletişim Formu</h2>' +
                '</div>' +
                '<div class="fit-contact-con">' +
                    '<div class="fit-contact-row">' +

                        /* Sol kolon: iletişim bilgileri */
                        '<div class="fit-contact-col">' +
                            '<div class="fit-contact-content">' +
                                '<div class="fit-contact-box">' +

                                    '<div class="fit-contact-info">' +
                                        '<div class="fit-contact-title">' +
                                            '<div class="fit-contact-icon"><i class="far fa-envelope"></i></div>' +
                                            '<p class="fit-p fit-color-1">E-posta</p>' +
                                        '</div>' +
                                        '<div class="fit-contact-tx">' +
                                            '<p class="fit-p fit-color-3">Sorularınızı, görüş ve önerilerinizi e-posta ile de iletebilirsiniz.</p>' +
                                            '<p class="fit-p fit-color-3"><strong>info@fitkultur.net</strong></p>' +
                                        '</div>' +
                                    '</div>' +

                                    '<div class="fit-contact-info">' +
                                        '<div class="fit-contact-title">' +
                                            '<div class="fit-contact-icon"><i class="fas fa-map-marker-alt"></i></div>' +
                                            '<p class="fit-p fit-color-1">Adres</p>' +
                                        '</div>' +
                                        '<div class="fit-contact-tx">' +
                                            '<p class="fit-p fit-color-3">Tecom Plaza, Kavacık, Muhtar Sokak No:5, 34448 Beykoz/İstanbul</p>' +
                                        '</div>' +
                                    '</div>' +

                                    '<div class="fit-contact-info">' +
                                        '<div class="fit-contact-title">' +
                                            '<a href="https://api.whatsapp.com/send/?phone=905456776882&text&type=phone_number&app_absent=0" target="_blank" rel="noopener">' +
                                                '<div class="fit-contact-icon fit-icon-animasyon"><i class="fab fa-whatsapp"></i></div>' +
                                            '</a>' +
                                            '<p class="fit-p fit-color-1">WhatsApp</p>' +
                                        '</div>' +
                                        '<div class="fit-contact-tx">' +
                                            '<p class="fit-p fit-color-3">7/24 Fit Kültür Destek Birimi ile iletişime geçin. İkona tıklayarak WhatsApp üzerinden hızlıca bağlanabilirsiniz.</p>' +
                                            '<p class="fit-p fit-color-3"><strong>0545 677 68 82</strong></p>' +
                                        '</div>' +
                                    '</div>' +

                                '</div>' +
                            '</div>' +
                        '</div>' +

                        /* Sağ kolon: formun taşınacağı boş kart */
                        '<div class="fit-contact-col">' +
                            '<div class="fit-contact-item"></div>' +
                        '</div>' +

                    '</div>' +
                '</div>' +
            '</div>'
        );

        /* --- Sayfa açıklamasını başlığın altına taşı ---------------- */
        $('.page-header .page-excerpt').appendTo('.fit-contact-head');

        /* --- Formu sağ karta taşı ----------------------------------- */
        $('.form-container.contact-form').appendTo('.fit-contact-item');

        /* --- Etiketleri kaldır, placeholder'ları netleştir ---------- */
        $('#name').attr('placeholder', 'Adınız Soyadınız');
        $('#email').attr('placeholder', 'E-Posta Adresiniz');
        $('#phone').attr('placeholder', 'Telefon Numarası');
        $('#message').attr('placeholder', 'Mesajınız');

        $('label[for="name"], label[for="email"], label[for="phone"], label[for="message"]')
            .css('display', 'none');
    });

})();


$(document).ready(function () {
if(window.location.pathname == '/tr-TR/s/pilates-deneme-dersi'){

if(!$('body').hasClass('loggedIn')){

$('.page > .container').html(`<div class="alert alert-info"><div class="alert-wrapper"><div class="alert-icon"><div class="icon-box"><i class="fas fa-exclamation-circle"></i></div></div><div class="alert-txt"><p>Deneme dersimizden faydalanabilmeniz için web sitemize ücretsiz üye olmanız gerekmektedir. Henüz üye değilseniz <a href="/signup?return=/s/pilates-deneme-dersi">buraya</a> tıklayarak ücretsiz kayıt olabilirsiniz. </p><p>Daha önce kayıt olduysanız hesabınıza <a href="/login?return=/s/pilates-deneme-dersi">buradan</a> giriş yapmanızı rica ederiz.</p></div></div></div>`);
}else {
$('.page > .container').html(` <div class="fit-form-youtube"><div class="fit-form-con"><div class="fit-form-item"><div class="fit-form-items"><div class="fit-form-head"><h2 class="fit-h2 fit-color-1">Fit Kültür kamplarına katılmadan önce küçük bir ön izlemeye ne dersin?  
</h2></div></div><div class="fit-form-items fit-form-padding"><div class="fit-form-video"><div class="fit-form-play"><iframe width="1410" height="793" src="https://www.youtube.com/embed/SLQ6XVR-SSw" title="PİLATES DENEME DERSİ" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div class="fit-inst-bg fit-bg-turkuaz"></div></div><div class="fit-form-content"><div class="fit-form-col"><h5 class="fit-h5 fit-color-1">Fit Kültür kamplarında ay boyunca haftada 4 gün, 45 dakika canlı yayınlarla gerçekleştirilen derslere katılacaksın. </br></br>Peki bu canlı dersler nasıl  geçiyor?</br></br>Burada, seçtiğin kampın bir ders videosunu bulabilirsin.  Bu video, kampın eğitmen yaklaşımını, ders temposunu ve genel  atmosferini anlamanı sağlayacaktır.</h5></div></div></div><div class="fit-form-items"><div class="fit-form-content fit-form-padding"><h4 class="fit-h4 fit-color-1">Ders videosundan keyif aldıysan artık kampa katılmaya hazırsın.</br>
Kamplarda seni canlı derslerden çok daha fazlası bekliyor.</h4> <div class="fit-form-row fit-bg-turkuaz"><div class="fit-form-box"><h5 class="fit-h5 fit-color-1">Kampının Telegram grubu üzerinden sürekli destek ve eğitmene erişim şansı.</h5></div><p><i class="fas fa-plus"></i>&nbsp;</p><div class="fit-form-box"><h5 class="fit-h5 fit-color-1">Seçtiğin kampa özel oluşturulan Telegram grubundan diğer katılımcılarla sürekli iletişim, motivasyon ve destek ortamı</h5></div><p><i class="fas fa-plus"></i>&nbsp;</p><div class="fit-form-box"><h5 class="fit-h5 fit-color-1">Kaçırdığın canlı dersleri istediğin zaman izleyebilmen için kayıtlı ders videoları</h5></div></div><div class="fit-form-button"><a href="/paketler/?tags=pilates" class="fit-form-btn fit-button fit-bg-pink fit-color-2 fit-p fit-bold">Kampa Katıl</a></div></div></div><div class="fit-form-items"></div><div class="fit-form-items"><div class="fit-faq-wp"><div class="fit-faq-container"><h2 class="fit-h2 fit-color-1">Sıkça Sorulan Sorular</h2><div class="accordion"><div class="accordion-item"><button id="accordion-button-1" aria-expanded="false"><span class="accordion-title btn-font fit-p fit-color-1">Deneme dersini izleyenlere özel indirim kuponunu nasıl kullanabilirim?</span><span class="fit-icon" aria-hidden="true"></span></button><div class="accordion-content"><p> İndirim kuponunu nasıl kullanacağını anlatan bu <a href="https://www.youtube.com/shorts/IxbZigClc3w" class="youtube-link">videoyu izleyebilirsin.</a> <span class="fit-bold">Kupon Kodun: DENEME10</span> </p></div><button id="accordion-button-2" aria-expanded="false"><span class="accordion-title btn-font fit-p fit-color-1">Kampı satın aldım, derslere nereden erişeceğim? </span><span class="fit-icon" aria-hidden="true"></span></button><div class="accordion-content"> <p>Yapılacak her canlı dersin linki Telegram grubundan katılımcılarla paylaşılacak. İletilen linke tıklaman yeterli. </p></div><button id="accordion-button-3" aria-expanded="false"><span class="accordion-title btn-font fit-p fit-color-1">Telegram grubuna nasıl katılacağım?  </span><span class="fit-icon" aria-hidden="true"></span></button><div class="accordion-content"><p>Kampı satın aldıktan sonra sana gönderilen e-postadaki butona tıklayarak Telegram grubuna katılabilirsin. Spam klasörünü de kontrol etmeyi unutma.</p></div><button id="accordion-button-4" aria-expanded="false"><span class="accordion-title btn-font fit-p fit-color-1">Sorularım var, size nasıl ulaşabilirim?</span><span class="fit-icon" aria-hidden="true"></span></button><div class="accordion-content"><p> Sorularınız için Whatsapp hattımıza mesaj gönderebilirsin. Aklındaki sorulara cevap vermek için buradayız.</p></div></div></div></div></div></div></div></div><div id="videoModal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.7); justify-content:center; align-items:center;"><div style="position:relative; width:80%; max-width:800px;"><span id="closeModal" style="position:absolute; top:-30px; right:0; color:#fff; cursor:pointer; font-size:20px;">Kapat ✖</span><iframe width="100%" height="450" src="https://www.youtube.com/embed/IxbZigClc3w" title="Use of Discount Coupon." frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></div></div>`);
}
}
});

$(document).ready(function() {
    const urlParams = new URLSearchParams(window.location.search);
    const tagsParam = urlParams.get('tags');
    
    if (tagsParam) {
        $('div.coupon-use-btn a').each(function() {
            const $this = $(this);
            let href = $this.attr('href');
            
            if (href) {
                // Mevcut href'ye tags parametresini ekle
                const separator = href.includes('?') ? '&' : '?';
                $this.attr('href', href + separator + 'tags=' + encodeURIComponent(tagsParam));
            }
        });
    }



});





function toggleKalca() {
            let cinsiyet = document.getElementById("cinsiyet").value;
            let kalcaDiv = document.getElementById("kalcaDiv");

            if (cinsiyet === "kadin") {
                kalcaDiv.classList.remove("hidden");
            } else {
                kalcaDiv.classList.add("hidden");
            }
        }

$(document).ready(function() {
$('.package-payment-options').css('display', 'block');
$('a[onclick].btn-primary-package').hide();
$('a[data-package-action-type="cc"].btn-primary-package').text('Satın Al');


function vucutKitleEndeksi() {
    let kilo = parseFloat(document.getElementById("kilo").value);
    let boy = parseFloat(document.getElementById("boy").value) / 100; // cm'yi metreye çeviriyoruz
    
    if (!isNaN(kilo) && !isNaN(boy) && boy > 0) {
        let bmi = kilo / (boy * boy);
        let htmlContent = `
            <h2 class="sonuch2" style="font-family: 'Poppins'; font-weight: 700; font-size: 26px; color: #4f0554; margin: 0;">Vücut Kitle Endeksi </h2>
            <h2 class="resulth2" style="font-size: 90px; margin: 0; line-height: 90px; color: #4f0554;">${bmi.toFixed(2)}</h2>
            <ul>
                <li>18.5’in altı: Zayıf</li>
                <li>18.5 - 24.9: Normal kilo</li>
                <li>25 - 29.9: Fazla kilolu</li>
                <li>30 - 34.9: 1. derece obez</li>
                <li>35 - 39.9: 2. derece obez</li>
                <li>40 ve üzeri: 3. derece (morbid) obez</li>
            </ul>
        `;
        $(".hy-gym-box-l.hesaplamalar").html(htmlContent);
    } else {
        alert("Lütfen geçerli bir boy ve kilo değeri girin.");
    }
}

function tdeeHesapla() {
    let bmr = parseFloat(document.getElementById("bmr").value);
    let aktivite = document.getElementById("aktivite").value;
    let carpimFaktoru = {
        "hareketsiz": 1.2,
        "az-aktif": 1.375,
        "orta-aktif": 1.55,
        "cok-aktif": 1.725,
        "asiri-aktif": 1.9
    };
    
    if (!isNaN(bmr) && carpimFaktoru[aktivite]) {
        let sonuc = bmr * carpimFaktoru[aktivite];
let htmlContent = `
        <h2 class="sonuch2" style="font-family: 'Poppins'; font-weight: 700; font-size: 26px; color: #4f0554; margin: 0;">
            Bazal Metabolizma Hızı
        </h2>
        <h2 class="resulth2" style="font-size: 90px; margin: 0; line-height: 110px; color: #4f0554;">
             ${sonuc.toFixed(2)}<br>kcal/gün
        </h2>
        <a href="/uzmanlar" class="hy-gym-btn" style="margin-top:25px;">Eğitmenle Planını Oluştur</a>
    `;
    
    $(".hy-gym-box-l.hesaplamalar").html(htmlContent);
    } else {
        alert("Lütfen geçerli bir BMR değeri girin.");
    }
}

function calculateBMR() {
            const gender = document.getElementById("cinsiyet").value;
            const height= parseFloat(document.getElementById("boy").value);
            const weight = parseFloat(document.getElementById("kilo").value);
            const age = parseInt(document.getElementById("yas").value);
            let aktivite = document.getElementById("aktivite").value;
			let carpimFaktoru = {
				"hareketsiz": 1.2,
				"az-aktif": 1.375,
				"orta-aktif": 1.55,
				"cok-aktif": 1.725,
				"asiri-aktif": 1.9
			};
            let bmr;

            if (gender === "erkek") {
                bmr = 88.36 + (13.4 * weight) + (4.8 * height) - (5.7 * age);
            } else {
                bmr = 447.6 + (9.2 * weight) + (3.1 * height) - (4.3 * age);
            }
			
			tdeeSonuc = bmr * carpimFaktoru[aktivite];

let htmlContent = `<div>
        <h2 class="sonuch2" style="font-family: 'Poppins'; font-weight: 700; font-size: 26px; color: #4f0554; margin: 0;">
            Bazal Metabolizma Hızı
        </h2>
        <h2 class="resulth2" style="font-size: 70px; margin: 0; line-height: 80px; color: #4f0554;">
             ${bmr.toFixed(2)}<br>kcal/gün
        </h2>
		</div>
		<div>
        <h2 class="sonuch2" style="font-family: 'Poppins'; font-weight: 700; font-size: 26px; color: #4f0554; margin: 0;">
            TDEE
        </h2>
        <h2 class="resulth2" style="font-size: 70px; margin: 0; line-height: 80px; color: #4f0554;margin-bottom:25px;">
             ${tdeeSonuc.toFixed(2)}<br>kcal/gün
        </h2>
        <a href="/uzmanlar" class="hy-gym-btn" style="margin-top:25px;">Eğitmenle Planını Oluştur</a>
		</div>
    `;
    
    $(".hy-gym-box-l.hesaplamalar").html(htmlContent);



        }


        function toggleKalca() {
            let cinsiyet = document.getElementById("cinsiyet").value;
            let kalcaDiv = document.getElementById("kalcaDiv");

            if (cinsiyet === "kadin") {
                kalcaDiv.classList.remove("hidden");
            } else {
                kalcaDiv.classList.add("hidden");
            }
        }

        function hesapla() {
            let cinsiyet = document.getElementById("cinsiyet").value;
            let bel = parseFloat(document.getElementById("bel").value) / 2.54;
            let boyun = parseFloat(document.getElementById("boyun").value) / 2.54;
            let boy = parseFloat(document.getElementById("boy").value) / 2.54;
            let kalca = parseFloat(document.getElementById("kalca").value) / 2.54;

            if (isNaN(bel) || isNaN(boyun) || isNaN(boy) || (cinsiyet === "kadin" && isNaN(kalca))) {
                alert("Lütfen tüm alanları doldurun!");
                return;
            }

            let yagYuzdesi;

            if (cinsiyet === "kadin") {
                yagYuzdesi = 163.205 * Math.log10(bel + kalca - boyun) - 97.684 * Math.log10(boy) - 78.387;
            } else {
                yagYuzdesi = 86.010 * Math.log10(bel - boyun) -70.041 * Math.log10(boy) + 36.76;
            }

let htmlContent = `
        <h2 class="sonuch2" style="font-family: 'Poppins'; font-weight: 700; font-size: 26px; color: #4f0554; margin: 0;">
            Vücut Yağ Oranı
        </h2>
        <h2 class="resulth2" style="font-size: 90px; margin: 0; line-height: 90px; color: #4f0554;">%
            ${yagYuzdesi.toFixed(2)}
        </h2>
        <span>Kadınlarda: %20-%25 arası ideal kabul edilir.</span>
		<span>Erkeklerde: %15-%20 arası ideal kabul edilir.</span>
        <a href="/uzmanlar" class="hy-gym-btn">Eğitmenle Planını Oluştur</a>
    `;
    
    $(".hy-gym-box-l.hesaplamalar").html(htmlContent);

        }

$(document).on("click", "#hesaplaBtn", hesapla);
    $(document).on("click", "#vucutkitlehesapla", vucutKitleEndeksi);
    $(document).on("click", "#bazalhesapla", calculateBMR);
$(document).on("click", "#tdeehesapla", tdeeHesapla);

  
});

    $(document).ready(function(){
        // Kupon Kullanımı butonuna tıklanınca popup aç
        $(".kupon-kullan").click(function(){
            $(".popup-overlay1").fadeIn(); // Popup göster
        });

        // Kapat butonuna tıklanınca popup kapanır
        $(".kupon-kapat").click(function(){
            $(".popup-overlay1").fadeOut(); // Popup gizlenir
        });
    });

$(document).ready(function() {

$('a.btn.more').text('Tümünü Görüntüle');
$('#message').attr('placeholder','Mesajınız');

if(window.location.pathname == '/s/kamplar'){

$('.page .container').css('max-width','100%');
$('.page-content').css('padding','0');

}

if(window.location.pathname == '/s/kurumsal'){
      
$('.page .container').css('max-width','100%');
$('.page-content').css('padding','0');
$('.page-excerpt').css('display','none');
$('.page-title').css('display','none');
$('.form-container').appendTo('.fit-contact-form');

$('#email').attr('placeholder','Şirket Adınız');


}



if(window.location.pathname == '/s/havale'){

$('#contact-form').children().eq(6).find('label').css('display', 'block');

$('.page').css({
    'background-color': 'transparent',
    'background-image': 'url(https://fitkultur.gurulize.com/images/202512/312_1920x1080.png)',
    'background-size': 'cover',
    'background-repeat': 'no-repeat',
    'background-position': 'center'
});

}

document.querySelectorAll(".footer-toggle").forEach(toggle => {
  toggle.addEventListener("click", () => {
    const list = toggle.nextElementSibling;
    list.classList.toggle("active");
    toggle.classList.toggle("open");
  });
});


    });

$(document).ready(function () {

  if (window.location.pathname === "/signup") {
  
$('.user-form.register').prepend('<div class="fit-signup-wp"><div class="fit-signup-con"><div class="fit-signup-title"><h2 class="fit-h2 fit-color-1">Kayıt Ol!</h2><p class="fit-p fit-color-3">Hadi, çabuk ol ve Fit Kültür’e dahil ol. Seninle birlikte hareket etmek isteyen kişilere online olarak ulaş!</p></div></div></div>');

$('#name').attr('placeholder','Adınız');
$('#email').attr('placeholder','E-posta Adresiniz');
$('#password').attr('placeholder','Parola');
$('#password-repeat').attr('placeholder','Parola Tekrar');
$('.like-button').prepend('<div class="google-favicon"><img src="/images/202510/247_70x70.png"/></div>');


  }

 if (window.location.pathname === "/profile") {

      $('.purchases-tab-href').text('Online Paketler');
      $('.inline-submit button').text('Gönder');

}

  if (window.location.pathname === "/login") {
  
$('.user-form.login').prepend('<div class="fit-signup-wp"><div class="fit-signup-con"><div class="fit-signup-title"><h2 class="fit-h2 fit-color-1">Giriş Yap</h2></div></div></div>');


$('#email').attr('placeholder','E-posta Adresiniz');
$('#password').attr('placeholder','Parola');


$('.like-button').prepend('<div class="google-favicon"><img src="/images/202510/247_70x70.png"/></div>');

  }

});

$(document).ready(function() {

let speed = 0.5; // px/frame -> hızı buradan değiştir (ör: 0.5 = yavaş, 3 = hızlı)
let slider = document.getElementById("instSlider");
if (!slider) return; // slider olmayan sayfalarda hata vermesin
let pos = 0;
let paused = false;

// Kaydırma animasyonu
function animate() {
  if (!paused) {
    pos -= speed;
    if (Math.abs(pos) >= slider.scrollWidth / 2) {
      pos = 0; // sonsuz döngü
    }
    slider.style.transform = `translateX(${pos}px)`;
  }
  requestAnimationFrame(animate);
}
animate();

// Mouse üzerine gelince durdur
slider.parentElement.addEventListener("mouseenter", () => paused = true);
slider.parentElement.addEventListener("mouseleave", () => paused = false);

});

$(document).ready(function() {
    $('.stripe-fitkultur').on('click', function(e) {
        if (!$('body').hasClass('loggedIn')) {
            e.preventDefault();
            
            const returnUrl = $(this).attr('href');
            const alertHtml = `<div class="alert alert-info">Paketlerimizden faydalanabilmek için <strong><a href="/login?return=${returnUrl}">üye girişi</a></strong> yapmanız gerekmektedir. Lütfen giriş yapıp tekrar deneyin!</div>`;

$('.page').addClass('flex');
$('.page').css('justify-content','center');
$('.page').css('align-items','center');
$('.page .container').css('max-width','1140px');

            
            $('.page .container').html(alertHtml);
 $('html, body').animate({ scrollTop: 0 }, 500);
        }
    });
});

$(document).ready(function() {

$('.svelte-1bnisx4 .wrapper').addClass('fit-kod-none');
});

 (function () {
        var options = {
            whatsapp: "905456776882", // WhatsApp numarası
            call_to_action: "Merhaba, nasıl yardımcı olabilirim?", // Görüntülenecek yazı
            position: "right", // Sağ taraf için 'right' sol taraf için 'left'
        };
        var proto = document.location.protocol, host = "getbutton.io", url = proto + "//static." + host;
        var s = document.createElement('script'); s.type = 'text/javascript'; s.async = true; s.src = url + '/widget-send-button/js/init.js';
        s.onload = function () { WhWidgetSendButton.init(host, proto, options); };
        var x = document.getElementsByTagName('script')[0]; x.parentNode.insertBefore(s, x);
    })();

$(document).ready(function(){
const items = document.querySelectorAll(".accordion button");

function toggleAccordion() {
  const itemToggle = this.getAttribute('aria-expanded');
  
  for (i = 0; i < items.length; i++) {
    items[i].setAttribute('aria-expanded', 'false');
  }
  
  if (itemToggle == 'false') {
    this.setAttribute('aria-expanded', 'true');
  }
}

items.forEach(item => item.addEventListener('click', toggleAccordion));
});

$(document).ready(function () {

    $(".youtube-link").on("click", function (e) {
        e.preventDefault(); 

        let url = $(this).attr("href");

        
        let videoId = url.split("v=")[1];
        let embedUrl = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";

        $("#youtubeFrame").attr("src", embedUrl);
        $("#videoModal").css("display", "flex");
    });

    $("#closeModal, #videoModal").on("click", function () {
        $("#videoModal").hide();
        $("#youtubeFrame").attr("src", ""); 
    });

});

$(document).ready(function () {

	if (window.location.pathname === "/paketler/" &&
        new URLSearchParams(window.location.search).get("tags") === "esneklik") {

		$('.fit-abonelik-wrapper').append('<div class="fit-camp-deneme-ders"><div class="fit-camp-content"><div class="fit-camp-price"><div class="fit-camp-text"><p class="fit-p fit-color-1">Satın almadan önce <span>Esneklik ve Düşük Yoğunluklu Egzersiz Kampı</span> nı deneyimlemek ister misiniz?<br>Kayıtlı deneme dersini izleyerek, derslerin nasıl geçtiğini görün!</p></div><div class="fit-camp-box fit-bg-mor"><a href="/s/esneklik-deneme-dersi"><span class="fit-h4 fit-color-2">Ücretsiz Deneme Dersi</span></a></div></div></div></div>');
 }
		if (window.location.pathname === "/paketler/" &&
        new URLSearchParams(window.location.search).get("tags") === "pilates") {

		$('.fit-abonelik-wrapper').append('<div class="fit-camp-deneme-ders"><div class="fit-camp-content"><div class="fit-camp-price"><div class="fit-camp-text"><p class="fit-p fit-color-1">Satın almadan önce <span>Online Pilates Kampı</span> nı deneyimlemek ister misiniz?<br>Kayıtlı deneme dersini izleyerek, derslerin nasıl geçtiğini görün!</p></div><div class="fit-camp-box fit-bg-mor"><a href="/s/pilates-deneme-dersi"><span class="fit-h4 fit-color-2">Ücretsiz Deneme Dersi</span></a></div></div></div></div>');
 }
		if (window.location.pathname === "/paketler/" &&
        new URLSearchParams(window.location.search).get("tags") === "online") {

		$('.fit-abonelik-wrapper').append('<div class="fit-camp-deneme-ders"><div class="fit-camp-content"><div class="fit-camp-price"><div class="fit-camp-text"><p class="fit-p fit-color-1">Satın almadan önce <span>Online Fitness Kampı</span> nı deneyimlemek ister misiniz?<br>Kayıtlı deneme dersini izleyerek, derslerin nasıl geçtiğini görün!</p></div><div class="fit-camp-box fit-bg-mor"><a href="/s/deneme-dersi"><span class="fit-h4 fit-color-2">Ücretsiz Deneme Dersi</span></a></div></div></div></div>');
 }
		if (window.location.pathname === "/paketler/" &&
        new URLSearchParams(window.location.search).get("tags") === "50yas") {

		$('.fit-abonelik-wrapper').append('<div class="fit-camp-deneme-ders"><div class="fit-camp-content"><div class="fit-camp-price"><div class="fit-camp-text"><p class="fit-p fit-color-1">Satın almadan önce <span>60+ Sağlıklı Yaş Alma Grubunu</span> deneyimlemek ister misiniz?<br>Kayıtlı deneme dersini izleyerek, derslerin nasıl geçtiğini görün!</p></div><div class="fit-camp-box fit-bg-mor"><a href="/s/60-yas-deneme-dersi"><span class="fit-h4 fit-color-2">Ücretsiz Deneme Dersi</span></a></div></div></div></div>');
 }
});

$(document).ready(function () {

if (window.location.pathname === "/blog") {
$('.list.flex.order-flex-list')
  .css({
    'flex-direction': 'row-reverse',
    'justify-content': 'flex-end'
  })
  .children(':first-child')
  .hide();
}
});

$(document).ready(function () {
    $('.info-value').each(function () {
        var text = $(this).text().trim();

        if (text === 'Ücretsiz Online Deneme Kampı') {

            var newContent = `
                <div class="extra-info" style="margin-top:8px;">
                    Online Ücretsiz Deneme Kampı kaydınız alınmıştır.<br><br>
                    <strong>Gruba katılım bağlantı linki e-posta adresinize gönderilmiştir.</strong><br><br>
                    Link üzerinden katılım sağlayabilirsiniz.<br><br>
                    Lütfen <strong>kayıtlı mail adresinize gelen e-postayı kontrol ederek grubumuza katılım sağlayınız.</strong>
                </div>
            `;

            $(this).append(newContent);
        }
    });
});

$(document).ready(function () {
    if (window.location.pathname === "/tr-TR/payment/event/uc/12") {
        $('.alert.alert-info').html(
            'Üyeliğiniz varsa <a class="login__hover" href="/tr-TR/login">Üye girişi</a> yapmanız gerekmektedir. Henüz üye değilseniz <a class="login__hover" href="/tr-TR/signup">Kaydol</a> seçeneğini kullanarak kolayca yeni bir hesap oluşturabilirsiniz.'
        );
    }
});


$(document).ready(function () {

	$('.header').prepend('<div class="header-massage"><span class="kupon-kullan">Kuponumu nasıl kullanırım?</span> <i class="fas fa-arrow-right"></i></p></div><div class="popup-overlay1"><div class="popup-content1"><p class="kupon-text">Üye olduktan sonra profilinizde yer alan <span>"Kuponlar"</span> menüsüne girin, kupon kodunuzu ilgili alana yazıp <span>"Gönder"</span> butonuna tıklayarak hesabınıza tanımlayın; ardından online ders almak istediğiniz sayfada ya da eğitmen profilinde paket satın almadan önce <span>"Kuponlar"</span>butonuna tıklayarak kupon kodunuzu uygulamanız gerekmektedir.</p><button class="kupon-kapat">Kapat</button></div></div>');
    // Popup aç
    $(document).on('click', '.kupon-kullan', function () {
        $('.popup-overlay1').fadeIn(200);
    });

    // Kapat butonu ile kapat
    $(document).on('click', '.kupon-kapat', function () {
        $('.popup-overlay1').fadeOut(200);
    });

    // Overlay (arka plan) tıklanınca kapat
    $(document).on('click', '.popup-overlay1', function () {
        $(this).fadeOut(200);
    });

    // Popup içeriğine tıklanınca kapanmayı engelle
    $(document).on('click', '.popup-content1', function (e) {
        e.stopPropagation();
    });

});

(function () {
  var AY = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  var SEL = '#user-reviews .review, #reviewsModal .review';

  // "2026-10-04 09:59:07" → "4 Ekim 2026"
  function formatDate(el) {
    var m = el.textContent.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) el.textContent = (+m[3]) + ' ' + AY[+m[2] - 1] + ' ' + m[1];
  }

  // Görünür kartta metin 5 satırı aşıyor mu?
  function check(card) {
    var text = card.querySelector('.review-comment');
    var btn  = card.querySelector('.review-more');
    if (!text || !btn || card.classList.contains('is-expanded') || !text.offsetParent) return;
    btn.hidden = text.scrollHeight <= text.clientHeight + 2;
  }

  function setup(card) {
    if (card.dataset.clampReady) return;
    var text = card.querySelector('.review-comment');
    if (!text) return;
    card.dataset.clampReady = '1';

    var date = card.querySelector('.review-date');
    if (date) formatDate(date);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'review-more';
    btn.textContent = 'Devamını oku';
    btn.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = card.classList.toggle('is-expanded');
      btn.textContent = open ? 'Daha az göster' : 'Devamını oku';
      btn.setAttribute('aria-expanded', open);
    });
    text.insertAdjacentElement('afterend', btn);
  }

  var pending = false;
  function run() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      document.querySelectorAll(SEL).forEach(function (c) { setup(c); check(c); });
    });
  }

  function init() {
    run();
    // Modal açılınca / yorumlar AJAX ile gelince yeniden çalış
    new MutationObserver(run).observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style']
    });
    window.addEventListener('resize', run);
    window.addEventListener('load', run);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
  }

  // Dosya <head> içinde yüklense bile sayfa hazır olunca başla
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* =========================================================
   UZMANLAR SAYFASI – ÜST VE ALT SEO İÇERİĞİ
   ========================================================= */
(function () {
  // Sadece liste sayfasında çalış: /uzmanlar veya /tr-TR/uzmanlar (profil sayfalarında değil)
  if (!/^\/(?:[a-z]{2}-[A-Z]{2}\/)?uzmanlar\/?$/.test(location.pathname)) return;

  var CONFIG = {
    listSelector: '',                      // Uzman kartlarını saran kutu. Boşsa otomatik bulunur.
    topContainer: '.page-content.agents',  // Üst içerik bu kutunun en başına eklenir
    kampLinkText: 'Online Kamplar'
  };

  /* ---------- Yardımcılar ---------- */
  function slugify(s) {
    var map = { 'ı':'i','İ':'i','ğ':'g','Ğ':'g','ü':'u','Ü':'u','ş':'s','Ş':'s','ö':'o','Ö':'o','ç':'c','Ç':'c' };
    return s.replace(/[ıİğĞüÜşŞöÖçÇ]/g, function (c) { return map[c]; })
            .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function norm(s) { return (s || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim(); }

  function expertLinks() {
    return [].slice.call(document.querySelectorAll('a[href*="/uzmanlar/"]')).filter(function (a) {
      if (a.closest('header, footer, nav, .fk-seo')) return false;
      return /\/uzmanlar\/[^\/]+$/.test(a.pathname.replace(/\/+$/, ''));
    });
  }

  function findList(links) {
    if (CONFIG.listSelector) return document.querySelector(CONFIG.listSelector);
    if (!links.length) return null;
    var el = links[0].parentElement;
    while (el && el !== document.body) {
      if (links.every(function (a) { return el.contains(a); })) return el;
      el = el.parentElement;
    }
    return null;
  }

  // Liste + hemen arkasındaki sayfalama / "daha fazla" alanı
  function lastBlock(list) {
    var after = list, next = list.nextElementSibling;
    while (next && (next.matches('.pagination, [class*="paginat"], [class*="load-more"]') ||
                    next.querySelector('.pagination, [class*="paginat"], [class*="load-more"]'))) {
      after = next; next = next.nextElementSibling;
    }
    return after;
  }

  /* ---------- İçerik ---------- */
  function build(links) {
    // İsmi sayfadaki profil linkiyle eşleştir; bulamazsa düz metin bırak
    function x(name) {
      var slug = slugify(name), n = norm(name), hit = null;
      for (var i = 0; i < links.length && !hit; i++) {
        var a = links[i], path = a.pathname.replace(/\/+$/, '');
        if (path.slice(-slug.length - 1) === '/' + slug) hit = a;
      }
      for (var j = 0; j < links.length && !hit; j++) {
        if (norm(links[j].textContent).indexOf(n) > -1 || norm(links[j].title).indexOf(n) > -1) hit = links[j];
      }
      return hit ? '<a class="fk-seo-expert" href="' + hit.getAttribute('href') + '">' + name + '</a>' : name;
    }

    var kamp = [].slice.call(document.querySelectorAll('a')).filter(function (a) {
      return norm(a.textContent) === norm(CONFIG.kampLinkText);
    })[0];
    var kampText = 'online kamp gruplarımıza';
    var kampHtml = kamp ? '<a href="' + kamp.getAttribute('href') + '">' + kampText + '</a>' : kampText;

    var intro =
      '<p class="fk-seo-lead">FitKültür\'de sertifikalı fitness antrenörleri, pilates ve yoga eğitmenleri ve diyetisyenlerle canlı, görüntülü birebir ders alabilirsin. Hedefini belirle: kilo vermek, kas kazanmak, postürünü düzeltmek, hamilelikte güvenle hareket etmek ya da beslenmeni düzene sokmak. Sonra eğitmenlerin uzmanlık alanlarını ve danışan yorumlarını incele, takviminden sana uygun saati seç. Dersler evinden, çoğunlukla ekipman gerektirmeden yapılır.</p>';

    var top = '<section id="fk-experts-intro" class="fk-seo fk-seo-intro">' +
      '<h1>Online Fitness, Pilates ve Yoga Eğitmenleri</h1>' + intro + '</section>';

    var bottom =
      '<section id="fk-experts-seo" class="fk-seo fk-seo-content">' +

        '<div class="fk-seo-block">' +
          '<h2>Online Birebir Özel Ders Nedir?</h2>' +
          '<p>Online birebir özel ders, bir eğitmenle görüntülü görüşme üzerinden canlı ve yalnızca sana özel yapılan antrenmandır. Eğitmen seviyeni, hedefini ve varsa sağlık durumunu dikkate alarak programı hazırlar. Ders sırasında hareketlerini kameradan izler ve formunu anında düzeltir. Spor salonundaki kişisel antrenör deneyiminin aynısını, yol ve zaman kaybı olmadan evinde yaşarsın.</p>' +
        '</div>' +

        '<div class="fk-seo-block">' +
          '<h2>Uzmanlık Alanlarına Göre Eğitmenlerimiz</h2>' +
          '<div class="fk-seo-cards">' +
            '<div class="fk-seo-card"><h3>Online Fitness ve Kuvvet Antrenörleri</h3>' +
              '<p>Yağ yakımı, kas gelişimi ve kondisyon için kişiye özel antrenman programları. ' + x('Miraç Mert Görgü') + ' hipertrofi ve kuvvet antrenmanında, ' + x('Devrim Akbulaklı') + ' fonksiyonel antrenman ve kilo yönetiminde uzmanlaşmıştır. ' + x('Sezgin Kanıt') + ' fonksiyonel çalıştırma prensibiyle, ' + x('Nimet Bozkoç') + ' ise seviyene göre ilerleyen birebir programlarla çalışır. ' + x('Mustafa Fatih Özkan') + ' postür analizi ve düzeltici egzersizleri kuvvet antrenmanıyla birleştirir.</p></div>' +
            '<div class="fk-seo-card"><h3>Online Pilates Eğitmenleri</h3>' +
              '<p>Core gücü, postür ve esneklik için mat ve reformer temelli pilates dersleri. ' + x('Kübra Demir') + ' mat ve reformer pilatesinde, ' + x('Gizem Akkök') + ' hamilelik pilatesinde deneyimlidir. ' + x('Tugay Çakar') + ' skolyoz ve omurga sağlığına yönelik egzersizlerde uzmandır. ' + x('Oya Ünal') + ', ' + x('Esin Bağcı') + ', ' + x('Bora Köse') + ', ' + x('Ali Rıza Doğan') + ', ' + x('Caner Hıdımoğlu') + ' ve ' + x('Aybüke Özkan') + ' pilatesi fitness ile harmanlayan programlar sunar.</p></div>' +
            '<div class="fk-seo-card"><h3>Online Yoga Eğitmenleri</h3>' +
              '<p>Esneklik, denge ve zihinsel rahatlama için yoga dersleri. ' + x('Mine Özgen') + ' hatha, yin, hamile ve postpartum yogasında uzmanlaşmış bir eğitmen ve doula\'dır. ' + x('Elif Öncel') + ' ashtanga vinyasa pratiğini hamile yogası ve yüz yogasıyla destekler. ' + x('Berna Sönmez') + ' kişiye özel birebir yoga dersleri verir. ' + x('Julie Heinen') + ' ise yogayı fonksiyonel antrenmanla birleştirir.</p></div>' +
            '<div class="fk-seo-card"><h3>Online Diyetisyenler</h3>' +
              '<p>Antrenmanın sonuç vermesi için beslenme de önemli. ' + x('Ayşe Korkmaz') + ' 25 yılı aşkın klinik ve kurumsal beslenme deneyimiyle, ' + x('Şeyma Atasoy') + ' ise sporcu beslenmesi alanındaki uzmanlığıyla kişiye özel ve sürdürülebilir beslenme programları hazırlar.</p></div>' +
          '</div>' +
        '</div>' +

        '<div class="fk-seo-block">' +
          '<h2>Online Özel Ders Nasıl İşler?</h2>' +
          '<ol class="fk-seo-steps">' +
            '<li><strong>Eğitmenini seç:</strong> Profillerdeki uzmanlık alanlarını, deneyimi ve danışan yorumlarını incele.</li>' +
            '<li><strong>Paketini ve saatini belirle:</strong> Eğitmenin takviminden sana uygun gün ve saati seçip randevunu oluştur.</li>' +
            '<li><strong>Derse bağlan:</strong> Ders saatinde bilgisayarından ya da telefonundan görüntülü görüşmeye katıl.</li>' +
            '<li><strong>İlerlemeni takip et:</strong> Eğitmenin programını seviyene göre günceller. Dersler arasında mesajla soru sorabilirsin.</li>' +
          '</ol>' +
        '</div>' +

        '<div class="fk-seo-block">' +
          '<h2>Birebir Ders mi, Online Kamp mı?</h2>' +
          '<p>Kişiye özel program, esnek saat ve birebir form düzeltme istiyorsan birebir özel ders sana uygun. Bir topluluk içinde düzenli spor alışkanlığı kazanmak ve daha uygun maliyetli bir seçenek arıyorsan, haftanın belirli günlerinde canlı dersler yapılan ' + kampHtml + ' göz atabilirsin. Bire bir özel dersler için uzman eğitmenlerimiz ile ücretsiz ön görüşme randevusu oluşturabilirsin.</p>' +
        '</div>' +

      '</section>';

    return { top: top, intro: intro, bottom: bottom };
  }

  /* ---------- Yerleştirme ---------- */
  function html(str) { var t = document.createElement('template'); t.innerHTML = str; return t.content.firstElementChild; }

  function insert() {
    if (document.getElementById('fk-experts-seo')) return true;
    var links = expertLinks();
    var list = findList(links);
    if (!list) return false;

    var parts = build(links);

    // Sayfada zaten bir H1 varsa ikinci H1 eklemek yerine onu güncelle
    var h1 = [].slice.call(document.querySelectorAll('h1')).filter(function (h) {
      return !h.closest('header, footer, nav');
    })[0];
    if (h1) {
      h1.textContent = 'Online Fitness, Pilates ve Yoga Eğitmenleri';
      h1.classList.add('fk-seo-h1');
      var lead = html(parts.intro);
      lead.classList.add('fk-seo');
      h1.insertAdjacentElement('afterend', lead);
    } else {
      var box = CONFIG.topContainer && document.querySelector(CONFIG.topContainer);
      if (box && box.contains(list)) box.insertBefore(html(parts.top), box.firstElementChild);
      else list.parentNode.insertBefore(html(parts.top), list);
    }

    lastBlock(list).insertAdjacentElement('afterend', html(parts.bottom));
    return true;
  }

  function init() {
    if (insert()) return;
    // Liste AJAX ile geliyorsa bekle (en fazla 10 sn)
    var mo = new MutationObserver(function () { if (insert()) mo.disconnect(); });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 10000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* =====================================================================
   FitKültür · Hesaplama Araçları
   - Ana sayfa (.fkh) ve araç sayfaları (.fkt) HTML olarak TinyMCE'de durur.
   - Bu kod sadece: videolar, SSS aç/kapa, hesaplama, sonuç ekranı.
   ===================================================================== */

/* Videolar: YouTube, Vimeo ya da .mp4 linki. Boş bırakılan video sayfada gösterilmez. */
window.FK_VIDEOS = window.FK_VIDEOS || {
  intro:            'https://youtu.be/oUlhSNFIMls', /* Hesaplama Araçları genel tanıtım */
  bmi_zayif:        'https://youtu.be/WuRJMD0Re3M', /* BMI · Düşük kilolu */
  bmi_saglikli:     '', /* yakında */
  bmi_fazla_kilolu: '', /* yakında */
  bmi_obez:         '', /* yakında */
  yag_atletik:      'https://youtu.be/UMy0z_Sx7RA',
  yag_fit:          'https://youtu.be/SG2_IqUFF3Q',
  yag_ortalama:     'https://youtu.be/Zx0d8E2d6fE',
  yag_yuksek:       'https://youtu.be/TBKBImlZirE',
  tdee_yag_yakmak:  '', /* yakında */
  tdee_korumak:     '', /* yakında */
  tdee_kas_kazanmak:''  /* yakında */
};
/* Sonuç videosunun başlığı: "<aşağıdaki cümle> Sonucunu Erhan Ünal yorumluyor" */
window.FK_VIDEO_KOC = window.FK_VIDEO_KOC || 'Erhan Ünal';
window.FK_VIDEO_BASLIK = window.FK_VIDEO_BASLIK || {
  bmi_zayif:        'Kilon düşük.',
  bmi_saglikli:     'Kilon sağlıklı aralıkta.',
  bmi_fazla_kilolu: 'Kilon fazla.',
  bmi_obez:         'Kilon obezite aralığında.',
  yag_atletik:      'Yağ oranın atletik seviyede.',
  yag_fit:          'Yağ oranın fit seviyede.',
  yag_ortalama:     'Yağ oranın ortalama.',
  yag_yuksek:       'Yağ oranın yüksek.',
  tdee_yag_yakmak:  'Hedefin yağ yakmak.',
  tdee_korumak:     'Hedefin kilonu korumak.',
  tdee_kas_kazanmak:'Hedefin kas kazanmak.'
};
/* Öneri linkleri */
window.FK_LINKS = window.FK_LINKS || {
  ders:      { title: 'Bire Bir Dersler', url: '/uzmanlar', icon: 'fa-user-friends', text: 'Eğitmeninle bire bir; sana özel program ve yakın takip.', cta: 'Eğitmenleri incele' },
  fitness:   { title: 'Online Fitness Kampı', url: '/paketler/?tags=online', icon: 'fa-dumbbell', text: 'Kuvvet ve kardiyo antrenmanını birleştiren, koç eşliğinde online grup programı.', cta: 'Programı incele' },
  pilates:   { title: 'Online Pilates Kampı', url: '/paketler/?tags=pilates', icon: 'fa-spa', text: 'Sıkılaşma, duruş ve esneklik odaklı online pilates programı.', cta: 'Programı incele' },
  baslangic: { title: 'Online Güvenli Fit Başlangıç Kampı', url: '/paketler/?tags=baslangic', icon: 'fa-shoe-prints', text: 'Eklemleri yormayan, düşük etkili hareketlerle güvenli bir başlangıç programı.', cta: 'Programı incele' },
  beslenme:  { title: 'Beslenme Danışmanlığı', url: '/beslenme-danismanligi', icon: 'fa-apple-alt', text: 'Diyetisyeninle sonucuna ve hedefine göre kişisel beslenme planı.', cta: 'Danışmanlığı incele' }
};
/* Sonuca göre öneriler */
window.FK_RECO = window.FK_RECO || {
  bmi_zayif: ['ders', 'pilates'],   bmi_saglikli: ['ders', 'pilates'],
  bmi_fazla_kilolu: ['ders', 'baslangic'], bmi_obez: ['beslenme'],
  yag_atletik: ['ders', 'pilates'], yag_fit: ['ders', 'pilates'],
  yag_ortalama: ['ders', 'fitness'], yag_yuksek: ['beslenme'],
  tdee_yag_yakmak: ['ders', 'fitness'], tdee_korumak: ['ders', 'pilates'], tdee_kas_kazanmak: ['ders', 'fitness']
};

(function () {
  'use strict';
  if (window.__fkHesaplama) return; window.__fkHesaplama = 1;

  var WA = 'https://wa.me/905456776882';
  var TOOL_NAME = { bmi: 'BMI', yag: 'Yağ Oranı', bmr: 'BMR ve TDEE' };
  var TONE = { blue: ['#E4EEF9', '#1D4F86', '#9FC3E8'], green: ['#E3F4E8', '#1F6B3A', '#6CC48A'], amber: ['#FCEFD9', '#8A5206', '#F2B45A'], red: ['#FBE3E3', '#9B2424', '#E46A6A'] };
  var RANGE = { h: [100, 250], w: [25, 300], age: [15, 100], neck: [20, 70], waist: [40, 200], hip: [50, 200] };
  var INPUTMODE = { h: 'numeric', age: 'numeric', w: 'decimal', neck: 'decimal', waist: 'decimal', hip: 'decimal' };
  var ACT = [1.2, 1.375, 1.55, 1.725, 1.9];
  var GOALS = [['yak', 'Yağ yakmak', 0.8, 'tdee_yag_yakmak'], ['koru', 'Kilomu korumak', 1, 'tdee_korumak'], ['kas', 'Kas kazanmak', 1.1, 'tdee_kas_kazanmak']];
  var TIPS = {
    k: 'Mezurayı yere paralel tut, sıkma. Bel: göbeğin 2–3 parmak üstündeki en ince nokta. Kalça: en geniş nokta. Nefesini verdikten sonra ölç.',
    e: 'Mezurayı yere paralel tut, sıkma. Bel: göbek hizasından ölç. Karnını içine çekme, nefesini verdikten sonra ölç.'
  };

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function icon(c) { var i = el('i', c.indexOf('fab ') === 0 ? c : 'fas ' + c); i.setAttribute('aria-hidden', 'true'); return i; }
  function fmt(n, d) { return n.toFixed(d).replace('.', ','); }
  function kcal(n) { return Math.round(n).toLocaleString('tr-TR'); }
  function num(v) { v = String(v || '').replace(',', '.').trim(); return v === '' ? NaN : parseFloat(v); }
  function isMobile() { return window.matchMedia('(max-width: 900px)').matches; }
  function scrollToEl(n) {
    var hd = $('header'), off = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
    window.scrollTo({ top: n.getBoundingClientRect().top + window.pageYOffset - off - 12, behavior: 'smooth' });
  }

  /* ---------------- video ---------------- */
  function parseVideo(url) {
    if (!url) return null;
    var m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (m) return { type: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0', thumb: 'https://i.ytimg.com/vi/' + m[1] + '/maxresdefault.jpg', thumb2: 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg' };
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return { type: 'iframe', src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1', thumb: null };
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return { type: 'video', src: url, thumb: null };
    return null;
  }
  /* box: .fkh-video[data-video] (ana sayfada TinyMCE'de; araç sayfasında JS üretir) */
  function mountVideo(box, key) {
    key = key || box.getAttribute('data-video') || (box.className.match(/fkh-video-(\w+)/) || [])[1];
    var v = parseVideo((window.FK_VIDEOS || {})[key]);
    var hero = box.closest('.fkh-hero-in');
    if (!v) { if (hero) hero.classList.add('fkh-novideo'); else box.style.display = 'none'; return false; }
    if (hero) hero.classList.remove('fkh-novideo');
    if (v.thumb && !$('img.fkh-thumb', box)) { var im = el('img', 'fkh-thumb'); im.alt = ''; im.loading = 'lazy'; 
      /* büyük kapak (1280x720) yoksa YouTube 120px'lik boş görsel döner; o zaman küçük kapağa düş */
      var small = function () { if (v.thumb2 && im.src !== v.thumb2) im.src = v.thumb2; };
      im.onerror = small; im.onload = function () { if (im.naturalWidth <= 120) small(); };
      im.src = v.thumb; box.insertBefore(im, box.firstChild); }
    var play = $('.fkh-play', box);
    if (!play) { play = el('a', 'fkh-play'); play.href = '#'; play.appendChild(icon('fa-play')); box.appendChild(play); }
    play.setAttribute('aria-label', 'Videoyu oynat');
    play.addEventListener('click', function (e) {
      e.preventDefault();
      var p;
      if (v.type === 'iframe') { p = el('iframe'); p.src = v.src; p.allow = 'autoplay; fullscreen; picture-in-picture'; p.allowFullscreen = true; p.title = 'Video'; }
      else { p = el('video'); p.src = v.src; p.controls = true; p.autoplay = true; p.playsInline = true; }
      box.innerHTML = ''; box.appendChild(p);
    });
    return true;
  }
  window.fkMountVideo = mountVideo;

  /* ---------------- hesaplamalar ---------------- */
  function calcBmi(v) {
    var b = v.w / Math.pow(v.h / 100, 2), c = b < 18.5 ? 0 : b < 25 ? 1 : b < 30 ? 2 : 3;
    var d = [
      ['Zayıf', 'blue', "BMI'n 18,5'in altında. Hedefin kilo almak değil, kas ve güç kazanmak olmalı.", 'bmi_zayif'],
      ['Sağlıklı', 'green', 'Boy-kilo dengen sağlıklı aralıkta. Bundan sonraki soru: kas ve yağ dengen nasıl?', 'bmi_saglikli'],
      ['Fazla kilolu', 'amber', 'Küçük, sürdürülebilir değişikliklerle sağlıklı aralığa inmek mümkün. Önce kalori ihtiyacını öğren.', 'bmi_fazla_kilolu'],
      ['Obez', 'red', 'Güvenli ve eklemleri yormayan bir başlangıç en doğrusu. Mümkünse bir sağlık uzmanıyla birlikte ilerle.', 'bmi_obez']
    ][c];
    return { label: 'Vücut Kitle İndeksin', value: fmt(b, 1), unit: 'kg/m²', cat: d[0], tone: d[1], text: d[2], key: d[3], raw: b,
      scale: { min: 15, max: 40, segs: [[3.5, 'blue', '<18,5'], [6.5, 'green', '18,5–24,9'], [5, 'amber', '25–29,9'], [10, 'red', '30+']] } };
  }
  /* ABD Donanması yöntemi (cm) */
  function calcYag(v) {
    var isK = v.sex === 'k', p = isK
      ? 495 / (1.29579 - 0.35004 * Math.log10(v.waist + v.hip - v.neck) + 0.221 * Math.log10(v.h)) - 450
      : 495 / (1.0324 - 0.19077 * Math.log10(v.waist - v.neck) + 0.15456 * Math.log10(v.h)) - 450;
    p = Math.max(p, 2);
    var t = isK ? [21, 25, 32] : [14, 18, 25], c = p < t[0] ? 0 : p < t[1] ? 1 : p < t[2] ? 2 : 3;
    var d = [
      ['Atletik', 'blue', 'Yağ oranın atletik seviyede. Performansı ve toparlanmayı korumak önceliğin olmalı.', 'yag_atletik'],
      ['Fit', 'green', 'Kas-yağ dengen iyi. Kuvvet antrenmanıyla şekillenmeye odaklanabilirsin.', 'yag_fit'],
      ['Ortalama', 'amber', 'Yaygın bir aralık. Kuvvet antrenmanı ve proteine dikkatle yağ oranını düşürebilirsin.', 'yag_ortalama'],
      ['Yüksek', 'red', 'Yağ oranın sağlıklı aralığın üzerinde. Bel çevren de önemli bir sağlık göstergesi.', 'yag_yuksek']
    ][c];
    var lo = isK ? 10 : 2, hi = isK ? 45 : 40;
    return { label: 'Vücut yağ oranın', value: '%' + fmt(p, 1), unit: '', cat: d[0], tone: d[1], text: d[2], key: d[3], raw: p,
      scale: { min: lo, max: hi, segs: [[t[0] - lo, 'blue', '<' + t[0]], [t[1] - t[0], 'green', t[0] + '–' + (t[1] - 1)], [t[2] - t[1], 'amber', t[1] + '–' + (t[2] - 1)], [hi - t[2], 'red', t[2] + '+']] } };
  }
  /* Mifflin-St Jeor */
  function calcBmr(v) {
    var bmr = 10 * v.w + 6.25 * v.h - 5 * v.age + (v.sex === 'k' ? -161 : 5);
    return { bmr: bmr, tdee: bmr * ACT[v.act] };
  }

  /* ---------------- araç sayfası ---------------- */
  function initTool(root) {
    if (root.dataset.fkInit) return; root.dataset.fkInit = 1;
    var tool = root.getAttribute('data-tool') || ((root.className.match(/fkt-tool-(\w+)/) || [])[1]);
    if (!TOOL_NAME[tool]) return;
    var form = $('.fkt-form', root), res = $('.fkt-res', root), calcBtn = $('.fkt-calc', root), tipT = $('.fkt-tip-t', root);
    if (!form || !res || !calcBtn) return;
    /* sayfa başlığı: platformun kendi h1'i tasarımdaki yerine taşınır (sayfada tek h1 kalır) */
    var top = $('.fkt-top', root), ph1 = $('.page-header h1');
    if (top && ph1 && !$('h1', top)) { ph1.classList.add('fkt-h1'); top.appendChild(ph1); }
    var sex = null, goal = null, lastV = null;

    function key(f) { return (f.className.match(/fkt-f-(\w+)/) || [])[1]; }
    $$('.fkt-f', form).forEach(function (f) { var i = $('input', f), k = key(f); if (i && INPUTMODE[k]) i.setAttribute('inputmode', INPUTMODE[k]); });

    function errBox(f) { var e = $('.fkt-err', f); if (!e) { e = el('span', 'fkt-err'); f.appendChild(e); } return e; }
    function clearErr(f) { if (!f) return; f.classList.remove('fkt-bad'); var e = $('.fkt-err', f); if (e) e.textContent = ''; }
    function err(f, m) { f.classList.add('fkt-bad'); errBox(f).textContent = m; }

    /* cinsiyet */
    function setSex(s) {
      sex = s;
      $$('.fkt-sx', form).forEach(function (b) { var on = b.classList.contains('fkt-sx-' + s); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      form.classList.toggle('fkt-k', s === 'k');
      if (tipT) tipT.textContent = TIPS[s];
      clearErr($('.fkt-sex', form));
    }
    $$('.fkt-sx', form).forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { setSex(b.classList.contains('fkt-sx-k') || /kad/i.test(b.textContent) ? 'k' : 'e'); });
    });
    form.addEventListener('input', function (e) { var f = e.target.closest('.fkt-f'); if (f) clearErr(f); });
    form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); submit(); } });
    calcBtn.addEventListener('click', function (e) { e.preventDefault(); submit(); });

    function read() {
      var ok = true, v = { sex: sex };
      $$('.fkt-f', form).forEach(function (f) {
        var k = key(f), i = $('input', f);
        if (!i || !RANGE[k]) return;
        if (k === 'hip' && sex !== 'k') return;
        var x = num(i.value), r = RANGE[k];
        if (isNaN(x)) { err(f, 'Bu alanı doldur.'); ok = false; }
        else if (x < r[0] || x > r[1]) { err(f, r[0] + '–' + r[1] + ' arasında bir değer gir.'); ok = false; }
        else v[k] = x;
      });
      if ($('.fkt-sex', form) && !sex) { err($('.fkt-sex', form), 'Cinsiyetini seç.'); ok = false; }
      var act = $('select', form); if (act) v.act = Math.min(4, Math.max(0, parseInt(act.value, 10) || 0));
      if (ok && tool === 'yag') {
        var d = sex === 'k' ? v.waist + v.hip - v.neck : v.waist - v.neck;
        if (d <= 0) { err($('.fkt-f-waist', form), 'Bel ölçüsü boyun ölçüsünden büyük olmalı.'); ok = false; }
      }
      if (!ok) { var first = $('.fkt-bad input, .fkt-bad button', form); if (first) first.focus(); }
      return ok ? v : null;
    }

    function submit() {
      var v = read(); if (!v) return;
      lastV = v; goal = null; render(v);
      calcBtn.textContent = 'Yeniden hesapla';
      root.classList.add('fkt-done');
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'fk_hesaplama', fk_arac: tool }); } catch (x) {}
      if (isMobile()) scrollToEl(res);
    }

    function render(v) {
      res.innerHTML = '';
      var r, b;
      if (tool === 'bmi') r = calcBmi(v);
      else if (tool === 'yag') r = calcYag(v);
      else {
        b = calcBmr(v);
        var g = GOALS.filter(function (x) { return x[0] === goal; })[0];
        r = g
          ? { label: 'Hedefine göre günlük kalorin', value: kcal(b.tdee * g[2]), unit: 'kcal / gün', cat: g[1], tone: 'green', key: g[3],
              text: 'Bu rakam bir başlangıç noktası. 2–3 hafta uygula, kilonu ve enerjini takip et, gerekirse 100–200 kcal ile ayarla.' }
          : { label: 'Günlük kalori ihtiyacın (TDEE)', value: kcal(b.tdee), unit: 'kcal / gün', cat: null, key: null,
              text: 'Hedefini seç; günlük kalorin, sana özel videon ve önerimiz ona göre gelsin.' };
      }

      /* sonuç kartı */
      var card = el('div', 'fkt-card fkt-result'), hd = el('div', 'fkt-r-hd'), lv = el('div', 'fkt-r-lv');
      lv.appendChild(el('span', 'fkt-r-l', r.label));
      var vv = el('div', 'fkt-r-v'); vv.appendChild(el('span', 'fkt-r-num', r.value)); if (r.unit) vv.appendChild(el('span', 'fkt-r-u', r.unit));
      lv.appendChild(vv); hd.appendChild(lv);
      if (r.cat) { var cb = el('span', 'fkt-cat', r.cat); cb.style.background = TONE[r.tone][0]; cb.style.color = TONE[r.tone][1]; hd.appendChild(cb); }
      var edit = el('a', 'fkt-edit', 'Değerleri düzenle'); edit.href = '#';
      edit.addEventListener('click', function (e) { e.preventDefault(); scrollToEl(form); var i = $('input', form); if (i) i.focus({ preventScroll: true }); });
      card.appendChild(edit); card.appendChild(hd);
      if (r.scale) card.appendChild(scale(r));
      if (tool === 'bmr') {
        var two = el('div', 'fkt-two');
        [['Dinlenirken (BMR)', kcal(b.bmr) + ' kcal'], ['Günlük toplam (TDEE)', kcal(b.tdee) + ' kcal']].forEach(function (x) {
          var d = el('div', 'fkt-mini'); d.appendChild(el('span', '', x[0])); d.appendChild(el('b', '', x[1])); two.appendChild(d);
        });
        card.appendChild(two);
        var gw = el('div', 'fkt-goals'); gw.appendChild(el('span', 'fkt-l', 'Hedefin ne? Videon ve önerimiz ona göre değişir.'));
        var gb = el('div', 'fkt-goal-b');
        GOALS.forEach(function (g) {
          var bt = el('button', g[0] === goal ? 'on' : '', g[1]); bt.type = 'button'; bt.setAttribute('aria-pressed', g[0] === goal ? 'true' : 'false');
          bt.addEventListener('click', function () { goal = g[0]; render(lastV); if (isMobile()) scrollToEl($('.fkt-result', res)); });
          gb.appendChild(bt);
        });
        gw.appendChild(gb); card.appendChild(gw);
      }
      card.appendChild(el('p', 'fkt-r-t', r.text));
      res.appendChild(card);

      if (r.key) {
        /* video (linki yoksa gösterilmez) */
        if (parseVideo((window.FK_VIDEOS || {})[r.key])) {
          var vc = el('div', 'fkt-card fkt-video');
          vc.appendChild(el('span', 'fkt-eyebrow', 'Sonucuna özel video'));
          vc.appendChild(el('h2', '', ((window.FK_VIDEO_BASLIK || {})[r.key] || '') + ' Sonucunu ' + window.FK_VIDEO_KOC + ' yorumluyor'));
          var box = el('div', 'fkh-video'); vc.appendChild(box); res.appendChild(vc);
          mountVideo(box, r.key);
        }
        /* öneriler */
        var keys = (window.FK_RECO || {})[r.key] || [], L = window.FK_LINKS || {};
        if (keys.length) {
          var rc = el('div', 'fkt-card fkt-reco'); rc.appendChild(el('span', 'fkt-eyebrow2', 'Sonucuna göre önerimiz'));
          keys.forEach(function (k) {
            var lk = L[k]; if (!lk) return;
            var row = el('div', 'fkt-rec'), ic = el('span', 'fkt-rec-ic'); ic.appendChild(icon(lk.icon || 'fa-star')); row.appendChild(ic);
            var tx = el('div', 'fkt-rec-tx'); tx.appendChild(el('b', '', lk.title)); if (lk.text) tx.appendChild(el('span', '', lk.text)); row.appendChild(tx);
            var a = el('a', 'fkt-btn', lk.cta || 'İncele'); a.href = lk.url; row.appendChild(a);
            rc.appendChild(row);
          });
          res.appendChild(rc);
        }
      }
      res.appendChild(waBox());
    }

    function scale(r) {
      var s = r.scale, w = el('div', 'fkt-scale'), bar = el('div', 'fkt-bar'), lab = el('div', 'fkt-bar-l');
      var mk = el('span', 'fkt-mark'); mk.style.left = Math.min(98, Math.max(2, (r.raw - s.min) / (s.max - s.min) * 100)) + '%'; w.appendChild(mk);
      s.segs.forEach(function (g) {
        var d = el('i'); d.style.flex = g[0]; d.style.background = TONE[g[1]][2]; bar.appendChild(d);
        var l = el('span', '', g[2]); l.style.flex = g[0]; lab.appendChild(l);
      });
      w.appendChild(bar); w.appendChild(lab); return w;
    }
    function waBox() {
      var b = el('div', 'fkt-wa'), tx = el('div', 'fkt-wa-tx');
      tx.appendChild(el('b', '', 'Kararsız mı kaldın? Bize yaz, birlikte karar verelim.'));
      tx.appendChild(el('span', '', "Sonucun, kamplarımız ya da bire bir dersler hakkında merak ettiklerini müşteri hizmetlerimize WhatsApp'tan sor."));
      b.appendChild(tx);
      var a = el('a', 'fkt-wa-btn'); a.href = WA + '?text=' + encodeURIComponent('Merhaba, ' + TOOL_NAME[tool] + ' hesaplama sayfasından yazıyorum. Bilgi almak istiyorum.');
      a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(icon('fab fa-whatsapp')); a.appendChild(document.createTextNode("WhatsApp'tan yaz"));
      b.appendChild(a); return b;
    }
  }

  /* ---------------- başlat ---------------- */
  function init() {
    /* SSS aç/kapa (ana sayfa + araç sayfaları) */
    if (!window.__fkFaq) {
      window.__fkFaq = 1;
      document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.fkh-q-t'); if (t) t.parentNode.classList.toggle('fkh-open'); });
    }
    /* ana sayfa: platformun h1'i ("Hesaplama Araçları") hero'ya üst başlık olarak taşınır, tek h1 o olur */
    var hText = $('.fkh .fkh-hero-text'), hH1 = $('.page-header h1');
    if (hText && hH1 && !$('h1', hText)) {
      var kick = document.createElement('div'); kick.className = 'fkh-kicker';
      hH1.className = 'fkh-page-h1';
      kick.appendChild(hH1);
      var eb = $('.fkh-eyebrow', hText);
      if (eb) kick.appendChild(eb);
      hText.insertBefore(kick, hText.firstChild);
    }
    /* ana sayfa videosu */
    $$('.fkh .fkh-video').forEach(function (b) { mountVideo(b); });
    /* araç sayfaları */
    $$('.fkt').forEach(initTool);
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();
