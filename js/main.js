/* Muhammed Shanid K.L - Portfolio interactions */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Footer year ---------- */
  var yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Header shadow on scroll ---------- */
  var header = $('#siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Active nav link (scroll spy) ---------- */
  var navLinks = $$('#siteNav .nav-link');
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('data-target')); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-target') === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function spy() {
    var line = window.innerHeight * 0.35;
    var current = sections[0] ? sections[0].id : 'home';
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= line) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && sections.length) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', spy);
  spy();

  /* ---------- Close the mobile menu after choosing a link ---------- */
  var menu = $('#navMenu');
  navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu && menu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------- Project modal ---------- */
  var projectModal = $('#projectModal');
  if (projectModal) {
    projectModal.addEventListener('show.bs.modal', function (ev) {
      var btn = ev.relatedTarget;
      if (!btn) return;
      var title = btn.getAttribute('data-title') || '';
      var img = $('#pmImg');
      img.src = btn.getAttribute('data-img') || '';
      img.alt = title;
      $('#pmTitle').innerHTML = title;
      $('#pmType').innerHTML = btn.getAttribute('data-type') || '';
      $('#pmAbout').textContent = btn.getAttribute('data-about') || '';

      var list = $('#pmFocus');
      list.innerHTML = '';
      (btn.getAttribute('data-focus') || '').split('|').forEach(function (t) {
        if (!t.trim()) return;
        var li = document.createElement('li');
        li.textContent = t.trim();
        list.appendChild(li);
      });

      var link = $('#pmLink');
      var href = btn.getAttribute('data-link');
      if (href && href !== '#') {
        link.href = href;
        link.style.display = '';
      } else {
        link.style.display = 'none';
      }
    });
  }

  /* ---------- Certificate preview modal ---------- */
  var certModal = $('#certModal');
  if (certModal) {
    certModal.addEventListener('show.bs.modal', function (ev) {
      var btn = ev.relatedTarget;
      if (!btn) return;
      var title = btn.getAttribute('data-title') || '';
      var img = $('#cmImg');
      img.src = btn.getAttribute('data-img') || '';
      img.alt = title + ' certificate';
      $('#cmTitle').textContent = title;
    });
  }

  /* ---------- Contact form (no backend: opens the visitor's email app) ---------- */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = ['cName', 'cEmail', 'cSubject', 'cMessage'].map(function (id) { return document.getElementById(id); });
      var ok = true;
      fields.forEach(function (f) {
        var valid = f.value.trim() !== '' && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      var note = $('#formNote');
      if (!ok) {
        if (note) note.textContent = 'Please fill in all fields with a valid email address.';
        return;
      }
      var body = fields[3].value.trim() + '\n\n- ' + fields[0].value.trim() + ' (' + fields[1].value.trim() + ')';
      window.location.href = 'mailto:shanidshani206@gmail.com' +
        '?subject=' + encodeURIComponent(fields[2].value.trim()) +
        '&body=' + encodeURIComponent(body);
      if (note) note.textContent = 'Opening your email app...';
      form.reset();
    });
    $$('.form-control-x', form).forEach(function (f) {
      f.addEventListener('input', function () { f.classList.remove('is-invalid'); });
    });
  }
})();
