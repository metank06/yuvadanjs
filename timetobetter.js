/* ==== Loader: sayfa tam yüklenince perdeyi kaldırır (görünümü Custom CSS'in en sonunda) ==== */
(function () {
  if (window.__ttbLoader) return; window.__ttbLoader = 1;
  function hide() { document.documentElement.classList.add('page-loaded'); }
  function ready() { setTimeout(hide, 200); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(hide, 6000); /* güvenlik: en geç 6 sn'de kalkar */
})();



if (window.isCategory) document.documentElement.classList.add('is-category');


async function runcustom(){

$('i.fas.fa-globe.text-primary').removeClass('text-primary').css('font-size', 'x-large');

$('div.package-info-utitle-text').each(function( index ) {
$('div.package-info-utitle-text').addClass('notranslate').attr('translate', 'no');
if($('div.package-info-utitle-text')[index].innerText == 'GURULIZE'){
$('div.package-info-utitle-text')[index].innerText="TIMETOBETTER";
}
$('div.package-info-utitle-text')[index].title="This is the communication platform where you will have a session on";
});


if(window.location.pathname == '/' ){
$( ".welcome.flex" ).remove();
}

if(window.location.pathname == '/therapies' ){
$('.agents.bg').css('order','3');
}

if(window.location.pathname == '/nutrition' ){
$('.agents.bg').css('order','3');
}

$('.agents.bg').attr('id','agents');



var counters = $(".count");
var countersQuantity = counters.length;
var counter = [];

for (i = 0; i < countersQuantity; i++) {
    counter[i] = parseInt(counters[i].innerHTML);
}

var count = function (start, value, id) {
    var localStart = start;
    setInterval(function () {
        if (localStart < value) {
            localStart += 100;
            if (localStart > value) {
                localStart = value;
            }
            counters[id].innerHTML = localStart;
        }
    }, 40);
}

for (j = 0; j < countersQuantity; j++) {
    count(0, counter[j], j);
}

$('.count').each(function () {
    $(this).prop('Counter', 0).animate({
        Counter: $(this).text()
    }, {
        duration: 3300,
        easing: 'swing',
        step: function (now) {
            var roundedNow = Math.ceil(now / 100) * 100;
            if (roundedNow > $(this).text()) {
                roundedNow = $(this).text();
            }
            $(this).text(roundedNow);
        }
    });
});



 var btn = $('#button');

    $(window).scroll(function () {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        }
        else {
            btn.removeClass('show');
        }
    });
    btn.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, '300');
    });
$('#owl-carouselone').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        responsive: {
            0: {
                items: 1
            },
            500: {
                items: 2,
                margin: 15
            },
            600: {
                items: 3,
                margin: 15
            },
            1000: {
                items: 3
            },
            1400: {
                items: 3
            },
            1600: {
                items: 3
            }
        }
    });
$('.owl-prev').attr('title','Previous');
$('.owl-next').attr('title','Next');

    $('#owl-carouseltwo').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        responsive: {
            0: {
                items: 1
            },
            500: {
                items: 2,
                margin: 15
            },
            600: {
                items: 3,
                margin: 15
            },
            700: {
                items: 3,
                margin: 15
            },
            1000: {
                items: 3
            }
        }
    });
$('.owl-prev').attr('title','Previous');
$('.owl-next').attr('title','Next');

let searchParams = new URLSearchParams(window.location.search);
let paramvalue = searchParams.get('editor');
let param = searchParams.has('editor');

if(!param){
    $('#owl-carouselfour').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        responsive: {
            0: {
                items: 1
            },
            500: {
                items: 2,
                margin: 15
            },
            600: {
                items: 2,
                margin: 15
            },
            700: {
                items: 2,
                margin: 15
            },
            1000: {
                items: 3
            }
        }
    });
$('.owl-prev').attr('title','Previous');
$('.owl-next').attr('title','Next');
}

    document.querySelectorAll('.item').forEach((it)=>{

    var status= $('> .item-c', it);
    var image = $('> .item-c > .item-image', it);
var title = $('> .item-c > .item-title', it);
if(status.hasClass('online')){
    image.css('border','4px solid #61b557');
    title.prepend('<span class="available">Online</span>');

}

if(status.hasClass('offline')){
    image.css('border','4px solid #000');
title.prepend('<span class="offline2">Offline</span>');
}

if(status.hasClass('busy')){
    image.css('border','4px solid #f10707');
title.prepend('<span class="busy2">Busy</span>');
}
});

if(isCategory){

//var agent = $('.agents.bg');
//var content = $('.more-less');
//$(agent).prepend(content);

if(isEnglishVersion()){
$('.section-content').attr('id', 'professionals');
}
else{
$('.section-content').attr('id', 'equipo');
}
 
//$('.page-title').remove();
//$('.page-header').remove();
//$('.homepage-search-title').remove();


$('#owl-carouselfour').owlCarousel({
            loop: true,
            margin: 30,
            nav: true,
            responsive: {
                0: {
                    items: 1
                },
                500: {
                    items: 2,
                    margin: 15
                },
                600: {
                    items: 3,
                    margin: 15
                },
                700: {
                    items: 3,
                    margin: 15
                },
                1000: {
                    items: 3
                }
            }
        });
$('.owl-prev').attr('title','Previous');
$('.owl-next').attr('title','Next');
}

