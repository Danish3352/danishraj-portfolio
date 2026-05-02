/**
 * ═══════════════════════════════════════════════════════════
 * DANISH RAJ D — PORTFOLIO SCRIPTS
 * Features: Typing animation, scroll reveal, theme toggle,
 *           sticky nav, skill bar animation, back-to-top
 * ═══════════════════════════════════════════════════════════
 */

'use strict';

/* ─── TYPING ANIMATION ──────────────────────────────────── */
(function initTyping() {
  const phrases = [
    'Aspiring Software Engineer',
    'AI & Data Enthusiast',
    'Enterprise Solutions Thinker',
    'Problem Solver',
    'Full-Stack Developer',
  ];

  const el = document.getElementById('typingText');
  if (!el) return;

  let phraseIdx  = 0;
  let charIdx    = 0;
  let isDeleting = false;
  let pause      = false;

  function type() {
    const current = phrases[phraseIdx];

    if (!isDeleting) {
      // Typing forward
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;

      if (charIdx === current.length) {
        // Pause at end before deleting
        pause = true;
        setTimeout(() => { pause = false; isDeleting = true; tick(); }, 2000);
        return;
      }
    } else {
      // Deleting
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;

      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    if (!pause) tick();
  }

  function tick() {
    const delay = isDeleting ? 55 : 95;
    setTimeout(type, delay);
  }

  tick();
})();


/* ─── NAVBAR SCROLL BEHAVIOUR ───────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ─── HAMBURGER / MOBILE NAV ────────────────────────────── */
(function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close when any nav link is clicked
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();


/* ─── DARK / LIGHT THEME TOGGLE ─────────────────────────── */
(function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  const icon      = document.getElementById('themeIcon');
  const html      = document.documentElement;
  if (!toggleBtn || !icon) return;

  // Load saved preference
  const saved = localStorage.getItem('portfolio-theme') || 'light';
  applyTheme(saved);

  toggleBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    if (theme === 'dark') {
      icon.className = 'fas fa-sun';
    } else {
      icon.className = 'fas fa-moon';
    }
  }
})();


/* ─── SCROLL REVEAL ─────────────────────────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el    = entry.target;
        const delay = parseInt(el.dataset.delay || '0', 10);

        setTimeout(() => {
          el.classList.add('revealed');
        }, delay);

        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ─── SKILL BAR ANIMATION ───────────────────────────────── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.sb-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const fill  = entry.target;
        const width = fill.dataset.width || '0';
        fill.style.width = width + '%';
        observer.unobserve(fill);
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach(fill => observer.observe(fill));
})();


/* ─── BACK TO TOP ───────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ─── ACTIVE NAV LINK HIGHLIGHT ─────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link:not(.nav-link--cta)');
  if (!sections.length || !navLinks.length) return;

  function updateActive() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();


/* ─── SMOOTH HOVER TILT ON PROJECT CARDS (desktop) ─────── */
(function initCardTilt() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      // Very subtle — cards are already 3D flipping
    });
  });
})();


/* ─── COUNTER ANIMATION FOR STATS ───────────────────────── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  if (!stats.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el     = entry.target;
        const target = parseFloat(el.textContent);
        const isFloat = el.textContent.includes('.');
        const suffix  = el.textContent.replace(/[\d.]/g, '');

        if (isNaN(target)) return;

        let start   = 0;
        const step  = target / 40;
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            el.textContent = (isFloat ? target.toFixed(2) : Math.floor(target)) + suffix;
            clearInterval(timer);
          } else {
            el.textContent = (isFloat ? start.toFixed(2) : Math.floor(start)) + suffix;
          }
        }, 30);

        observer.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );

  stats.forEach(el => observer.observe(el));
})();


/* ─── NAVBAR ACTIVE STYLE ───────────────────────────────── */
(function injectActiveNavStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active {
      color: var(--blue-bright) !important;
      background: var(--blue-pale) !important;
    }
  `;
  document.head.appendChild(style);
})();


/* ─── TOUCH DEVICE: REVEAL PROJECT BACK PANEL ───────────── */
(function initMobileProjectToggle() {
  if (!window.matchMedia('(max-width: 768px)').matches) return;

  // On mobile the cards are flat — nothing to do
  // Back panels are hidden via CSS, show project info in front panel only
})();


/* ─── LOG READY ─────────────────────────────────────────── */
console.log('%c Danish Raj D — Portfolio Loaded ✓', 'color:#2563eb;font-weight:700;font-size:14px;');
