<?php
/**
 * =====================================================
 * Session Manager — راه‌اندازی امن Session
 * =====================================================
 */
require_once __DIR__ . '/config.php';

if (session_status() === PHP_SESSION_NONE) {
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
              || (($_SERVER['SERVER_PORT'] ?? 80) == 443);

    session_set_cookie_params([
        'lifetime' => SESSION_LIFETIME,
        'path'     => '/',
        'domain'   => '',
        'secure'   => $secure,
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