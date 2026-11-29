<?php
/**
 * MedAlert - MedAlert | Campus Health & Emergency Response
 */
$currentView = 'mainpage';
$pageTitle = 'MedAlert | Campus Health & Emergency Response';

require_once __DIR__ . '/includes/init.php';
require_once __DIR__ . '/includes/header.php';
?>

<main class="wrap">
<?php require_once __DIR__ . '/views/mainpage.php'; ?>
</main>

<?php
require_once __DIR__ . '/includes/footer.php';
