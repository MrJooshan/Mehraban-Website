-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 03, 2026 at 03:47 PM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mehreban`
--

-- --------------------------------------------------------

--
-- Table structure for table `advisors`
--

CREATE TABLE `advisors` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED DEFAULT NULL,
  `fullname` varchar(120) NOT NULL,
  `specialty` varchar(120) DEFAULT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `rating` decimal(2,1) NOT NULL DEFAULT 0.0,
  `profile_link` varchar(255) DEFAULT NULL,
  `is_online` tinyint(1) NOT NULL DEFAULT 0,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `advisors`
--

INSERT INTO `advisors` (`id`, `user_id`, `fullname`, `specialty`, `avatar`, `rating`, `profile_link`, `is_online`, `is_featured`, `sort_order`, `is_active`) VALUES
(1, NULL, 'دکتر سمیه احمدی', 'روانشناس کودک', 'https://i.pravatar.cc/150?img=47', 4.8, './Consultation/advisor-profile.html', 1, 1, 1, 1),
(2, NULL, 'دکتر علی رضایی', 'مشاور خانواده', 'https://i.pravatar.cc/150?img=68', 4.6, './Consultation/advisor-profile.html', 1, 1, 2, 1),
(3, NULL, 'خانم مریم کاظمی', 'کارشناس تغذیه', 'https://i.pravatar.cc/150?img=44', 4.7, './Consultation/advisor-profile.html', 1, 1, 3, 1),
(4, NULL, 'دکتر حسین نادری', 'روانشناس نوجوان', 'https://i.pravatar.cc/150?img=12', 4.5, './Consultation/advisor-profile.html', 0, 1, 4, 1);

-- --------------------------------------------------------

--
-- Table structure for table `advisor_banner`
--

CREATE TABLE `advisor_banner` (
  `id` int(10) UNSIGNED NOT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `tag_text` varchar(60) DEFAULT NULL,
  `title` varchar(120) DEFAULT NULL,
  `subtitle` varchar(120) DEFAULT NULL,
  `link` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `advisor_banner`
--

INSERT INTO `advisor_banner` (`id`, `image_path`, `tag_text`, `title`, `subtitle`, `link`, `is_active`) VALUES
(1, './ASSETS/IMGS/Family-IMG.png', 'ویژه', 'خانواده سالم', 'جامعه سالم', './Society/community.html', 1);

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(120) DEFAULT NULL,
  `description` varchar(200) DEFAULT NULL,
  `icon` varchar(60) DEFAULT NULL,
  `color_class` varchar(40) DEFAULT NULL,
  `link` varchar(255) DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `title`, `description`, `icon`, `color_class`, `link`, `sort_order`, `is_active`) VALUES
(1, 'مشاوره', 'متخصصان و رزرو نوبت', 'fa-solid fa-user-tie', 'bg-blue', '#', 1, 1),
(2, 'جامعه', 'تجربه‌ها و گفتگوها', 'fa-solid fa-users', 'bg-pink', '#', 2, 1),
(3, 'فروشگاه', 'محصولات کودک و خانواده', 'fa-solid fa-cart-shopping', 'bg-green', '#', 3, 1),
(4, 'فیلم آموزشی', 'یادگیری کوتاه و کاربردی', 'fa-solid fa-play', 'bg-purple', '#', 4, 1),
(5, 'بازی و نقاشی', 'خلاقیت و سرگرمی', 'fa-solid fa-palette', 'bg-teal', '#', 5, 1);

-- --------------------------------------------------------

--
-- Table structure for table `hero_features`
--

CREATE TABLE `hero_features` (
  `id` int(10) UNSIGNED NOT NULL,
  `icon` varchar(60) DEFAULT NULL,
  `title` varchar(120) DEFAULT NULL,
  `description` varchar(200) DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hero_features`
--

INSERT INTO `hero_features` (`id`, `icon`, `title`, `description`, `sort_order`, `is_active`) VALUES
(1, 'fa-solid fa-shield-halved', 'امنیت و اعتماد', 'تضمین امنیت اطلاعات شما', 1, 1),
(2, 'fa-solid fa-gift', 'جوایز ارزشمند', 'با ارزش‌ترین جوایز', 2, 1),
(3, 'fa-solid fa-users', 'جامعه بزرگ', 'بیش از صد هزار کاربر', 3, 1),
(4, 'fa-regular fa-calendar', 'زمان برگزاری', 'تا دی ماه', 4, 1);

-- --------------------------------------------------------

--
-- Table structure for table `hero_promo`
--

