// Society/ASSETS/JS/society.js

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // ۰. بررسی وضعیت لاگین (برای هدر)
    // ==========================================
    async function checkAuth() {
        try {
            // استفاده از مسیر مطلق برای اطمینان از دسترسی از هر پوشه‌ای
            const response = await fetch('/M-V1/api/posts/me.php', { 
                credentials: 'include' 
            });
            
            // اگر پاسخ HTML بود (مثلاً خطای 404)، خطا می‌دهد
            const text = await response.text();
            let result;
            try {
                result = JSON.parse(text);
            } catch (e) {
                console.warn('پاسخ API به صورت JSON نیست:', text);
                return; // خروج از تابع
            }

            const guestElements = document.querySelectorAll('[data-guest-only]');
            const authElements = document.querySelectorAll('[data-auth-only]');

            if (result.success) {
                // لاگین است
                guestElements.forEach(el => el.style.display = 'none');
                authElements.forEach(el => el.style.display = 'flex');
                
                const userNameSpans = document.querySelectorAll('.user-name');
                userNameSpans.forEach(span => {
                    span.textContent = result.data.fullname.split(' ')[0];
                });
            } else {
                // مهمان است
                guestElements.forEach(el => el.style.display = 'flex');
                authElements.forEach(el => el.style.display = 'none');
            }
        } catch (error) {
            console.error('خطا در بررسی وضعیت لاگین:', error);
        }
    }
    checkAuth();

    // ==========================================
    // ۱. بخش ثبت پست (create-post.html)
    // ==========================================
    const createPostForm = document.getElementById('createPostForm');

    if (createPostForm) {
        createPostForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const titleInput = document.getElementById('post-title');
            const categorySelect = document.getElementById('post-category');
            const contentInput = document.getElementById('post-content');
            const imageInput = document.getElementById('post-image');
            const submitBtn = createPostForm.querySelector('.btn-submit');

            const formData = new FormData();
            formData.append('title', titleInput.value.trim());
            formData.append('content', contentInput.value.trim());
            
            if (categorySelect.value) {
                const categoryMap = {
                    'child-psychology': 1,
                    'family': 2,
                    'nutrition': 3,
                    'education': 4,
                    'general': 5
                };
                formData.append('category_id', categoryMap[categorySelect.value]);
            }

            if (imageInput.files.length > 0) {
                formData.append('image', imageInput.files[0]);
            }

            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> در حال ثبت...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('/M-V1/api/posts/create.php', {
                    method: 'POST',
                    body: formData,
                    credentials: 'include'
                });

                const text = await response.text();
                let result;
                try {
                    result = JSON.parse(text);
                } catch (e) {
                    console.error("پاسخ سرور HTML بود، نه JSON:", text);
                    throw new Error("پاسخ نامعتبر از سرور دریافت شد.");
                }

                if (result.success) {
                    alert('پست شما با موفقیت ثبت شد!');
                    window.location.href = './community.html'; 
                } else {
                    alert('خطا: ' + result.message);
                }

            } catch (error) {
                console.error('Error:', error);
                alert('خطا در ارتباط با سرور: ' + error.message);
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // ==========================================
    // ۲. بخش نمایش فید (community.html)
    // ==========================================
    const postsContainer = document.getElementById('posts-container');

    if (postsContainer) {
        loadPosts();

        async function loadPosts() {
            try {
                const response = await fetch('/M-V1/api/posts/list.php', {
                    credentials: 'include'
                });
                const result = await response.json();

                if (result.success) {
                    postsContainer.innerHTML = ''; 

                    if (result.data.length === 0) {
                        postsContainer.innerHTML = '<p style="text-align: center; color: gray; padding: 20px;">هنوز پستی ثبت نشده است.</p>';
                        return;
                    }

                    result.data.forEach(post => {
                        const date = new Date(post.created_at).toLocaleDateString('fa-IR');
                        const imageHtml = post.image 
                            ? `<img src="/M-V1/${post.image}" alt="تصویر پست" style="max-width: 100%; border-radius: 10px; margin-top: 10px;" />` 
                            : '';

                        const postHTML = `
                            <div class="post-card">
                                <div class="post-header">
                                    <img src="${post.author_avatar || 'https://i.pravatar.cc/80?img=5'}" alt="${post.author_name}" class="post-avatar" />
                                    <div class="post-meta">
                                        <span class="post-author-name">${post.author_name}</span>
                                        <span class="post-time">${date}</span>
                                    </div>
                                    <span class="post-category">${post.category_title || 'عمومی'}</span>
                                </div>
                                <div class="post-content">
                                    ${post.title ? `<h3 style="margin-bottom: 10px; font-weight: bold;">${post.title}</h3>` : ''}
                                    <p>${post.content}</p>
                                    ${imageHtml}
                                </div>
                                <div class="post-actions">
                                    <button class="post-action-btn">
                                        <i class="fa-regular fa-heart"></i> ${post.likes_count}
                                    </button>
                                    <a href="./post-detail.html?id=${post.id}" class="post-action-btn">
                                        <i class="fa-regular fa-comment"></i> ${post.comments_count} نظر
                                    </a>
                                    <button class="post-action-btn">
                                        <i class="fa-solid fa-share-nodes"></i> اشتراک‌گذاری
                                    </button>
                                    <a href="./post-detail.html?id=${post.id}" class="post-action-btn" style="margin-right: auto; color: var(--pink-deep); font-weight: 800;">مشاهده کامل</a>
                                </div>
                            </div>
                        `;
                        postsContainer.insertAdjacentHTML('beforeend', postHTML);
                    });
                } else {
                    postsContainer.innerHTML = `<p style="color: red; text-align: center; padding: 20px;">خطا: ${result.message}</p>`;
                }
            } catch (error) {
                console.error('Error loading posts:', error);
                postsContainer.innerHTML = '<p style="color: red; text-align: center; padding: 20px;">خطا در بارگذاری پست‌ها. لطفاً کنسول را بررسی کنید.</p>';
            }
        }
    }
});