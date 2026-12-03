/**
 * =====================================================
 * Auth Guard v5.0 — سازگار با هدر تزریقی
 * =====================================================
 */
(function (window) {
    'use strict';

    const TOKEN_KEY = 'mehreban_token';
    const USER_KEY  = 'mehreban_user';

    function detectPrefix() {
        const path = window.location.pathname;
        if (/\/(Consultation|Store|Society|Educational-Video|Play&Painting|Profile|Cart|Orders|Settings|Notifications|Favorites|Advisor|Seller|Admin)\//.test(path)) {
            return '../';
        }
        return './';
    }

    function apiBase() {
        return detectPrefix() + 'api';
    }

    const Auth = {
        saveToken(t) { try { localStorage.setItem(TOKEN_KEY, t); } catch (e) {} },
        getToken()   { try { return localStorage.getItem(TOKEN_KEY); } catch (e) { return null; } },
        saveUser(u)  { try { localStorage.setItem(USER_KEY, JSON.stringify(u)); } catch (e) {} },
        getUser()    {
            try {
                const raw = localStorage.getItem(USER_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch (e) { return null; }
        },
        isLoggedIn() { return !!this.getToken(); },
        clear() {
            try {
                localStorage.removeItem(TOKEN_KEY);
                localStorage.removeItem(USER_KEY);
            } catch (e) {}
        },
        headers() {
            const h = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
            const t = this.getToken();
            if (t) h['Authorization'] = 'Bearer ' + t;
            return h;
        },
        async logout(silent) {
            try {
                await fetch(apiBase() + '/auth/logout.php', {
                    method: 'POST',
                    headers: this.headers(),
                    credentials: 'include',
                });
            } catch (e) {}
            this.clear();
            updateAuthUI();
            if (!silent) showToast('با موفقیت از حساب خارج شدید', 'success');
        },
    };

    async function apiRequest(endpoint, options) {
        options = options || {};
        try {
            const res = await fetch(apiBase() + endpoint, {
                method:  options.method || 'POST',
                headers: Auth.headers(),
                credentials: 'include',
                body:    options.body ? JSON.stringify(options.body) : undefined,
            });

            let data;
            const text = await res.text();

            try {
                data = JSON.parse(text);
            } catch (e) {
                console.error('[apiRequest] پاسخ JSON نامعتبر:', text.substring(0, 200));
                return {
                    ok: false,
                    status: res.status,
                    data: { success: false, message: 'پاسخ نامعتبر از سرور (HTTP ' + res.status + ')' }
                };
            }

            if (res.status === 500) {
                const msg = data.debug
                    ? 'خطای سرور: ' + data.debug
                    : (data.message || 'خطای داخلی سرور');
                console.error('[apiRequest 500]', data);
                return { ok: false, status: 500, data: { success: false, message: msg } };
            }

            return { ok: res.ok, status: res.status, data };
        } catch (err) {
            console.error('[apiRequest] شبکه:', err);
            return { ok: false, status: 0, data: { success: false, message: 'خطا در ارتباط با سرور' } };
        }
    }

    function showToast(message, type, duration) {
        type = type || 'info';
        duration = duration || 3500;
        let container = document.getElementById('toastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toastContainer';
            container.style.cssText = 'position:fixed;top:90px;left:50%;transform:translateX(-50%);z-index:99999;display:flex;flex-direction:column;gap:10px;pointer-events:none;max-width:90vw;width:380px;';
            document.body.appendChild(container);
        }
        const colors = {
            success: { bg: '#10ac84', icon: 'fa-check-circle' },
            error:   { bg: '#ee5253', icon: 'fa-exclamation-circle' },
            info:    { bg: '#2e86de', icon: 'fa-info-circle' },
            warning: { bg: '#f39c12', icon: 'fa-exclamation-triangle' },
        };
        const cfg = colors[type] || colors.info;
        const toast = document.createElement('div');
        toast.style.cssText = 'background:#fff;border-radius:14px;padding:14px 18px;box-shadow:0 12px 40px rgba(20,30,60,.18);display:flex;align-items:center;gap:12px;border-right:4px solid ' + cfg.bg + ';pointer-events:auto;opacity:0;transform:translateY(-20px);transition:all .35s cubic-bezier(.175,.885,.32,1.275);font-family:Vazirmatn,sans-serif;font-size:14px;font-weight:600;color:#2c3e50;direction:rtl;';
        toast.innerHTML = '<i class="fa-solid ' + cfg.icon + '" style="color:' + cfg.bg + ';font-size:20px;flex-shrink:0;"></i><span style="flex:1;">' + message + '</span>';
        container.appendChild(toast);
        requestAnimationFrame(function () {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });
        setTimeout(function () {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-20px)';
            setTimeout(function () { toast.remove(); }, 400);
        }, duration);
    }

    const AVATAR_COLORS = ['#5b8def','#7c5cff','#e056fd','#ff6b81','#ff9f43','#10ac84','#2e86de','#ee5253','#54a0ff','#5f27cd','#00d2d3','#f368e0','#ff6348','#1dd1a1','#0abde3','#8395a7'];

    function hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
        return hash;
    }
    function getInitial(fullname) {
        if (!fullname) return '?';
        const t = String(fullname).trim();
        return t ? t.charAt(0).toUpperCase() : '?';
    }
    function shadeColor(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, Math.max(0, (num >> 16) + amt));
        const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
        const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }
    function renderAvatar(el, user) {
        if (!el || !user) return;
        const fullname = user.fullname || user.name || '';
        const email    = user.email || '';
        const seed     = (email || fullname || 'mehreban').toLowerCase();
        const color    = AVATAR_COLORS[hashString(seed) % AVATAR_COLORS.length];
        const initial  = getInitial(fullname);
        const size     = parseInt(window.getComputedStyle(el).width) || 34;

        if (user.avatar && String(user.avatar).trim()) {
            el.innerHTML = '';
            el.style.background = 'transparent';
            const img = document.createElement('img');
            img.src = user.avatar;
            img.alt = fullname;
            img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;';
            img.onerror = function () {
                el.innerHTML = initial;
                el.style.background = 'linear-gradient(135deg, ' + color + ', ' + shadeColor(color, -18) + ')';
                el.style.color = '#fff';
                el.style.display = 'inline-flex';
                el.style.alignItems = 'center';
                el.style.justifyContent = 'center';
                el.style.fontWeight = '700';
                el.style.fontSize = (size * 0.42) + 'px';
            };
            el.appendChild(img);
            el.classList.add('has-image');
        } else {
            el.innerHTML = initial;
            el.style.background = 'linear-gradient(135deg, ' + color + ', ' + shadeColor(color, -18) + ')';
            el.style.color = '#fff';
            el.style.display = 'inline-flex';
            el.style.alignItems = 'center';
            el.style.justifyContent = 'center';
            el.style.fontWeight = '700';
            el.style.fontSize = (size * 0.42) + 'px';
            el.classList.remove('has-image');
        }
    }

    function roleMenus() {
        const p = detectPrefix();
        return {
            user: [
                { label: 'پروفایل من',        icon: 'fa-solid fa-user',              href: p + 'Profile/profile.html' },
                { label: 'سبد خرید',          icon: 'fa-solid fa-cart-shopping',     href: p + 'Cart/cart.html', badge: '۲' },
                { label: 'سفارش‌های من',       icon: 'fa-solid fa-bag-shopping',      href: p + 'Orders/orders.html' },
                { label: 'نوبت‌های مشاوره',    icon: 'fa-regular fa-calendar-check',  href: p + 'Consultation/my-appointments.html' },
                { label: 'علاقه‌مندی‌ها',       icon: 'fa-regular fa-heart',           href: p + 'Favorites/favorites.html' },
                { label: 'اعلان‌ها',           icon: 'fa-regular fa-bell',            href: p + 'Notifications/notifications.html', badge: '۳' },
                { label: 'تنظیمات حساب',      icon: 'fa-solid fa-gear',              href: p + 'Settings/settings.html' },
                { divider: true },
                { label: 'خروج از حساب',      icon: 'fa-solid fa-right-from-bracket', href: '#', logout: true },
            ],
            advisor: [
                { label: 'داشبورد مشاور',     icon: 'fa-solid fa-gauge-high',        href: p + 'Advisor/dashboard.html' },
                { label: 'نوبت‌های من',        icon: 'fa-regular fa-calendar-check',  href: p + 'Advisor/appointments.html', badge: '۵' },
                { label: 'پروفایل حرفه‌ای',   icon: 'fa-solid fa-id-badge',          href: p + 'Advisor/profile.html' },
                { label: 'درآمد و تسویه',     icon: 'fa-solid fa-wallet',            href: p + 'Advisor/earnings.html' },
                { label: 'نظرات کاربران',     icon: 'fa-solid fa-star',              href: p + 'Advisor/reviews.html' },
                { label: 'مقالات من',         icon: 'fa-solid fa-pen-nib',           href: p + 'Advisor/articles.html' },
                { label: 'تنظیمات',           icon: 'fa-solid fa-gear',              href: p + 'Settings/settings.html' },
                { divider: true },
                { label: 'خروج از حساب',      icon: 'fa-solid fa-right-from-bracket', href: '#', logout: true },
            ],
            seller: [
                { label: 'داشبورد فروشنده',   icon: 'fa-solid fa-gauge-high',        href: p + 'Seller/dashboard.html' },
                { label: 'محصولات من',        icon: 'fa-solid fa-box',               href: p + 'Seller/products.html' },
                { label: 'سفارش‌های دریافتی',  icon: 'fa-solid fa-truck-fast',        href: p + 'Seller/orders.html', badge: '۴' },
                { label: 'درآمد و تسویه',     icon: 'fa-solid fa-wallet',            href: p + 'Seller/earnings.html' },
                { label: 'مدیریت موجودی',     icon: 'fa-solid fa-warehouse',         href: p + 'Seller/inventory.html' },
                { label: 'پروفایل فروشگاه',   icon: 'fa-solid fa-store',             href: p + 'Seller/profile.html' },
                { label: 'تنظیمات',           icon: 'fa-solid fa-gear',              href: p + 'Settings/settings.html' },
                { divider: true },
                { label: 'خروج از حساب',      icon: 'fa-solid fa-right-from-bracket', href: '#', logout: true },
            ],
            admin: [
                { label: 'داشبورد مدیریت',    icon: 'fa-solid fa-gauge-high',        href: p + 'Admin/dashboard.html' },
                { label: 'مدیریت کاربران',    icon: 'fa-solid fa-users-gear',        href: p + 'Admin/users.html' },
                { label: 'مدیریت مشاوران',    icon: 'fa-solid fa-user-doctor',       href: p + 'Admin/advisors.html' },
                { label: 'مدیریت محصولات',    icon: 'fa-solid fa-boxes-stacked',     href: p + 'Admin/products.html' },
                { label: 'مدیریت مسابقات',    icon: 'fa-solid fa-trophy',            href: p + 'Admin/contests.html' },
                { label: 'مدیریت محتوا',      icon: 'fa-solid fa-photo-film',        href: p + 'Admin/content.html' },
                { label: 'گزارش‌ها',           icon: 'fa-solid fa-chart-line',        href: p + 'Admin/reports.html' },
                { label: 'تنظیمات',           icon: 'fa-solid fa-gear',              href: p + 'Admin/settings.html' },
                { divider: true },
                { label: 'خروج از حساب',      icon: 'fa-solid fa-right-from-bracket', href: '#', logout: true },
            ],
        };
    }

    const ROLE_LABELS = {
        user:    { text: 'کاربر عادی',  className: 'role-user' },
        advisor: { text: 'مشاور',       className: 'role-advisor' },
        seller:  { text: 'فروشنده',     className: 'role-seller' },
        admin:   { text: 'مدیر سیستم',  className: 'role-admin' },
    };

    function buildMenuItems(container, role) {
        if (!container) return;
        container.innerHTML = '';
        const menus = roleMenus();
        const items = menus[role] || menus.user;
        items.forEach(function (item) {
            if (item.divider) {
                const hr = document.createElement('div');
                hr.className = 'dropdown-divider';
                container.appendChild(hr);
                return;
            }
            const a = document.createElement('a');
            a.href = item.href || '#';
            a.className = 'dropdown-item' + (item.logout ? ' logout' : '');
            a.setAttribute('role', 'menuitem');
            a.innerHTML = '<i class="' + (item.icon || 'fa-solid fa-circle') + '"></i>' +
                          '<span>' + item.label + '</span>' +
                          (item.badge ? '<span class="dropdown-badge">' + item.badge + '</span>' : '');
            if (item.logout) {
                a.addEventListener('click', function (e) {
                    e.preventDefault();
                    if (confirm('از حساب خود خارج می‌شوید؟')) Auth.logout();
                });
            }
            container.appendChild(a);
        });
    }

    function updateAuthUI() {
        const logged = Auth.isLoggedIn();
        const user   = Auth.getUser();
        document.body.classList.toggle('is-auth', logged);

        document.querySelectorAll('[data-guest-only]').forEach(function (el) {
            if (logged) el.style.setProperty('display', 'none', 'important');
            else el.style.removeProperty('display');
        });
        document.querySelectorAll('[data-auth-only]').forEach(function (el) {
            if (logged) el.style.removeProperty('display');
            else el.style.setProperty('display', 'none', 'important');
        });

        if (logged && user) {
            const firstName = (user.fullname || 'کاربر').trim().split(' ')[0];
            const roleInfo  = ROLE_LABELS[user.role] || ROLE_LABELS.user;

            document.querySelectorAll('[data-avatar]').forEach(function (el) { renderAvatar(el, user); });
            document.querySelectorAll('.user-name').forEach(function (el) { el.textContent = firstName; });

            const ddName  = document.getElementById('dropdownFullName');
            const ddEmail = document.getElementById('dropdownEmail');
            const ddRole  = document.getElementById('dropdownRole');
            if (ddName)  ddName.textContent  = user.fullname || 'کاربر مهربان';
            if (ddEmail) ddEmail.textContent = user.email || '';
            if (ddRole) {
                ddRole.textContent = roleInfo.text;
                ddRole.className = 'pd-role ' + roleInfo.className;
            }

            const mobileName = document.getElementById('mobileUserName');
            const mobileRole = document.getElementById('mobileUserRole');
            if (mobileName) mobileName.textContent = firstName;
            if (mobileRole) mobileRole.textContent = roleInfo.text;

            const menuContainer = document.getElementById('dropdownMenuItems');
            if (menuContainer) buildMenuItems(menuContainer, user.role);

            const headerName = document.getElementById('headerUserName');
            if (headerName) headerName.textContent = firstName;
        } else {
            document.querySelectorAll('[data-avatar]').forEach(function (el) {
                el.innerHTML = '';
                el.style.background = '';
            });
            const menuContainer = document.getElementById('dropdownMenuItems');
            if (menuContainer) menuContainer.innerHTML = '';
        }
    }

    function setupDropdown() {
        const wrapper = document.getElementById('userProfileWrapper');
        const toggle  = document.getElementById('profileToggle');
        if (!wrapper || !toggle) return;
        if (wrapper.dataset.initialized === '1') return;
        wrapper.dataset.initialized = '1';

        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            const isOpen = wrapper.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });
        document.addEventListener('click', function (e) {
            if (!wrapper.contains(e.target)) {
                wrapper.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                wrapper.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /**
     * اجرای init بعد از تزریق هدر
     * منتظر رویداد header:ready می‌مانیم؛ اگر header.js نبود، fallback با MutationObserver
     */
    function init() {
        setupDropdown();
        updateAuthUI();

        if (Auth.isLoggedIn()) {
            apiRequest('/auth/me.php', { method: 'GET' })
                .then(function (res) {
                    if (!res.ok || !res.data.success) {
                        console.warn('[auth] توکن نامعتبر:', res.data.message);
                        Auth.clear();
                        updateAuthUI();
                    } else {
                        Auth.saveUser(res.data.data);
                        updateAuthUI();
                    }
                })
                .catch(function () {
                    updateAuthUI();
                });
        }
    }

    function bootstrap() {
        // اگر هدر همین الان موجود است، مستقیم init کن
        if (document.getElementById('userProfileWrapper')) {
            init();
            return;
        }
        // در غیر این صورت منتظر تزریق هدر بمان
        window.addEventListener('header:ready', init, { once: true });

        // fallback: MutationObserver روی body
        let done = false;
        const obs = new MutationObserver(function () {
            if (document.getElementById('userProfileWrapper') && !done) {
                done = true;
                obs.disconnect();
                init();
            }
        });
        obs.observe(document.body, { childList: true, subtree: true });

        // timeout نهایی
        setTimeout(function () {
            if (!done && document.getElementById('userProfileWrapper')) {
                done = true;
                obs.disconnect();
                init();
            }
        }, 2000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
        bootstrap();
    }

    window.Auth         = Auth;
    window.apiRequest   = apiRequest;
    window.showToast    = showToast;
    window.updateAuthUI = updateAuthUI;
    window.renderAvatar = renderAvatar;
})(window);