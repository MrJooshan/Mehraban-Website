<?php
// api/content.php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/config/config.php';

try {
  $pdo = db();

  $out = [
    'success' => true,
    'data' => [
      'slides'      => [],
      'promo'       => null,
      'stats'       => [],
      'advisors'    => [],
      'today_video' => null,
    ]
  ];

  /* ============================================================
     ۱. اسلایدر
     ============================================================ */
  $rows = $pdo->query("SELECT * FROM hero_slides WHERE is_active=1 ORDER BY sort_order ASC")->fetchAll();
  foreach ($rows as $r) {
    $out['data']['slides'][] = [
      'image'       => $r['image_path'] ?: null,
      'badge_text'  => $r['badge_text'] ?: null,
      'badge_icon'  => $r['badge_icon'] ?: null,
      'title'       => $r['title'] ?: null,
      'subtitle'    => $r['subtitle'] ?: null,
      'description' => $r['description'] ?: null,
      'btn1_text'   => $r['primary_btn_text'] ?: null,
      'btn1_link'   => $r['primary_btn_link'] ?: '#',
      'btn2_text'   => $r['secondary_btn_text'] ?: null,
      'btn2_link'   => $r['secondary_btn_link'] ?: '#',
    ];
  }

  /* ============================================================
     ۲. تبلیغ کنار هیرو
     ============================================================ */
  $r = $pdo->query("SELECT * FROM hero_promo WHERE is_active=1 LIMIT 1")->fetch();
  if ($r) {
    $out['data']['promo'] = [
      'tag_text'      => $r['tag_text'],
      'tag_icon'      => $r['tag_icon'],
      'title'         => $r['title'],
      'subtitle'      => $r['subtitle'],
      'cta_text'      => $r['cta_text'],
      'cta_link'      => $r['cta_link'],
      'countdown_end' => $r['countdown_end'],
    ];
  }

  /* ============================================================
     ۳. آمار پلتفرم
        - active_users  → شمارش واقعی از users (is_active=1)
        - total_views   → شمارش واقعی از page_views
        - بقیه          → base_value از platform_stats
     ============================================================ */
  $rows = $pdo->query("SELECT * FROM platform_stats WHERE is_active=1 ORDER BY sort_order ASC")->fetchAll();

  // محاسبه یک‌باره شمارش‌ها برای جلوگیری از کوئری تکراری
  $activeUsersCount = (int)$pdo->query("SELECT COUNT(*) FROM users WHERE is_active = 1")->fetchColumn();
  $totalViewsCount  = (int)$pdo->query("SELECT COUNT(*) FROM page_views WHERE page_key = 'home'")->fetchColumn();

  foreach ($rows as $r) {
    $val = (int)$r['base_value'];

    if ($r['stat_key'] === 'active_users') {
      $val = $activeUsersCount;
    } elseif ($r['stat_key'] === 'total_views') {
      $val = $totalViewsCount;
    }

    $out['data']['stats'][] = [
      'key'    => $r['stat_key'],
      'label'  => $r['label'],
      'icon'   => $r['icon'],
      'value'  => $val,
      'suffix' => $r['display_suffix'],
    ];
  }

  /* ============================================================
     ۴. مشاوران منتخب (حداکثر ۴ نفر)
     ============================================================ */
  $rows = $pdo->query("
      SELECT *
      FROM advisors
      WHERE is_active = 1 AND is_featured = 1
      ORDER BY sort_order ASC
      LIMIT 4
  ")->fetchAll();

  foreach ($rows as $r) {
    $out['data']['advisors'][] = [
      'fullname'  => $r['fullname'],
      'specialty' => $r['specialty'],
      'avatar'    => $r['avatar'] ?: null,
      'rating'    => (float)$r['rating'],
      'link'      => $r['profile_link'] ?: '#',
      'is_online' => (bool)$r['is_online'],
    ];
  }

  /* ============================================================
     ۵. ویدیوی امروز (آخرین ویدیوی فعال)
     ============================================================ */
  $r = $pdo->query("
      SELECT *
      FROM today_videos
      WHERE is_active = 1
      ORDER BY created_at DESC
      LIMIT 1
  ")->fetch();

  if ($r) {
    $out['data']['today_video'] = [
      'video_filename' => $r['video_filename'],
      'thumbnail'      => $r['thumbnail_path'] ?: null,
      'title'          => $r['title'] ?: null,
      'description'    => $r['description'] ?: null,
      'duration'       => $r['duration'] ?: null,
      'is_live'        => (bool)$r['is_live'],
      'author_name'    => $r['author_name'] ?: null,
      'author_avatar'  => $r['author_avatar'] ?: null,
      'author_role'    => $r['author_role'] ?: null,
    ];
  }

  /* ============================================================
     خروجی
     ============================================================ */
  echo json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode([
    'success' => false,
    'message' => 'خطا در بارگذاری محتوا',
    'debug'   => APP_ENV === 'development' ? $e->getMessage() : null,
  ], JSON_UNESCAPED_UNICODE);
}