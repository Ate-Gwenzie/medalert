<!-- ========================================== -->
<!-- 8. STAFF & RESPONDER MANAGEMENT VIEW        -->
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
        <a class="side-link" href="admin.php?tab=queue">
          <span><?= icon('grid', '', 15) ?> &nbsp; Live Queue</span>
          <?php if ($activeCount > 0): ?>
            <span class="side-badge" style="background: var(--primary);"><?= $activeCount ?></span>
          <?php endif; ?>
        </a>
        <a class="side-link" href="admin.php?tab=my_assignments">
          <span><?= icon('user', '', 15) ?> &nbsp; My Assignments</span>
          <span class="side-badge"><?= count($myAssignments) ?></span>
        </a>
        <a class="side-link" href="equipment.php">
          <span><?= icon('bandage', '', 15) ?> &nbsp; Medical Tools & Equipment</span>
          <?php if (!empty($equipmentAlertCount) && $equipmentAlertCount > 0): ?>
            <span class="side-badge" style="background: var(--amber);"><?= $equipmentAlertCount ?></span>
          <?php endif; ?>
        </a>
        <a class="side-link active" href="staff.php">
          <span><?= icon('doctor', '', 15) ?> &nbsp; Staff Management</span>
          <span class="side-badge" style="background: var(--primary);"><?= $staffStats['total'] ?? count($staffList ?? []) ?></span>
        </a>
        <a class="side-link" href="history.php">
          <span><?= icon('list', '', 15) ?> &nbsp; Full Incident Log</span>
          <span class="side-badge"><?= $totalCount ?></span>
        </a>
        <a class="side-link" href="form.php">
          <span><?= icon('plus', '', 15) ?> &nbsp; Intake New Request</span>
        </a>
      </nav>

      <div class="side-label" style="margin-top: 1.25rem;">Staff Availability</div>
      <div style="font-size: 0.78rem; color: #94a3b8; display: flex; flex-direction: column; gap: 0.4rem; padding: 0 0.5rem;">
        <div style="display: flex; justify-content: space-between;">
          <span>• Available On-Duty:</span>
          <span style="color: #34D399; font-weight: 700;"><?= $staffStats['available'] ?? 0 ?> responders</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>• Dispatched / Busy:</span>
          <span style="color: #60A5FA; font-weight: 700;"><?= $staffStats['busy'] ?? 0 ?> responders</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>• Off Duty / Standby:</span>
          <span style="color: #94A3B8; font-weight: 700;"><?= $staffStats['off_duty'] ?? 0 ?> responders</span>
        </div>
      </div>

      <div class="side-label" style="margin-top: 1.25rem;">Logged In Staff</div>
      <div style="padding: 0 0.5rem; font-size: 0.82rem; color: #E2E8F0;">
        <div style="font-weight: 700;"><?= h($_SESSION['user']['name'] ?? 'Elena Vance') ?></div>
        <div style="color: #94A3B8; font-size: 0.72rem;">Role: <?= h(ucfirst($_SESSION['user']['role'] ?? 'Nurse')) ?></div>
      </div>
    </div>

    <div class="side-bottom">
      <button type="button" class="btn btn-outline btn-sm" style="width: 100%; font-size: 0.75rem; background: #1F2937; color: #CBD5E1; border-color: #374151;" onclick="openAddStaffModal()">
        <?= icon('plus', '', 14) ?> Add Staff Responder
      </button>
      <div style="font-size: 0.72rem; color: #64748b; text-align: center;">
        MedAlert Clinical Personnel v2.5
      </div>
    </div>
  </aside>

  <!-- Main Content Console -->
  <section class="dashmain">
    <div class="dashhead">
      <div>
        <div class="eyebrow">CAMPUS HEALTH & FIRST RESPONSE ROSTER</div>
        <h1 style="margin: 0.2rem 0;">Staff & Responder Management</h1>
        <p class="muted" style="margin: 0;">
          Coordinate on-duty clinic nurses, emergency paramedics, doctors, and rapid response personnel across campus.
        </p>
      </div>

      <div class="dash-actions">
        <button type="button" class="btn btn-primary btn-sm" onclick="openAddStaffModal()">
          <?= icon('plus', '', 15) ?> + Add Staff Responder
        </button>
        <a href="equipment.php" class="btn btn-outline btn-sm" title="View Medical Tools & Equipment">
          <?= icon('bandage', '', 15) ?> Medical Equipment
        </a>
        <a href="admin.php" class="btn btn-outline btn-sm" title="Back to Clinic Dispatch Console">
          <?= icon('grid', '', 15) ?> Dispatch Console →
        </a>
      </div>
    </div>

    <!-- Staff Metric Stat Cards -->
    <div class="stats" style="margin: 0 0 1.5rem;">
      <div class="stat" onclick="filterStaffTableStatus('all')">
        <strong><?= $staffStats['total'] ?? 0 ?></strong>
        <span>Total Medical Staff</span>
      </div>
      <div class="stat" onclick="filterStaffTableStatus('available')" style="border-left: 4px solid var(--green);">
        <strong style="color: var(--green);"><?= $staffStats['available'] ?? 0 ?></strong>
        <span>Available / On Duty</span>
      </div>
      <div class="stat" onclick="filterStaffTableStatus('busy')" style="border-left: 4px solid var(--blue);">
        <strong style="color: var(--blue);"><?= $staffStats['busy'] ?? 0 ?></strong>
        <span>Dispatched / Active</span>
      </div>
      <div class="stat" onclick="filterStaffTableStatus('off_duty')" style="border-left: 4px solid var(--gray-400);">
        <strong style="color: var(--gray-500);"><?= $staffStats['off_duty'] ?? 0 ?></strong>
        <span>Off Duty / Standby</span>
      </div>
    </div>

    <!-- Staff Roster Table Card -->
    <div class="card" style="padding: 1.25rem;">
      <!-- Filter Bar -->
      <div class="filter-bar" style="margin-bottom: 1rem;">
        <div class="filter-search">
          <span class="search-icon"><?= icon('search', '', 16) ?></span>
          <input type="text" id="staffSearchInput" placeholder="Search staff by name, badge, role, or email..." oninput="searchStaffTable(this.value)">
        </div>

        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <select id="staffRoleFilter" onchange="filterStaffRole(this.value)" style="padding: 0.45rem 0.75rem; border: 1px solid var(--gray-300); border-radius: 8px; font-size: 0.85rem;">
            <option value="all">All Roles & Types</option>
            <option value="nurse">Nurse</option>
            <option value="paramedic">Paramedic</option>
            <option value="physician">Physician / Doctor</option>
            <option value="first_aid">First Aid Responder</option>
            <option value="campus_safety">Campus Safety</option>
          </select>

          <select id="staffStatusFilter" onchange="filterStaffTableStatus(this.value)" style="padding: 0.45rem 0.75rem; border: 1px solid var(--gray-300); border-radius: 8px; font-size: 0.85rem;">
            <option value="all">All Duty Statuses</option>
            <option value="available">Available</option>
            <option value="busy">Busy / Dispatched</option>
            <option value="off_duty">Off Duty</option>
          </select>

          <button class="btn btn-outline btn-sm" onclick="document.getElementById('staffSearchInput').value=''; document.getElementById('staffRoleFilter').value='all'; document.getElementById('staffStatusFilter').value='all'; searchStaffTable(''); filterStaffRole('all'); filterStaffTableStatus('all');">
            Clear Filters
          </button>
        </div>
      </div>

      <!-- Staff Table -->
      <div class="table-responsive">
        <table class="data-table" id="staffTable">
          <thead>
            <tr>
              <th>Staff Member & Details</th>
              <th>Badge</th>
              <th>Role / Specialty</th>
              <th>Duty Status</th>
              <th>Active Assignment</th>
              <th style="text-align: right;">Quick Status Change</th>
            </tr>
          </thead>
          <tbody>
            <?php if (empty($staffList)): ?>
              <tr>
                <td colspan="6" style="text-align: center; padding: 2.5rem 1rem; color: var(--gray-500);">
                  <div style="margin-bottom: 0.5rem; color: var(--gray-400); display: flex; justify-content: center;"><?= icon('user', '', 36) ?></div>
                  <strong>0 Staff Members Logged (0)</strong>
                  <div class="small muted">No responders found matching the filter criteria.</div>
                </td>
              </tr>
            <?php else: ?>
              <?php foreach ($staffList as $st): ?>
                <?php
                  $avail = strtolower($st['availability'] ?? 'available');
                  $availClass = 'avail-' . $avail;
                  $searchTerms = strtolower(($st['full_name'] ?? '') . ' ' . ($st['badge_number'] ?? '') . ' ' . ($st['responder_type'] ?? '') . ' ' . ($st['email'] ?? ''));
                ?>
                <tr data-status="<?= h($avail) ?>" data-role="<?= h(strtolower($st['responder_type'] ?? '')) ?>" data-search="<?= h($searchTerms) ?>">
                  <td>
                    <div style="display: flex; align-items: center; gap: 0.65rem;">
                      <div style="width: 36px; height: 36px; border-radius: 50%; background: #FEE2E2; color: #DC2626; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; flex-shrink: 0;">
                        <?= strtoupper(substr($st['full_name'] ?? 'U', 0, 1)) ?>
                      </div>
                      <div>
                        <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem;"><?= h($st['full_name'] ?? 'Staff Member') ?></div>
                        <div class="small muted" style="font-size: 0.76rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                          <span><?= icon('mail', '', 12) ?> <?= h($st['email'] ?? '0') ?></span>
                          <span><?= icon('phone', '', 12) ?> <?= h($st['phone'] ?? '0') ?></span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style="font-family: monospace; font-weight: 700; font-size: 0.85rem; background: var(--gray-100); padding: 0.2rem 0.45rem; border-radius: 6px; border: 1px solid var(--gray-200);">
                      #<?= h($st['badge_number'] ?? '0') ?>
                    </span>
                  </td>
                  <td>
                    <span class="badge" style="background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE;">
                      <?= h(ucfirst($st['responder_type'] ?? 'Staff')) ?>
                    </span>
                  </td>
                  <td>
                    <span class="avail-badge <?= $availClass ?>">
                      <span class="avail-dot"></span>
                      <?= h(ucwords(str_replace('_', ' ', $avail))) ?>
                    </span>
                  </td>
                  <td>
                    <?php if (!empty($st['active_assignment'])): ?>
                      <div style="font-size: 0.82rem; font-weight: 600; color: var(--primary);">
                        <?= icon('location', '', 13) ?> <?= h($st['active_assignment']) ?>
                      </div>
                    <?php else: ?>
                      <span class="small muted">Unassigned (0)</span>
                    <?php endif; ?>
                  </td>
                  <td style="text-align: right;">
                    <form method="post" action="staff.php" style="margin: 0; display: inline-flex; align-items: center; gap: 0.35rem;">
                      <input type="hidden" name="action" value="update_staff_status">
                      <input type="hidden" name="responder_id" value="<?= (int)$st['responder_id'] ?>">
                      <select name="status" onchange="this.form.submit()" style="padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.78rem; border: 1px solid var(--gray-300); background: #fff;">
                        <option value="available" <?= $avail === 'available' ? 'selected' : '' ?>>Set Available</option>
                        <option value="busy" <?= $avail === 'busy' ? 'selected' : '' ?>>Set Busy</option>
                        <option value="off_duty" <?= $avail === 'off_duty' ? 'selected' : '' ?>>Set Off Duty</option>
                      </select>
                    </form>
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

<!-- Filter Script for Staff Table -->
<script>
function searchStaffTable(query) {
  const q = query.toLowerCase().trim();
  const rows = document.querySelectorAll('#staffTable tbody tr');
  rows.forEach(row => {
    const searchData = row.getAttribute('data-search') || '';
    row.style.display = (!q || searchData.includes(q)) ? '' : 'none';
  });
}

function filterStaffRole(role) {
  const select = document.getElementById('staffRoleFilter');
  if (select) select.value = role;
  const rows = document.querySelectorAll('#staffTable tbody tr');
  rows.forEach(row => {
    const rowRole = row.getAttribute('data-role');
    row.style.display = (role === 'all' || rowRole === role) ? '' : 'none';
  });
}

function filterStaffTableStatus(status) {
  const select = document.getElementById('staffStatusFilter');
  if (select) select.value = status;
  const rows = document.querySelectorAll('#staffTable tbody tr');
  rows.forEach(row => {
    const rowStatus = row.getAttribute('data-status');
    row.style.display = (status === 'all' || rowStatus === status) ? '' : 'none';
  });
}
</script>
