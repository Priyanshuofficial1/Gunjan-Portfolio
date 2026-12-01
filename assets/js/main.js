(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const root = document.documentElement;
  const body = document.body;
  const progress = $('#progress');
  const backTop = $('#backTop');
  const nav = $('#nav');
  const themeToggle = $('#themeToggle');
  const menuToggle = $('#menuToggle');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Restore the user's theme without allowing storage restrictions to break the page.
  try {
    if (localStorage.getItem('gunjan-theme') === 'dark') body.classList.add('dark');
  } catch (_) {}
  themeToggle?.setAttribute('aria-label', body.classList.contains('dark') ? 'Switch to light theme' : 'Switch to dark theme');
  themeToggle?.addEventListener('click', () => {
    body.classList.toggle('dark');
    const dark = body.classList.contains('dark');
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    try { localStorage.setItem('gunjan-theme', dark ? 'dark' : 'light'); } catch (_) {}
  });

  // One animation-frame scroll handler keeps progress and back-to-top in sync cheaply.
  let scrollQueued = false;
  const updateScrollUI = () => {
    const maxScroll = root.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${maxScroll > 0 ? root.scrollTop / maxScroll : 0})`;
    backTop?.classList.toggle('visible', root.scrollTop > 500);
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // Accessible mobile navigation; close after selection or Escape.
  const closeMenu = () => {
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.addEventListener('click', () => {
    const open = !nav?.classList.contains('open');
    nav?.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Gentle role rotation; avoid perpetual motion for reduced-motion users.
  const rotating = $('#rotating');
  const words = ['Artificial Intelligence', 'Machine Learning', 'Generative AI', 'Software Development'];
  if (rotating && !reduceMotion) {
    let index = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      rotating.animate(
        [{ opacity: 1, transform: 'translate3d(0,0,0)' }, { opacity: 0, transform: 'translate3d(0,-6px,0)' }],
        { duration: 220, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
      ).onfinish = () => {
        index = (index + 1) % words.length;
        rotating.textContent = words[index];
        rotating.animate(
          [{ opacity: 0, transform: 'translate3d(0,6px,0)' }, { opacity: 1, transform: 'translate3d(0,0,0)' }],
          { duration: 360, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
        );
      };
    }, 3200);
  }

  // Reveal once, with a small stagger for card groups and a safe fallback.
  const revealItems = document.querySelectorAll('.section-kicker, .about-grid, .stat-row, .skill-card, .project-card, .timeline-item, .experience-card, .contact-wrap > h2, .contact-wrap > p');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach((element, index) => {
      if (element.matches('.skill-card, .project-card, .timeline-item')) element.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
      element.classList.add('reveal');
      observer.observe(element);
    });
  } else {
    revealItems.forEach(element => element.classList.add('in-view'));
  }
})();