if(isAgentDetail){

$('.nav-social li .i-facebook').attr('class','fab fa-facebook-f');
$('.nav-social li .i-linkedin').attr('class','fab fa-linkedin-in');




$('#content1').show();

$('.profile-tabs input[type="radio"]').each(function() {
        $(this).click(function() {
            var contentID = $(this).attr('id').replace('tab', 'content');
            $('.tab_content').hide(); // Tüm içerikleri gizle
            $('#' + contentID).show(); // İlgili içeriği göster
        });
    });

 var image = $('.profile-image img');
var title = $('.profile-title');
if($('.agent-status').hasClass('online')){
    image.css('border','4px solid #61b557');
    title.prepend('<span class="available">Online</span>');
}

if($('.agent-status').hasClass('busy')){
    image.css('border','4px solid #f10707');
title.prepend('<span class="busy2">Busy</span>');
}

if($('.agent-status').hasClass('offline')){
    image.css('border','4px solid #000');
title.prepend('<span class="offline2">Offline</span>');
}

 var owl = $('.testimonial .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: false,
        loop: true,
        dots: true,
        autoplay: false,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 1
            },
            992: {
                items: 1
            }
        }
    });
$('.owl-prev').attr('title','Previous');
$('.owl-next').attr('title','Next');



}

if(window.location.pathname !== '/'  &&  window.location.pathname !== '/en-US/therapies'  &&  window.location.pathname.indexOf('en-US')==-1){
     
if($('.section-head').length>0){

       $('.section-head').prepend('<span class="small-text">Miembros del Equipo</span>');
    $('.title')[0].innerText="Conoce a nuestros profesionales"
    $('.title')[0].innerHtml="Conoce a nuestros profesionales"
   }
}
else{
if($('.section-head').length>0){

    $('.section-head').prepend('<span class="small-text">Team Members</span>');
    $('.title')[0].innerText="Meet Our Therapist"
    $('.title')[0].innerHtml="Meet Our Therapist"
   }
}


$('.featured-blog > .container > .steps-title').html('<div class="generic-title text-center" style="margin-top: 60px;"><span class="small-text">Articles & Tips</span><h2 class="mb-0">Latest News & Blogs</h2></div>');

$('.event.container > h2').html('<div class="generic-title text-center" style="margin-top: 60px;"><span class="small-text">Events</span><h2 class="mb-0">Upcoming Events</h2></div>');



if(window.location.pathname == '/s/contact'){

$('.page-body').css({'display':'flex','flex-wrap':'wrap','flex-direction':'row'});


$('<div class="contact-left-sec"><div class="contact-detail"><figure class="mb-0"><img src="https://timetobetter.com/images/202407/987_57x53.png" alt="location-img"></figure><div class="contact-txt"><h4>Location:</h4><p class="mb-0">10 York Rd, London , SE1 7ND, UK</p></div></div><div class="contact-detail"><figure class="mb-0"><img src="https://timetobetter.com/images/202407/986_57x52.png" alt="phone-img"></figure><div class="contact-txt"><h4>Phone:</h4><a href="tel:+44 7340 800567">(+44 7340 800567)</a>  <a href="tel:+52 322 382 9091‬">(‪+52 322 382 9091‬) </a>                          </div></div><div class="contact-detail"><figure class="mb-0">                             <img src="https://timetobetter.com/images/202407/985_57x52.png" alt="mail-img"></figure><div class="contact-txt"><h4>Email us at:</h4>                             <a href="mailto:info@timetobetter.com">info@timetobetter.com</a><a href="mailto:appointments@timetobetter.com">appointments@timetobetter.com</a></div></div></div>').insertBefore($('.form-container'));


};


var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("accordion-active");
    var panel = this.nextElementSibling;
var p = panel.querySelector('p');
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    } 
  });
};

if(window.location.pathname == '/blog'){

document.querySelectorAll('.list-item').forEach((it)=>{
var bloglink = $('> .post a', it).attr('href');
var target = $('> .post > .post-author', it);
    $(target).append('<a class="mb-0 read_more text-decoration-none" href="'+bloglink+'">Read More</a>');
});
}

$('.profile-about-login').prepend('<img src="https://timetobetter.com/images/202407/959_38x33.png"/>');




$("#contact-form").submit(function(event) {
            // Formun varsayılan davranışını engelle, yani sayfanın yeniden yüklenmesini önle
            event.preventDefault();

            // #message2 id'sine sahip textarea'nın değerini al
var data = new FormData(this);
 var department= $("#department").val();
 var time= $("#appt").val();
 var date= $("#date").val();
 var name= $("#name").val();
 var email= $("#email").val();
 var phone= $("#ikamet").val();

            // #message id'sine sahip textarea'nın değerine ekleyerek güncelle
if(email !== "" &&  name !== "" &&  phone !== ""){
            $("#message").val(function(index, currentValue) {
                return currentValue + '<br>  Department : ' + department+ '  <br> Time : ' + time+ ' <br>Date  :  ' + date;
            });

$.ajax({
            url: "/contact",
            type: "POST",
            data: data,
cache: false,
                    dataType: 'json',
                    processData: false,
                    contentType: false,
            success: function(response) {
                // AJAX isteği başarılı olduğunda burası çalışır
                // response, sunucudan dönen yanıttır
                // Örneğin, başarılı bir gönderim durumunda kullanıcıya bir teşekkür mesajı gösterebilirsiniz
               $('.response').html('<div class="alert alert-success">Congrats ' +name+ ', Thank you for your inquiry. Our sales team has been notified and will be in touch shortly.</div>');
                // Başka işlemler yapılabilir, örneğin formun sıfırlanması veya başka bir sayfaya yönlendirme
                $("#contact-form")[0].reset(); // Form sıfırlama
                // Başka bir sayfaya yönlendirme
                // window.location.href = "redirect-url";
            },
            error: function(xhr, status, error) {
                // AJAX isteği başarısız olduğunda burası çalışır
                // Hata durumunda kullanıcıya bir hata mesajı gösterebilirsiniz
               $('.response').html('<div class="alert alert-success">Sorry, your email could not be sent at the moment. Please try again or contact this website admin to report this error message if the problem persist. Thanks.</div>');
                console.error(xhr, status, error); // Hatanın nedeniyle ilgili detayları konsola yazdırma
            }
        });

}
        });


