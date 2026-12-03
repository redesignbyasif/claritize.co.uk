/* Claritize — interactions */
(function () {
  'use strict';

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Header shadow on scroll */
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('mobileMenu');
  var scrim = document.getElementById('menuScrim');
  var closeBtn = document.getElementById('mobileClose');

  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (menu) menu.setAttribute('aria-hidden', String(!open));
    if (scrim) scrim.classList.toggle('show', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
  if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        var oq = other.querySelector('.faq-q');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* Reviews slider */
  var track = document.getElementById('reviewsTrack');
  var dotsWrap = document.getElementById('revDots');
  var prev = document.getElementById('revPrev');
  var next = document.getElementById('revNext');
  if (track && dotsWrap) {
    var cards = track.querySelectorAll('.review-card');
    var index = 0;

    var perView = function () {
      var w = window.innerWidth;
      if (w >= 1200) return 3;
      if (w >= 900) return 2;
      return 1;
    };
    var maxIndex = function () { return Math.max(0, cards.length - perView()); };

    var buildDots = function () {
      dotsWrap.innerHTML = '';
      for (var i = 0; i <= maxIndex(); i++) {
        (function (i) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', 'Go to review ' + (i + 1));
          if (i === index) b.classList.add('active');
          b.addEventListener('click', function () { goTo(i); });
          dotsWrap.appendChild(b);
        })(i);
      }
    };
    var goTo = function (i) {
      index = Math.min(Math.max(i, 0), maxIndex());
      var card = cards[0];
      if (card) {
        var gap = 16;
        if (typeof track.scrollTo === 'function') {
          track.scrollTo({ left: (card.offsetWidth + gap) * index, behavior: 'smooth' });
        } else {
          track.scrollLeft = (card.offsetWidth + gap) * index;
        }
      }
      dotsWrap.querySelectorAll('button').forEach(function (b, bi) { b.classList.toggle('active', bi === index); });
    };
    var rebuild = function () { buildDots(); goTo(index); };

    if (prev) prev.addEventListener('click', function () { goTo(index - 1); });
    if (next) next.addEventListener('click', function () { goTo(index + 1); });
    track.addEventListener('scroll', function () {
      var card = cards[0];
      if (!card) return;
      var i = Math.round(track.scrollLeft / (card.offsetWidth + 16));
      if (i !== index) {
        index = i;
        dotsWrap.querySelectorAll('button').forEach(function (b, bi) { b.classList.toggle('active', bi === index); });
      }
    }, { passive: true });
    window.addEventListener('resize', rebuild);
    rebuild();
  }

  /* Smooth anchor scroll with sticky-header offset */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
