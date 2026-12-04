-- 1. جدول دسته‌بندی‌ها
CREATE TABLE IF NOT EXISTS `post_categories` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `slug` varchar(50) NOT NULL,
    `title` varchar(100) NOT NULL,
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. جدول پست‌ها
CREATE TABLE IF NOT EXISTS `posts` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `user_id` int(10) UNSIGNED NOT NULL,
    `category_id` int(10) UNSIGNED DEFAULT NULL,
    `title` varchar(255) DEFAULT NULL,
    `content` text NOT NULL,
    `image` varchar(500) DEFAULT NULL,
    `status` enum('draft','pending','published','rejected') NOT NULL DEFAULT 'published',
    `likes_count` int(10) UNSIGNED NOT NULL DEFAULT 0,
    `comments_count` int(10) UNSIGNED NOT NULL DEFAULT 0,
    `shares_count` int(10) UNSIGNED NOT NULL DEFAULT 0,
    `views_count` int(10) UNSIGNED NOT NULL DEFAULT 0,
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
    PRIMARY KEY (`id`),
    KEY `idx_user` (`user_id`),
    KEY `idx_category` (`category_id`),
    KEY `idx_status_created` (`status`,`created_at`),
    CONSTRAINT `fk_posts_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_posts_category` FOREIGN KEY (`category_id`) REFERENCES `post_categories` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. جدول لایک‌ها
CREATE TABLE IF NOT EXISTS `post_likes` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `post_id` int(10) UNSIGNED NOT NULL,
    `user_id` int(10) UNSIGNED NOT NULL,
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    PRIMARY KEY (`id`),
    UNIQUE KEY `uniq_like` (`post_id`,`user_id`),
    KEY `idx_user` (`user_id`),
    CONSTRAINT `fk_likes_post` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_likes_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. جدول نظرات
CREATE TABLE IF NOT EXISTS `post_comments` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `post_id` int(10) UNSIGNED NOT NULL,
    `user_id` int(10) UNSIGNED NOT NULL,
    `content` text NOT NULL,
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
    PRIMARY KEY (`id`),
    KEY `idx_post` (`post_id`,`created_at`),
    KEY `fk_comments_user` (`user_id`),
    CONSTRAINT `fk_comments_post` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_comments_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. جدول ذخیره‌شده‌ها
CREATE TABLE IF NOT EXISTS `post_saves` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `post_id` int(10) UNSIGNED NOT NULL,
    `user_id` int(10) UNSIGNED NOT NULL,
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    PRIMARY KEY (`id`),
    UNIQUE KEY `uniq_save` (`post_id`,`user_id`),
    KEY `idx_user` (`user_id`),
    CONSTRAINT `fk_saves_post` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_saves_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. جدول اشتراک‌گذاری‌ها
CREATE TABLE IF NOT EXISTS `post_shares` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `post_id` int(10) UNSIGNED NOT NULL,
    `user_id` int(10) UNSIGNED NOT NULL,
    `platform` varchar(50) NOT NULL DEFAULT 'internal',
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    PRIMARY KEY (`id`),
    KEY `idx_post` (`post_id`),
    KEY `fk_shares_user` (`user_id`),
    CONSTRAINT `fk_shares_post` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_shares_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. جدول فالو (دنبال‌کردن)
CREATE TABLE IF NOT EXISTS `follows` (
    `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    `follower_id` int(10) UNSIGNED NOT NULL,
    `following_id` int(10) UNSIGNED NOT NULL,
    `created_at` datetime NOT NULL DEFAULT current_timestamp(),
    PRIMARY KEY (`id`),
    UNIQUE KEY `uniq_follow` (`follower_id`,`following_id`),
    KEY `idx_following` (`following_id`),
    CONSTRAINT `fk_follows_follower` FOREIGN KEY (`follower_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT `fk_follows_following` FOREIGN KEY (`following_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. درج دسته‌بندی‌های پیش‌فرض
INSERT IGNORE INTO `post_categories` (`slug`, `title`) VALUES
('child-psychology', 'روانشناسی کودک'),
('family', 'مشاوره خانواده'),
('nutrition', 'تغذیه'),
('education', 'آموزش و پرورش'),
('general', 'عمومی');