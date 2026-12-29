/* ISGR 2027 — front-end behaviour */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var toTop = document.querySelector('.to-top');
  var toggle = document.querySelector('.nav-toggle');

  /* Header shadow + back-to-top on scroll */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* Mobile navigation */
  var mobile = window.matchMedia('(max-width: 1024px)');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // Phone menu: sub-menus are always listed open, so parent links navigate normally.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      document.body.classList.remove('nav-open');
      if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    }
  });

  /* Countdown */
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var target = new Date(cd.getAttribute('data-countdown')).getTime();
    var el = {};
    ['d', 'h', 'm', 's'].forEach(function (u) { el[u] = cd.querySelector('[data-unit="' + u + '"]'); });
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    var tick = function () {
      var diff = Math.max(0, target - Date.now());
      var d = Math.floor(diff / 864e5);
      var h = Math.floor(diff / 36e5) % 24;
      var m = Math.floor(diff / 6e4) % 60;
      var s = Math.floor(diff / 1e3) % 60;
      el.d.textContent = d; el.h.textContent = pad(h); el.m.textContent = pad(m); el.s.textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* Reveal on scroll */
  var items = document.querySelectorAll('.reveal, .page-content .card, .page-content .person, .page-content .price-card, .page-content .speaker, .page-content .timeline li, .page-content .place, .page-content .split');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px 15% 0px', threshold: 0 });
    items.forEach(function (item, i) {
      item.classList.add('reveal');
      item.style.transitionDelay = Math.min((i % 6) * 60, 300) + 'ms';
      io.observe(item);
    });
  } else {
    items.forEach(function (item) { item.classList.add('is-in'); });
  }
})();
