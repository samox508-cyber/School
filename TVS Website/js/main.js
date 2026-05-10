/* ============================================================
   THE TVS SCHOOL – Enhanced Interactive JavaScript
   ============================================================ */

// ── Scroll Progress Bar ────────────────────────────────────
const progressBar = document.createElement('div');
progressBar.id = 'scrollProgress';
document.body.prepend(progressBar);

function throttle(fn, wait) {
  let time = Date.now();
  return function() {
    if ((time + wait - Date.now()) < 0) {
      fn();
      time = Date.now();
    }
  }
}

window.addEventListener('scroll', throttle(() => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / total * 100) + '%';
}, 16), { passive: true });

// ── Navbar Scroll Shrink ───────────────────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

// ── Announcement Bar (Removed as per user request) ───────
/*
(function injectAnnouncement() {
  ...
})();
*/

// ── Hamburger Menu ─────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ── Active Nav Link ────────────────────────────────────────
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href && (href === page || (page === '' && href === 'index.html'))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();

// ── Mobile Bottom Nav ──────────────────────────────────────
(function injectMobileNav() {
  if (document.querySelector('.mobile-bottom-nav')) return;
  const nav = document.createElement('nav');
  nav.className = 'mobile-bottom-nav';
  nav.setAttribute('aria-label', 'Mobile navigation');
  nav.innerHTML = `
    <div class="mobile-nav-grid">
      <a href="index.html" class="mobile-nav-item"><div class="nav-icon">🏠</div>Home</a>
      <a href="about.html" class="mobile-nav-item"><div class="nav-icon">ℹ️</div>About</a>
      <a href="academics.html" class="mobile-nav-item"><div class="nav-icon">📚</div>Academics</a>
      <a href="events.html" class="mobile-nav-item"><div class="nav-icon">🎉</div>Events</a>
      <a href="contact.html" class="mobile-nav-item"><div class="nav-icon">📞</div>Contact</a>
    </div>
  `;
  document.body.appendChild(nav);
  const page = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.mobile-nav-item').forEach(item => {
    if (item.getAttribute('href') === page) item.classList.add('active');
  });
})();

// ── Back to Top ────────────────────────────────────────────
const backBtn = document.createElement('button');
backBtn.id = 'backToTop';
backBtn.setAttribute('aria-label', 'Back to top');
backBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>`;
document.body.appendChild(backBtn);
window.addEventListener('scroll', () => {
  backBtn.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Toast Notification (Disabled as per user request) ───────
/*
const toastContainer = document.createElement('div');
toastContainer.id = 'toastContainer';
document.body.appendChild(toastContainer);

function showToast(message, type = 'info', duration = 3500) {
  const icons = { success: '✅', error: '❌', info: '💬', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span>${message}`;
  toastContainer.appendChild(toast);
  requestAnimationFrame(() => { toast.offsetWidth; toast.classList.add('show'); });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}
*/
function showToast(message, type = 'info', duration = 3500) { console.log('Toast suppressed:', message); }

// ── Hero Particles ─────────────────────────────────────────
const particleContainer = document.getElementById('particles');
if (particleContainer) {
  for (let i = 0; i < 26; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 8 + 2;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*14+8}s;
      animation-delay:${Math.random()*10}s;
    `;
    particleContainer.appendChild(p);
  }
}

// ── Typing Animation in Hero ───────────────────────────────
const taglines = ['Shaping Bright Futures', 'Inspiring Young Minds', 'Building Tomorrow\'s Leaders', 'Nurturing Excellence'];
let taglineIdx = 0, charIdx = 0, deleting = false;
const typingEl = document.getElementById('heroTyping');
if (typingEl) {
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  typingEl.after(cursor);
  function typeLoop() {
    const current = taglines[taglineIdx];
    typingEl.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);
    if (!deleting && charIdx > current.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
    if (deleting && charIdx < 0) { deleting = false; taglineIdx = (taglineIdx + 1) % taglines.length; charIdx = 0; }
    setTimeout(typeLoop, deleting ? 55 : 90);
  }
  setTimeout(typeLoop, 1200);
}

// ── Counter Animation ──────────────────────────────────────
function animateCounter(el, target, duration = 2200) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString();
    if (start >= target) clearInterval(timer);
  }, 16);
}
const counters = document.querySelectorAll('.stat-number[data-target]');
if (counters.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target, +e.target.dataset.target); obs.unobserve(e.target); } });
  }, { threshold: 0.6 });
  counters.forEach(c => obs.observe(c));
}

// ── Scroll Reveal ──────────────────────────────────────────
const revealEls = document.querySelectorAll('.highlight-card, .event-row, .facility-card, .lab-card, .coco-card, .quality-card');
if (revealEls.length) {
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) scale(1)';
        ro.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    ro.observe(el);
  });
}

// ── Tilt Effect on Highlight Cards ────────────────────────
document.querySelectorAll('.highlight-card, .stream-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
  });
});

// ── Ripple on Buttons ──────────────────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.classList.add('ripple-btn');
  btn.addEventListener('click', e => {
    const r = btn.getBoundingClientRect();
    const wave = document.createElement('span');
    wave.className = 'ripple-wave';
    const size = Math.max(r.width, r.height);
    wave.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size/2}px;top:${e.clientY - r.top - size/2}px;`;
    btn.appendChild(wave);
    setTimeout(() => wave.remove(), 700);
  });
});

