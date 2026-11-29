<?php
/**
 * MedAlert - Database Connection & Data Access Layer
 * Connects to MySQL/MariaDB database (`medalert_db`).
 * All application records (requests, responders, notes, timeline, users)
 * are managed directly through this layer.
 */

// Database configuration settings
define('DB_HOST', '127.0.0.1');
define('DB_PORT', 3308); // XAMPP custom MariaDB port on this system (fallback to 3306)
define('DB_NAME', 'medalert_db');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

/**
 * Obtain a persistent PDO database connection.
 * Tries the configured port (3308), with automatic fallback to standard 3306.
 */
function getDbConnection(): ?PDO {
    static $pdo = null;

    if ($pdo !== null) {
        return $pdo;
    }

    $ports = [DB_PORT, 3306];
    $lastException = null;

    foreach (array_unique($ports) as $port) {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";port={$port};dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
                PDO::ATTR_TIMEOUT            => 3,
            ];
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
            return $pdo;
        } catch (PDOException $e) {
            $lastException = $e;
        }
    }

    // Try without dbname in case the database needs to be created first
    foreach (array_unique($ports) as $port) {
        try {
            $dsn = "mysql:host=" . DB_HOST . ";port={$port};charset=" . DB_CHARSET;
            $tempPdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
            ]);
            $tempPdo->exec("CREATE DATABASE IF NOT EXISTS `" . DB_NAME . "` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
            unset($tempPdo);

            $dsn = "mysql:host=" . DB_HOST . ";port={$port};dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false
            ]);
            initDatabaseSchemaIfNeeded($pdo);
            return $pdo;
        } catch (PDOException $e) {
            $lastException = $e;
        }
    }

    error_log("MedAlert DB Connection Error: " . ($lastException ? $lastException->getMessage() : 'Unknown error'));
    return null;
}

/**
 * Automatically create tables and seed demo data if the database is uninitialized.
 */
function initDatabaseSchemaIfNeeded(PDO $pdo): void {
    $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('medical_requests', $tables, true) || !in_array('medical_equipment', $tables, true)) {
        $sqlFile = __DIR__ . '/database.sql';
        if (file_exists($sqlFile)) {
            $sql = file_get_contents($sqlFile);
            $pdo->exec($sql);
        }
    }
}

/**
 * Fetch all medical requests from the database,
 * formatted to match the presentation structure of the application.
 */
