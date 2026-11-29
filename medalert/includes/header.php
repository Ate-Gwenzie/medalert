<?php
if (!isset($pageTitle)) {
    $pageTitle = 'MedAlert | Campus Health & Emergency Response';
}
$navView = $view ?? ($currentView ?? 'mainpage');
if ($navView === 'home') $navView = 'mainpage';
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= h($pageTitle) ?></title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- Clean White Header matching Figma Design -->
<header class="top">
  <a class="brand-wrap" href="mainpage.php">
    <div class="brand-icon"><?= icon('cross', '', 20) ?></div>
    <div class="brand-text">
      <span class="brand">Med<span>Alert</span></span>
      <span class="sub">CAMPUS EMERGENCY & HEALTH RESPONSE</span>
    </div>
  </a>

  <nav class="links">
    <?php if (isStaff()): ?>
      <!-- Staff-Only Navigation Links -->
      <a class="<?= $navView === 'admin' ? 'active' : '' ?>" href="admin.php">
        Clinic Dashboard
        <?php if ($activeCount > 0): ?>
          <span class="badge urg-high" style="margin-left: 0.35rem; font-size: 0.65rem; padding: 0.15rem 0.45rem;"><?= $activeCount ?></span>
        <?php endif; ?>
      </a>
      <a class="<?= $navView === 'equipment' ? 'active' : '' ?>" href="equipment.php">
        Medical Equipment
        <?php if (!empty($equipmentAlertCount) && $equipmentAlertCount > 0): ?>
          <span class="badge urg-med" style="margin-left: 0.35rem; font-size: 0.65rem; padding: 0.15rem 0.45rem;"><?= $equipmentAlertCount ?></span>
        <?php endif; ?>
      </a>
      <a class="<?= $navView === 'staff' ? 'active' : '' ?>" href="staff.php">
        Staff Management
        <span class="badge info" style="margin-left: 0.35rem; font-size: 0.65rem; padding: 0.15rem 0.45rem;"><?= $onDutyStaffCount ?? 0 ?> Active</span>
      </a>
      <a class="<?= $navView === 'history' ? 'active' : '' ?>" href="history.php">Incident Log</a>
    <?php else: ?>
      <!-- Student / Visitor Navigation Links -->
      <a class="<?= $navView === 'form' ? 'active' : '' ?>" href="form.php">+ New Request</a>
      <a class="<?= $navView === 'history' ? 'active' : '' ?>" href="history.php">Request History</a>
    <?php endif; ?>
  </nav>

  <div class="nav-actions">
    <!-- Staff Login Link (or Staff Profile when authenticated) -->
    <?php if (isStaff()): ?>
      <div style="display: flex; align-items: center; gap: 0.6rem; font-size: 0.82rem;">
        <span style="font-weight: 700; color: var(--navy); display: inline-flex; align-items: center; gap: 0.3rem;">
          <?= icon('doctor', '', 15) ?> <?= h($_SESSION['user']['name']) ?>
        </span>
        <a href="login.php?action=logout" class="staff-link" style="color: var(--primary); text-decoration: underline; font-weight: 600; font-size: 0.78rem; padding: 0.2rem 0.4rem;">
          Sign Out
        </a>
      </div>
    <?php else: ?>
      <a href="login.php?role=staff" class="staff-link" title="Clinic Staff & Healthcare Provider Sign In">
        <?= icon('user', '', 15) ?> Staff Login
      </a>
    <?php endif; ?>

    <!-- Notification Icon Button with Live Unread Counter -->
    <button type="button" class="notif-btn" onclick="openNotificationsModal()" title="Notifications (Emergency & Supplies Alerts)" aria-label="Notifications">
      <?= icon('bell', '', 19) ?>
      <?php if (!empty($unreadNotifCount) && $unreadNotifCount > 0): ?>
        <span class="notif-badge"><?= $unreadNotifCount ?></span>
      <?php endif; ?>
    </button>
  </div>
</header>

<?php require_once __DIR__ . '/toast.php'; ?>