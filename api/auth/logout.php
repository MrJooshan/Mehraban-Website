<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

// حذف توکن Bearer
$header = $_SERVER['HTTP_AUTHORIZATION']
          ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
          ?? '';

if (preg_match('/Bearer\s+(\S+)/i', $header, $m)) {
    try {
        $stmt = $pdo->prepare('DELETE FROM user_tokens WHERE token = ?');
        $stmt->execute([$m[1]]);
    } catch (PDOException $e) {
        error_log('[logout/token] ' . $e->getMessage());
    }
}

// تخریب Session
$_SESSION = [];
if (ini_get('session.use_cookies')) {
    $p = session_get_cookie_params();
    setcookie(
        session_name(),
        '',
        time() - 42000,
        $p['path'],
        $p['domain'],
        $p['secure'],
        $p['httponly']
    );
}
session_destroy();

jsonSuccess([], 'با موفقیت خارج شدید');