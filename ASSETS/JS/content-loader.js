/* ASSETS/JS/content-loader.js */
(function () {
  'use strict';

  const API = './api/content.php';

  function esc(s) {
    if (s === null || s === undefined || s === '') return null;
    return String(s).replace(/[<>&"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
  }
  function faNum(n) { return Number(n || 0).toLocaleString('fa-IR'); }

  function loadContent() {
    fetch(API, { credentials: 'include' })
      .then(r => r.text())
      .then(text => {
        let res;
        try {
          res = JSON.parse(text);
        } catch (e) {
          console.error('[content-loader] پاسخ غیر JSON:', text.substring(0, 500));
          throw new Error('پاسخ نامعتبر از سرور — فایل api/config.php را بررسی کنید');
        }
        if (!res.success) throw new Error(res.message || 'API error');
        const d = res.data;
        renderSlides(d.slides);
        renderPromo(d.promo);
        renderStats(d.stats);
        renderAdvisors(d.advisors);
        renderTodayVideo(d.today_video);
        if (window.initScrollReveal) window.initScrollReveal();
        trackView();
      })
      .catch(err => {
        console.error('[content-loader]', err);
        renderEmptyStates();
      });
  }

  /* ---------- اسلایدر ---------- */
  function renderSlides(slides) {
    const track = document.getElementById('sliderTrack');
    const dotsWrap = document.getElementById('sliderDots');
    if (!track) return;
    if (!slides || slides.length === 0) {
      track.innerHTML = '<div class="empty-slide">محتوایی وجود ندارد</div>';
      if (dotsWrap) dotsWrap.innerHTML = '';
      return;
    }
    track.innerHTML = slides.map((s, i) => {
      const img = s.image
        ? `<img src="${s.image}" alt="${esc(s.title) || 'اسلاید'}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'slide-placeholder',textContent:'عکسی وجود ندارد'}))">`
        : `<div class="slide-placeholder">عکسی وجود ندارد</div>`;
      const badge = s.badge_text
        ? `<span class="slide-badge">${s.badge_icon ? `<i class="${s.badge_icon}"></i>` : ''} ${esc(s.badge_text)}</span>`
        : '';
      const title = s.title ? `<h1>${esc(s.title)}</h1>` : `<h1>تعریف نشده</h1>`;
      const subtitle = s.subtitle ? `<h2>${esc(s.subtitle)}</h2>` : `<h2>تعریف نشده</h2>`;
      const desc = s.description ? `<p>${esc(s.description)}</p>` : '';
      const btns = [];
      if (s.btn1_text) btns.push(`<a href="${s.btn1_link || '#'}" class="btn-primary">${esc(s.btn1_text)} <i class="fa-solid fa-arrow-left"></i></a>`);
      if (s.btn2_text) btns.push(`<a href="${s.btn2_link || '#'}" class="btn-play"><i class="fa-solid fa-play"></i> ${esc(s.btn2_text)}</a>`);
      return `<div class="slide ${i === 0 ? 'active' : ''}">
        ${img}<div class="slide-gradient"></div>
        <div class="slide-content">${badge}${title}${subtitle}${desc}<div class="slide-actions">${btns.join('')}</div></div>
      </div>`;
    }).join('');
    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map((_, i) =>
        `<button class="dot ${i === 0 ? 'active' : ''}" aria-label="اسلاید ${i + 1}"></button>`
      ).join('');
    }
    if (window.initSlider) window.initSlider();
  }

  /* ---------- تبلیغ ---------- */
  function renderPromo(promo) {
    const el = document.getElementById('heroSidePromo');
    if (!el) return;
    if (!promo) { el.style.display = 'none'; return; }
    const tagText = el.querySelector('.promo-tag-text');
    if (tagText) tagText.textContent = promo.tag_text || 'تبلیغات';
    const tagIcon = el.querySelector('.promo-top-tag i');
    if (tagIcon && promo.tag_icon) tagIcon.className = promo.tag_icon;
    el.querySelector('.promo-title').textContent = promo.title || 'تعریف نشده';
    el.querySelector('.promo-subtitle').textContent = promo.subtitle || '';
    const cta = el.querySelector('.btn-promo-cta');
    if (cta) {
      const ctaText = cta.querySelector('.promo-cta-text');
      if (ctaText) ctaText.textContent = promo.cta_text || 'ثبت‌نام';
      cta.onclick = () => location.href = promo.cta_link || '#';
    }
    if (window.initPromoTimer) window.initPromoTimer(promo.countdown_end);
  }

  /* ---------- آمار ---------- */
  function renderStats(stats) {
    const row = document.getElementById('statsRow');
    if (!row) return;
    if (!stats || !stats.length) { row.innerHTML = '<div class="empty-stat">آماری موجود نیست</div>'; return; }
    row.innerHTML = stats.map((s, i) => `
      <div class="stat-item">
        <span class="stat-val">${faNum(s.value)}${s.suffix || ''} <i class="${s.icon || ''}"></i></span>
        <span class="stat-lbl">${esc(s.label) || ''}</span>
      </div>
      ${i < stats.length - 1 ? '<div class="stat-divider"></div>' : ''}
    `).join('');
  }

  /* ---------- مشاوران ---------- */
  function renderAdvisors(advisors) {
    const grid = document.getElementById('advisorsGrid');
    if (!grid) return;
    if (!advisors || !advisors.length) {
      grid.innerHTML = '<div class="empty-advisor">مشاوری وجود ندارد</div>';
      return;
    }
    grid.innerHTML = advisors.slice(0, 4).map(a => `
      <div class="advisor-card">
        <div class="advisor-img-wrapper">
          ${a.avatar
            ? `<img src="${a.avatar}" alt="${esc(a.fullname)}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'advisor-placeholder',textContent:'عکسی وجود ندارد'}))">`
            : `<div class="advisor-placeholder">عکسی وجود ندارد</div>`}
          ${a.is_online ? '<span class="online-dot"></span>' : ''}
        </div>
        <h3>${esc(a.fullname) || 'تعریف نشده'}</h3>
        <p>${esc(a.specialty) || ''}</p>
        <div class="rating"><i class="fa-solid fa-star"></i> ${a.rating ? a.rating.toFixed(1) : '—'}</div>
        <a href="${a.link || '#'}"><button class="btn-outline">رزرو نوبت</button></a>
      </div>`).join('');
  }

  /* ---------- ویدیو ---------- */
  function renderTodayVideo(v) {
    const wrap = document.getElementById('todayVideoContainer');
    if (!wrap) return;
    if (!v) { wrap.innerHTML = '<div class="empty-video">محتوایی وجود ندارد</div>'; return; }
    const videoSrc = v.video_filename ? `./ASSETS/VIDEOS/${v.video_filename}.mp4` : null;
    wrap.innerHTML = `
      <div class="video-card">
        <div class="video-thumbnail">
          ${v.thumbnail
            ? `<img src="${v.thumbnail}" alt="ویدیو" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'slide-placeholder',textContent:'عکسی وجود ندارد'}))">`
            : `<div class="slide-placeholder">عکسی وجود ندارد</div>`}
          ${videoSrc ? `<div class="play-btn" data-video="${videoSrc}"><i class="fa-solid fa-play"></i></div>` : ''}
          ${v.duration ? `<span class="duration">${esc(v.duration)}</span>` : ''}
          ${v.is_live ? '<span class="video-live">پخش زنده</span>' : ''}
        </div>
        <div class="video-info">
          <h3>${esc(v.title) || 'تعریف نشده'}</h3>
          <p>${esc(v.description) || ''}</p>
        </div>
        <div class="video-author">
          ${v.author_avatar ? `<img src="${v.author_avatar}" alt="${esc(v.author_name)}">` : ''}
          <div class="video-author-info">
            <span class="video-author-name">${esc(v.author_name) || 'ناشناس'}</span>
            <span class="video-author-role">${esc(v.author_role) || ''}</span>
          </div>
          <a href="#" class="video-author-follow">دنبال کردن</a>
        </div>
      </div>`;
    wrap.querySelectorAll('.play-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-video');
        if (src) window.open(src, '_blank');
      });
    });
  }

  /* ---------- خالی ---------- */
  function renderEmptyStates() {
    const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    set('sliderTrack', '<div class="empty-slide">محتوایی وجود ندارد</div>');
    set('advisorsGrid', '<div class="empty-advisor">مشاوری وجود ندارد</div>');
    set('todayVideoContainer', '<div class="empty-video">محتوایی وجود ندارد</div>');
    set('statsRow', '<div class="empty-stat">آماری موجود نیست</div>');
  }

  function trackView() {
    fetch('./api/track-view.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ page: 'home' })
    }).catch(() => {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadContent);
  } else {
    loadContent();
  }
})();