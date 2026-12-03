<?php
/**
 * =====================================================
 * توابع پاسخ JSON
 * =====================================================
 */

if (!function_exists('jsonSuccess')) {
    function jsonSuccess($data = [], $message = 'عملیات موفق') {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode([
            'success' => true,
            'message' => $message,
            'data'    => $data,
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

if (!function_exists('jsonError')) {
    function jsonError($message, $code = 400, $data = null) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode([
            'success' => false,
            'message' => $message,
            'data'    => $data,
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

if (!function_exists('requireAuth')) {
    function requireAuth() {
        $user = authUser();
        if (!$user) jsonError('ابتدا وارد شوید', 401);
        return $user;
    }
}