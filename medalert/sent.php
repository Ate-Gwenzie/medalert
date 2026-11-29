<?php
/**
 * MedAlert - MedAlert | Request Submitted
 */
$currentView = 'sent';
$pageTitle = 'MedAlert | Request Submitted';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap">
<?php require_once __DIR__ . '/views/sent.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
