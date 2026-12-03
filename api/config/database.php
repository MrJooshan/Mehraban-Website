<?php
/**
 * =====================================================
 * اتصال به پایگاه داده + توابع احراز هویت
 * =====================================================
 */
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/session.php';

// ---- اتصال PDO ----
$pdo = null;
$dbError = null;

try {
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        PDO::ATTR_PERSISTENT         => false,
    ]);
} catch (PDOException $e) {
    $dbError = $e->getMessage();
    error_log('[DB ERROR] ' . $dbError);

    // پاسخ JSON برای API
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);

    $debug = (APP_ENV === 'development')
        ? ['debug' => $dbError]
        : [];

    echo json_encode(array_merge([
        'success' => false,
        'message' => 'خطای اتصال به پایگاه داده',
    ], $debug), JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * دریافت کاربر جاری از Session یا Bearer Token
 */
function authUser() {
    global $pdo;

    // ---- ۱. از Session ----
    if (!empty($_SESSION['user_id'])) {
        try {
            $stmt = $pdo->prepare(
                'SELECT id, role, fullname, email, phone, avatar, bio, created_at, is_active
                 FROM users
                 WHERE id = ? AND is_active = 1
                 LIMIT 1'
            );
            $stmt->execute([$_SESSION['user_id']]);
            $user = $stmt->fetch();
            if ($user) return $user;
        } catch (PDOException $e) {
            error_log('[authUser/session] ' . $e->getMessage());
        }
    }

    // ---- ۲. از Authorization Header ----
    $header = $_SERVER['HTTP_AUTHORIZATION']
              ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
              ?? '';

    if (preg_match('/Bearer\s+(\S+)/i', $header, $m)) {
        $token = $m[1];
        try {
            $stmt = $pdo->prepare(
                'SELECT u.id, u.role, u.fullname, u.email, u.phone,
                        u.avatar, u.bio, u.created_at, u.is_active
                 FROM users u
                 INNER JOIN user_tokens t ON t.user_id = u.id
                 WHERE t.token = ? AND t.expires_at > NOW() AND u.is_active = 1
                 LIMIT 1'
            );
            $stmt->execute([$token]);
            $user = $stmt->fetch();
            if ($user) {
                $_SESSION['user_id'] = (int)$user['id'];
                $_SESSION['_last_regen'] = time();
                return $user;
            }
        } catch (PDOException $e) {
            error_log('[authUser/token] ' . $e->getMessage());
        }
    }

    return null;
}