<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../helpers/response.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('روش درخواست نامعتبر است', 405);
}

$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) $input = $_POST;

$fullname = trim($input['fullname'] ?? '');
$email    = trim($input['email'] ?? '');
$phone    = trim($input['phone'] ?? '');
$password = $input['password'] ?? '';

if (!$fullname || !$email || !$password) {
    jsonError('اطلاعات ناقص است', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonError('ایمیل نامعتبر است', 422);
}
if (strlen($password) < 6) {
    jsonError('رمز عبور حداقل ۶ کاراکتر باشد', 422);
}

try {
    // بررسی تکراری بودن ایمیل
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        jsonError('این ایمیل قبلاً ثبت شده است', 409);
    }

    // درج کاربر
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare(
        'INSERT INTO users (fullname, email, phone, password, role, is_active, created_at)
         VALUES (?, ?, ?, ?, "user", 1, NOW())'
    );
    $stmt->execute([$fullname, $email, $phone, $hash]);

    $userId = (int)$pdo->lastInsertId();
} catch (PDOException $e) {
    error_log('[register] ' . $e->getMessage());
    jsonError('خطای سرور در ثبت‌نام', 500);
}

// ---- Session ----
$_SESSION['user_id']     = $userId;
$_SESSION['_last_regen'] = time();
$_SESSION['user_role']   = 'user';

// ---- توکن ----
$token = bin2hex(random_bytes(32));
try {
    $stmt = $pdo->prepare(
        'INSERT INTO user_tokens (user_id, token, expires_at)
         VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))'
    );
    $stmt->execute([$userId, $token]);
} catch (PDOException $e) {
    error_log('[register/token] ' . $e->getMessage());
}

jsonSuccess([
    'token' => $token,
    'user'  => [
        'id'       => $userId,
        'role'     => 'user',
        'fullname' => $fullname,
        'email'    => $email,
        'phone'    => $phone,
        'avatar'   => null,
    ],
], 'ثبت‌نام موفق');