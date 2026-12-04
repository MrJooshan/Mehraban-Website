<?php
// api/posts/list.php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/config.php';

try {
    $pdo = db();
    $query = "
        SELECT 
            p.id, p.title, p.content, p.image, p.created_at,
            p.likes_count, p.comments_count, p.shares_count,
            u.id AS user_id, u.fullname AS author_name, u.avatar AS author_avatar,
            c.title AS category_title
        FROM posts p
        JOIN users u ON p.user_id = u.id
        LEFT JOIN post_categories c ON p.category_id = c.id
        WHERE p.status = 'published'
        ORDER BY p.created_at DESC
        LIMIT 20
    ";
    $stmt = $pdo->query($query);
    $posts = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'message' => 'لیست پست‌ها دریافت شد',
        'data'    => $posts
    ], JSON_UNESCAPED_UNICODE);
    exit;
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'خطا در دریافت پست‌ها',
        'debug'   => APP_ENV === 'development' ? $e->getMessage() : null
    ], JSON_UNESCAPED_UNICODE);
}