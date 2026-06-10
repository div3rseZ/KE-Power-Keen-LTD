/* ═══════════════════════════════════════════════
   KE Power Keen Ltd — script.js
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. NAVBAR: scroll effect + offset for topbar ──
  const navbar = document.getElementById('navbar');
  const topbar = document.querySelector('.topbar');

  function updateNavbar() {
    const scrollY = window.scrollY;
    const topbarH = topbar ? topbar.offsetHeight : 0;

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.style.top = '0';
    } else {
      navbar.classList.remove('scrolled');
      navbar.style.top = topbarH + 'px';
    }
  }

  // Set initial top
  if (topbar) navbar.style.top = topbar.offsetHeight + 'px';
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();


  // ── 2. HAMBURGER MENU ──
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  // ── 3. SCROLL REVEAL (IntersectionObserver) ──
  const animEls = document.querySelectorAll('[data-anim]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  animEls.forEach(el => revealObserver.observe(el));


  // ── 4. COUNTER ANIMATION ──
  function animateCounter(el, target, duration = 1800) {
    const isLarge = target >= 1000;
    const start = performance.now();

    function update(time) {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = isLarge ? current.toLocaleString() : current;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    counterObserver.observe(el);
  });


  // ── 5. INDUSTRY TABS ──
  const tabs   = document.querySelectorAll('.industry-tab');
  const panels = document.querySelectorAll('.industry-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => {
        p.classList.remove('active');
        p.style.animation = '';
      });

      tab.classList.add('active');
      const activePanel = document.getElementById('panel-' + target);
      if (activePanel) {
        activePanel.classList.add('active');
        activePanel.style.animation = 'panelFadeIn 0.4s ease forwards';
      }
    });
  });

  // Inject panel fade animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes panelFadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);


  // ── 6. CONTACT FORM ──
  const form     = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate submission (replace with real fetch/API call)
      setTimeout(() => {
        formNote.textContent = '✓ Your enquiry has been received. We\'ll be in touch shortly.';
        formNote.style.color = '#4ade80';
        btn.textContent = 'Send Enquiry';
        btn.disabled = false;
        form.reset();
      }, 1400);
    });
  }


  // ── 7. SMOOTH SCROLL for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = navbar.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ── 8. PRODUCT CARD entrance — stagger on viewport ──
  const productCards = document.querySelectorAll('.product-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  productCards.forEach(c => cardObserver.observe(c));


  // ── 9. LEADER CARD entrance ──
  document.querySelectorAll('.leader-card').forEach(card => {
    revealObserver.observe(card);
  });


  // ── 10. Active nav highlight on scroll ──
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + id) {
            a.style.color = 'var(--white)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

});
