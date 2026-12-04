<?php
// api/posts/create.php

// تنظیم هدرها
header('Content-Type: application/json; charset=utf-8');

// شروع سشن
require_once __DIR__ . '/../config/session.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

// بررسی لاگین
$user = authUser();
if (!$user) {
    jsonError('برای ثبت پست باید وارد شوید', 401);
}

// دریافت داده‌ها
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    $input = $_POST;
}

$title      = trim($input['title'] ?? '');
$content    = trim($input['content'] ?? '');
$categoryId = !empty($input['category_id']) ? (int)$input['category_id'] : null;

if (!$content) {
    jsonError('متن پست نمی‌تواند خالی باشد', 422);
}

$imagePath = null;

// آپلود تصویر
if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    $fileType = mime_content_type($_FILES['image']['tmp_name']);
    
    if (!in_array($fileType, $allowedTypes)) {
        jsonError('فرمت تصویر مجاز نیست. فقط JPG, PNG, GIF, WEBP', 422);
    }
    
    $maxSize = 5 * 1024 * 1024;
    if ($_FILES['image']['size'] > $maxSize) {
        jsonError('حجم تصویر باید کمتر از ۵ مگابایت باشد', 422);
    }

    $uploadDir = __DIR__ . '/../../uploads/posts/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $extension = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $filename = uniqid('post_') . '.' . $extension;
    $destination = $uploadDir . $filename;

    if (move_uploaded_file($_FILES['image']['tmp_name'], $destination)) {
        $imagePath = 'uploads/posts/' . $filename; 
    } else {
        jsonError('خطا در ذخیره تصویر روی سرور', 500);
    }
}

try {
    $pdo = db();
    
    $stmt = $pdo->prepare("
        INSERT INTO posts (user_id, category_id, title, content, image, status)
        VALUES (?, ?, ?, ?, ?, 'published')
    ");
    $stmt->execute([
        $user['id'],
        $categoryId,
        $title ?: null,
        $content,
        $imagePath
    ]);
    
    $postId = $pdo->lastInsertId();

    // **مهم:** ذخیره سشن قبل از ارسال پاسخ
    session_write_close();

    jsonSuccess([
        'post_id' => (int)$postId,
        'image'   => $imagePath
    ], 'پست با موفقیت منتشر شد');

} catch (Throwable $e) {
    error_log('[posts/create] ' . $e->getMessage());
    $debug = (defined('APP_ENV') && APP_ENV === 'development') ? $e->getMessage() : null;
    jsonError('خطا در ثبت پست', 500, $debug);
}