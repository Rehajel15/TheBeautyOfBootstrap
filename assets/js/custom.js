/* =================================================================
   The Beauty of Bootstrap – interactivity
   Initializes Bootstrap plugins plus a few small extras.
   ================================================================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* --- Tooltips & popovers (opt-in via data attributes) --- */
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
      .forEach(function (el) { new bootstrap.Tooltip(el); });
    document.querySelectorAll('[data-bs-toggle="popover"]')
      .forEach(function (el) { new bootstrap.Popover(el); });

    /* --- Color mode (Bootstrap 5.3 color modes) --- */
    const html = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const icon = document.querySelector('[data-theme-icon]');

    function applyTheme(theme) {
      html.setAttribute('data-bs-theme', theme);
      if (icon) {
        icon.classList.toggle('bi-moon-stars-fill', theme === 'light');
        icon.classList.toggle('bi-sun-fill', theme === 'dark');
      }
      try { localStorage.setItem('beauty-theme', theme); } catch (e) {}
    }

    // Apply saved preference or system setting
    let saved = null;
    try { saved = localStorage.getItem('beauty-theme'); } catch (e) {}
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));

    if (toggle) {
      toggle.addEventListener('click', function () {
        const current = html.getAttribute('data-bs-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    /* --- Trigger toast --- */
    const toastBtn = document.getElementById('toastBtn');
    const toastEl = document.getElementById('demoToast');
    if (toastBtn && toastEl) {
      const toast = new bootstrap.Toast(toastEl);
      toastBtn.addEventListener('click', function () { toast.show(); });
    }

    /* --- Back-to-top button --- */
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
      window.addEventListener('scroll', function () {
        backBtn.classList.toggle('d-none', window.scrollY < 400);
      }, { passive: true });
      backBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* --- Copy code to clipboard --- */
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = document.querySelector(btn.getAttribute('data-copy'));
        if (!target || !navigator.clipboard) return;
        navigator.clipboard.writeText(target.innerText).then(function () {
          const i = btn.querySelector('i');
          if (!i) return;
          i.className = 'bi bi-check-lg';
          setTimeout(function () { i.className = 'bi bi-clipboard'; }, 1500);
        });
      });
    });

    /* --- Form validation (Bootstrap style) --- */
    document.querySelectorAll('.needs-validation').forEach(function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (form.checkValidity()) {
          const ok = form.querySelector('#formSuccess');
          if (ok) ok.classList.remove('d-none');
          form.classList.remove('was-validated');
          form.reset();
        } else {
          form.classList.add('was-validated');
        }
      });
    });

    /* --- Scroll reveal via IntersectionObserver --- */
    const reveals = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* --- Animated counters in the hero section --- */
    function animateCount(el) {
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = Math.round(target * eased); // no separator (year stays "2011")
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    const counters = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window) {
      const co = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animateCount(entry.target); obs.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { co.observe(el); });
    } else {
      counters.forEach(animateCount);
    }

  });
})();