function dbGetAllRequests(?PDO $pdo = null): array {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return [];
    }

    $sql = "
        SELECT 
            r.request_id,
            r.request_code AS id,
            r.student_name,
            r.student_phone,
            r.concern_type AS issue,
            r.details,
            r.location_text AS location,
            r.urgency,
            r.request_status AS status,
            DATE_FORMAT(r.created_at, '%b %e, %Y • %l:%i %p') AS created,
            UNIX_TIMESTAMP(r.created_at) AS created_ts,
            r.eta_text AS eta,
            r.cancellation_reason,
            CONCAT(u.full_name, IF(resp.badge_number IS NOT NULL AND resp.badge_number != '', CONCAT(' (Badge #', resp.badge_number, ')'), '')) AS assigned_to
        FROM medical_requests r
        LEFT JOIN (
            SELECT ra1.*
            FROM request_assignments ra1
            INNER JOIN (
                SELECT request_id, MAX(assignment_id) AS max_aid
                FROM request_assignments
                WHERE assignment_status IN ('assigned', 'accepted', 'en_route', 'completed')
                GROUP BY request_id
            ) ra2 ON ra1.assignment_id = ra2.max_aid
        ) a ON r.request_id = a.request_id
        LEFT JOIN responders resp ON a.responder_id = resp.responder_id
        LEFT JOIN users u ON resp.user_id = u.user_id
        ORDER BY r.created_at DESC
    ";

    try {
        $stmt = $pdo->query($sql);
        $requests = $stmt->fetchAll();

        if (empty($requests)) {
            return [];
        }

        // Fetch notes for all requests
        $notesStmt = $pdo->query("
            SELECT request_id, author_name AS `by`, note_text AS `text`, DATE_FORMAT(created_at, '%l:%i %p') AS `time`
            FROM request_notes
            ORDER BY created_at ASC
        ");
        $allNotes = [];
        while ($n = $notesStmt->fetch()) {
            $allNotes[$n['request_id']][] = [
                'by'   => $n['by'],
                'text' => $n['text'],
                'time' => $n['time']
            ];
        }

        // Fetch timeline steps for all requests
        $timelineStmt = $pdo->query("
            SELECT request_id, step_title AS title, step_description AS `desc`,
                   IF(event_time IS NOT NULL, DATE_FORMAT(event_time, '%l:%i %p'), IF(step_status = 'in_progress', 'In progress', 'Pending')) AS `time`,
                   (step_status = 'completed') AS done
            FROM request_timeline
            ORDER BY request_id ASC, step_order ASC
        ");
        $allTimeline = [];
        while ($t = $timelineStmt->fetch()) {
            $allTimeline[$t['request_id']][] = [
                'title' => $t['title'],
                'desc'  => $t['desc'],
                'time'  => $t['time'],
                'done'  => (bool)$t['done']
            ];
        }

        // Merge notes and timeline into each request
        foreach ($requests as &$req) {
            $reqId = $req['request_id'];
            $req['notes'] = $allNotes[$reqId] ?? [];
            $req['timeline'] = $allTimeline[$reqId] ?? [];
            if (empty($req['eta']) && $req['status'] === 'Completed') {
                $req['eta'] = 'Completed';
            }
        }
        unset($req);

        return $requests;
    } catch (PDOException $e) {
        error_log("dbGetAllRequests Error: " . $e->getMessage());
        return [];
    }
}

/**
 * Fetch a single request by code (e.g. 'MA-2026-1051') or ID.
 */
function dbGetRequestByCode(string $code, ?PDO $pdo = null): ?array {
    $all = dbGetAllRequests($pdo);
    foreach ($all as $r) {
        if ($r['id'] === $code) {
            return $r;
        }
    }
    return null;
}

/**
 * Fetch available responders list from the database.
 */
function dbGetAvailableResponders(?PDO $pdo = null): array {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return [];
    }

    try {
        $sql = "
            SELECT u.full_name, resp.badge_number, resp.responder_type
            FROM responders resp
            JOIN users u ON resp.user_id = u.user_id
            WHERE u.is_active = 1
            ORDER BY resp.responder_id ASC
        ";
        $rows = $pdo->query($sql)->fetchAll();
        $responders = [];
        foreach ($rows as $row) {
            $badgeStr = !empty($row['badge_number']) ? " (Badge #{$row['badge_number']})" : "";
            $responders[] = $row['full_name'] . $badgeStr;
        }
        return $responders;
    } catch (PDOException $e) {
        error_log("dbGetAvailableResponders Error: " . $e->getMessage());
        return [];
    }
}

/**
 * Create a new student medical request in the database.
 */
