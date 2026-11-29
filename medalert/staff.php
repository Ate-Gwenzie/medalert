<?php
/**
 * MedAlert - Clinic Staff & First Responder Management
 */
$currentView = 'staff';
$pageTitle = 'MedAlert | Staff Management';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap wrap-fluid">
<?php require_once __DIR__ . '/views/staff.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
