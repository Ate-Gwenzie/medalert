<?php
/**
 * MedAlert - MedAlert | Sign In
 */
$currentView = 'login';
$pageTitle = 'MedAlert | Sign In';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap">
<?php require_once __DIR__ . '/views/login.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