CREATE TABLE `hero_promo` (
  `id` int(10) UNSIGNED NOT NULL,
  `tag_text` varchar(60) DEFAULT NULL,
  `tag_icon` varchar(60) DEFAULT NULL,
  `title` varchar(150) DEFAULT NULL,
  `subtitle` varchar(150) DEFAULT NULL,
  `cta_text` varchar(80) DEFAULT NULL,
  `cta_link` varchar(255) DEFAULT NULL,
  `countdown_end` datetime DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hero_promo`
--

INSERT INTO `hero_promo` (`id`, `tag_text`, `tag_icon`, `title`, `subtitle`, `cta_text`, `cta_link`, `countdown_end`, `is_active`) VALUES
(1, 'تبلیغات', 'fa-solid fa-bullhorn', 'مسابقه فصل مهربان', 'با جوایز ارزنده و ویژه', 'همین حالا ثبت‌نام کن', '#', '2026-12-15 15:50:11', 1);

-- --------------------------------------------------------

--
-- Table structure for table `hero_slides`
--

CREATE TABLE `hero_slides` (
  `id` int(10) UNSIGNED NOT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `badge_text` varchar(60) DEFAULT NULL,
  `badge_icon` varchar(60) DEFAULT NULL,
  `title` varchar(150) DEFAULT NULL,
  `subtitle` varchar(150) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `primary_btn_text` varchar(80) DEFAULT NULL,
  `primary_btn_link` varchar(255) DEFAULT NULL,
  `secondary_btn_text` varchar(80) DEFAULT NULL,
  `secondary_btn_link` varchar(255) DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hero_slides`
--

INSERT INTO `hero_slides` (`id`, `image_path`, `badge_text`, `badge_icon`, `title`, `subtitle`, `description`, `primary_btn_text`, `primary_btn_link`, `secondary_btn_text`, `secondary_btn_link`, `sort_order`, `is_active`, `created_at`) VALUES
(1, './ASSETS/IMGS/1.jpg', 'ویژه', 'fa-solid fa-fire', 'مسابقه بزرگ نقاشی', 'با جایزه‌های شگفت‌انگیز!', 'هنر خود را به نمایش بگذارید و بدرخشید...', 'شرکت در مسابقه', '#', 'مشاهده ویدیو', '#', 1, 1, '2026-12-03 15:50:11'),
(2, './ASSETS/IMGS/2.jpg', 'جدید', 'fa-solid fa-star', 'کودک شاد،', 'آینده روشن...', 'با مهربان، هر روز بهتر از دیروز', 'شروع کنیم', '#', 'مشاهده ویدیو', '#', 2, 1, '2026-12-03 15:50:11'),
(3, './ASSETS/IMGS/3.jpg', 'ویژه', 'fa-solid fa-fire', 'مسابقه بزرگ نقاشی', 'با جایزه‌های شگفت‌انگیز!', 'هنر خود را به نمایش بگذارید و بدرخشید...', 'شرکت در مسابقه', '#', 'مشاهده ویدیو', '#', 3, 1, '2026-12-03 15:50:11'),
(4, './ASSETS/IMGS/4.jpg', 'ویژه', 'fa-solid fa-fire', 'مسابقه بزرگ نقاشی', 'با جایزه‌های شگفت‌انگیز!', 'هنر خود را به نمایش بگذارید و بدرخشید...', 'شرکت در مسابقه', '#', 'مشاهده ویدیو', '#', 4, 1, '2026-12-03 15:50:11');

-- --------------------------------------------------------

--
-- Table structure for table `page_views`
--

CREATE TABLE `page_views` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `page_key` varchar(80) NOT NULL,
  `visitor_ip` varchar(64) DEFAULT NULL,
  `viewed_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `page_views`
--

INSERT INTO `page_views` (`id`, `page_key`, `visitor_ip`, `viewed_at`) VALUES
(1, 'home', '::1', '2026-12-03 16:05:42'),
(2, 'home', '::1', '2026-12-03 16:06:20'),
(3, 'home', '::1', '2026-12-03 16:07:21'),
(4, 'home', '::1', '2026-12-03 16:07:41'),
(5, 'home', '::1', '2026-12-03 16:08:13');

-- --------------------------------------------------------

--
-- Table structure for table `platform_stats`
--

CREATE TABLE `platform_stats` (
  `id` int(10) UNSIGNED NOT NULL,
  `stat_key` varchar(60) NOT NULL,
  `label` varchar(120) DEFAULT NULL,
  `icon` varchar(60) DEFAULT NULL,
  `base_value` bigint(20) NOT NULL DEFAULT 0,
  `display_suffix` varchar(10) DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `platform_stats`
--

INSERT INTO `platform_stats` (`id`, `stat_key`, `label`, `icon`, `base_value`, `display_suffix`, `sort_order`, `is_active`) VALUES
(1, 'active_users', 'کاربران فعال', 'fa-solid fa-users', 50000, NULL, 1, 1),
(2, 'contests_held', 'مسابقه برگزار شده', 'fa-solid fa-trophy', 0, NULL, 2, 1),
(3, 'artworks', 'اثر ثبت شده', 'fa-solid fa-palette', 0, NULL, 3, 1),
(4, 'total_views', 'بازدید کل', 'fa-solid fa-eye', 0, '', 4, 1);

-- --------------------------------------------------------

--
-- Table structure for table `quick_access`
--

CREATE TABLE `quick_access` (
  `id` int(10) UNSIGNED NOT NULL,
  `title` varchar(120) DEFAULT NULL,
  `description` varchar(200) DEFAULT NULL,
  `icon` varchar(60) DEFAULT NULL,
  `color_class` varchar(40) DEFAULT NULL,
  `link` varchar(255) DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `quick_access`
--

INSERT INTO `quick_access` (`id`, `title`, `description`, `icon`, `color_class`, `link`, `sort_order`, `is_active`) VALUES
(1, 'مسابقه و آزمون', 'در مسابقات شرکت کن و جایزه بگیر', 'fa-solid fa-trophy', 'bg-yellow', '#', 1, 1),
(2, 'تقویم خانواده', 'رویدادها و مناسبت‌ها را مرور کن', 'fa-regular fa-calendar-check', 'bg-green-light', '#', 2, 1),
(3, 'خدمات نزدیک من', 'مراکز و خدمات محله‌ات را پیدا کن', 'fa-solid fa-location-dot', 'bg-blue-light', '#', 3, 1),
(4, 'دستیار هوشمند', 'پاسخ سریع به سوالات خانواده شما', 'fa-solid fa-robot', 'bg-purple-light', '#', 4, 1);

-- --------------------------------------------------------

--
-- Table structure for table `site_settings`
--

CREATE TABLE `site_settings` (
  `setting_key` varchar(80) NOT NULL,
  `setting_value` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `site_settings`
--

INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('footer_about', 'همراه خانواده در مسیر رشد و شکوفایی. با مهربان، زندگی شیرین‌تر می‌شود.'),
('footer_address', 'تهران، خیابان مهربانی'),
('footer_copyright', 'تمامی حقوق برای مهربان محفوظ است © ۱۴۰۵'),
('footer_email', 'info@mehreban.ir'),
('footer_phone', '۰۲۱-۱۲۳۴۵۶۷۸'),
('hero_promo_tag', 'تبلیغات');

-- --------------------------------------------------------

--
-- Table structure for table `social_links`
--

CREATE TABLE `social_links` (
  `id` int(10) UNSIGNED NOT NULL,
  `platform` varchar(60) DEFAULT NULL,
  `icon` varchar(60) DEFAULT NULL,
  `color_class` varchar(40) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `social_links`
--

INSERT INTO `social_links` (`id`, `platform`, `icon`, `color_class`, `url`, `sort_order`, `is_active`) VALUES
(1, 'اینستاگرام', 'fa-brands fa-instagram', 'social-instagram', 'https://instagram.com/mehreban', 1, 1),
(2, 'تلگرام', 'fa-brands fa-telegram', 'social-telegram', 'https://t.me/mehreban', 2, 1),
(3, 'واتساپ', 'fa-brands fa-whatsapp', 'social-whatsapp', 'https://wa.me/9891212345678', 3, 1),
(4, 'یوتیوب', 'fa-brands fa-youtube', 'social-youtube', 'https://youtube.com/@mehreban', 4, 1),
(5, 'ایکس', 'fa-brands fa-x-twitter', 'social-x', 'https://x.com/mehreban', 5, 1),
(6, 'لینکدین', 'fa-brands fa-linkedin-in', 'social-linkedin', 'https://linkedin.com/company/mehreban', 6, 1);

-- --------------------------------------------------------

--
-- Table structure for table `today_videos`
--

CREATE TABLE `today_videos` (
  `id` int(10) UNSIGNED NOT NULL,
  `video_filename` varchar(180) NOT NULL,
  `thumbnail_path` varchar(255) DEFAULT NULL,
  `title` varchar(180) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `duration` varchar(12) DEFAULT NULL,
  `is_live` tinyint(1) NOT NULL DEFAULT 0,
  `author_name` varchar(120) DEFAULT NULL,
  `author_avatar` varchar(255) DEFAULT NULL,
  `author_role` varchar(150) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `today_videos`
--

INSERT INTO `today_videos` (`id`, `video_filename`, `thumbnail_path`, `title`, `description`, `duration`, `is_live`, `author_name`, `author_avatar`, `author_role`, `is_active`, `created_at`) VALUES
(1, 'how-to-handle-angry-child', './ASSETS/IMGS/5.jpg', 'چگونه با کودک خشمگین رفتار کنیم؟', 'در این ویدیو، راهکارهای عملی برای مدیریت خشم کودکان را یاد می‌گیرید.', '01:00', 1, 'دکتر سمیه احمدی', 'https://i.pravatar.cc/80?img=32', 'روانشناس کودک — ۱۲ سال تجربه', 1, '2026-12-03 15:50:11');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `fullname` varchar(120) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','advisor','seller','admin') NOT NULL DEFAULT 'user',
  `avatar` varchar(255) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `fullname`, `email`, `phone`, `password`, `role`, `avatar`, `bio`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'سارا احمدی', 'sara@mehreban.ir', '09123456789', '$2y$10$e0MYzXyjpJS7Pd0RVvHwHe1HlCS4bZJ18JuywdBq9YFq0XkM7b8zK', 'user', NULL, NULL, 1, '2026-12-03 15:31:31', '2026-12-03 15:31:31'),
(2, 'معراج قاری', 'test@gmail.com', '09372818909', '$2y$12$kugUMMX/hlVApdQ5HSWW8OaOOBgmE/2CsoHE9xjUhBHrNNO5QrlCS', 'user', NULL, NULL, 1, '2026-12-03 15:32:39', '2026-12-03 15:32:39');

-- --------------------------------------------------------

--
-- Table structure for table `user_tokens`
--

CREATE TABLE `user_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `token` char(64) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_tokens`
--

INSERT INTO `user_tokens` (`id`, `user_id`, `token`, `expires_at`, `created_at`) VALUES
(1, 2, 'd60131968d3f9d80f0e8e049faa6f7ab7b73a620e0a2bb721aa16628411b65ac', '2027-01-02 15:32:39', '2026-12-03 15:32:39'),
(2, 2, '93f20a56b9149e810c9462cb6298b708ed6559e80ffa8db53251d04b99de257c', '2027-01-02 15:33:22', '2026-12-03 15:33:22');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `advisors`
--
ALTER TABLE `advisors`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_featured` (`is_featured`,`is_active`),
  ADD KEY `fk_advisor_user` (`user_id`);

--
-- Indexes for table `advisor_banner`
--
ALTER TABLE `advisor_banner`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hero_features`
--
ALTER TABLE `hero_features`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hero_promo`
--
ALTER TABLE `hero_promo`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `hero_slides`
--
ALTER TABLE `hero_slides`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_active_sort` (`is_active`,`sort_order`);

--
-- Indexes for table `page_views`
--
ALTER TABLE `page_views`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_page` (`page_key`),
  ADD KEY `idx_date` (`viewed_at`);

--
-- Indexes for table `platform_stats`
--
ALTER TABLE `platform_stats`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uk_stat_key` (`stat_key`);

--
-- Indexes for table `quick_access`
--
ALTER TABLE `quick_access`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `site_settings`
--
ALTER TABLE `site_settings`
  ADD PRIMARY KEY (`setting_key`);

--
-- Indexes for table `social_links`
--
ALTER TABLE `social_links`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `today_videos`
--
ALTER TABLE `today_videos`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uk_email` (`email`),
  ADD KEY `idx_role` (`role`),
  ADD KEY `idx_active` (`is_active`);

--
-- Indexes for table `user_tokens`
--
ALTER TABLE `user_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uk_token` (`token`),
  ADD KEY `idx_user` (`user_id`),
  ADD KEY `idx_expires` (`expires_at`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `advisors`
--
ALTER TABLE `advisors`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `advisor_banner`
--
ALTER TABLE `advisor_banner`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `hero_features`
--
ALTER TABLE `hero_features`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `hero_promo`
--
ALTER TABLE `hero_promo`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `hero_slides`
--
ALTER TABLE `hero_slides`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `page_views`
--
ALTER TABLE `page_views`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `platform_stats`
--
ALTER TABLE `platform_stats`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `quick_access`
--
ALTER TABLE `quick_access`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `social_links`
--
ALTER TABLE `social_links`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `today_videos`
--
ALTER TABLE `today_videos`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `user_tokens`
--
ALTER TABLE `user_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `advisors`
--
ALTER TABLE `advisors`
  ADD CONSTRAINT `fk_advisor_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `user_tokens`
--
ALTER TABLE `user_tokens`
  ADD CONSTRAINT `fk_tokens_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
