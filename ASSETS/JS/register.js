/**
 * =====================================================
 * ثبت‌نام — مدیریت تب‌ها + ارسال به API + Toast
 * =====================================================
 */
(function () {
    'use strict';

    const tabs  = document.querySelectorAll('.role-tab');
    const forms = document.querySelectorAll('.role-form');

    /* ---------- تغییر تب ---------- */
    function activateRole(role) {
        tabs.forEach(t => {
            const active = t.dataset.role === role;
            t.classList.toggle('active', active);
            t.setAttribute('aria-selected', String(active));
        });
        forms.forEach(f => {
            const active = f.dataset.role === role;
            f.classList.toggle('active', active);
            if (active) {
                f.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
                f.querySelectorAll('.field-error').forEach(el => el.remove());
            }
        });
    }

    tabs.forEach(t => t.addEventListener('click', () => activateRole(t.dataset.role)));

    /* ---------- نمایش / پاکسازی خطا ---------- */
    function showError(input, message) {
        input.classList.add('invalid');
        const parent = input.closest('.form-group') || input.parentElement;
        const prev = parent.querySelector('.field-error');
        if (prev) prev.remove();
        const err = document.createElement('span');
        err.className = 'field-error';
        err.textContent = message;
        parent.appendChild(err);
    }
    function clearError(input) {
        input.classList.remove('invalid');
        const parent = input.closest('.form-group') || input.parentElement;
        const err = parent.querySelector('.field-error');
        if (err) err.remove();
    }

    /* ---------- اعتبارسنجی ---------- */
    function validateForm(form) {
        let valid = true;
        form.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
            clearError(field);

            if (field.type === 'checkbox') {
                if (!field.checked) {
                    valid = false;
                    showError(field.closest('.form-checkbox'), 'پذیرش قوانین الزامی است.');
                }
                return;
            }
            if (!field.value.trim()) {
                valid = false;
                showError(field, 'این فیلد الزامی است.');
                return;
            }
            if (field.type === 'email') {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!re.test(field.value.trim())) {
                    valid = false;
                    showError(field, 'ایمیل معتبر نیست.');
                }
            }
            if (field.type === 'tel') {
                const phone = field.value.replace(/\D/g, '');
                if (!/^09\d{9}$/.test(phone)) {
                    valid = false;
                    showError(field, 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.');
                }
            }
            if (field.type === 'password' && field.value.length < 8) {
                valid = false;
                showError(field, 'رمز عبور باید حداقل ۸ کاراکتر باشد.');
            }
        });
        return valid;
    }

    /* ---------- جمع‌آوری داده‌ها ---------- */
    function collectFormData(form) {
        const fd = new FormData(form);
        const obj = {};
        fd.forEach((v, k) => obj[k] = v);
        return obj;
    }

    /* ---------- نمایش/مخفی رمز ---------- */
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            if (!target) return;
            const isPass = target.type === 'password';
            target.type = isPass ? 'text' : 'password';
            btn.innerHTML = `<i class="fa-regular ${isPass ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
        });
    });

    /* ---------- ارسال به API ---------- */
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!validateForm(form)) {
                const first = form.querySelector('.invalid');
                if (first) {
                    first.focus();
                    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                showToast('لطفاً خطاهای فرم را برطرف کنید', 'warning');
                return;
            }

            const btn = form.querySelector('button[type="submit"]');
            const btnText = btn.querySelector('.btn-text');
            const originalText = btnText.textContent;

            btn.disabled = true;
            btnText.textContent = 'در حال ارسال...';
            btn.classList.add('loading');

            try {
                const payload = collectFormData(form);
                const { ok, data } = await apiRequest('/auth/register.php', {
                    method: 'POST',
                    body:   payload,
                });

                if (!ok || !data.success) {
                    // نمایش خطاهای فیلد از سرور
                    if (data.errors && typeof data.errors === 'object') {
                        Object.entries(data.errors).forEach(([key, msg]) => {
                            const input = form.querySelector(`[name="${key}"]`);
                            if (input) showError(input, msg);
                        });
                    }
                    showToast(data.message || 'ثبت‌نام ناموفق بود', 'error');
                    return;
                }

                // پیام موفقیت شخصی‌سازی‌شده
                const roleNames = {
                    user:    'کاربر عادی',
                    advisor: 'مشاور',
                    seller:  'فروشنده',
                };
                const roleName = roleNames[data.data.role] || 'کاربر';

                if (data.data.status === 'active') {
                    showToast(
                        `🎉 تبریک! ثبت‌نام ${roleName} شما با موفقیت انجام شد. در حال انتقال به صفحه ورود...`,
                        'success',
                        3000
                    );
                    setTimeout(() => {
                        window.location.href = './login.html';
                    }, 2000);
                } else {
                    showToast(
                        `✅ ثبت‌نام ${roleName} شما ثبت شد. پس از تأیید ادمین، از طریق ایمیل مطلع می‌شوید.`,
                        'success',
                        5000
                    );
                    form.reset();
                }

            } catch (err) {
                console.error(err);
                showToast('خطا در ارتباط با سرور', 'error');
            } finally {
                btn.disabled = false;
                btnText.textContent = originalText;
                btn.classList.remove('loading');
            }
        });

        form.querySelectorAll('input, select, textarea').forEach(f => {
            f.addEventListener('input', () => clearError(f));
        });
    });

    /* ---------- پیش‌انتخاب نقش از hash ---------- */
    const hash = window.location.hash.replace('#', '');
    if (['user', 'advisor', 'seller'].includes(hash)) {
        activateRole(hash);
    }
})();