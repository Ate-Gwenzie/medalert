<?php
/**
 * MedAlert - MedAlert | Clinic Dispatch Dashboard
 */
$currentView = 'admin';
$pageTitle = 'MedAlert | Clinic Dispatch Dashboard';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap wrap-fluid">
<?php require_once __DIR__ . '/views/admin.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
