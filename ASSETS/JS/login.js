/**
 * فرم ورود — با Toast و انیمیشن
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('login-form');
        if (!form) return;

        const submitBtn  = form.querySelector('button[type="submit"]');
        const btnText    = submitBtn.querySelector('.btn-text');

        // نمایش/مخفی رمز
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = document.getElementById(btn.dataset.target);
                if (!target) return;
                const isPass = target.type === 'password';
                target.type = isPass ? 'text' : 'password';
                btn.innerHTML = `<i class="fa-regular ${isPass ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
            });
        });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email    = form.querySelector('#login-email').value.trim();
            const password = form.querySelector('#login-password').value;
            const remember = form.querySelector('#remember-me')?.checked;

            // اعتبارسنجی ساده
            if (!email || !password) {
                showToast('لطفاً ایمیل و رمز عبور را وارد کنید', 'warning');
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showToast('ایمیل معتبر نیست', 'error');
                return;
            }

            // حالت لودینگ
            submitBtn.disabled = true;
            const originalText = btnText.textContent;
            btnText.textContent = 'در حال ورود...';
            submitBtn.classList.add('loading');

            try {
                const { ok, data } = await apiRequest('/auth/login.php', {
                    method: 'POST',
                    body:   { email, password },
                });

                if (!ok || !data.success) {
                    showToast(data.message || 'ورود ناموفق بود', 'error');
                    return;
                }

                // ذخیره توکن و اطلاعات
                Auth.saveToken(data.data.token);
                Auth.saveUser(data.data.user);

                // پیام خوش‌آمدگویی شخصی‌سازی‌شده
                const firstName = (data.data.user.fullname || 'دوست عزیز').trim().split(' ')[0];
                showToast(`✨ خوش آمدی ${firstName}! در حال ورود به دنیای مهربان...`, 'success', 2500);

                // انتقال به صفحه اصلی
                setTimeout(() => {
                    window.location.href = './index.html';
                }, 1200);

            } catch (err) {
                console.error(err);
                showToast('خطا در ارتباط با سرور', 'error');
            } finally {
                submitBtn.disabled = false;
                btnText.textContent = originalText;
                submitBtn.classList.remove('loading');
            }
        });
    });
})();