$('<div class="shareon"><a class="linkedin"></a><a class="whatsapp"></a><a class="facebook"></a><a class="twitter"></a></div>').insertAfter('.social-area h5');
Shareon.init();



var owl = $('.singleblog-section .testimonial .owl-carousel');
    owl.owlCarousel({
        margin: 30,
        nav: false,
        loop: true,
        dots: true,
        autoplay: false,
        autoplayTimeout: 4500,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 1
            },
            992: {
                items: 1
            }
        }
    });
$('.owl-prev').attr('title','Previous');
$('.owl-next').attr('title','Next');
}

document.addEventListener("DOMContentLoaded", function(){

runcustom();

});

 $(document).ready(function(){
      var englishVersion = isEnglishVersion();
      var locale = englishVersion ? 'Access Portal' : 'Accèso Pro';
  $(".signup-btn").after(`
    <a href="/expert" class="btn-profesional">
        ${locale}
    </a>
  `); 

});

  AOS.init();
  var code = null;
 $.get("https://api.ipdata.co?api-key=2c300d81ad3275273c9feb6a6c86a6ea146ca8637dbdec654a8e66d7", function(response) {
    code = response.languages[0].code;
}, "jsonp");
console.log(code);



/* =====================================================================
   NASIL DÜZENLENİR (kısa rehber)
   ---------------------------------------------------------------------
   1) Ayarlar  ->  "settings" bölümü
        ADD_CREDITS_URL : "Add credits" butonunun adresi (null = buton gizli)
        TALL_HEADER     : true = tasarım yüksekliği (125/129px), false = 100px
        ICON_STYLE      : 'fal' Light, 'far' Regular, 'fas' Solid
   2) Menü içerikleri  ->  "copy + menus" bölümü, dil başına bir blok:
        en: { ... }   ve   es: { ... }
      Her menü şu düzende:
        [ ['ÜST BAŞLIK', 'alt açıklama'],  [ ...öğeler... ],  ['Alt link', 'adres'] ]
      İkonlu öğe:   ['ikon', 'Başlık', 'Kısa açıklama', 'adres']
      Areas grubu:  ['ikon', 'Grup başlığı', [ ['Link', 'adres'], ... ]]
   3) Adres yazımı
        'anxiety-therapy'        -> /en-US/anxiety-therapy  (dil öneki otomatik)
        '/expert/'               -> olduğu gibi (/ ile başlıyorsa)
        'https://...'            -> olduğu gibi
        0                        -> "Coming soon" (tıklanamaz)
   4) İkonlar  ->  "icons" bölümündeki I listesi.  Yeni ikon için:
        ad: 'fontawesome-adı'   (fa- öneki olmadan; FA 5 Pro isimleri)
   5) Üst bar hesap araçları  ->  build() içinde:
        accountMenu : baş harf menüsü, her satır accLink('ikon', S.metin, 'adres')
        iconLink    : tıklayınca direkt sayfaya giden ikon (takvim, mesaj)
      Kredi geçmişi panodaki İşlemler sekmesini açar: tab(7)
   6) Renkler / ölçüler  ->  ttb-nav.css (en üstteki değişkenler)
   Virgül ve tırnaklara dikkat: tek bir hata tüm header'ı kapatır
   (o durumda sitenin eski header'ı görünür). Kaydettikten sonra
   sayfa kaynağında dosyanın son satırı "ttb-nav end" görünmeli.
   ===================================================================== */
/* =====================================================================
   TimeToBetter – new header navigation (JS)
   Builds the new menu inside the existing <header class="header"> and
   hides the old contents. Body/page content is never changed.
   Icons use the site's Font Awesome 5 Pro (see ICON_STYLE).
   Live data comes from the old header, which stays in the DOM:
     credits  -> #user-credit
     name     -> .header .profile-link[title]
     IM badge -> #IMwaitingMessage (moved, so im_glob.js keeps filling it)
   Preview override: window.TTB_NAV_MODE = 'visitor' | 'signed'
   ===================================================================== */
