<?php
// api/posts/me.php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config/session.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

$user = authUser();
if ($user) {
    jsonSuccess($user, 'کاربر لاگین است');
} else {
    jsonError('کاربر لاگین نیست', 401);
}