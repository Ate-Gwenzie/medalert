<?php
/**
 * MedAlert - MedAlert | Incident Records
 */
$currentView = 'history';
$pageTitle = 'MedAlert | Incident Records';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap">
<?php require_once __DIR__ . '/views/history.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