(function () {
  'use strict';
  if (window.__ttbNav) return;
  window.__ttbNav = true;

  var D = document, H = D.documentElement, built = false;
  H.classList.add('ttb-nav-on');

  /* ---------- settings ---------- */
  var ADD_CREDITS_URL = null; // set a URL to show the "Add credits" button
  var TALL_HEADER = true;      // true: 118px (visitor) / 128px (signed-in) on desktop; false: keep 100px
  if (window.TTB_NAV_TALL !== undefined) TALL_HEADER = !!window.TTB_NAV_TALL;
  if (TALL_HEADER) H.classList.add('ttb-nav-tall');

  var m = location.pathname.match(/^\/(en-US|es-ES)(\/|$)/i);
  var P = m ? m[1] : (/^es/i.test(H.lang) ? 'es-ES' : 'en-US');
  var L = P.slice(0, 2).toLowerCase() === 'es' ? 'es' : 'en';
  var u = function (x) { return !x ? null : /^(https?:)?\//.test(x) ? x : '/' + P + '/' + x; };
  var DASH = '/' + P + '/profile/dashboard/';
  var tab = function (n) { return DASH + '#ttb-tab=' + n; }; // opens a dashboard tab, e.g. 7 = transactions

  /* ---------- icons: Font Awesome 5 Pro (already loaded by the site) ---------- */
  var ICON_STYLE = 'fal'; // fal = Light (closest to the design), far = Regular, fas = Solid
  var I = {
    user: 'user', heart: 'heart', kids: 'child', building: 'building', monitor: 'desktop',
    chat: 'comment-alt-lines', userplus: 'user-plus', shield: 'shield-check', help: 'question-circle',
    brain: 'brain', leaf: 'seedling', briefcase: 'briefcase', route: 'route', book: 'book-open',
    wallet: 'wallet', calendar: 'calendar-alt', logout: 'sign-out',
    home: 'home', search: 'search'
  };
  var svg = function (n) { return '<i class="ttb-i ' + ICON_STYLE + ' fa-' + I[n] + '" aria-hidden="true"></i>'; };
  var stars = ''; for (var i = 0; i < 20; i++) stars += '<circle cx="' + (1 + (i % 5) * 2) + '" cy="' + (1 + Math.floor(i / 5) * 2) + '" r=".42"/>';
  var FLAG = {
    en: '<path fill="#fff" d="M0 0h24v17H0z"/><path stroke="#b22234" stroke-width="1.3" d="M0 .65h24M0 3.25h24M0 5.85h24M0 8.45h24M0 11.05h24M0 13.65h24M0 16.25h24"/><path fill="#3c3b6e" d="M0 0h10v9H0z"/><g fill="#fff">' + stars + '</g>',
    es: '<path fill="#aa151b" d="M0 0h24v17H0z"/><path fill="#f1bf00" d="M0 4h24v9H0z"/><path fill="#aa151b" d="M6 6h4v5H6z"/>',
    tr: '<path fill="#e30a17" d="M0 0h24v17H0z"/><circle fill="#fff" cx="9" cy="8.5" r="5"/><circle fill="#e30a17" cx="10.6" cy="8.5" r="4"/><path fill="#fff" d="m16 5.7.7 1.9 2.1.1-1.7 1.3.6 2-1.7-1.2-1.7 1.2.6-2-1.7-1.3 2.1-.1z"/>'
  };
  var flag = function (l) { return '<svg class="ttb-nav-flag" viewBox="0 0 24 17" aria-hidden="true">' + FLAG[l] + '</svg>'; };

  /* ---------- copy + menus (0 = page not live yet -> "Coming soon") ---------- */
  var ADS = 'https://ads.timetobetter.com/registro', ASK = 'https://consultas.timetobetter.com/';
  var C = {
    en: {
      s: { tagline: 'Online therapy & coaching', biz: 'For Business', pro: 'For Professionals', services: 'Our Services', areas: 'Areas of Support', resources: 'Resources', find: 'Find a Therapist', login: 'Log in', signup: 'Sign up', soon: 'Coming soon', open: 'Open navigation', close: 'Close navigation', lang: 'Language', nav: 'Main navigation', acct: 'My account', credits: 'credits', avail: 'Available credits', history: 'Credit history', how: 'How credits work', add: 'Add credits', appts: 'My appointments', msgs: 'Messages', dash: 'My dashboard', profile: 'My profile', help: 'Help & support', logout: 'Log out', home: 'Home', sessions: 'Sessions', findS: 'Find', account: 'Account' },
      links: { faq: 's/faq', help: 's/contact' },
      biz: [['Healthier people, stronger organisations', 'Mental wellbeing support for your organisation.'], [['building', 'For Employers', 'Employee mental wellbeing', 's/employee-wellbeing'], ['heart', 'Partnerships', 'Partner with TimeToBetter', 's/partnerships'], ['monitor', 'Educational Institutions', 'Support educational communities', 's/education'], ['chat', 'Business Enquiries', 'Speak with our business team', 's/contact']]],
      pro: [['Grow your practice with us', 'Connect with clients and manage your professional practice.'], [['userplus', 'Join TimeToBetter', 'Join our professional network', ADS], ['monitor', 'Professional Platform', 'Tools to manage your practice', '/expert/'], ['shield', 'Professional Requirements', 'Qualifications and verification', 's/professional-requirements'], ['help', 'Professional FAQs', 'Answers to your questions', 's/expert-faq']]],
      services: [['Support for every stage of life', 'Find the right support for you and your loved ones.'], [['user', 'Individual Therapy', 'Support for your mental and emotional wellbeing', 'individual-therapy'], ['heart', 'Couples & Family Therapy', 'Build healthier relationships and stronger connections', 'marriage-family-therapy'], ['kids', 'Child & Teen Therapy', 'Support through childhood and adolescence', 'child-therapy']], ['Find a Therapist', 'online-therapists']],
      areas: [['How can we help?', 'Find professional support for what matters to you.'], [
        ['brain', 'Mental Health', [['Anxiety', 'anxiety-therapy'], ['Depression', 'depression-therapy'], ['ADHD', 'adhd-therapy'], ['Trauma', 'trauma-therapy'], ['PTSD', 'ptsd-therapy'], ['Panic Attacks', 'panic-attacks-therapy']]],
        ['heart', 'Relationships & Family', [['Relationship Problems', 'relationship-therapy'], ['Infidelity & Trust', 'affairs-betrayals-therapy'], ['Separation & Divorce', 'separation-divorce-therapy'], ['Parenting Challenges', 'parenting-therapy'], ['Family Conflicts', 'family-conflict-therapy']]],
        ['leaf', 'Emotional Wellbeing', [['Stress', 'stress-therapy'], ['Low Self-Esteem', 'low-self-esteem-therapy'], ['Grief & Loss', 'bereavement-therapy'], ['Loneliness', 'loneliness-therapy'], ['Anger Management', 'anger-management-therapy'], ['Emotional Wellbeing', 'emotional-wellbeing-therapy']]],
        ['briefcase', 'Work & Personal Growth', [['Burnout', 'burnout-therapy'], ['Work-Related Stress', 'work-related-stress-therapy'], ['Life Transitions', 'life-transitions-therapy'], ['Personal Development', 'personal-development'], ['Life & Career Coaching', 'life-career-coaching']]]
      ], ['View all areas of support', 'therapies']],
      resources: [['Guidance for your wellbeing', 'Helpful information to make your next step feel easier.'], [['route', 'How It Works', 'Getting started with therapy', 's/how-it-works'], ['shield', 'Trust & Safety', 'Our professional standards', 's/trust-safety'], ['chat', 'Ask a Professional', 'Spanish-language community', ASK], ['book', 'Blog & Articles', 'Mental health and wellbeing', 'blog'], ['help', 'FAQs', 'Answers to your questions', 's/faq'], ['chat', 'Contact & Support', 'We’re here to help', 's/contact']]]
    },
    es: {
      s: { tagline: 'Terapia y coaching online', biz: 'Para empresas', pro: 'Para profesionales', services: 'Nuestros servicios', areas: 'Áreas de apoyo', resources: 'Recursos', find: 'Encuentra tu terapeuta', login: 'Iniciar sesión', signup: 'Registrarse', soon: 'Próximamente', open: 'Abrir navegación', close: 'Cerrar navegación', lang: 'Idioma', nav: 'Navegación principal', acct: 'Mi cuenta', credits: 'créditos', avail: 'Créditos disponibles', history: 'Historial de créditos', how: 'Cómo funcionan los créditos', add: 'Añadir créditos', appts: 'Mis citas', msgs: 'Mensajes', dash: 'Mi panel', profile: 'Mi perfil', help: 'Ayuda y soporte', logout: 'Cerrar sesión', home: 'Inicio', sessions: 'Sesiones', findS: 'Buscar', account: 'Cuenta' },
      links: { faq: 's/preguntas-frecuentes-clientes', help: 's/preguntas-frecuentes-clientes' },
      biz: [['Personas sanas, organizaciones fuertes', 'Apoyo al bienestar mental de tu organización.'], [['building', 'Para empresas', 'Bienestar de los empleados', 's/bienestar-laboral'], ['heart', 'Alianzas', 'Colabora con TimeToBetter', 's/alianzas'], ['monitor', 'Instituciones educativas', 'Apoyo a comunidades educativas', 's/instituciones-educativas'], ['chat', 'Consultas empresariales', 'Habla con nuestro equipo', 's/contacto']]],
      pro: [['Haz crecer tu consulta', 'Conecta con clientes y gestiona tu consulta.'], [['userplus', 'Únete a TimeToBetter', 'Únete a nuestra red', ADS], ['monitor', 'Portal profesional', 'Gestiona tu consulta', '/expert/'], ['shield', 'Requisitos profesionales', 'Cualificaciones y verificación', 's/requisitos-profesionales'], ['help', 'Preguntas frecuentes para profesionales', 'Resuelve tus dudas', 's/preguntas-frecuentes']]],
      services: [['Apoyo para cada etapa de la vida', 'Encuentra apoyo para ti y tus seres queridos.'], [['user', 'Terapia individual', 'Apoyo para tu bienestar mental y emocional', 'terapia-individual'], ['heart', 'Terapia de pareja y familiar', 'Construye relaciones más saludables', 'terapia-pareja-familiar'], ['kids', 'Terapia infantil y para adolescentes', 'Apoyo durante la infancia y adolescencia', 'terapia-infantil']], ['Encuentra tu terapeuta', 'terapeutas-online']],
      areas: [['¿Cómo podemos ayudarte?', 'Encuentra apoyo profesional para lo que te importa.'], [
        ['brain', 'Salud mental', [['Ansiedad', 'terapia-ansiedad'], ['Depresión', 'terapia-depresion'], ['TDAH', 'terapia-tdah'], ['Trauma psicológico', 'terapia-trauma'], ['Estrés postraumático (TEPT)', 'terapia-estres-postraumatico'], ['Ataques de pánico', 'terapia-ataques-panico']]],
        ['heart', 'Relaciones y familia', [['Problemas de pareja', 'terapia-problemas-pareja'], ['Infidelidad y confianza', 'terapia-infidelidad-traicion'], ['Separación y divorcio', 'terapia-separacion-divorcio'], ['Dificultades de crianza', 'terapia-crianza'], ['Conflictos familiares', 'terapia-conflictos-familiares']]],
        ['leaf', 'Bienestar emocional', [['Estrés', 'terapia-estres'], ['Baja autoestima', 'terapia-baja-autoestima'], ['Duelo y pérdida', 'terapia-duelo'], ['Soledad', 'terapia-soledad'], ['Control de la ira', 'terapia-control-ira'], ['Bienestar emocional', 'terapia-bienestar-emocional']]],
        ['briefcase', 'Trabajo y desarrollo personal', [['Burnout (agotamiento laboral)', 'terapia-burnout'], ['Estrés laboral', 'terapia-estres-laboral'], ['Cambios de vida', 'terapia-cambios-vida'], ['Desarrollo personal', 'desarrollo-personal'], ['Coaching personal y profesional', 'coaching-personal-profesional']]]
      ], ['Ver todas las áreas de apoyo', 'terapias']],
      resources: [['Orientación para tu bienestar', 'Información para facilitar tu próximo paso.'], [['route', 'Cómo funciona', 'Cómo empezar la terapia', 's/como-funciona'], ['shield', 'Confianza y seguridad', 'Nuestros estándares profesionales', 's/confianza-seguridad'], ['chat', 'Consulta a un profesional', 'Recibe orientación profesional', ASK], ['book', 'Blog y artículos', 'Salud mental y bienestar', 'blog'], ['help', 'Preguntas frecuentes', 'Resuelve tus dudas', 's/preguntas-frecuentes-clientes'], ['chat', 'Contacto y ayuda', 'Estamos para ayudarte', 's/contacto']]]
    }
  }[L];
  var S = C.s;

  /* ---------- html helpers ---------- */
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var arrow = '<span class="ttb-nav-hover-arrow" aria-hidden="true">→</span>';
  function link(href, inner) {
    return href
      ? '<a class="ttb-nav-link" href="' + esc(href) + '">' + inner + arrow + '</a>'
      : '<span class="ttb-nav-link ttb-nav-pending">' + inner + '<small class="ttb-nav-pending-note">' + S.soon + '</small></span>';
  }
  function rich(it) {
    return link(u(it[3]), '<span class="ttb-nav-symbol">' + svg(it[0]) + '</span><span><span class="ttb-nav-link-title">' + esc(it[1]) + '</span><small>' + esc(it[2]) + '</small></span>');
  }
  function panel(id, kind, def, body) {
    var foot = def[2] ? '<a class="ttb-nav-link ttb-nav-menu-footer" href="' + u(def[2][1]) + '">' + esc(def[2][0]) + '<span aria-hidden="true">→</span></a>' : '';
    return '<div class="ttb-nav-panel ttb-nav-refined" data-kind="' + kind + '" id="' + id + '" hidden><div class="ttb-nav-menu-intro"><p>' + esc(def[0][0]) + '</p><small>' + esc(def[0][1]) + '</small></div>' + body + foot + '</div>';
  }
  function dropdown(id, label, panelHtml) {
    return '<div class="ttb-nav-item"><button type="button" class="ttb-nav-trigger" aria-expanded="false" aria-controls="' + id + '">' + esc(label) + '</button>' + panelHtml + '</div>';
  }
  function grid(items, three) { return '<div class="ttb-nav-menu-grid' + (three ? ' ttb-nav-three' : '') + '">' + items.map(rich).join('') + '</div>'; }
  var bizMenu = function (id) { return dropdown(id, S.biz, panel(id, 'business', C.biz, grid(C.biz[1]))); };
  var proMenu = function (id) { return dropdown(id, S.pro, panel(id, 'pro', C.pro, grid(C.pro[1]))); };
  var areasBody = '<div class="ttb-nav-menu-grid">' + C.areas[1].map(function (g) {
    return '<section class="ttb-nav-support-group"><p class="ttb-nav-group-title"><span class="ttb-nav-symbol">' + svg(g[0]) + '</span>' + esc(g[1]) + '</p>' +
      g[2].map(function (x) { return link(u(x[1]), esc(x[0])); }).join('') + '</section>';
  }).join('') + '</div>';

  /* language: reuse the site's own setlang links (keeps the current page) */
  function langHref(code) {
    var a = D.querySelector('.header a[href*="/' + code + '/setlang"]');
    return a ? a.getAttribute('href') : '/' + code + '/setlang?l=' + code.replace('-', '_');
  }
  function langMenu(id) {
    var cur = L.toUpperCase();
    var row = function (code, l, name) {
      var on = code === P;
      return '<a class="ttb-nav-link" hreflang="' + l + '" lang="' + l + '" href="' + esc(langHref(code)) + '"' + (on ? ' aria-current="true"' : '') + '>' + flag(l) + ' ' + name + (on ? ' <span aria-hidden="true">✓</span>' : '') + '</a>';
    };
    return '<div class="ttb-nav-item ttb-nav-lang"><button type="button" class="ttb-nav-trigger" aria-label="' + S.lang + ': ' + cur + '" aria-expanded="false" aria-controls="' + id + '">' + flag(L) + ' ' + cur + '</button>' +
      '<div class="ttb-nav-panel ttb-nav-lang-panel" id="' + id + '" hidden>' + row('en-US', 'en', 'English') + row('es-ES', 'es', 'Español') +
      '<span class="ttb-nav-link ttb-nav-pending">' + flag('tr') + ' Türkçe <small class="ttb-nav-pending-note">' + S.soon + '</small></span></div></div>';
  }

  /* account */
  function accLink(ic, label, href) {
    return '<a class="ttb-nav-link" href="' + esc(href) + '"><span class="ttb-nav-symbol">' + svg(ic) + '</span>' + esc(label) + '</a>';
  }
  /* icon that opens a panel */
  function tool(id, label, content, panelHtml) {
    return '<div class="ttb-nav-item"><button type="button" class="ttb-nav-trigger ttb-nav-acc-trigger" aria-label="' + esc(label) + '" title="' + esc(label) + '" aria-expanded="false" aria-controls="' + id + '">' + content + '</button>' +
      '<div class="ttb-nav-panel ttb-nav-acc-panel" id="' + id + '" hidden>' + panelHtml + '</div></div>';
  }
  /* icon that goes straight to a page */
  function iconLink(label, content, href) {
    return '<a class="ttb-nav-acc-trigger ttb-nav-acc-link" href="' + esc(href) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + content + '</a>';
  }

  /* ---------- build ---------- */
  function build(header) {
    if (built) return; built = true;
    var mode = window.TTB_NAV_MODE;
    var creditEl = D.getElementById('user-credit');
    var signed = mode ? mode === 'signed' : !!creditEl;
    var credit = creditEl ? creditEl.textContent.trim() : '0';
    var nameEl = header.querySelector('.profile-link');
    var name = ((nameEl && (nameEl.getAttribute('title') || nameEl.textContent)) || '').trim();
    var parts = name.split(/\s+/).filter(Boolean);
    var initials = (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : name.slice(0, 2)).toLocaleUpperCase(L) || '•';
    if (signed) H.classList.add('ttb-nav-signed');

    var APPTS = DASH + '?t=appointments', IM = '/' + P + '/im';
    var accountMenu = accLink('user', S.profile, '/' + P + '/profile') + accLink('help', S.help, u(C.links.help)) + accLink('logout', S.logout, '/' + P + '/logout');
    var walletPanel = '<div class="ttb-nav-balance"><small>' + S.avail + '</small><div><span data-ttb-credit style="font-size:inherit">' + esc(credit) + '</span> <span>' + S.credits + '</span></div></div>' +
      accLink('route', S.history, tab(7)) + accLink('help', S.how, u(C.links.faq)) +
      (ADD_CREDITS_URL ? '<a class="ttb-nav-link ttb-nav-cta" href="' + esc(ADD_CREDITS_URL) + '">' + S.add + '</a>' : '');
    var wallet = function (id, compact) {
      return tool(id, S.avail + ': ' + credit, '<span class="ttb-nav-wallet">' + svg('wallet') + ' <span data-ttb-credit>' + esc(credit) + '</span>' + (compact ? '' : ' ' + S.credits) + '</span>', walletPanel);
    };

    var utility = signed
      ? bizMenu('ttb-u-biz') + proMenu('ttb-u-pro') +
        '<div class="ttb-nav-acc-tools">' + wallet('ttb-d-wallet', false) +
        iconLink(S.appts, svg('calendar'), APPTS) +
        iconLink(S.msgs, svg('chat') + '<span class="ttb-im-slot"></span>', IM) +
        tool('ttb-d-acct', S.acct, '<span class="ttb-nav-avatar">' + esc(initials) + '</span>', accountMenu) + '</div>' + langMenu('ttb-d-lang')
      : '<span class="ttb-nav-tagline">' + S.tagline + '</span>' + bizMenu('ttb-u-biz') + proMenu('ttb-u-pro') +
        '<a class="ttb-nav-plain" href="/' + P + '/login">' + S.login + '</a><a class="ttb-nav-plain ttb-nav-signup" href="/' + P + '/signup">' + S.signup + '</a>' + langMenu('ttb-d-lang');

    var mainNav =
      dropdown('ttb-services', S.services, panel('ttb-services', 'services', C.services, grid(C.services[1], true))) +
      dropdown('ttb-areas', S.areas, panel('ttb-areas', 'areas', C.areas, areasBody)) +
      dropdown('ttb-resources', S.resources, panel('ttb-resources', 'resources', C.resources, grid(C.resources[1], true))) +
      '<div class="ttb-nav-m-aud">' + bizMenu('ttb-m-biz') + proMenu('ttb-m-pro') + '</div>' +
      '<div class="ttb-nav-m-cta">' + (signed
        ? '<a class="ttb-nav-link ttb-nav-secondary" href="' + DASH + '">' + S.dash + '</a><a class="ttb-nav-link ttb-nav-cta" href="' + u(C.services[2][1]) + '">' + S.find + '</a>' + langMenu('ttb-m-lang')
        : '<a class="ttb-nav-link ttb-nav-secondary" href="/' + P + '/login">' + S.login + '</a><a class="ttb-nav-link ttb-nav-secondary ttb-nav-signup" href="/' + P + '/signup">' + S.signup + '</a><a class="ttb-nav-link ttb-nav-cta" href="' + u(C.services[2][1]) + '">' + S.find + '</a>') + '</div>';

    var actions = '<a class="ttb-nav-cta ttb-nav-desktop-cta" href="' + u(C.services[2][1]) + '">' + S.find + '</a>' +
      (signed ? '<div class="ttb-nav-m-tools">' + wallet('ttb-m-wallet', true) + '</div>' : '<div class="ttb-nav-m-lang">' + langMenu('ttb-m-lang') + '</div>');

    var bottom = signed ? '<nav class="ttb-nav-bottom" aria-label="' + S.acct + '">' +
      '<a href="/' + P + '/">' + svg('home') + '<span>' + S.home + '</span></a>' +
      '<a href="' + APPTS + '">' + svg('calendar') + '<span>' + S.sessions + '</span></a>' +
      '<a href="' + IM + '">' + svg('chat') + '<span>' + S.msgs + '</span><span class="ttb-nav-unread" data-ttb-im hidden></span></a>' +
      '<a href="' + u(C.services[2][1]) + '">' + svg('search') + '<span>' + S.findS + '</span></a>' +
      tool('ttb-m-acct', S.acct, svg('user') + '<span>' + S.account + '</span>', accountMenu) + '</nav>' : '';

    var root = D.createElement('div');
    root.className = 'ttb-nav';
    root.innerHTML =
      '<div class="ttb-nav-utility"><div class="ttb-nav-in">' + utility + '</div></div>' +
      '<div class="ttb-nav-bar"><div class="ttb-nav-in"><div class="ttb-nav-logo"></div>' +
      '<nav class="ttb-nav-main" id="ttb-nav-main" aria-label="' + S.nav + '">' + mainNav + '</nav>' +
      '<div class="ttb-nav-actions">' + actions + '</div>' +
      '<button type="button" class="ttb-nav-toggle" aria-label="' + S.open + '" aria-expanded="false" aria-controls="ttb-nav-main">☰</button></div></div>' + bottom;

    /* keep the site's own logo element */
    var logoA = header.querySelector('.logo a') || (function () { var a = D.createElement('a'); a.href = '/' + P + '/'; a.innerHTML = '<img src="/images/logo.webp" alt="TimeToBetter">'; return a; })();
    root.querySelector('.ttb-nav-logo').appendChild(logoA);
    header.appendChild(root);

    /* live data */
    var setCredit = function () { var v = creditEl ? creditEl.textContent.trim() : credit; root.querySelectorAll('[data-ttb-credit]').forEach(function (e) { e.textContent = v; }); };
    if (creditEl && window.MutationObserver) new MutationObserver(setCredit).observe(creditEl, { childList: true, characterData: true, subtree: true });
    var im = D.getElementById('IMwaitingMessage'), slot = root.querySelector('.ttb-im-slot');
    if (im && slot) {
      slot.parentNode.replaceChild(im, slot);
      var mirror = function () {
        var t = im.textContent.trim(), show = t && t !== '0' && getComputedStyle(im).display !== 'none';
        root.querySelectorAll('[data-ttb-im]').forEach(function (b) { b.textContent = t; b.hidden = !show; });
      };
      mirror();
      if (window.MutationObserver) new MutationObserver(mirror).observe(im, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    }
    root.querySelectorAll('a[href]').forEach(function (a) { if (a.pathname === location.pathname && !a.hash && !a.search && !/setlang/.test(a.href)) a.setAttribute('aria-current', 'page'); });

    behave(root);
  }

  /* ---------- behaviour ---------- */
  function behave(root) {
    var nav = root.querySelector('.ttb-nav-main'), toggle = root.querySelector('.ttb-nav-toggle');
    var triggers = [].slice.call(root.querySelectorAll('.ttb-nav-trigger'));
    var mq = window.matchMedia('(max-width:999px)');
    var pane = function (b) { return D.getElementById(b.getAttribute('aria-controls')); };
    var set = function (b, open) { b.setAttribute('aria-expanded', String(open)); pane(b).hidden = !open; };
    var close = function (except) { triggers.forEach(function (b) { if (b !== except) set(b, false); }); };
    var overflow = '';
    var mobileOpen = function (open) {
      var was = nav.classList.contains('ttb-nav-open');
      nav.classList.toggle('ttb-nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? S.close : S.open);
      toggle.textContent = open ? '×' : '☰';
      if (open && !was) { overflow = D.body.style.overflow; D.body.style.overflow = 'hidden'; }
      else if (!open && was) { D.body.style.overflow = overflow; close(); }
    };
    var place = function (b) {
      var p = pane(b);
      if (!p.classList.contains('ttb-nav-refined') || mq.matches) return;
      p.style.setProperty('--ttb-left', '0px');
      var r = p.getBoundingClientRect();
      p.style.setProperty('--ttb-left', Math.max(16 - r.left, Math.min(0, window.innerWidth - 16 - r.right)) + 'px');
    };
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.ttb-nav-trigger');
      if (b) { var open = b.getAttribute('aria-expanded') !== 'true'; close(b); set(b, open); if (open) place(b); return; }
      if (e.target.closest('.ttb-nav-toggle')) { mobileOpen(!nav.classList.contains('ttb-nav-open')); return; }
      if (e.target.closest('a[href]')) { mobileOpen(false); close(); }
    });
    D.addEventListener('click', function (e) { if (!root.contains(e.target)) close(); });
    D.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var b = triggers.filter(function (t) { return t.getAttribute('aria-expanded') === 'true'; })[0];
      if (b) { close(); b.focus(); } else if (nav.classList.contains('ttb-nav-open')) { mobileOpen(false); toggle.focus(); }
    });
    root.addEventListener('focusout', function (e) {
      if (!e.relatedTarget) return;
      var item = e.target.closest('.ttb-nav-item');
      if (item && !item.contains(e.relatedTarget)) { var b = item.querySelector('.ttb-nav-trigger'); if (b) set(b, false); }
    });
    var onMq = function () { mobileOpen(false); close(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
    window.addEventListener('resize', function () { triggers.filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; }).forEach(place); });
  }

  /* dashboard deep links: /profile/dashboard/#ttb-tab=7 -> p2SwitchTab(7) */
  function applyTab() {
    var t = location.hash.match(/ttb-tab=(\d+)/);
    if (t && /\/profile\/dashboard/.test(location.pathname) && typeof window.p2SwitchTab === 'function') window.p2SwitchTab(+t[1]);
  }
  window.addEventListener('load', applyTab);
  window.addEventListener('hashchange', applyTab);

  /* ---------- start as soon as the header has been parsed ---------- */
  function boot() {
    var h = D.querySelector('header.header');
    if (!h || (!h.nextElementSibling && D.readyState === 'loading')) return false;
    try { build(h); } catch (err) { H.classList.remove('ttb-nav-on', 'ttb-nav-signed'); if (window.console) console.error('[ttb-nav]', err); }
    return true;
  }
  if (!boot()) {
    var mo = new MutationObserver(function () { if (boot()) mo.disconnect(); });
    mo.observe(H, { childList: true, subtree: true });
    D.addEventListener('DOMContentLoaded', function () { mo.disconnect(); boot(); });
  }
})();
/* ttb-nav end */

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