function dbCreateRequest(array $data, ?PDO $pdo = null): string {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        throw new RuntimeException("Database connection unavailable.");
    }

    $reqCode = 'MA-' . date('Y') . '-' . random_int(1055, 9999);
    $studentName = trim($data['student_name'] ?? 'Alex Morgan');
    $studentPhone = trim($data['student_phone'] ?? '(555) 234-8831');
    $issue = $data['issue'] ?? 'Feeling unwell';
    $location = trim($data['location'] ?? 'Campus Quad');
    $symptoms = trim($data['symptoms'] ?? '');
    $details = trim($data['details'] ?? '');
    $urgency = in_array($data['urgency'] ?? '', ['Low', 'Medium', 'High'], true) ? $data['urgency'] : 'Medium';
    $finalDetails = $symptoms ?: ($details ?: $issue);
    $clockTime = date('g:i A');

    $pdo->beginTransaction();
    try {
        // Resolve student_user_id if exists
        $userStmt = $pdo->prepare("SELECT user_id FROM users WHERE full_name = ? LIMIT 1");
        $userStmt->execute([$studentName]);
        $studentUserId = $userStmt->fetchColumn() ?: null;

        // Insert into medical_requests
        $insReq = $pdo->prepare("
            INSERT INTO medical_requests 
            (request_code, student_user_id, student_name, student_phone, concern_type, details, location_text, urgency, request_status, request_source, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Ongoing', 'standard', NOW(), NOW())
        ");
        $insReq->execute([$reqCode, $studentUserId, $studentName, $studentPhone, $issue, $finalDetails, $location, $urgency]);
        $requestId = (int)$pdo->lastInsertId();

        // Insert initial note
        $insNote = $pdo->prepare("
            INSERT INTO request_notes (request_id, author_name, note_text, visibility, created_at)
            VALUES (?, 'System', 'Medical request logged. Dispatch alert transmitted to campus clinic desk.', 'student_visible', NOW())
        ");
        $insNote->execute([$requestId]);

        // Insert timeline steps
        $timelineSteps = [
            [1, 'Request Received', 'Logged into campus emergency triage system', 'completed', date('Y-m-d H:i:s')],
            [2, 'Clinic Triage Review', 'Assessing severity & available responders', 'pending', null],
            [3, 'Responder Assigned', 'Medical staff will be designated', 'pending', null],
            [4, 'En Route to Location', 'Approaching ' . $location, 'pending', null],
            [5, 'Care & Resolution', 'On-site care & follow-up instructions', 'pending', null]
        ];

        $insTimeline = $pdo->prepare("
            INSERT INTO request_timeline (request_id, step_order, step_title, step_description, step_status, event_time, created_at)
            VALUES (?, ?, ?, ?, ?, ?, NOW())
        ");
        foreach ($timelineSteps as $step) {
            $insTimeline->execute([$requestId, $step[0], $step[1], $step[2], $step[3], $step[4]]);
        }

        $pdo->commit();
        return $reqCode;
    } catch (Exception $e) {
        $pdo->rollBack();
        throw $e;
    }
}

/**
 * Trigger an immediate high-priority emergency SOS beacon in the database.
 */
function dbQuickSos(string $location, ?PDO $pdo = null): string {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        throw new RuntimeException("Database connection unavailable.");
    }

    $reqCode = 'MA-' . date('Y') . '-' . random_int(9000, 9999);
    $location = trim($location) ?: 'Campus Quad / General Vicinity';

    $pdo->beginTransaction();
    try {
        $insReq = $pdo->prepare("
            INSERT INTO medical_requests 
            (request_code, student_name, student_phone, concern_type, details, location_text, urgency, request_status, request_source, eta_text, created_at, updated_at)
            VALUES (?, 'Campus User (Emergency SOS)', '(555) 911-0000', 'Immediate Medical Assistance', 'ONE-TAP EMERGENCY SOS TRIGGERED. Immediate dispatch required.', ?, 'High', 'Ongoing', 'sos', 'Priority 1', NOW(), NOW())
        ");
        $insReq->execute([$reqCode, $location]);
        $requestId = (int)$pdo->lastInsertId();

        // Note
        $insNote = $pdo->prepare("
            INSERT INTO request_notes (request_id, author_name, note_text, visibility, created_at)
            VALUES (?, 'Emergency Alert', 'High-priority SOS trigger received. Audio alarm triggered at clinic desk.', 'student_visible', NOW())
        ");
        $insNote->execute([$requestId]);

        // Timeline
        $timelineSteps = [
            [1, 'SOS Alert Triggered', 'Direct emergency beacon received by campus safety & clinic', 'completed', date('Y-m-d H:i:s')],
            [2, 'Urgent Dispatch', 'First available mobile responder being routed', 'in_progress', null],
            [3, 'En Route', 'High-speed transit to ' . $location, 'pending', null],
            [4, 'On Scene', 'Responders arriving on scene', 'pending', null]
        ];

        $insTimeline = $pdo->prepare("
            INSERT INTO request_timeline (request_id, step_order, step_title, step_description, step_status, event_time, created_at)
            VALUES (?, ?, ?, ?, ?, ?, NOW())
        ");
        foreach ($timelineSteps as $step) {
            $insTimeline->execute([$requestId, $step[0], $step[1], $step[2], $step[3], $step[4]]);
        }

        $pdo->commit();
        return $reqCode;
    } catch (Exception $e) {
        $pdo->rollBack();
        throw $e;
    }
}

/**
 * Update request status (e.g. Ongoing, Responder assigned, En route, Completed, Cancelled).
 */
function dbUpdateStatus(string $requestCode, string $newStatus, ?PDO $pdo = null): bool {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return false;
    }

    $validStatuses = ['Ongoing', 'Responder assigned', 'En route', 'Completed', 'Cancelled'];
    if (!in_array($newStatus, $validStatuses, true)) {
        return false;
    }

    $pdo->beginTransaction();
    try {
        $reqStmt = $pdo->prepare("SELECT request_id, request_status FROM medical_requests WHERE request_code = ? LIMIT 1");
        $reqStmt->execute([$requestCode]);
        $req = $reqStmt->fetch();
        if (!$req) {
            $pdo->rollBack();
            return false;
        }

        $requestId = (int)$req['request_id'];
        $prevStatus = $req['request_status'];

        // Determine ETA text
        $etaUpdate = "";
        $params = [$newStatus];
        if ($newStatus === 'En route') {
            $etaUpdate = ", eta_text = '2-4 mins'";
        } elseif ($newStatus === 'Completed') {
            $etaUpdate = ", eta_text = 'Completed', completed_at = NOW()";
        } elseif ($newStatus === 'Cancelled') {
            $etaUpdate = ", eta_text = 'Cancelled'";
        }
        $params[] = $requestId;

        $pdo->prepare("UPDATE medical_requests SET request_status = ? {$etaUpdate}, updated_at = NOW() WHERE request_id = ?")->execute($params);

        // Status history
        $pdo->prepare("
            INSERT INTO request_status_history (request_id, previous_status, new_status, change_note, changed_at)
            VALUES (?, ?, ?, 'Status changed via Clinic Dashboard', NOW())
        ")->execute([$requestId, $prevStatus, $newStatus]);

        // Notes
        $pdo->prepare("
            INSERT INTO request_notes (request_id, author_name, note_text, visibility, created_at)
            VALUES (?, 'Clinic Admin', ?, 'student_visible', NOW())
        ")->execute([$requestId, "Status changed to '{$newStatus}'."]);

        // Timeline updates
        if ($newStatus === 'Completed') {
            $pdo->prepare("UPDATE request_timeline SET step_status = 'completed', event_time = NOW() WHERE request_id = ?")->execute([$requestId]);
        } elseif ($newStatus === 'En route') {
            $pdo->prepare("UPDATE request_timeline SET step_status = 'completed', event_time = NOW() WHERE request_id = ? AND step_order <= 4")->execute([$requestId]);
        } elseif ($newStatus === 'Responder assigned') {
            $pdo->prepare("UPDATE request_timeline SET step_status = 'completed', event_time = NOW() WHERE request_id = ? AND step_order <= 3")->execute([$requestId]);
        }

        $pdo->commit();
        return true;
    } catch (Exception $e) {
        $pdo->rollBack();
        error_log("dbUpdateStatus Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Assign a responder to a request in the database.
 */
function dbAssignResponder(string $requestCode, string $responderText, string $eta, ?PDO $pdo = null): bool {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return false;
    }

    $pdo->beginTransaction();
    try {
        $reqStmt = $pdo->prepare("SELECT request_id FROM medical_requests WHERE request_code = ? LIMIT 1");
        $reqStmt->execute([$requestCode]);
        $requestId = $reqStmt->fetchColumn();
        if (!$requestId) {
            $pdo->rollBack();
            return false;
        }

        // Find matching responder_id
        $respId = null;
        if (preg_match('/Badge #(\d+)/', $responderText, $m)) {
            $respStmt = $pdo->prepare("SELECT responder_id FROM responders WHERE badge_number = ? LIMIT 1");
            $respStmt->execute([$m[1]]);
            $respId = $respStmt->fetchColumn();
        }
        if (!$respId) {
            $nameClean = trim(explode('(', $responderText)[0]);
            $respStmt = $pdo->prepare("
                SELECT r.responder_id 
                FROM responders r 
                JOIN users u ON r.user_id = u.user_id 
                WHERE u.full_name LIKE ? LIMIT 1
            ");
            $respStmt->execute(["%{$nameClean}%"]);
            $respId = $respStmt->fetchColumn();
        }
        if (!$respId) {
            $respId = 1; // Default to first responder (Elena Vance)
        }

        // Record assignment
        $pdo->prepare("
            INSERT INTO request_assignments (request_id, responder_id, eta_text, assignment_status, assigned_at)
            VALUES (?, ?, ?, 'assigned', NOW())
        ")->execute([$requestId, $respId, $eta]);

        // Update request status & eta
        $pdo->prepare("
            UPDATE medical_requests 
            SET request_status = IF(request_status = 'Ongoing', 'Responder assigned', request_status),
                eta_text = ?,
                updated_at = NOW()
            WHERE request_id = ?
        ")->execute([$eta, $requestId]);

        // Update timeline steps 2 and 3
        $pdo->prepare("UPDATE request_timeline SET step_status = 'completed', event_time = NOW() WHERE request_id = ? AND step_order IN (2, 3)")->execute([$requestId]);

        // Note
        $pdo->prepare("
            INSERT INTO request_notes (request_id, author_name, note_text, visibility, created_at)
            VALUES (?, 'Triage Desk', ?, 'student_visible', NOW())
        ")->execute([$requestId, "Assigned to {$responderText}. ETA: {$eta}."]);

        $pdo->commit();
        return true;
    } catch (Exception $e) {
        $pdo->rollBack();
        error_log("dbAssignResponder Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Add a triage note to an incident in the database.
 */
function dbAddNote(string $requestCode, string $noteText, string $author = 'Clinic Staff', ?PDO $pdo = null): bool {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return false;
    }

    try {
        $reqStmt = $pdo->prepare("SELECT request_id FROM medical_requests WHERE request_code = ? LIMIT 1");
        $reqStmt->execute([$requestCode]);
        $requestId = $reqStmt->fetchColumn();
        if (!$requestId) {
            return false;
        }

        $ins = $pdo->prepare("
            INSERT INTO request_notes (request_id, author_name, note_text, visibility, created_at)
            VALUES (?, ?, ?, 'student_visible', NOW())
        ");
        return $ins->execute([$requestId, $author ?: 'Clinic Staff', $noteText]);
    } catch (PDOException $e) {
        error_log("dbAddNote Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Cancel an active request in the database.
 */
function dbCancelRequest(string $requestCode, string $reason = 'User cancelled', ?PDO $pdo = null): bool {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return false;
    }

    $pdo->beginTransaction();
    try {
        $reqStmt = $pdo->prepare("SELECT request_id FROM medical_requests WHERE request_code = ? LIMIT 1");
        $reqStmt->execute([$requestCode]);
        $requestId = $reqStmt->fetchColumn();
        if (!$requestId) {
            $pdo->rollBack();
            return false;
        }

        $pdo->prepare("
            UPDATE medical_requests 
            SET request_status = 'Cancelled', eta_text = 'Cancelled', cancellation_reason = ?, updated_at = NOW()
            WHERE request_id = ?
        ")->execute([$reason, $requestId]);

        $pdo->prepare("
            INSERT INTO request_notes (request_id, author_name, note_text, visibility, created_at)
            VALUES (?, 'User', ?, 'student_visible', NOW())
        ")->execute([$requestId, "Request cancelled by user. Reason: {$reason}."]);

        $pdo->commit();
        return true;
    } catch (Exception $e) {
        $pdo->rollBack();
        error_log("dbCancelRequest Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Reset demo data in the database.
 */
function dbResetDemoData(?PDO $pdo = null): bool {
    if ($pdo === null) {
        $pdo = getDbConnection();
    }
    if (!$pdo) {
        return false;
    }

    try {
        $pdo->exec("SET FOREIGN_KEY_CHECKS = 0");
        $pdo->exec("TRUNCATE TABLE request_notes");
        $pdo->exec("TRUNCATE TABLE request_timeline");
        $pdo->exec("TRUNCATE TABLE request_assignments");
        $pdo->exec("TRUNCATE TABLE request_status_history");
        $pdo->exec("TRUNCATE TABLE notifications");
        $pdo->exec("TRUNCATE TABLE medical_requests");
        $pdo->exec("SET FOREIGN_KEY_CHECKS = 1");
        return true;
    } catch (PDOException $e) {
        error_log("dbResetDemoData Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Fetch all medical tools and equipment from the database.
 */
function dbGetAllEquipment(?PDO $pdo = null): array {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return [];

    try {
        $stmt = $pdo->query("
            SELECT equipment_id, equipment_code, name, category, location, status, quantity, minimum_quantity, last_inspected, assigned_to, notes, created_at, updated_at
            FROM medical_equipment
            ORDER BY 
              CASE status 
                WHEN 'Restock Required' THEN 1 
                WHEN 'Low Stock' THEN 2 
                WHEN 'In Use' THEN 3 
                WHEN 'Maintenance' THEN 4 
                ELSE 5 
              END ASC,
              category ASC, name ASC
        ");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        error_log("dbGetAllEquipment Error: " . $e->getMessage());
        return [];
    }
}

/**
 * Calculate equipment statistics.
 */
function dbGetEquipmentStats(?PDO $pdo = null): array {
    $items = dbGetAllEquipment($pdo);
    $total = count($items);
    $available = 0;
    $inUse = 0;
    $lowStock = 0;
    $restockRequired = 0;

    foreach ($items as $it) {
        if ($it['status'] === 'Available') $available++;
        elseif ($it['status'] === 'In Use') $inUse++;
        elseif ($it['status'] === 'Low Stock') $lowStock++;
        elseif ($it['status'] === 'Restock Required') $restockRequired++;
    }

    return [
        'total' => $total,
        'available' => $available,
        'in_use' => $inUse,
        'low_stock' => $lowStock,
        'restock_required' => $restockRequired,
        'alert_count' => ($lowStock + $restockRequired)
    ];
}

/**
 * Checkout equipment to a responder or incident.
 */
function dbCheckoutEquipment(int $id, string $assignedTo, string $incidentRef = '', ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    try {
        $note = "Checked out to {$assignedTo}";
        if ($incidentRef) $note .= " for incident {$incidentRef}";
        $stmt = $pdo->prepare("
            UPDATE medical_equipment 
            SET status = 'In Use', assigned_to = ?, notes = CONCAT(IFNULL(CONCAT(notes, ' | '), ''), ?), updated_at = NOW()
            WHERE equipment_id = ?
        ");
        return $stmt->execute([$assignedTo, $note, $id]);
    } catch (PDOException $e) {
        error_log("dbCheckoutEquipment Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Return equipment to available status.
 */
function dbReturnEquipment(int $id, string $location = '', ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    try {
        $locSql = $location ? ", location = ?" : "";
        $params = ['Available'];
        if ($location) $params[] = $location;
        $params[] = $id;

        $stmt = $pdo->prepare("
            UPDATE medical_equipment 
            SET status = ?, assigned_to = NULL, updated_at = NOW() {$locSql}
            WHERE equipment_id = ?
        ");
        return $stmt->execute($params);
    } catch (PDOException $e) {
        error_log("dbReturnEquipment Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Request emergency restock of an equipment item and dispatch an urgent notification.
 */
function dbRequestRestock(int $id, string $requestedBy = 'Clinic Staff', string $notes = '', ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    $pdo->beginTransaction();
    try {
        $stmt = $pdo->prepare("SELECT name, equipment_code, location, quantity, minimum_quantity FROM medical_equipment WHERE equipment_id = ? LIMIT 1");
        $stmt->execute([$id]);
        $item = $stmt->fetch();
        if (!$item) {
            $pdo->rollBack();
            return false;
        }

        // Set status to Restock Required
        $pdo->prepare("
            UPDATE medical_equipment 
            SET status = 'Restock Required', notes = CONCAT(IFNULL(CONCAT(notes, ' | '), ''), ?), updated_at = NOW()
            WHERE equipment_id = ?
        ")->execute(["Restock requested by {$requestedBy}: {$notes}", $id]);

        // Insert notification in notifications table
        $notifTitle = "Emergency Supplies Needed: {$item['name']}";
        $notifMsg = "{$requestedBy} requested emergency restock for {$item['equipment_code']} at {$item['location']}. Stock: {$item['quantity']} (minimum: {$item['minimum_quantity']}). Notes: " . ($notes ?: 'Urgent supply delivery needed.');
        
        $pdo->prepare("
            INSERT INTO notifications (notification_type, title, message, is_read, created_at)
            VALUES ('emergency_supplies', ?, ?, 0, NOW())
        ")->execute([$notifTitle, $notifMsg]);

        $pdo->commit();
        return true;
    } catch (Exception $e) {
        $pdo->rollBack();
        error_log("dbRequestRestock Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Add a new medical tool or piece of equipment.
 */
function dbAddEquipment(array $data, ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    try {
        $code = trim($data['code'] ?? ('EQ-' . strtoupper(substr(preg_replace('/[^a-zA-Z]/', '', $data['category'] ?? 'GEN'), 0, 3)) . '-' . random_int(10, 99)));
        $name = trim($data['name'] ?? 'Medical Equipment');
        $category = trim($data['category'] ?? 'General Medical Supplies');
        $location = trim($data['location'] ?? 'Clinic Pavilion');
        $status = in_array($data['status'] ?? '', ['Available', 'In Use', 'Low Stock', 'Maintenance', 'Restock Required'], true) ? $data['status'] : 'Available';
        $quantity = max(0, (int)($data['quantity'] ?? 1));
        $minQuantity = max(1, (int)($data['minimum_quantity'] ?? 1));
        $assignedTo = trim($data['assigned_to'] ?? '') ?: null;
        $notes = trim($data['notes'] ?? '') ?: null;

        $stmt = $pdo->prepare("
            INSERT INTO medical_equipment 
            (equipment_code, name, category, location, status, quantity, minimum_quantity, last_inspected, assigned_to, notes, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, NOW(), NOW())
        ");
        return $stmt->execute([$code, $name, $category, $location, $status, $quantity, $minQuantity, $assignedTo, $notes]);
    } catch (PDOException $e) {
        error_log("dbAddEquipment Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Fetch all notifications.
 */
function dbGetNotifications(?PDO $pdo = null, bool $unreadOnly = false): array {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return [];

    try {
        $sql = "
            SELECT notification_id, user_id, request_id, notification_type, title, message, is_read, created_at, read_at
            FROM notifications
        ";
        if ($unreadOnly) {
            $sql .= " WHERE is_read = 0";
        }
        $sql .= " ORDER BY created_at DESC LIMIT 50";
        $stmt = $pdo->query($sql);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Format relative time
        return array_map(function($r) {
            $timeStr = $r['created_at'];
            $timestamp = strtotime($timeStr);
            $diff = time() - $timestamp;
            if ($diff < 60) {
                $rel = "Just now";
            } elseif ($diff < 3600) {
                $rel = floor($diff / 60) . " mins ago";
            } elseif ($diff < 86400) {
                $rel = floor($diff / 3600) . " hrs ago";
            } else {
                $rel = date('M j, g:i A', $timestamp);
            }
            $r['time_ago'] = $rel;
            return $r;
        }, $rows);
    } catch (PDOException $e) {
        error_log("dbGetNotifications Error: " . $e->getMessage());
        return [];
    }
}

/**
 * Get count of unread notifications.
 */
function dbGetUnreadNotificationCount(?PDO $pdo = null): int {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return 0;

    try {
        return (int)$pdo->query("SELECT COUNT(*) FROM notifications WHERE is_read = 0")->fetchColumn();
    } catch (PDOException $e) {
        return 0;
    }
}

/**
 * Mark a single notification as read.
 */
function dbMarkNotificationAsRead(int $id, ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    try {
        $stmt = $pdo->prepare("UPDATE notifications SET is_read = 1, read_at = NOW() WHERE notification_id = ?");
        return $stmt->execute([$id]);
    } catch (PDOException $e) {
        return false;
    }
}

/**
 * Mark all notifications as read.
 */
function dbMarkAllNotificationsAsRead(?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    try {
        $pdo->exec("UPDATE notifications SET is_read = 1, read_at = NOW() WHERE is_read = 0");
        return true;
    } catch (PDOException $e) {
        return false;
    }
}

/**
 * Create a new notification directly.
 */
function dbCreateNotification(array $data, ?PDO $pdo = null): int {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return 0;

    try {
        $type = $data['type'] ?? 'emergency';
        $title = $data['title'] ?? 'Notification';
        $message = $data['message'] ?? '';
        $reqId = !empty($data['request_id']) ? (int)$data['request_id'] : null;

        $stmt = $pdo->prepare("
            INSERT INTO notifications (notification_type, title, message, request_id, is_read, created_at)
            VALUES (?, ?, ?, ?, 0, NOW())
        ");
        $stmt->execute([$type, $title, $message, $reqId]);
        return (int)$pdo->lastInsertId();
    } catch (PDOException $e) {
        error_log("dbCreateNotification Error: " . $e->getMessage());
        return 0;
    }
}

/**
 * Fetch all clinic responders and medical staff members from the database.
 */
function dbGetAllStaff(?PDO $pdo = null): array {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return [];

    try {
        $sql = "
            SELECT 
                u.user_id,
                u.full_name,
                u.email,
                u.phone,
                u.role,
                r.responder_id,
                r.badge_number,
                r.responder_type,
                r.availability,
                r.updated_at as last_active,
                (
                    SELECT CONCAT(req.request_code, ' • ', req.location_text)
                    FROM request_assignments ra
                    JOIN medical_requests req ON ra.request_id = req.request_id
                    WHERE ra.responder_id = r.responder_id 
                      AND req.request_status IN ('Ongoing', 'Responder assigned', 'En route')
                    ORDER BY ra.assigned_at DESC 
                    LIMIT 1
                ) as active_assignment
            FROM responders r
            JOIN users u ON r.user_id = u.user_id
            WHERE u.is_active = 1
            ORDER BY 
              CASE r.availability 
                WHEN 'available' THEN 1 
                WHEN 'busy' THEN 2 
                ELSE 3 
              END ASC,
              u.full_name ASC
        ";
        return $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
    } catch (PDOException $e) {
        error_log("dbGetAllStaff Error: " . $e->getMessage());
        return [];
    }
}

/**
 * Get staff statistics (total, available, busy, off duty).
 */
function dbGetStaffStats(?PDO $pdo = null): array {
    $staff = dbGetAllStaff($pdo);
    $total = count($staff);
    $available = 0;
    $busy = 0;
    $offDuty = 0;

    foreach ($staff as $s) {
        if ($s['availability'] === 'available') $available++;
        elseif ($s['availability'] === 'busy') $busy++;
        else $offDuty++;
    }

    return [
        'total' => $total,
        'available' => $available,
        'busy' => $busy,
        'off_duty' => $offDuty
    ];
}

/**
 * Update responder availability status.
 */
function dbUpdateStaffAvailability(int $responderId, string $status, ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    $valid = ['available', 'busy', 'off_duty', 'inactive'];
    if (!in_array($status, $valid, true)) return false;

    try {
        $stmt = $pdo->prepare("UPDATE responders SET availability = ?, updated_at = NOW() WHERE responder_id = ?");
        return $stmt->execute([$status, $responderId]);
    } catch (PDOException $e) {
        error_log("dbUpdateStaffAvailability Error: " . $e->getMessage());
        return false;
    }
}

/**
 * Add a new staff member and responder record.
 */
function dbAddStaff(array $data, ?PDO $pdo = null): bool {
    if ($pdo === null) $pdo = getDbConnection();
    if (!$pdo) return false;

    $name = trim($data['name'] ?? '');
    $email = trim($data['email'] ?? (strtolower(str_replace(' ', '.', $name)) . '@campus.edu'));
    $phone = trim($data['phone'] ?? '(555) 0100');
    $badge = trim($data['badge'] ?? random_int(200, 999));
    $respType = $data['responder_type'] ?? 'nurse';
    $role = ($respType === 'paramedic' || $respType === 'physician') ? 'nurse' : 'clinic_staff';

    $pdo->beginTransaction();
    try {
        $userStmt = $pdo->prepare("
            INSERT INTO users (full_name, email, phone, password_hash, role, is_active, created_at, updated_at)
            VALUES (?, ?, ?, '$2y$10$demoDummyHashPlaceholderForClinicStaff123', ?, 1, NOW(), NOW())
        ");
        $userStmt->execute([$name, $email, $phone, $role]);
        $userId = (int)$pdo->lastInsertId();

        $respStmt = $pdo->prepare("
            INSERT INTO responders (user_id, badge_number, responder_type, availability, created_at, updated_at)
            VALUES (?, ?, ?, 'available', NOW(), NOW())
        ");
        $respStmt->execute([$userId, $badge, $respType]);

        $pdo->commit();
        return true;
    } catch (Exception $e) {
        $pdo->rollBack();
        error_log("dbAddStaff Error: " . $e->getMessage());
        return false;
    }
}
