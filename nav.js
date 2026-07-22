/* ===================================================================
   Catering Valencia Oficial — nav + interacciones compartidas
   =================================================================== */
(function(){
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.hamburger');
  var panel = document.querySelector('.mobile-panel');
  var overlay = document.querySelector('.overlay');

  // scroll state for nav
  function onScroll(){
    if(window.scrollY > 40){ nav && nav.classList.add('scrolled'); }
    else { nav && nav.classList.remove('scrolled'); }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // mobile menu
  function openMenu(){
    burger && burger.classList.add('open');
    panel && panel.classList.add('open');
    overlay && overlay.classList.add('open');
    document.body.style.overflow='hidden';
  }
  function closeMenu(){
    burger && burger.classList.remove('open');
    panel && panel.classList.remove('open');
    overlay && overlay.classList.remove('open');
    document.body.style.overflow='';
  }
  function toggleMenu(){
    if(panel && panel.classList.contains('open')) closeMenu(); else openMenu();
  }
  burger && burger.addEventListener('click', toggleMenu);
  overlay && overlay.addEventListener('click', closeMenu);
  if(panel){
    panel.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });
  }
  window.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenu(); });

  // reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  // smooth anchor + close menu
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href');
      if(id.length>1){
        var t = document.querySelector(id);
        if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
      }
    });
  });
})();

/* -------------------------------------------------------------------
   Conversión WhatsApp centralizada.
   Dispara la conversión de Google Ads ANTES de abrir WhatsApp,
   con event_callback + temporizador de respaldo (700ms) por si gtag
   está bloqueado, para no perder el lead.
   ------------------------------------------------------------------- */
function contactoWhatsApp(mensaje){
  var telefono = '34622562401';
  var texto = encodeURIComponent(mensaje || 'Hola, quiero información sobre el catering para mi evento.');
  var url = 'https://wa.me/' + telefono + '?text=' + texto;
  var abierto = false;
  function abrir(){
    if(abierto) return; abierto = true;
    window.open(url, '_blank');
  }
  try{
    if(typeof gtag === 'function'){
      gtag('event','conversion',{
        'send_to':'AW-17945900292/gwovCLbNuPYbEITqou1C',
        'event_callback': abrir
      });
      setTimeout(abrir, 700); // respaldo
    } else {
      abrir();
    }
  }catch(e){ abrir(); }
  return false;
}
