// script.js - single-page behavior: theme toggle, mobile nav, modals, vanish overlay, contact validation, smooth scroll, fade-in animations

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  const modalBackdrop = document.querySelector('.modal-backdrop');

  // ---------- Theme: persist in localStorage ----------
  const setTheme = (theme) => {
    app.setAttribute('data-theme', theme);
    // Updated aria-pressed logic for the dark theme default
    themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    // show appropriate icon
    document.getElementById('icon-sun').style.display = theme === 'light' ? 'none' : 'inline';
    document.getElementById('icon-moon').style.display = theme === 'light' ? 'inline' : 'none';
    localStorage.setItem('portfolio-theme', theme);
  };

  const saved = localStorage.getItem('portfolio-theme');
  // Ensure the default is 'dark' unless 'light' was explicitly saved
  setTheme(saved === 'light' ? 'light' : 'dark');

  themeToggle.addEventListener('click', () => {
    const current = app.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(current === 'light' ? 'dark' : 'light');
  });

  // ---------- Mobile nav toggle ----------
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // ---------- Smooth scroll and active highlight ----------
  document.querySelectorAll('.main-nav a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth <= 1000) nav.style.display = 'none';
      document.querySelectorAll('.main-nav a').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
    });
  });

  // ---------- Modal logic ----------
  modalBackdrop.style.display = 'none';
  document.querySelectorAll('[data-modal-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-modal-id');
      const modal = document.getElementById(id);
      if (!modal) return;
      modalBackdrop.style.display = 'flex';
      modal.style.display = 'block';
      setTimeout(() => modalBackdrop.classList.add('show'), 10); // for animation
    });
  });

  modalBackdrop.addEventListener('click', (ev) => {
    if (ev.target === modalBackdrop) closeModals();
  });
  document.querySelectorAll('.close').forEach(c => c.addEventListener('click', closeModals));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModals(); });

  function closeModals() {
    modalBackdrop.classList.remove('show');
    setTimeout(() => {
      modalBackdrop.style.display = 'none';
      document.querySelectorAll('.modal').forEach(m => { m.style.display = 'none'; });
    }, 300); // match transition time
  }

  // ---------- Vanishing overlay ----------
  const vanishOverlay = document.querySelector('.vanish-overlay');
  if (vanishOverlay) {
    const projectsSection = document.querySelector('#projects');
    const updateOverlay = () => {
      const rect = projectsSection.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const ratio = visible / (rect.height || vh);
      const opacity = 1 - Math.min(1, Math.max(0, ratio));
      vanishOverlay.style.opacity = String(opacity);
    };
    window.addEventListener('scroll', updateOverlay, { passive: true });
    window.addEventListener('resize', updateOverlay);
    updateOverlay();
  }

  // ---------- Contact Form Validation ----------
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const msg = form.message.value.trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || !email || !msg) {
        alert('Please fill in all fields.');
        return;
      }
      if (!emailRe.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }
      alert('Message sent — thank you!');
      form.reset();
    });
  }

  // ---------- Fade-in animations for sections ----------
  const sections = document.querySelectorAll('.section, .hero');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => observer.observe(section));

  // Small UX: show/hide mobile nav on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000) nav.style.display = 'flex';
    else nav.style.display = 'none';
  });

  // ---------- Enhanced Modal with Image Gallery ----------
  document.querySelectorAll('.gallery-thumbs .thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const gallery = thumb.closest('.modal-gallery');
      const mainImg = gallery.querySelector('.modal-main-img');
      const activeThumb = gallery.querySelector('.thumb.active');
      
      if (activeThumb) activeThumb.classList.remove('active');
      thumb.classList.add('active');
      
      const thumbImg = thumb.querySelector('img');
      if (thumbImg) {
        mainImg.src = thumbImg.src;
        mainImg.alt = thumbImg.alt;
      }
    });
  });
});