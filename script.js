document.addEventListener('DOMContentLoaded', () => {
  /* ---------- اسلایدر ---------- */
  const slides = [...document.querySelectorAll('.hero-main-slider .slide')];
  const dots = [...document.querySelectorAll('.slider-dots .dot')];
  const prevBtn = document.querySelector('.arrow-btn[aria-label="قبلی"]');
  const nextBtn = document.querySelector('.arrow-btn[aria-label="بعدی"]');
  const slideCounter = document.querySelector('.slide-counter');
  let index = 0, timer = null;

  function updateSlider() {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    if(slideCounter) {
        slideCounter.innerHTML = `<i class="fa-regular fa-clone"></i> ${(index + 1).toLocaleString('fa-IR')} / ${slides.length.toLocaleString('fa-IR')}`;
    }
  }

  function nextSlide() { index = (index + 1) % slides.length; updateSlider(); }
  function prevSlide() { index = (index - 1 + slides.length) % slides.length; updateSlider(); }

  function startAutoPlay() {
    stopAutoPlay();
    timer = setInterval(nextSlide, 6000);
  }
  function stopAutoPlay() {
    if (timer) clearInterval(timer);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      index = i;
      updateSlider();
      startAutoPlay();
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
  
  const sliderWrapper = document.querySelector('.hero-main-slider');
  if (sliderWrapper) {
      sliderWrapper.addEventListener('mouseenter', stopAutoPlay);
      sliderWrapper.addEventListener('mouseleave', startAutoPlay);
  }

  updateSlider();
  startAutoPlay();

  /* ---------- شمارش معکوس تایمر ---------- */
  const timerElements = {
    days: document.querySelector('[data-time="days"]'),
    hours: document.querySelector('[data-time="hours"]'),
    minutes: document.querySelector('[data-time="minutes"]'),
    seconds: document.querySelector('[data-time="seconds"]')
  };

  if (timerElements.days) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 12);
    targetDate.setHours(targetDate.getHours() + 8);
    targetDate.setMinutes(targetDate.getMinutes() + 45);
    targetDate.setSeconds(targetDate.getSeconds() + 32);

    function pad(num) { return num < 10 ? '0' + num : num; }
    function toPersian(num) {
        return num.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
    }

    setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff > 0) {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);

        timerElements.days.textContent = toPersian(pad(d));
        timerElements.hours.textContent = toPersian(pad(h));
        timerElements.minutes.textContent = toPersian(pad(m));
        timerElements.seconds.textContent = toPersian(pad(s));
      } else {
        timerElements.days.textContent = "۰۰";
        timerElements.hours.textContent = "۰۰";
        timerElements.minutes.textContent = "۰۰";
        timerElements.seconds.textContent = "۰۰";
      }
    }, 1000);
  }

  /* ---------- منو موبایل (باز/بسته شدن باگ نداشته باشد) ---------- */
  const menuToggle = document.querySelector('.menu-toggle');
  if(menuToggle) {
      menuToggle.addEventListener('click', () => {
          menuToggle.classList.toggle('active');
          // اگر منوی موبایل پیاده‌سازی شده بود اینجا باز/بسته شود
      });
  }

  /* ---------- انیمیشن اسکرول ---------- */
  const revealItems = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      revealItems.forEach(el => observer.observe(el));
  } else {
      revealItems.forEach(el => el.classList.add('visible'));
  }
});