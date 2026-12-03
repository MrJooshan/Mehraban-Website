<?php
// api/track-view.php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/config/config.php';

$pageKey = $_POST['page'] ?? $_GET['page'] ?? 'home';
$pageKey = substr(preg_replace('/[^a-zA-Z0-9_\-]/', '', $pageKey), 0, 80);
$ip = $_SERVER['REMOTE_ADDR'] ?? '';

try {
  $pdo = db();
  $stmt = $pdo->prepare("INSERT INTO page_views (page_key, visitor_ip) VALUES (?, ?)");
  $stmt->execute([$pageKey, $ip]);
  $total = (int)$pdo->query("SELECT COUNT(*) FROM page_views WHERE page_key='home'")->fetchColumn();
  echo json_encode(['success' => true, 'total' => $total], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
  echo json_encode([
    'success' => false,
    'message' => 'خطا در ثبت بازدید',
    'debug'   => APP_ENV === 'development' ? $e->getMessage() : null,
  ], JSON_UNESCAPED_UNICODE);
}