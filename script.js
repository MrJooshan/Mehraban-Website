document.addEventListener('DOMContentLoaded', () => {
  /* ---------- اسلایدر ---------- */
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.slider-dots .dot')];
  let index = 0, timer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showSlide(next) {
    if (!slides.length) return;
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
      slide.setAttribute('aria-hidden', String(i !== index));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
      dot.setAttribute('aria-current', String(i === index));
    });
    const progress = document.querySelector('.slider-progress span');
    if (progress) {
      progress.style.animation = 'none';
      void progress.offsetWidth;
      progress.style.animation = '';
    }
  }
  function startSlider() {
    stopSlider();
    if (slides.length > 1 && !reducedMotion) timer = window.setInterval(() => showSlide(index + 1), 6500);
  }
  function stopSlider() { if (timer) window.clearInterval(timer); timer = null; }
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); startSlider(); }));
  const slider = document.querySelector('.slider-container');
  slider?.addEventListener('mouseenter', stopSlider);
  slider?.addEventListener('mouseleave', startSlider);
  slider?.addEventListener('focusin', stopSlider);
  slider?.addEventListener('focusout', startSlider);
  showSlide(0); startSlider();

  /* ---------- Reveal ---------- */
  const revealItems = document.querySelectorAll('.animate-on-scroll');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08, rootMargin: '0px 0px -30px 0px'});
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('visible'));

  /* ---------- سبد خرید ---------- */
  let cartCount = 0;
  document.querySelectorAll('.add-to-cart').forEach(button => button.addEventListener('click', () => {
    cartCount++;
    button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
    button.setAttribute('aria-label', 'به سبد خرید اضافه شد');
    button.classList.add('added');
    window.setTimeout(() => {
      button.innerHTML = '<i class="fa-solid fa-cart-plus" aria-hidden="true"></i>';
      button.setAttribute('aria-label', 'افزودن به سبد خرید');
      button.classList.remove('added');
    }, 1400);
    let live = document.getElementById('cart-live-status');
    if (!live) {
      live = document.createElement('span');
      live.id = 'cart-live-status';
      live.className = 'sr-only';
      live.setAttribute('aria-live', 'polite');
      document.body.appendChild(live);
    }
    live.textContent = `تعداد اقلام افزوده‌شده به سبد: ${cartCount}`;
  }));

  /* ---------- ناوبری پایین ---------- */
  document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.bottom-nav .nav-item').forEach(nav => {
        nav.classList.remove('active');
        nav.removeAttribute('aria-current');
      });
      item.classList.add('active');
      item.setAttribute('aria-current', 'page');
    });
  });

  /* ---------- سایه هدر ---------- */
  const header = document.querySelector('.main-header');
  const syncHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  syncHeader();
  window.addEventListener('scroll', syncHeader, {passive:true});

  /* ---------- جستجو ---------- */
  const searchFields = [...document.querySelectorAll('.search-bar input')];
  searchFields.forEach(field => field.addEventListener('input', () => {
    searchFields.forEach(other => { if (other !== field) other.value = field.value; });
  }));

  /* ---------- منوی همبرگری موبایل ---------- */
  const menu = document.getElementById('mobile-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuCloseBtns = document.querySelectorAll('[data-menu-close]');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openMenu() {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    menuToggle.setAttribute('aria-label', 'بستن منو');
  }
  function closeMenu() {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-label', 'باز کردن منو');
  }
  menuToggle?.addEventListener('click', () => {
    menu.classList.contains('is-open') ? closeMenu() : openMenu();
  });
  menuCloseBtns.forEach(btn => btn.addEventListener('click', closeMenu));
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
  });

  /* ---------- وضعیت لاگین (دمو) ---------- */
  const isAuth = localStorage.getItem('mehrban-auth') === '1';
  document.body.classList.toggle('is-auth', isAuth);

  document.querySelectorAll('.btn-login, .btn-register').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.setItem('mehrban-auth', '1');
      document.body.classList.add('is-auth');
      if (menu.classList.contains('is-open')) closeMenu();
    });
  });

  /* ---------- شمارش معکوس بنر ---------- */
  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    let days = Number(countdown.dataset.countdown) || 7;
    countdown.textContent = `${days} روز`;
    const tick = () => {
      days = Math.max(0, days - 1);
      countdown.textContent = days === 0 ? 'امروز آخرین روز' : `${days} روز`;
    };
    setInterval(tick, 24 * 60 * 60 * 1000);
  }

  /* ---------- خبرنامه ---------- */
  const newsletter = document.querySelector('.newsletter-input');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletter.querySelector('input');
      if (input && input.value.trim()) {
        input.value = '';
        input.placeholder = 'عضویت شما ثبت شد ✓';
      }
    });
  }
});