// ── Smooth Scroll for Anchors ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── Academics Tab System ───────────────────────────────────
const tabBtns  = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanes.forEach(p => { p.classList.remove('active'); p.style.animation = ''; });
    btn.classList.add('active');
    const pane = document.getElementById(btn.dataset.tab);
    if (pane) { pane.classList.add('active'); pane.style.animation = 'fadeInUp 0.4s ease'; }
  });
});

// ── FAQ Accordion ──────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Testimonial Slider ─────────────────────────────────────
const track = document.querySelector('.testimonial-track');
const dots   = document.querySelectorAll('.slider-dot');
let slideIdx = 0;
function goToSlide(n) {
  if (!track) return;
  const cards = track.querySelectorAll('.testimonial-card');
  if (!cards.length) return;
  slideIdx = (n + cards.length) % cards.length;
  const cardW = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${slideIdx * cardW}px)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === slideIdx));
}
document.getElementById('sliderPrev')?.addEventListener('click', () => goToSlide(slideIdx - 1));
document.getElementById('sliderNext')?.addEventListener('click', () => goToSlide(slideIdx + 1));
dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(i)));
if (track) setInterval(() => goToSlide(slideIdx + 1), 5000);

// ── Parallax on Hero ───────────────────────────────────────
const heroEl = document.querySelector('.hero');
if (heroEl) {
  window.addEventListener('scroll', throttle(() => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      const content = heroEl.querySelector('.hero-content');
      if (content) content.style.transform = `translateY(${y * 0.2}px)`;
    }
  }, 16), { passive: true });
}

// ── Contact Form ───────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      showToast('Message sent! We\'ll respond within 1–2 days.', 'success');
      contactForm.reset();
      btn.textContent = orig; btn.disabled = false;
    }, 1400);
  });
}

// ── Admission Form ─────────────────────────────────────────
const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
  admissionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = 'Submitting…'; btn.disabled = true;
    setTimeout(() => {
      showToast('Application submitted! We\'ll contact you within 48 hours.', 'success', 5000);
      const msg = document.getElementById('formSuccess');
      if (msg) msg.style.display = 'block';
      admissionForm.reset();
      btn.textContent = 'Submit Application'; btn.disabled = false;
    }, 1600);
  });
}

// ── Gallery Lightbox ───────────────────────────────────────
document.querySelectorAll('.gallery-item').forEach(item => {
  item.style.cursor = 'zoom-in';
  item.addEventListener('click', () => {
    const emoji = item.querySelector('.gallery-emoji')?.textContent || '🖼️';
    const label = item.querySelector('.gallery-label')?.textContent || '';
    const overlay = document.createElement('div');
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:9999;cursor:zoom-out;animation:fadeIn 0.2s ease;`;
    overlay.innerHTML = `<div style="text-align:center;color:#fff;padding:40px;animation:zoomIn 0.3s ease">
      <div style="font-size:7rem;margin-bottom:20px">${emoji}</div>
      <h3 style="font-family:'Montserrat',sans-serif;font-size:1.3rem;font-weight:700">${label}</h3>
      <p style="opacity:0.5;font-size:0.85rem;margin-top:10px">Click anywhere to close</p>
    </div>`;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});

// ── Keyboard: Close overlays on Escape ────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('[style*="position:fixed"]').forEach(el => {
      if (el.id !== 'scrollProgress' && el.id !== 'backToTop' && el.id !== 'toastContainer' && el.id !== 'navbar') el.remove();
    });
  }
});

// ── Navbar hide on mobile scroll down ─────────────────────
let lastY = 0;
window.addEventListener('scroll', () => {
  if (window.innerWidth > 768) return;
  const cur = window.scrollY;
  if (navbar) navbar.style.transform = cur > lastY && cur > 100 ? 'translateY(-100%)' : '';
  lastY = cur;
}, { passive: true });

// ── Floating Label support ─────────────────────────────────
document.querySelectorAll('.float-group input, .float-group textarea').forEach(el => {
  el.setAttribute('placeholder', ' ');
});

console.log('%c🏫 TVS School Website Loaded', 'color:#1a3f9f;font-size:14px;font-weight:bold;');



