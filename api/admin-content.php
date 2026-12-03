<?php
// api/admin-content.php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/config/config.php';

$ALLOWED = [
    'hero_slides','hero_promo','hero_features','platform_stats','categories',
    'advisors','advisor_banner','today_videos','quick_access','social_links','site_settings'
];

$input  = json_decode(file_get_contents('php://input'), true) ?: [];
$action = $_GET['action'] ?? $input['__action'] ?? 'list';
$table  = $_GET['table']  ?? $input['__table']  ?? '';

try {
  $pdo = db();

  /* ----- GET: list ----- */
  if ($action === 'list') {
    if (!in_array($table, $ALLOWED, true)) throw new Exception('جدول نامعتبر');
    $rows = $pdo->query("SELECT * FROM `$table` ORDER BY 1 ASC")->fetchAll();
    echo json_encode(['success' => true, 'data' => $rows], JSON_UNESCAPED_UNICODE);
    exit;
  }

  /* ----- POST: create / update / delete ----- */
  if (!in_array($table, $ALLOWED, true)) throw new Exception('جدول نامعتبر');

  // تعیین primary key
  $pkMap = ['site_settings' => 'setting_key'];
  $pk = $pkMap[$table] ?? 'id';

  if ($action === 'create') {
    $cols = [];
    $vals = [];
    $binds = [];
    foreach ($input as $k => $v) {
      if ($k[0] === '_') continue; // __action __table
      if ($k === $pk) continue;
      $cols[] = "`$k`";
      $vals[] = "?";
      $binds[] = $v;
    }
    if (!$cols) throw new Exception('داده‌ای برای درج وجود ندارد');
    $sql = "INSERT INTO `$table` (" . implode(',', $cols) . ") VALUES (" . implode(',', $vals) . ")";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($binds);
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()], JSON_UNESCAPED_UNICODE);
    exit;
  }

  if ($action === 'update') {
    if (!isset($input[$pk])) throw new Exception('کلید اصلی ارسال نشد');
    $set = [];
    $binds = [];
    foreach ($input as $k => $v) {
      if ($k[0] === '_' || $k === $pk) continue;
      $set[] = "`$k` = ?";
      $binds[] = $v;
    }
    if (!$set) throw new Exception('داده‌ای برای به‌روزرسانی وجود ندارد');
    $binds[] = $input[$pk];
    $sql = "UPDATE `$table` SET " . implode(',', $set) . " WHERE `$pk` = ?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($binds);
    echo json_encode(['success' => true], JSON_UNESCAPED_UNICODE);
    exit;
  }

  if ($action === 'delete') {
    if (!isset($input[$pk])) throw new Exception('کلید اصلی ارسال نشد');
    $stmt = $pdo->prepare("DELETE FROM `$table` WHERE `$pk` = ?");
    $stmt->execute([$input[$pk]]);
    echo json_encode(['success' => true], JSON_UNESCAPED_UNICODE);
    exit;
  }

  throw new Exception('عملیات نامعتبر');

} catch (Throwable $e) {
  http_response_code(500);
  $payload = ['success' => false, 'message' => $e->getMessage()];
  if (APP_ENV === 'development') {
    $payload['debug'] = $e->getFile() . ':' . $e->getLine();
  }
  echo json_encode($payload, JSON_UNESCAPED_UNICODE);
}