<?php
/**
 * =====================================================
 * Session Manager — راه‌اندازی امن Session
 * =====================================================
 */
require_once __DIR__ . '/config.php';

if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'lifetime' => SESSION_LIFETIME,
        'path'     => '/',          // مهم: مسیر ریشه
        'domain'   => 'localhost',  // دامنه لوکال
        'secure'   => false,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_name('MEHREBAN_SESSID');
    session_start();
}

// چرخش شناسه نشست
if (!isset($_SESSION['_last_regen'])) {
    $_SESSION['_last_regen'] = time();
} elseif (time() - $_SESSION['_last_regen'] > SESSION_REGEN_INTERVAL) {
    session_regenerate_id(true);
    $_SESSION['_last_regen'] = time();
}