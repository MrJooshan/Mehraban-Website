<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

$user = authUser();
if (!$user) jsonError('ابتدا وارد شوید', 401);

jsonSuccess([
    'id'         => (int)$user['id'],
    'role'       => $user['role'],
    'fullname'   => $user['fullname'],
    'email'      => $user['email'],
    'phone'      => $user['phone'],
    'avatar'     => $user['avatar'],
    'bio'        => $user['bio'] ?? null,
    'created_at' => $user['created_at'] ?? null,
], 'اطلاعات کاربر دریافت شد');