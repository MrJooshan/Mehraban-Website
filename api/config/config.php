<?php
/**
 * =====================================================
 * تنظیمات مرکزی پروژه
 * =====================================================
 */

// ---- تنظیمات پایگاه داده ----
define('DB_HOST', 'localhost');
define('DB_NAME', 'mehreban');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

// ---- تنظیمات Session ----
define('SESSION_LIFETIME', 60 * 60 * 24 * 30); // ۳۰ روز
define('SESSION_REGEN_INTERVAL', 1800);        // ۳۰ دقیقه

// ---- محیط ----
define('APP_ENV', 'development'); // 'production' در سرور واقعی

// ---- نمایش خطاها ----
if (APP_ENV === 'development') {
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', 0);
    error_reporting(0);
}

// ---- منطقه زمانی ----
date_default_timezone_set('Asia/Tehran');

/**
 * =====================================================
 * اتصال به پایگاه داده (Singleton)
 * =====================================================
 * @return PDO
 * @throws RuntimeException
 */
function db(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;

    try {
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::ATTR_PERSISTENT         => false,
        ]);
    } catch (PDOException $e) {
        error_log('[DB ERROR] ' . $e->getMessage());

        // پاسخ JSON استاندارد
        if (!headers_sent()) {
            header('Content-Type: application/json; charset=utf-8');
            http_response_code(500);
        }

        $payload = ['success' => false, 'message' => 'خطای اتصال به پایگاه داده'];
        if (APP_ENV === 'development') {
            $payload['debug'] = $e->getMessage();
        }
        echo json_encode($payload, JSON_UNESCAPED_UNICODE);
        exit;
    }

    return $pdo;
}