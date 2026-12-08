document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     اسلایدر — global تا content-loader بعد از رندر صداش بزنه
     ============================================================ */
  window.initSlider = function () {
    const slides = [...document.querySelectorAll('.hero-main-slider .slide')];
    const dots = [...document.querySelectorAll('.slider-dots .dot')];
    const prevBtn = document.querySelector('.arrow-btn[aria-label="قبلی"]');
    const nextBtn = document.querySelector('.arrow-btn[aria-label="بعدی"]');
    const slideCounter = document.querySelector('.slide-counter');
    const sliderWrapper = document.querySelector('.hero-main-slider');

    if (!slides.length) {
      if (slideCounter) slideCounter.innerHTML = '<i class="fa-regular fa-clone"></i> — / —';
      return;
    }

    let index = 0;
    let timer = null;

    function updateSlider() {
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
      if (slideCounter) {
        slideCounter.innerHTML = `<i class="fa-regular fa-clone"></i> ${(index + 1).toLocaleString('fa-IR')} / ${slides.length.toLocaleString('fa-IR')}`;
      }
    }
    function next() { index = (index + 1) % slides.length; updateSlider(); }
    function prev() { index = (index - 1 + slides.length) % slides.length; updateSlider(); }
    function start() { stop(); if (slides.length > 1) timer = setInterval(next, 6000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    dots.forEach((d, i) => { d.onclick = () => { index = i; updateSlider(); start(); }; });
    if (prevBtn) prevBtn.onclick = () => { prev(); start(); };
    if (nextBtn) nextBtn.onclick = () => { next(); start(); };
    if (sliderWrapper) {
      sliderWrapper.onmouseenter = stop;
      sliderWrapper.onmouseleave = start;
    }
    updateSlider();
    start();

    /* ─── Swipe support (mobile) ─── */
    let touchStartX = 0, touchStartY = 0, isDragging = false;
    const SWIPE_THRESHOLD = 45;

    sliderWrapper.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      isDragging = true;
      stop();
    }, { passive: true });

    sliderWrapper.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        // RTL: کشیدن به چپ → بعدی، به راست → قبلی
        if (dx < 0) next(); else prev();
      }
      start();
    }, { passive: true });
  };

  /* ============================================================
     تایمر شمارش معکوس تبلیغ
     ============================================================ */
  window.initPromoTimer = function (endDate) {
    const els = {
      days: document.querySelector('[data-time="days"]'),
      hours: document.querySelector('[data-time="hours"]'),
      minutes: document.querySelector('[data-time="minutes"]'),
      seconds: document.querySelector('[data-time="seconds"]')
    };
    if (!els.days || !endDate) return;
    const target = new Date(endDate).getTime();
    if (isNaN(target)) return;

    function pad(n) { return n < 10 ? '0' + n : String(n); }
    function toFa(n) { return String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]); }

    if (window._promoTimerInterval) clearInterval(window._promoTimerInterval);

    function tick() {
      const diff = target - Date.now();
      if (diff > 0) {
        const d = Math.floor(diff / 86400000);
        const h = Math.floor(diff / 3600000) % 24;
        const m = Math.floor(diff / 60000) % 60;
        const s = Math.floor(diff / 1000) % 60;
        els.days.textContent    = toFa(pad(d));
        els.hours.textContent   = toFa(pad(h));
        els.minutes.textContent = toFa(pad(m));
        els.seconds.textContent = toFa(pad(s));
      } else {
        Object.values(els).forEach(el => el.textContent = '۰۰');
        if (window._promoTimerInterval) clearInterval(window._promoTimerInterval);
      }
    }
    tick();
    window._promoTimerInterval = setInterval(tick, 1000);
  };

  /* ============================================================
     منوی موبایل
     ============================================================ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.classList.remove('active');
    mobileNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');

    // بستن دراپ‌داون پروفایل
    const mp = document.getElementById('mobileProfile');
    if (mp) mp.classList.remove('open');
  }
  function toggleMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', (e) => { e.stopPropagation(); toggleMobileMenu(); });
    document.addEventListener('click', (e) => {
      if (!mobileNav.classList.contains('open')) return;
      if (mobileNav.contains(e.target) || menuToggle.contains(e.target)) return;
      closeMobileMenu();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileMenu(); });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));
  }

  /* ============================================================
     دراپ‌داون پروفایل داخل منوی همبرگری (موبایل)
     ============================================================ */
  document.addEventListener('click', (e) => {
    const profile = document.getElementById('mobileProfile');
    if (!profile) return;

    const clickedLink = e.target.closest('.mobile-dropdown a');
    if (clickedLink) {
      // لینک داخل دراپ‌داون کلیک شد → بستن منو
      if (clickedLink.hasAttribute('data-logout')) {
        e.preventDefault();
        const logoutBtn = document.querySelector('[data-logout]');
        if (logoutBtn) logoutBtn.click();
      }
      return;
    }

    if (profile.contains(e.target)) {
      profile.classList.toggle('open');
      return;
    }

    if (!profile.contains(e.target)) {
      profile.classList.remove('open');
    }
  });

  /* ============================================================
     انیمیشن اسکرول
     ============================================================ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.animate-on-scroll:not(.visible)');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, o) => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('visible'); o.unobserve(e.target); }
        });
      }, { threshold: 0.1 });
      items.forEach(el => obs.observe(el));
    } else {
      items.forEach(el => el.classList.add('visible'));
    }
  }
  window.initScrollReveal = initScrollReveal;
  initScrollReveal();
});