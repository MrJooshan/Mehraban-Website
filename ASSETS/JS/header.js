/**
 * =====================================================
 * Header & Footer Injector v2.1
 * - دکمه‌های ورود/ثبت‌نام فقط داخل منوی همبرگری در موبایل
 * - دراپ‌داون کاربر داخل باکس منوی موبایل
 * =====================================================
 */
(function (window, document) {
    'use strict';

    function detectPrefix() {
        const path = window.location.pathname;
        if (/\/(Consultation|Store|Society|Educational-Video|Play&Painting|Profile|Cart|Orders|Settings|Notifications|Favorites|Advisor|Seller|Admin)\//.test(path)) {
            return '../';
        }
        return './';
    }

    const P = detectPrefix();

    const NAV_ITEMS = [
        { href: P + 'index.html',                     label: 'خانه',         match: /\/index\.html$/ },
        { href: P + 'Consultation/consultation.html', label: 'مشاوره',       match: /\/Consultation\// },
        { href: P + 'Society/community.html',         label: 'جامعه',        match: /\/Society\// },
        { href: P + 'Store/store.html',               label: 'فروشگاه',      match: /\/Store\// },
        { href: P + 'Educational-Video/videos.html',  label: 'فیلم آموزشی',  match: /\/Educational-Video\// },
        { href: P + 'Play&Painting/play-paint.html',  label: 'بازی و نقاشی', match: /\/Play&Painting\// },
    ];

    function isActive(re) {
        return re.test(window.location.pathname) ? ' active' : '';
    }

    /* ---------------------------------------------------
       آیتم‌های منوی دراپ‌داون (مشترک هدر و موبایل)
       --------------------------------------------------- */
    const DROPDOWN_ITEMS = [
        { href: P + 'Profile/profile.html',     icon: 'fa-regular fa-user',        label: 'پروفایل من' },
        { href: P + 'Orders/orders.html',       icon: 'fa-solid fa-box',           label: 'سفارش‌های من' },
        { href: P + 'Favorites/favorites.html', icon: 'fa-regular fa-heart',       label: 'علاقه‌مندی‌ها' },
        { href: P + 'Notifications/notifications.html', icon: 'fa-regular fa-bell', label: 'اعلان‌ها', badge: '3' },
        { href: P + 'Settings/settings.html',   icon: 'fa-solid fa-gear',          label: 'تنظیمات' },
    ];

    function buildDropdownItems(prefixClass) {
        let html = '';
        DROPDOWN_ITEMS.forEach(function (item) {
            html += '<a href="' + item.href + '" class="dropdown-item ' + (prefixClass || '') + '">';
            html += '  <i class="' + item.icon + '"></i>';
            html += '  <span>' + item.label + '</span>';
            if (item.badge) html += '  <span class="dropdown-badge">' + item.badge + '</span>';
            html += '</a>';
        });
        html += '<div class="dropdown-divider"></div>';
        html += '<a href="#" class="dropdown-item logout" data-logout>';
        html += '  <i class="fa-solid fa-arrow-right-from-bracket"></i>';
        html += '  <span>خروج از حساب</span>';
        html += '</a>';
        return html;
    }

    /* ---------------------------------------------------
       هدر
       --------------------------------------------------- */
    function headerHTML() {
        const desktopLinks = NAV_ITEMS.map(function (i) {
            return '<a href="' + i.href + '" class="nav-link' + isActive(i.match) + '"><span>' + i.label + '</span></a>';
        }).join('');

        const mobileLinks = NAV_ITEMS.map(function (i) {
            return '<li><a href="' + i.href + '" class="mobile-nav-link' + isActive(i.match) + '">' + i.label + ' <i class="fa-solid fa-chevron-left"></i></a></li>';
        }).join('');

        return [
            '<header class="main-header">',
            '  <div class="header-glow" aria-hidden="true"></div>',
            '  <div class="container header-inner">',
            '    <a href="' + P + 'index.html" class="logo" aria-label="مهربان — خانه">',
            '      <img src="' + P + 'ASSETS/IMGS/Logo.png" alt="مهربان — همراه خانواده" class="logo-image" />',
            '    </a>',
            '    <nav class="desktop-nav" aria-label="ناوبری اصلی">' + desktopLinks + '</nav>',
            '    <div class="header-actions">',
            '      <div class="search-bar desktop-search">',
            '        <i class="fa-solid fa-magnifying-glass"></i>',
            '        <input type="text" placeholder="جستجو..." aria-label="جستجو" />',
            '      </div>',
            '      <button class="icon-btn notification-btn" type="button" aria-label="اعلان‌ها" data-auth-only>',
            '        <i class="fa-regular fa-bell"></i>',
            '        <span class="badge-dot"></span>',
            '        <span class="notification-glow" aria-hidden="true"></span>',
            '      </button>',
            '      <div class="auth-buttons" data-guest-only>',
            '        <a href="' + P + 'login.html" class="btn-login">ورود</a>',
            '        <a href="' + P + 'register.html" class="btn-register">ثبت نام</a>',
            '      </div>',
            '      <div class="user-profile-wrapper" id="userProfileWrapper" data-auth-only>',
            '        <button class="user-profile" type="button" id="profileToggle" aria-label="پروفایل کاربر" aria-haspopup="true" aria-expanded="false">',
            '          <span class="user-avatar" id="headerAvatar" data-avatar></span>',
            '          <span class="user-name" id="headerUserName">کاربر</span>',
            '          <i class="fa-solid fa-chevron-down"></i>',
            '        </button>',
            '        <div class="profile-dropdown" id="profileDropdown" role="menu">',
            '          <div class="profile-dropdown-header">',
            '            <span class="user-avatar pdd-avatar" id="dropdownAvatar" data-avatar></span>',
            '            <div class="pdd-info">',
            '              <div class="pd-name" id="dropdownFullName">کاربر مهربان</div>',
            '              <div class="pd-email" id="dropdownEmail">example@mehreban.ir</div>',
            '              <span class="pd-role" id="dropdownRole">کاربر عادی</span>',
            '            </div>',
            '          </div>',
            '          <div id="dropdownMenuItems">' + buildDropdownItems('') + '</div>',
            '        </div>',
            '      </div>',
            '      <button class="menu-toggle" type="button" aria-label="باز کردن منو" aria-expanded="false" aria-controls="mobile-menu">',
            '        <span class="menu-toggle-box">',
            '          <span class="menu-line"></span>',
            '          <span class="menu-line"></span>',
            '          <span class="menu-line"></span>',
            '        </span>',
            '      </button>',
            '    </div>',
            '  </div>',
            '  <nav id="mobile-menu" class="mobile-nav" aria-label="منوی موبایل">',
            '    <div class="mobile-nav-search">',
            '      <div class="search-bar">',
            '        <i class="fa-solid fa-magnifying-glass"></i>',
            '        <input type="text" placeholder="جستجو در مهربان..." aria-label="جستجو" />',
            '      </div>',
            '    </div>',
            '    <ul class="mobile-nav-list">' + mobileLinks + '</ul>',
            /* دکمه‌های ورود/ثبت‌نام — فقط داخل منوی موبایل */
            '    <div class="mobile-nav-auth" data-guest-only>',
            '      <a href="' + P + 'login.html" class="btn-login">ورود</a>',
            '      <a href="' + P + 'register.html" class="btn-register">ثبت نام</a>',
            '    </div>',
            /* پروفایل کاربر با دراپ‌داون داخل باکس منو */
            '    <div class="mobile-nav-profile" id="mobileProfile" data-auth-only>',
            '      <span class="user-avatar" id="mobileAvatar" data-avatar style="width:42px;height:42px;font-size:16px;"></span>',
            '      <div class="mobile-profile-info">',
            '        <div class="user-name" id="mobileUserName">کاربر</div>',
            '        <div class="user-role" id="mobileUserRole">عضو مهربان</div>',
            '      </div>',
            '      <i class="fa-solid fa-chevron-down mobile-profile-chevron"></i>',
            '      <div class="mobile-dropdown" id="mobileDropdown">',
            '        <div id="mobileDropdownItems">' + buildDropdownItems('') + '</div>',
            '      </div>',
            '    </div>',
            '  </nav>',
            '</header>'
        ].join('\n');
    }

    /* ---------------------------------------------------
       فوتر
       --------------------------------------------------- */
    function footerHTML() {
        return [
            '<footer class="main-footer">',
            '  <div class="footer-aurora" aria-hidden="true"></div>',
            '  <div class="container footer-content">',
            '    <div class="footer-col footer-brand">',
            '      <a href="' + P + 'index.html" class="logo" aria-label="مهربان">',
            '        <img src="' + P + 'ASSETS/IMGS/Logo.png" alt="مهربان" class="logo-image logo-image--sm" />',
            '      </a>',
            '      <p>همراه خانواده در مسیر رشد و شکوفایی. با مهربان، زندگی شیرین‌تر می‌شود.</p>',
            '    </div>',
            '    <div class="footer-col footer-links">',
            '      <h4>دسترسی سریع</h4>',
            '      <ul>',
            '        <li><a href="' + P + 'Consultation/consultation.html">مشاوره</a></li>',
            '        <li><a href="' + P + 'Store/store.html">فروشگاه</a></li>',
            '        <li><a href="' + P + 'Educational-Video/videos.html">فیلم آموزشی</a></li>',
            '        <li><a href="' + P + 'Play&Painting/play-paint.html">بازی و نقاشی</a></li>',
            '      </ul>',
            '    </div>',
            '    <div class="footer-col footer-support">',
            '      <h4>پشتیبانی</h4>',
            '      <ul>',
            '        <li><a href="' + P + 'contact.html">تماس با ما</a></li>',
            '        <li><a href="' + P + 'privacy.html">قوانین و مقررات</a></li>',
            '        <li><a href="' + P + 'privacy.html">حریم خصوصی</a></li>',
            '        <li><a href="' + P + 'about-us.html">درباره ی ما</a></li>',
            '      </ul>',
            '    </div>',
            '    <div class="footer-col newsletter-col">',
            '      <h4>خبرنامه</h4>',
            '      <p>از جدیدترین اخبار و تخفیف‌ها باخبر شوید.</p>',
            '      <form class="newsletter-input" novalidate>',
            '        <input type="email" placeholder="ایمیل شما..." aria-label="ایمیل خبرنامه" />',
            '        <button type="submit" aria-label="عضویت"><i class="fa-solid fa-paper-plane"></i></button>',
            '      </form>',
            '    </div>',
            '  </div>',
            '  <div class="footer-social-section">',
            '    <div class="footer-social-title"><i class="fa-solid fa-heart"></i> ما را در شبکه‌های اجتماعی دنبال کنید</div>',
            '    <div class="footer-socials">',
            '      <a href="#" aria-label="اینستاگرام" class="social-btn social-instagram"><i class="fa-brands fa-instagram"></i></a>',
            '      <a href="#" aria-label="تلگرام" class="social-btn social-telegram"><i class="fa-brands fa-telegram"></i></a>',
            '      <a href="#" aria-label="واتساپ" class="social-btn social-whatsapp"><i class="fa-brands fa-whatsapp"></i></a>',
            '      <a href="#" aria-label="یوتیوب" class="social-btn social-youtube"><i class="fa-brands fa-youtube"></i></a>',
            '      <a href="#" aria-label="ایکس" class="social-btn social-x"><i class="fa-brands fa-x-twitter"></i></a>',
            '      <a href="#" aria-label="لینکدین" class="social-btn social-linkedin"><i class="fa-brands fa-linkedin-in"></i></a>',
            '    </div>',
            '    <div class="footer-contact">',
            '      <a href="tel:02112345678" class="footer-contact-item"><i class="fa-solid fa-phone"></i> ۰۲۱-۱۲۳۴۵۶۷۸</a>',
            '      <a href="mailto:info@mehreban.ir" class="footer-contact-item"><i class="fa-solid fa-envelope"></i> info@mehreban.ir</a>',
            '      <a href="#" class="footer-contact-item"><i class="fa-solid fa-location-dot"></i> تهران، خیابان مهربانی</a>',
            '    </div>',
            '  </div>',
            '  <div class="footer-bottom"><p>تمامی حقوق برای مهربان محفوظ است &copy; ۱۴۰۵</p></div>',
            '</footer>'
        ].join('\n');
    }

    /* ---------------------------------------------------
       تزریق
       --------------------------------------------------- */
    function inject() {
        const headerPlaceholder = document.getElementById('site-header');
        if (headerPlaceholder) {
            headerPlaceholder.outerHTML = headerHTML();
        }

        const footerPlaceholder = document.getElementById('site-footer');
        if (footerPlaceholder) {
            footerPlaceholder.outerHTML = footerHTML();
        }

        window.dispatchEvent(new CustomEvent('header:ready'));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', inject);
    } else {
        inject();
    }
})(window, document);