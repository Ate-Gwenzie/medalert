<?php
$navView = $view ?? ($currentView ?? 'mainpage');
if ($navView === 'home') $navView = 'mainpage';
$staffUser = function_exists('isStaff') && isStaff();
?>
<!-- Mobile Navigation Bar matching Figma Row 4 -->
<nav class="mobile-nav">
  <a class="<?= $navView === 'mainpage' ? 'active' : '' ?>" href="mainpage.php">
    <?= icon('home', '', 20) ?>
    <span>Home</span>
  </a>
  <a class="<?= $navView === 'form' ? 'active' : '' ?>" href="form.php">
    <?= icon('plus', '', 20) ?>
    <span>Request</span>
  </a>
  <a class="<?= $navView === 'history' ? 'active' : '' ?>" href="history.php">
    <?= icon('list', '', 20) ?>
    <span>History</span>
  </a>
  <?php if ($staffUser): ?>
    <a class="<?= $navView === 'admin' ? 'active' : '' ?>" href="admin.php">
      <?= icon('grid', '', 20) ?>
      <span>Clinic</span>
    </a>
    <a class="<?= $navView === 'equipment' ? 'active' : '' ?>" href="equipment.php">
      <?= icon('bandage', '', 20) ?>
      <span>Equip</span>
    </a>
    <a class="<?= $navView === 'staff' ? 'active' : '' ?>" href="staff.php">
      <?= icon('doctor', '', 20) ?>
      <span>Staff</span>
    </a>
  <?php endif; ?>
  <button class="sos-nav-btn" onclick="openEmergencyModal()">
    <?= icon('siren', '', 20) ?>
    <span>SOS</span>
  </button>
</nav>
