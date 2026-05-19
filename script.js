/* ============================================================
   INFOTECH WIZARDS – Main Script
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Navbar: scroll shadow ---------- */
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ---------- Navbar: active link on scroll ---------- */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ---------- Hamburger menu toggle ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    const isOpen = navLinksEl.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen.toString());
  });

  /* Close mobile menu when a link is clicked */
  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Close mobile menu on outside click */
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      navLinksEl.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- Intersection Observer: fade-in on scroll ---------- */
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  /* Add fade-in class to elements we want to animate */
  const animateEls = document.querySelectorAll(
    '.hero__text, .hero__stat-card, .why-us__image-col, .why-us__content-col, .feature-card'
  );

  animateEls.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = (i * 0.08) + 's';
    observer.observe(el);
  });

})();
