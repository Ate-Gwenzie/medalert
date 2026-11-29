<?php
/**
 * MedAlert - Database-Driven Action Handlers
 * All operations mutate records directly in the MySQL/MariaDB database (`medalert_db`).
 */

if (isset($_GET['action']) && $_GET['action'] === 'logout') {
    unset($_SESSION['user']);
    $_SESSION['toast'] = ['type' => 'info', 'msg' => 'You have been signed out.'];
    header('Location: mainpage.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    $pdo = getDbConnection();

    // 1. CREATE REQUEST
    if ($action === 'create') {
        $studentName = trim($_POST['student_name'] ?? 'Alex Morgan');
        $studentPhone = trim($_POST['student_phone'] ?? '(555) 234-8831');
        $issue = trim($_POST['issue'] ?? '');
        $location = trim($_POST['location'] ?? '');
        $symptoms = trim($_POST['symptoms'] ?? '');
        $details = trim($_POST['details'] ?? '');
        $urgency = $_POST['urgency'] ?? 'Medium';

        if (!in_array($issue, ['Feeling unwell', 'Injury', 'Pain', 'Breathing concern', 'Allergic reaction', 'Other'], true)) {
            $errors[] = 'Please select a valid concern type.';
        }
        if ($location === '') {
            $errors[] = 'Please enter your current campus location.';
        }
        if (!in_array($urgency, ['Low', 'Medium', 'High'], true)) {
            $urgency = 'Medium';
        }

        if (!$errors) {
            try {
                $reqId = dbCreateRequest([
                    'student_name'  => $studentName,
                    'student_phone' => $studentPhone,
                    'issue'         => $issue,
                    'location'      => $location,
                    'symptoms'      => $symptoms,
                    'details'       => $details,
                    'urgency'       => $urgency
                ], $pdo);

                $_SESSION['last_id'] = $reqId;
                $_SESSION['toast'] = ['type' => 'success', 'msg' => "Medical request {$reqId} created in database! Clinic desk notified."];
                header('Location: sent.php');
                exit;
            } catch (Exception $e) {
                $errors[] = 'Database error: ' . $e->getMessage();
            }
        }
        $view = 'form';
    }

    // 2. QUICK SOS / ONE-TAP EMERGENCY ALERT
    if ($action === 'quick_sos') {
        $location = trim($_POST['location'] ?? 'Campus Quad / General Vicinity');
        try {
            $reqId = dbQuickSos($location, $pdo);
            $_SESSION['last_id'] = $reqId;
            $_SESSION['toast'] = ['type' => 'emergency', 'msg' => "High-Priority SOS Alert logged into database! Help is being dispatched."];
            header('Location: sent.php');
            exit;
        } catch (Exception $e) {
            $_SESSION['toast'] = ['type' => 'danger', 'msg' => 'Failed to trigger SOS: ' . $e->getMessage()];
            header('Location: mainpage.php');
            exit;
        }
    }

    // 3. UPDATE STATUS (ADMIN / CLINIC)
    if ($action === 'status') {
        $id = trim($_POST['id'] ?? '');
        $newStatus = trim($_POST['status'] ?? '');
        $targetView = $_POST['return_view'] ?? 'admin';

        if ($id && $newStatus) {
            $ok = dbUpdateStatus($id, $newStatus, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'info', 'msg' => "Request {$id} status updated to '{$newStatus}' in database."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not update status for {$id}."];
            }
        }

        $target = ($targetView === 'admin' || empty($targetView)) ? 'admin.php' : ($targetView === 'home' || $targetView === 'mainpage' ? 'mainpage.php' : (str_ends_with($targetView, '.php') ? $targetView : $targetView . '.php'));
        header("Location: {$target}");
        exit;
    }

    // 4. ASSIGN RESPONDER
    if ($action === 'assign_responder') {
        $id = trim($_POST['id'] ?? '');
        $responder = trim($_POST['responder'] ?? '');
        $eta = trim($_POST['eta'] ?? '4 mins');

        if ($id && $responder) {
            $ok = dbAssignResponder($id, $responder, $eta, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'success', 'msg' => "Dispatched {$responder} to {$id} in database."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Failed to assign responder to {$id}."];
            }
        }
        header('Location: admin.php');
        exit;
    }

    // 5. ADD TRIAGE NOTE
    if ($action === 'add_note') {
        $id = trim($_POST['id'] ?? '');
        $note = trim($_POST['note'] ?? '');
        $author = trim($_POST['author'] ?? 'Clinic Staff');
        $returnView = $_POST['return_view'] ?? 'admin';

        if ($id && $note) {
            $ok = dbAddNote($id, $note, $author, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'info', 'msg' => "Note logged in database for incident {$id}."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not save note for {$id}."];
            }
        }
        $target = ($returnView === 'admin' || empty($returnView)) ? 'admin.php' : ($returnView === 'home' || $returnView === 'mainpage' ? 'mainpage.php' : (str_ends_with($returnView, '.php') ? $returnView : $returnView . '.php'));
        header("Location: {$target}");
        exit;
    }

    // 6. CANCEL REQUEST
    if ($action === 'cancel_request') {
        $id = trim($_POST['id'] ?? '');
        $reason = trim($_POST['reason'] ?? 'User cancelled');
        $returnView = $_POST['return_view'] ?? 'mainpage';

        if ($id) {
            $ok = dbCancelRequest($id, $reason, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'warning', 'msg' => "Request {$id} cancelled in database."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Failed to cancel request {$id}."];
            }
        }
        $target = ($returnView === 'admin') ? 'admin.php' : ($returnView === 'history' ? 'history.php' : 'mainpage.php');
        header("Location: {$target}");
        exit;
    }

    // 7. LOGIN (STUDENT OR CLINIC STAFF)
    if ($action === 'login') {
        $username = trim($_POST['username'] ?? 'Alex Morgan');
        $requestedRole = trim($_POST['role'] ?? '');
        $role = $requestedRole ?: 'student';

        // Check if user exists in database
        if ($pdo) {
            try {
                $userStmt = $pdo->prepare("SELECT user_id, full_name, email, role FROM users WHERE full_name LIKE ? OR email LIKE ? LIMIT 1");
                $userStmt->execute(["%{$username}%", "%{$username}%"]);
                $userRow = $userStmt->fetch();
                if ($userRow) {
                    $username = $userRow['full_name'];
                    $role = $userRow['role'];
                    $email = $userRow['email'];
                }
            } catch (Exception $e) {}
        }

        $isStaff = in_array($role, ['nurse', 'clinic_staff', 'admin'], true);

        $_SESSION['user'] = [
            'name'  => $username,
            'role'  => $role,
            'email' => $email ?? (strtolower(str_replace(' ', '.', $username)) . '@campus.edu')
        ];

        if ($isStaff) {
            $_SESSION['toast'] = ['type' => 'success', 'msg' => "Logged in as Clinic Staff: {$username}. Clinic Dashboard active."];
            header('Location: admin.php');
        } else {
            $_SESSION['toast'] = ['type' => 'success', 'msg' => "Welcome back, {$username}! Logged into Student Health Portal."];
            header('Location: mainpage.php');
        }
        exit;
    }

    // 8. RESET DEMO DATA
    if ($action === 'reset_demo') {
        $ok = dbResetDemoData($pdo);
        $_SESSION['last_id'] = 'MA-2026-1051';
        if ($ok) {
            $_SESSION['toast'] = ['type' => 'info', 'msg' => 'Database successfully reset to verified initial records.'];
        } else {
            $_SESSION['toast'] = ['type' => 'warning', 'msg' => 'Could not reset database tables.'];
        }
        header('Location: admin.php');
        exit;
    }

    // 9. EXPORT CSV
    if ($action === 'export_csv') {
        $allRequests = dbGetAllRequests($pdo);
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename=medalert_incidents_' . date('Ymd_His') . '.csv');
        $out = fopen('php://output', 'w');
        fputcsv($out, ['ID', 'Student Name', 'Contact Phone', 'Issue', 'Location', 'Urgency', 'Status', 'Assigned Responder', 'Created At', 'Details']);
        foreach ($allRequests as $req) {
            fputcsv($out, [
                $req['id'],
                $req['student_name'] ?? 'N/A',
                $req['student_phone'] ?? 'N/A',
                $req['issue'],
                $req['location'],
                $req['urgency'],
                $req['status'],
                $req['assigned_to'] ?? 'Unassigned',
                $req['created'],
                $req['details']
            ]);
        }
        fclose($out);
        exit;
    }

    // 10. CHECKOUT EQUIPMENT
    if ($action === 'checkout_equipment') {
        $equipmentId = (int)($_POST['equipment_id'] ?? 0);
        $assignedTo = trim($_POST['assigned_to'] ?? 'Clinic Desk');
        $incidentRef = trim($_POST['incident_ref'] ?? '');
        $returnView = $_POST['return_view'] ?? 'equipment';

        if ($equipmentId > 0) {
            $ok = dbCheckoutEquipment($equipmentId, $assignedTo, $incidentRef, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'success', 'msg' => "Equipment checked out to {$assignedTo}."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not checkout equipment."];
            }
        }
        $target = ($returnView === 'admin') ? 'admin.php' : 'equipment.php';
        header("Location: {$target}");
        exit;
    }

    // 11. RETURN EQUIPMENT
    if ($action === 'return_equipment') {
        $equipmentId = (int)($_POST['equipment_id'] ?? 0);
        $returnLocation = trim($_POST['location'] ?? '');
        $returnView = $_POST['return_view'] ?? 'equipment';

        if ($equipmentId > 0) {
            $ok = dbReturnEquipment($equipmentId, $returnLocation, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'info', 'msg' => "Equipment returned to active station inventory."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not return equipment."];
            }
        }
        $target = ($returnView === 'admin') ? 'admin.php' : 'equipment.php';
        header("Location: {$target}");
        exit;
    }

    // 12. REQUEST RESTOCK OF EMERGENCY SUPPLIES
    if ($action === 'request_restock') {
        $equipmentId = (int)($_POST['equipment_id'] ?? 0);
        $requestedBy = trim($_POST['requested_by'] ?? 'Clinic Staff');
        $notes = trim($_POST['notes'] ?? '');
        $returnView = $_POST['return_view'] ?? 'equipment';

        if ($equipmentId > 0) {
            $ok = dbRequestRestock($equipmentId, $requestedBy, $notes, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'warning', 'msg' => "Emergency supplies restock request transmitted to clinic desk."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not request restock."];
            }
        }
        $target = ($returnView === 'admin') ? 'admin.php' : ($returnView === 'mainpage' ? 'mainpage.php' : 'equipment.php');
        header("Location: {$target}");
        exit;
    }

    // 13. DIRECT EMERGENCY SUPPLIES REQUEST
    if ($action === 'send_emergency_supplies_request') {
        $supplyItem = trim($_POST['supply_item'] ?? 'Emergency First-Aid Pack');
        $location = trim($_POST['location'] ?? 'Campus Central');
        $urgency = trim($_POST['urgency'] ?? 'Urgent');
        $details = trim($_POST['details'] ?? 'Immediate restock required.');
        $returnView = $_POST['return_view'] ?? (isset($_SERVER['HTTP_REFERER']) ? basename($_SERVER['HTTP_REFERER']) : 'mainpage.php');

        $notifId = dbCreateNotification([
            'type'    => 'emergency_supplies',
            'title'   => "Emergency Supplies Needed: {$supplyItem}",
            'message' => "[{$urgency}] {$location} requested supplies: {$supplyItem}. {$details}"
        ], $pdo);

        if ($notifId > 0) {
            $_SESSION['toast'] = ['type' => 'warning', 'msg' => "Emergency supply request logged! Notification alert created for clinic triage."];
        } else {
            $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not submit supplies request."];
        }
        $target = empty($returnView) ? 'mainpage.php' : $returnView;
        header("Location: {$target}");
        exit;
    }

    // 14. ADD NEW EQUIPMENT
    if ($action === 'add_equipment') {
        $name = trim($_POST['name'] ?? '');
        $code = trim($_POST['code'] ?? '');
        $category = trim($_POST['category'] ?? '');
        $location = trim($_POST['location'] ?? '');
        $quantity = (int)($_POST['quantity'] ?? 1);
        $minQuantity = (int)($_POST['minimum_quantity'] ?? 1);
        $status = $_POST['status'] ?? 'Available';
        $assignedTo = trim($_POST['assigned_to'] ?? '');
        $notes = trim($_POST['notes'] ?? '');

        if ($name && $category && $location) {
            $ok = dbAddEquipment([
                'name'             => $name,
                'code'             => $code,
                'category'         => $category,
                'location'         => $location,
                'quantity'         => $quantity,
                'minimum_quantity' => $minQuantity,
                'status'           => $status,
                'assigned_to'      => $assignedTo,
                'notes'            => $notes
            ], $pdo);

            if ($ok) {
                $_SESSION['toast'] = ['type' => 'success', 'msg' => "Added {$name} to medical equipment database."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not add equipment."];
            }
        }
        header('Location: equipment.php');
        exit;
    }

    // 15. MARK NOTIFICATION AS READ
    if ($action === 'mark_notif_read') {
        $notifId = (int)($_POST['notification_id'] ?? 0);
        $returnView = $_POST['return_view'] ?? (isset($_SERVER['HTTP_REFERER']) ? basename($_SERVER['HTTP_REFERER']) : 'admin.php');
        if ($notifId > 0) {
            dbMarkNotificationAsRead($notifId, $pdo);
        }
        $target = empty($returnView) ? 'admin.php' : $returnView;
        header("Location: {$target}");
        exit;
    }

    // 16. MARK ALL NOTIFICATIONS AS READ
    if ($action === 'mark_all_notifs_read') {
        $returnView = $_POST['return_view'] ?? (isset($_SERVER['HTTP_REFERER']) ? basename($_SERVER['HTTP_REFERER']) : 'admin.php');
        dbMarkAllNotificationsAsRead($pdo);
        $_SESSION['toast'] = ['type' => 'info', 'msg' => "All notifications marked as read."];
        $target = empty($returnView) ? 'admin.php' : $returnView;
        header("Location: {$target}");
        exit;
    }

    // 17. UPDATE STAFF AVAILABILITY (STAFF MANAGEMENT)
    if ($action === 'update_staff_status') {
        $responderId = (int)($_POST['responder_id'] ?? 0);
        $status = trim($_POST['status'] ?? 'available');
        if ($responderId > 0) {
            $ok = dbUpdateStaffAvailability($responderId, $status, $pdo);
            if ($ok) {
                $_SESSION['toast'] = ['type' => 'info', 'msg' => "Staff duty status updated to '{$status}'."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Failed to update staff status."];
            }
        }
        header('Location: staff.php');
        exit;
    }

    // 18. ADD NEW STAFF MEMBER
    if ($action === 'add_staff') {
        $name = trim($_POST['name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $phone = trim($_POST['phone'] ?? '');
        $badge = trim($_POST['badge'] ?? '');
        $respType = trim($_POST['responder_type'] ?? 'nurse');

        if ($name) {
            $ok = dbAddStaff([
                'name'           => $name,
                'email'          => $email,
                'phone'          => $phone,
                'badge'          => $badge,
                'responder_type' => $respType
            ], $pdo);

            if ($ok) {
                $_SESSION['toast'] = ['type' => 'success', 'msg' => "New staff responder {$name} added to roster."];
            } else {
                $_SESSION['toast'] = ['type' => 'danger', 'msg' => "Could not add staff member."];
            }
        }
        header('Location: staff.php');
        exit;
    }
}
