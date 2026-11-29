<?php
/**
 * MedAlert - Medical Tools & Equipment Inventory
 */
$currentView = 'equipment';
$pageTitle = 'MedAlert | Medical Tools & Equipment';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap wrap-fluid">
<?php require_once __DIR__ . '/views/equipment.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
