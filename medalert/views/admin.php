<!-- ========================================== -->
<!-- 5. CLINIC DISPATCH DASHBOARD                -->
<!-- ========================================== -->
<section class="dash">
      <!-- Admin Sidebar matching Figma dark theme -->
      <aside class="side">
        <div>
          <div class="side-brand">
            <div class="brand-icon" style="width: 28px; height: 28px;"><?= icon('cross', '', 16) ?></div>
            <span style="font-weight: 800; font-size: 1.15rem; color: #fff;">Med<span style="color:#DC2626;">Alert</span></span>
          </div>

          <div class="side-label">Dispatch Operations</div>
          <nav class="side-nav">
            <a class="side-link <?= $adminTab === 'queue' ? 'active' : '' ?>" href="admin.php?tab=queue">
              <span><?= icon('grid', '', 15) ?> &nbsp; Live Queue</span>
              <?php if ($activeCount > 0): ?>
                <span class="side-badge" style="background: var(--primary);"><?= $activeCount ?></span>
              <?php endif; ?>
            </a>
            <a class="side-link <?= $adminTab === 'my_assignments' ? 'active' : '' ?>" href="admin.php?tab=my_assignments">
              <span><?= icon('user', '', 15) ?> &nbsp; My Assignments</span>
              <span class="side-badge"><?= count($myAssignments) ?></span>
            </a>
            <a class="side-link" href="equipment.php">
              <span><?= icon('bandage', '', 15) ?> &nbsp; Medical Tools & Equipment</span>
              <?php if (!empty($equipmentAlertCount) && $equipmentAlertCount > 0): ?>
                <span class="side-badge" style="background: var(--amber);"><?= $equipmentAlertCount ?></span>
              <?php endif; ?>
            </a>
            <a class="side-link" href="staff.php">
              <span><?= icon('doctor', '', 15) ?> &nbsp; Staff Management</span>
              <span class="side-badge"><?= $staffStats['total'] ?? count($staffList ?? []) ?></span>
            </a>
            <a class="side-link" href="history.php">
              <span><?= icon('list', '', 15) ?> &nbsp; Full Incident Log</span>
              <span class="side-badge"><?= $totalCount ?></span>
            </a>
            <a class="side-link" href="form.php">
              <span><?= icon('plus', '', 15) ?> &nbsp; Intake New Request</span>
            </a>
          </nav>

          <div class="side-label" style="margin-top: 1.25rem;">Quick Responders</div>
          <div style="font-size: 0.78rem; color: #94a3b8; display: flex; flex-direction: column; gap: 0.4rem; padding: 0 0.5rem;">
            <div style="display: flex; justify-content: space-between;">
              <span>• Nurse Vance</span>
              <span style="color: #34D399; font-weight: 600;">On Scene</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>• Paramedic Lee</span>
              <span style="color: #60A5FA; font-weight: 600;">En Route</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>• Dr. Thorne</span>
              <span style="color: #34D399; font-weight: 600;">At Clinic</span>
            </div>
          </div>

          <div class="side-label" style="margin-top: 1.25rem;">Logged In Responder</div>
          <div style="padding: 0 0.5rem; font-size: 0.82rem; color: #E2E8F0;">
            <div style="font-weight: 700;">Nurse Elena Vance</div>
            <div style="color: #94A3B8; font-size: 0.72rem;">Badge #402 • Registered Nurse</div>
          </div>
        </div>

        <div class="side-bottom">
          <form method="post" action="admin.php" style="margin: 0;">
            <input type="hidden" name="action" value="reset_demo">
            <input type="hidden" name="return_view" value="admin">
            <button type="submit" class="btn btn-outline btn-sm" style="width: 100%; font-size: 0.75rem; background: #1F2937; color: #CBD5E1; border-color: #374151;" onclick="return confirm('Reset all demo requests back to original defaults?')">
              <?= icon('refresh', '', 14) ?> Reset Demo Data
            </button>
          </form>
          <div style="font-size: 0.72rem; color: #64748b; text-align: center;">
            MedAlert Clinic Console v2.5
          </div>
        </div>
      </aside>

      <!-- Main Dashboard Content -->
      <section class="dashmain">
        <div class="dashhead">
          <div>
            <div class="eyebrow">Clinic Dispatch Console</div>
            <h1 style="margin: 0.2rem 0;">
              <?= $adminTab === 'my_assignments' ? 'My Active Assignments' : 'Emergency Dispatch & Triage' ?>
            </h1>
            <p class="muted" style="margin: 0;">
              <?= $adminTab === 'my_assignments' ? 'Direct response controls for Nurse Elena Vance (Badge #402).' : 'Monitor incoming campus requests, assign responders, and track resolution.' ?>
            </p>
          </div>

          <div class="dash-actions">
            <a href="equipment.php" class="btn btn-outline btn-sm" title="Manage Medical Tools & Supplies Inventory">
              <?= icon('bandage', '', 15) ?> Medical Tools & Supplies
            </a>
            <form method="post" action="admin.php" style="display: inline;">
              <input type="hidden" name="action" value="export_csv">
              <button type="submit" class="btn btn-outline btn-sm" title="Download incident log as CSV">
                <?= icon('download', '', 15) ?> Export CSV
              </button>
            </form>
            <button type="button" class="btn btn-outline btn-sm" onclick="window.print()" title="Print Dashboard">
              <?= icon('printer', '', 15) ?> Print Log
            </button>
            <button type="button" class="btn btn-danger btn-sm" onclick="openSosModal()">
              <?= icon('bolt', '', 15) ?> Test SOS Alert
            </button>
          </div>
        </div>

        <!-- High Priority Warning Banner if any high urgency is active -->
        <?php if ($highUrgencyCount > 0): ?>
          <div class="alert-banner">
            <div class="alert-banner-text">
              <span class="alert-icon"><?= icon('siren', '', 22) ?></span>
              <div>
                <strong style="color: var(--primary);">Action Required: <?= $highUrgencyCount ?> High Urgency Incident(s)</strong>
                <div class="small" style="color: #7F1D1D;">Review incoming queue to ensure responder dispatch and ETA confirmation.</div>
              </div>
            </div>
            <button class="btn btn-danger btn-sm" onclick="filterTableByUrgency('High')">View Urgent</button>
          </div>
        <?php endif; ?>

        <!-- Key Stats Cards -->
        <div class="stats" style="margin: 0 0 1.5rem;">
          <div class="stat" onclick="filterTableByStatus('all')">
            <strong><?= $totalCount > 0 ? $totalCount : 0 ?></strong>
            <span>Total Requests</span>
          </div>
          <div class="stat" onclick="filterTableByStatus('active')" style="border-left: 4px solid var(--amber);">
            <strong style="color: <?= $activeCount > 0 ? 'var(--amber)' : 'inherit' ?>;"><?= $activeCount > 0 ? $activeCount : 0 ?></strong>
            <span>Active Dispatches</span>
          </div>
          <div class="stat" onclick="filterTableByUrgency('High')" style="border-left: 4px solid var(--primary);">
            <strong style="color: <?= $highUrgencyCount > 0 ? 'var(--primary)' : 'inherit' ?>;"><?= $highUrgencyCount > 0 ? $highUrgencyCount : 0 ?></strong>
            <span>High Urgency</span>
          </div>
          <div class="stat" onclick="filterTableByStatus('Completed')" style="border-left: 4px solid var(--green);">
            <strong style="color: <?= $completedCount > 0 ? 'var(--green)' : 'inherit' ?>;"><?= $completedCount > 0 ? $completedCount : 0 ?></strong>
            <span>Resolved</span>
          </div>
        </div>

        <!-- Dispatch Table Card -->
        <div class="card" style="padding: 1.25rem;">
          <!-- Search & Filter bar -->
          <div class="filter-bar">
            <div class="filter-search">
              <span class="search-icon"><?= icon('search', '', 16) ?></span>
              <input type="text" id="adminTableSearch" placeholder="Filter table by ID, student, concern, location..." oninput="searchAdminTable(this.value)">
            </div>
            <select id="adminStatusFilter" onchange="filterAdminTableSelect(this.value)" style="width: auto; min-width: 140px; padding: 0.55rem 0.8rem;">
              <option value="all">All Statuses</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Responder assigned">Responder assigned</option>
              <option value="En route">En route</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <select id="adminUrgencyFilter" onchange="filterAdminTableUrgency(this.value)" style="width: auto; min-width: 130px; padding: 0.55rem 0.8rem;">
              <option value="all">All Urgency</option>
              <option value="High">High Urgency</option>
              <option value="Medium">Medium Urgency</option>
              <option value="Low">Low Urgency</option>
            </select>
          </div>

          <div class="tablewrap">
            <table id="adminRequestsTable">
              <thead>
                <tr>
                  <th>Incident Ref</th>
                  <th>Student / Contact</th>
                  <th>Concern & Location</th>
                  <th>Urgency</th>
                  <th>Status</th>
                  <th>Assigned Responder</th>
                  <th>Quick Action</th>
                </tr>
              </thead>
              <tbody>
                <?php
                $tableList = ($adminTab === 'my_assignments') ? $myAssignments : $requests;
                if (empty($tableList)):
                ?>
                  <tr>
                    <td colspan="7" style="text-align: center; padding: 3rem 1rem; color: var(--gray-500);">
                      <div style="margin-bottom: 0.75rem; color: var(--gray-400); display: flex; justify-content: center;"><?= icon('clipboard', '', 40) ?></div>
                      <strong style="color: var(--navy); display: block; font-size: 1.05rem; margin-bottom: 0.25rem;">No Incidents Logged (0)</strong>
                      <span class="small muted">There are currently no active or historical incidents in the database queue.</span>
                    </td>
                  </tr>
                <?php else: ?>
                  <?php foreach ($tableList as $r): ?>
                  <tr data-id="<?= h($r['id']) ?>"
                      data-status="<?= h($r['status']) ?>"
                      data-urgency="<?= h($r['urgency']) ?>"
                      data-search="<?= strtolower(h($r['id'] . ' ' . $r['student_name'] . ' ' . $r['issue'] . ' ' . $r['location'] . ' ' . ($r['assigned_to'] ?? ''))) ?>">
                    <td>
                      <button type="button" class="btn btn-outline btn-sm" onclick="showRequestModal('<?= h($r['id']) ?>')">
                        <strong><?= h($r['id']) ?></strong>
                      </button>
                      <span class="small muted" style="display: block; margin-top: 0.25rem; font-size: 0.72rem;">
                        <?= h($r['created']) ?>
                      </span>
                    </td>
                    <td>
                      <strong><?= h($r['student_name']) ?></strong>
                      <span class="small muted" style="display: block; margin-top: 0.15rem;">
                        <a href="tel:<?= preg_replace('/[^0-9]/', '', $r['student_phone']) ?>" style="color: var(--primary); font-weight: 600; display: inline-flex; align-items: center; gap: 0.25rem;">
                          <?= icon('phone', '', 13) ?> <?= h($r['student_phone']) ?>
                        </a>
                      </span>
                    </td>
                    <td>
                      <strong style="color: var(--navy);"><?= h($r['issue']) ?></strong>
                      <span class="small muted" style="display: flex; align-items: center; gap: 0.25rem; margin-top: 0.2rem;">
                        <?= icon('location', '', 13) ?> <?= h($r['location']) ?>
                      </span>
                    </td>
                    <td>
                      <?= urgencyBadge($r['urgency']) ?>
                    </td>
                    <td>
                      <?= badge($r['status']) ?>
                    </td>
                    <td>
                      <?php if ($r['assigned_to']): ?>
                        <div style="font-weight: 600; font-size: 0.82rem; color: var(--navy);">
                          <?= h($r['assigned_to']) ?>
                        </div>
                        <?php if ($r['eta']): ?>
                          <span class="badge info" style="font-size: 0.68rem; margin-top: 0.2rem;">ETA: <?= h($r['eta']) ?></span>
                        <?php endif; ?>
                      <?php else: ?>
                        <button class="btn btn-outline-danger btn-sm" style="font-size: 0.75rem; padding: 0.25rem 0.5rem;" onclick="openAssignModal('<?= h($r['id']) ?>')">
                          <?= icon('plus', '', 12) ?> Assign Staff
                        </button>
                      <?php endif; ?>
                    </td>
                    <td>
                      <div class="inline-actions">
                        <!-- Quick status updater form -->
                        <form method="post" action="admin.php" style="margin: 0; display: inline-flex; gap: 0.25rem;">
                          <input type="hidden" name="action" value="status">
                          <input type="hidden" name="id" value="<?= h($r['id']) ?>">
                          <input type="hidden" name="return_view" value="admin">
                          <select name="status" style="width: auto; padding: 0.35rem 0.5rem; font-size: 0.78rem;">
                            <?php foreach (['Ongoing', 'Responder assigned', 'En route', 'Completed', 'Cancelled'] as $s): ?>
                              <option value="<?= h($s) ?>" <?= $r['status'] === $s ? 'selected' : '' ?>><?= h($s) ?></option>
                            <?php endforeach; ?>
                          </select>
                          <button class="btn btn-primary btn-sm" type="submit" title="Update status">
                            Save
                          </button>
                        </form>

                        <!-- Action modal buttons -->
                        <button class="btn btn-outline btn-sm" onclick="openAssignModal('<?= h($r['id']) ?>')" title="Assign / Reassign Staff">
                          <?= icon('doctor', '', 15) ?>
                        </button>
                        <button class="btn btn-outline btn-sm" onclick="openNoteModal('<?= h($r['id']) ?>')" title="Add Triage Note">
                          <?= icon('note', '', 15) ?>
                        </button>
                        <button class="btn btn-outline btn-sm" onclick="showRequestModal('<?= h($r['id']) ?>')" title="View Incident Details">
                          <?= icon('eye', '', 15) ?>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <?php endforeach; ?>
                <?php endif; ?>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </section>
