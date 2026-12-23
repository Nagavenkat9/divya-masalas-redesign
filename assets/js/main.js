/* Divya Masalas — site behaviour */
(function () {
  'use strict';

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---- Horizontal product rail ---- */
  document.querySelectorAll('[data-rail]').forEach(function (rail) {
    var prev = document.querySelector('[data-rail-prev="' + rail.id + '"]');
    var next = document.querySelector('[data-rail-next="' + rail.id + '"]');

    function step() {
      var card = rail.querySelector('.card');
      if (!card) return 320;
      var gap = parseFloat(getComputedStyle(rail).columnGap || 22) || 22;
      return card.getBoundingClientRect().width + gap;
    }

    function sync() {
      if (!prev || !next) return;
      var max = rail.scrollWidth - rail.clientWidth - 2;
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= max;
    }

    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });

    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });

  /* ---- Product gallery ---- */
  var mainImg = document.querySelector('[data-pdp-main]');
  if (mainImg) {
    document.querySelectorAll('[data-pdp-thumb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-src');
        if (!src) return;
        mainImg.src = src;
        mainImg.alt = btn.getAttribute('data-alt') || mainImg.alt;
        document.querySelectorAll('[data-pdp-thumb]').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---- Enquiry form (no backend yet) ---- */
  var form = document.querySelector('[data-enquiry-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('[data-form-status]');
      if (status) {
        status.textContent = 'Thank you — your enquiry has been noted. We will call you back on the number provided.';
        status.style.color = '#1F6B3A';
      }
      form.reset();
    });
  }

  /* ---- Hero carousel ---- */
  var carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.hero-slide'));
    var dotsWrap = carousel.querySelector('[data-carousel-dots]');
    var current = 0;
    var timer = null;
    var DELAY = 3800;

    if (slides.length > 1 && dotsWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show product ' + (i + 1));
        if (i === 0) b.className = 'active';
        b.addEventListener('click', function () { go(i); restart(); });
        dotsWrap.appendChild(b);
      });

      var dots = Array.prototype.slice.call(dotsWrap.children);

      function go(i) {
        current = (i + slides.length) % slides.length;
        slides.forEach(function (s, n) { s.classList.toggle('active', n === current); });
        dots.forEach(function (d, n) { d.classList.toggle('active', n === current); });
      }

      function next() { go(current + 1); }

      function start() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        timer = setInterval(next, DELAY);
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      function restart() { stop(); start(); }

      carousel.addEventListener('mouseenter', stop);
      carousel.addEventListener('mouseleave', start);
      carousel.addEventListener('focusin', stop);
      carousel.addEventListener('focusout', start);

      // Pause when the tab is hidden so slides don't race ahead.
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else restart();
      });

      start();
    }
  }

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
