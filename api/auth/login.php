<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

// فقط POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('روش درخواست نامعتبر است', 405);
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) $input = $_POST;

$email    = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if (!$email || !$password) {
    jsonError('ایمیل و رمز عبور الزامی است', 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonError('ایمیل نامعتبر است', 422);
}

try {
    $stmt = $pdo->prepare('SELECT * FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
} catch (PDOException $e) {
    error_log('[login] ' . $e->getMessage());
    jsonError('خطای سرور', 500);
}

if (!$user) {
    jsonError('ایمیل یا رمز عبور نادرست است', 401);
}

if (isset($user['is_active']) && (int)$user['is_active'] !== 1) {
    jsonError('حساب شما غیرفعال است. با پشتیبانی تماس بگیرید', 403);
}

if (!password_verify($password, $user['password'])) {
    jsonError('ایمیل یا رمز عبور نادرست است', 401);
}

// ---- ذخیره Session ----
$_SESSION['user_id']       = (int)$user['id'];
$_SESSION['_last_regen']   = time();
$_SESSION['user_role']     = $user['role'];

// ---- صدور توکن Bearer ----
$token = bin2hex(random_bytes(32));
try {
    $stmt = $pdo->prepare(
        'INSERT INTO user_tokens (user_id, token, expires_at)
         VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))'
    );
    $stmt->execute([$user['id'], $token]);
} catch (PDOException $e) {
    error_log('[login/token] ' . $e->getMessage());
    // توکن مهم نیست، Session کافی است
}

jsonSuccess([
    'token' => $token,
    'user'  => [
        'id'       => (int)$user['id'],
        'role'     => $user['role'],
        'fullname' => $user['fullname'],
        'email'    => $user['email'],
        'phone'    => $user['phone'] ?? null,
        'avatar'   => $user['avatar'] ?? null,
    ],
], 'ورود موفق');