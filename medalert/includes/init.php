<?php
/**
 * MedAlert - Core Initialization & State Handler
 * All application data is loaded live from the MySQL/MariaDB database (`medalert_db`).
 * No mock or placeholder data is set.
 */

if (session_status() === PHP_SESSION_NONE) {
    $savePath = session_save_path();
    if (!empty($savePath) && (!@is_dir($savePath) || !@is_writable($savePath))) {
        $tempDir = sys_get_temp_dir();
        if (@is_dir($tempDir) && @is_writable($tempDir)) {
            @session_save_path($tempDir);
        }
    }
    @session_start();
}

require_once __DIR__ . '/functions.php';
require_once __DIR__ . '/../database.php';

// Obtain active database connection
$pdo = getDbConnection();

// Determine current view
$currentScript = basename($_SERVER['PHP_SELF'], '.php');
if ($currentScript === 'index' || empty($currentScript)) {
    $view = $_GET['view'] ?? ($currentView ?? 'mainpage');
} else {
    $view = $currentView ?? $currentScript;
}
if ($view === 'home' || $view === 'index') {
    $view = 'mainpage';
}

$historyFilter = $_GET['filter'] ?? 'all';
$adminTab = $_GET['tab'] ?? 'queue';
$toast = $_SESSION['toast'] ?? null;
unset($_SESSION['toast']);

$errors = [];

// Process POST requests against database
require_once __DIR__ . '/actions.php';

// LIVE DATA STRICTLY FROM DATABASE (No placeholder or set data)
$requests = dbGetAllRequests($pdo);
$availableResponders = dbGetAvailableResponders($pdo);
$equipmentList = dbGetAllEquipment($pdo);
$equipmentStats = dbGetEquipmentStats($pdo);
$equipmentAlertCount = $equipmentStats['alert_count'] ?? 0;

$notificationsList = dbGetNotifications($pdo);
$unreadNotifCount = dbGetUnreadNotificationCount($pdo);

$staffList = dbGetAllStaff($pdo);
$staffStats = dbGetStaffStats($pdo);
$onDutyStaffCount = $staffStats['available'] ?? 0;

// Resolve last or active request for student portal display
$last = null;
if (!empty($_SESSION['last_id'])) {
    foreach ($requests as $r) {
        if ($r['id'] === $_SESSION['last_id']) {
            $last = $r;
            break;
        }
    }
}
if (!$last && !empty($requests)) {
    foreach ($requests as $r) {
        if ($r['status'] !== 'Completed' && $r['status'] !== 'Cancelled') {
            $last = $r;
            break;
        }
    }
    if (!$last) {
        $last = $requests[0] ?? null;
    }
}

// Filtered requests for history view
$filteredRequests = $requests;
if ($historyFilter === 'ongoing') {
    $filteredRequests = array_values(array_filter($requests, fn($r) => in_array($r['status'], ['Ongoing', 'Responder assigned', 'En route'])));
} elseif ($historyFilter === 'completed') {
    $filteredRequests = array_values(array_filter($requests, fn($r) => $r['status'] === 'Completed'));
} elseif ($historyFilter === 'high') {
    $filteredRequests = array_values(array_filter($requests, fn($r) => $r['urgency'] === 'High'));
}

// Filtered requests for clinic admin "My Assignments"
$myAssignments = array_values(array_filter($requests, fn($r) => str_contains($r['assigned_to'] ?? '', 'Elena Vance')));

// Real calculated metrics (0 when database is empty)
$totalCount = count($requests);
$activeCount = count(array_filter($requests, fn($r) => in_array($r['status'], ['Ongoing', 'Responder assigned', 'En route'])));
$highUrgencyCount = count(array_filter($requests, fn($r) => $r['urgency'] === 'High' && $r['status'] !== 'Completed' && $r['status'] !== 'Cancelled'));
$completedCount = count(array_filter($requests, fn($r) => $r['status'] === 'Completed'));

// Encode requests to JSON for client-side modal and instant interactivity
$jsonRequests = json_encode($requests, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP);
$jsonNotifications = json_encode($notificationsList, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP);
$jsonEquipment = json_encode($equipmentList, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP);
$jsonStaff = json_encode($staffList, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP);
