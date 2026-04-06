/* ===== SCROLL-TRIGGERED REVEAL ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Apply reveal only to cards/content blocks, not trust items or hero
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = [
    ...document.querySelectorAll('.service-card'),
    ...document.querySelectorAll('.testimonial-card'),
    ...document.querySelectorAll('.contact-card'),
    document.querySelector('.about-content'),
    document.querySelector('.about-visual'),
  ].filter(Boolean);

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    const delay = (i % 3);
    if (delay > 0) el.classList.add(`reveal-delay-${delay}`);
    observer.observe(el);
  });

  // Section headers fade in when visible
  document.querySelectorAll('.section-header').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});

/* ===== STICKY HEADER ===== */
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
let menuOpen = false;
hamburger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  navLinks.classList.toggle('open', menuOpen);
  hamburger.setAttribute('aria-expanded', menuOpen);
  const spans = hamburger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ===== ACTIVE NAV STATE ===== */
const navAnchors = document.querySelectorAll('.nav-link');
const sections   = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });
