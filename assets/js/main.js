(function () {
  // Sticky nav
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  var menuClose = document.getElementById('menuClose');
  if (menuClose) {
  menuClose.addEventListener('click', function () {
    burger.classList.remove('open');
    menu.classList.remove('open');
  });
                                     }

  function closeMenu() {
    if (burger) burger.classList.remove('open');
    if (menu) menu.classList.remove('open');
  }

  if (burger && menu) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      burger.classList.toggle('open');
      menu.classList.toggle('open');
    });
  }

  if (menuClose) {
    menuClose.addEventListener('click', function (e) {
      e.stopPropagation();
      closeMenu();
    });
  }

  if (menu) {
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  document.addEventListener('click', function (e) {
    if (menu && menu.classList.contains('open')) {
      var clickedInsideMenu = menu.contains(e.target);
      var clickedBurger = burger && burger.contains(e.target);
      if (!clickedInsideMenu && !clickedBurger) {
        closeMenu();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && menu.classList.contains('open')) {
      closeMenu();
    }
  });

  // Reveal on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // Lightbox
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
  var lb = document.getElementById('lb');
  var lbImg = lb ? lb.querySelector('img') : null;
  var idx = 0;

  function show(i) {
    if (!items.length || !lb || !lbImg) return;
    idx = (i + items.length) % items.length;
    lbImg.src = items[idx].getAttribute('src') || (items[idx].querySelector('img') && items[idx].querySelector('img').src) || '';
    lb.classList.add('open');
  }

  items.forEach(function (el, i) {
    el.addEventListener('click', function () { show(i); });
  });

  if (lb) {
    var lbClose = lb.querySelector('.x');
    var lbPrev = lb.querySelector('.pv');
    var lbNext = lb.querySelector('.nx');
    if (lbClose) lbClose.addEventListener('click', function () { lb.classList.remove('open'); });
    if (lbPrev) lbPrev.addEventListener('click', function () { show(idx - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) lb.classList.remove('open');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // Year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
