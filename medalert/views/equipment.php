<!-- ========================================== -->
<!-- 7. MEDICAL TOOLS & EQUIPMENT VIEW           -->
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
        <a class="side-link active" href="equipment.php">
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

      <div class="side-label" style="margin-top: 1.25rem;">Inventory Status</div>
      <div style="font-size: 0.78rem; color: #94a3b8; display: flex; flex-direction: column; gap: 0.4rem; padding: 0 0.5rem;">
        <div style="display: flex; justify-content: space-between;">
          <span>• Ready for Dispatch:</span>
          <span style="color: #34D399; font-weight: 700;"><?= $equipmentStats['available'] ?? 0 ?> items</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>• In Field Use:</span>
          <span style="color: #60A5FA; font-weight: 700;"><?= $equipmentStats['in_use'] ?? 0 ?> items</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>• Restock Required:</span>
          <span style="color: #F87171; font-weight: 700;"><?= $equipmentStats['alert_count'] ?? 0 ?> items</span>
        </div>
      </div>

      <div class="side-label" style="margin-top: 1.25rem;">Inventory Manager</div>
      <div style="padding: 0 0.5rem; font-size: 0.82rem; color: #E2E8F0;">
        <div style="font-weight: 700;">Nurse Elena Vance</div>
        <div style="color: #94A3B8; font-size: 0.72rem;">Central Clinic Quartermaster</div>
      </div>
    </div>

    <div class="side-bottom">
      <button type="button" class="btn btn-outline btn-sm" style="width: 100%; font-size: 0.75rem; background: #1F2937; color: #CBD5E1; border-color: #374151;" onclick="openAddEquipmentModal()">
        <?= icon('plus', '', 14) ?> Log New Equipment
      </button>
      <div style="font-size: 0.72rem; color: #64748b; text-align: center;">
        MedAlert Supplies Hub v2.5
      </div>
    </div>
  </aside>

  <!-- Main Content Console -->
  <section class="dashmain">
    <div class="dashhead">
      <div>
        <div class="eyebrow">CLINIC LOGISTICS & LIFE SUPPORT</div>
        <h1 style="margin: 0.2rem 0;">Medical Tools & Equipment</h1>
        <p class="muted" style="margin: 0;">
          Real-time tracking of on-campus emergency hardware, AED defibrillators, oxygen reserves, trauma bags, and supplies.
        </p>
      </div>

      <div class="dash-actions">
        <button type="button" class="btn btn-outline btn-sm" onclick="openRequestSuppliesModal()">
          <?= icon('package', '', 15) ?> Request Supplies
        </button>
        <button type="button" class="btn btn-primary btn-sm" onclick="openAddEquipmentModal()">
          <?= icon('plus', '', 15) ?> + Add Equipment
        </button>
        <a href="admin.php" class="btn btn-outline btn-sm" title="Back to Clinic Dispatch Console">
          <?= icon('grid', '', 15) ?> Dispatch Console →
        </a>
      </div>
    </div>

    <!-- Alert banner for items needing supplies / restock -->
    <?php if (!empty($equipmentAlertCount) && $equipmentAlertCount > 0): ?>
      <div class="alert-banner" style="background: #FFFBEB; border-color: #FDE68A;">
        <div class="alert-banner-text">
          <span class="alert-icon" style="color: var(--amber);"><?= icon('warning', '', 22) ?></span>
          <div>
            <strong style="color: var(--amber);">Emergency Supplies Alert: <?= $equipmentAlertCount ?> Item(s) in Need of Supplies / Restock</strong>
            <div class="small" style="color: #92400E;">
              Certain campus trauma packs or AED units have fallen below their minimum reserve levels.
            </div>
          </div>
        </div>
        <button class="btn btn-outline-danger btn-sm" onclick="openRequestSuppliesModal()">
          <?= icon('package', '', 14) ?> Restock Supplies Now
        </button>
      </div>
    <?php endif; ?>

    <!-- Equipment Metric Stats Cards -->
    <div class="stats" style="margin: 0 0 1.5rem;">
      <div class="stat" onclick="filterEquipmentTableStatus('all')">
        <strong><?= $equipmentStats['total'] ?? 0 ?></strong>
        <span>Total Logged Items</span>
      </div>
      <div class="stat" onclick="filterEquipmentTableStatus('Available')" style="border-left: 4px solid var(--green);">
        <strong style="color: var(--green);"><?= $equipmentStats['available'] ?? 0 ?></strong>
        <span>Ready for Dispatch</span>
      </div>
      <div class="stat" onclick="filterEquipmentTableStatus('In Use')" style="border-left: 4px solid var(--blue);">
        <strong style="color: var(--blue);"><?= $equipmentStats['in_use'] ?? 0 ?></strong>
        <span>Currently In Field Use</span>
      </div>
      <div class="stat" onclick="filterEquipmentTableStatus('Restock Required')" style="border-left: 4px solid var(--primary);">
        <strong style="color: <?= ($equipmentStats['alert_count'] ?? 0) > 0 ? 'var(--primary)' : 'inherit' ?>;"><?= $equipmentStats['alert_count'] ?? 0 ?></strong>
        <span>Supplies Needed</span>
      </div>
    </div>

    <!-- Equipment Inventory Table Card -->
    <div class="card" style="padding: 1.25rem;">
      <!-- Filter Bar -->
      <div class="filter-bar">
        <div class="filter-search">
          <span class="search-icon"><?= icon('search', '', 16) ?></span>
          <input type="text" id="equipmentSearchInput" placeholder="Filter equipment by code, name, category, or station..." oninput="searchEquipmentTable(this.value)">
        </div>

        <select id="equipmentCategoryFilter" onchange="filterEquipmentCategory(this.value)" style="width: auto; min-width: 170px; padding: 0.55rem 0.8rem;">
          <option value="all">All Categories</option>
          <option value="Life Support & Resuscitation">Life Support & AED</option>
          <option value="First Aid & Trauma">First Aid & Trauma</option>
          <option value="Respiratory Support">Respiratory & Oxygen</option>
          <option value="Mobility & Evacuation">Mobility & Evacuation</option>
          <option value="Diagnostics & Monitoring">Diagnostics & Monitoring</option>
          <option value="Orthopedic & Splints">Orthopedic & Splints</option>
        </select>

        <select id="equipmentStatusFilter" onchange="filterEquipmentTableStatus(this.value)" style="width: auto; min-width: 140px; padding: 0.55rem 0.8rem;">
          <option value="all">All Statuses</option>
          <option value="Available">Available</option>
          <option value="In Use">In Use</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Restock Required">Restock Required</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>

      <div class="tablewrap">
        <table id="equipmentTable">
          <thead>
            <tr>
              <th>Code / Reference</th>
              <th>Tool & Description</th>
              <th>Category</th>
              <th>Campus Placement</th>
              <th>Reserve Stock</th>
              <th>Status</th>
              <th>Assigned Responder</th>
              <th>Quick Actions</th>
            </tr>
          </thead>
          <tbody>
            <?php if (empty($equipmentList)): ?>
              <tr>
                <td colspan="8" style="text-align: center; padding: 3rem 1rem; color: var(--gray-500);">
                  <div style="margin-bottom: 0.75rem; color: var(--gray-400); display: flex; justify-content: center;"><?= icon('package', '', 40) ?></div>
                  <strong style="color: var(--navy); display: block; font-size: 1.05rem; margin-bottom: 0.25rem;">No Medical Equipment Logged (0)</strong>
                  <span class="small muted">There are currently no items logged in the equipment database.</span>
                  <div style="margin-top: 1rem;">
                    <button type="button" class="btn btn-primary btn-sm" onclick="openAddEquipmentModal()">
                      <?= icon('plus', '', 14) ?> Add New Equipment
                    </button>
                  </div>
                </td>
              </tr>
            <?php else: ?>
              <?php foreach ($equipmentList as $eq): 
                $status = $eq['status'];
                $statusBadgeClass = ($status === 'Available') ? 'done' : (($status === 'In Use') ? 'info' : (($status === 'Restock Required') ? 'urg-high' : 'urg-med'));
                $qty = (int)$eq['quantity'];
                $minQty = (int)$eq['minimum_quantity'];
                $stockPercentage = ($minQty > 0) ? min(100, round(($qty / ($minQty * 1.5)) * 100)) : 100;
                $stockFillClass = ($qty === 0) ? 'danger' : (($qty < $minQty) ? 'warning' : 'good');
              ?>
                <tr data-id="<?= (int)$eq['equipment_id'] ?>"
                    data-code="<?= h($eq['equipment_code']) ?>"
                    data-status="<?= h($eq['status']) ?>"
                    data-category="<?= h($eq['category']) ?>"
                    data-search="<?= strtolower(h($eq['equipment_code'] . ' ' . $eq['name'] . ' ' . $eq['category'] . ' ' . $eq['location'] . ' ' . ($eq['assigned_to'] ?? ''))) ?>">
                  <td>
                    <span class="badge" style="background: var(--gray-100); color: var(--navy); border: 1px solid var(--gray-300); font-weight: 700;">
                      <?= h($eq['equipment_code']) ?>
                    </span>
                    <?php if (!empty($eq['last_inspected'])): ?>
                      <span class="small muted" style="display: block; margin-top: 0.25rem; font-size: 0.72rem;">
                        Inspected: <?= date('M j, Y', strtotime($eq['last_inspected'])) ?>
                      </span>
                    <?php endif; ?>
                  </td>
                  <td>
                    <strong style="color: var(--navy); font-size: 0.92rem;"><?= h($eq['name']) ?></strong>
                    <?php if (!empty($eq['notes'])): ?>
                      <span class="small muted" style="display: block; margin-top: 0.2rem; font-size: 0.76rem; max-width: 320px; line-height: 1.4;">
                        <?= h($eq['notes']) ?>
                      </span>
                    <?php endif; ?>
                  </td>
                  <td>
                    <span class="badge" style="background: var(--gray-100); color: var(--gray-700); font-size: 0.75rem;">
                      <?= h($eq['category']) ?>
                    </span>
                  </td>
                  <td>
                    <span style="display: flex; align-items: center; gap: 0.3rem; font-size: 0.84rem; color: var(--gray-800);">
                      <?= icon('location', '', 14) ?> <?= h($eq['location']) ?>
                    </span>
                  </td>
                  <td style="min-width: 120px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 600;">
                      <span><?= $qty ?> in stock</span>
                      <span class="small muted">min: <?= $minQty ?></span>
                    </div>
                    <div class="stock-bar">
                      <div class="stock-fill <?= $stockFillClass ?>" style="width: <?= $stockPercentage ?>%;"></div>
                    </div>
                  </td>
                  <td>
                    <span class="badge <?= $statusBadgeClass ?>">
                      <?= h($status) ?>
                    </span>
                  </td>
                  <td>
                    <?php if (!empty($eq['assigned_to'])): ?>
                      <div style="font-weight: 600; font-size: 0.82rem; color: var(--navy);">
                        <?= h($eq['assigned_to']) ?>
                      </div>
                    <?php else: ?>
                      <span class="small muted">Station Inventory</span>
                    <?php endif; ?>
                  </td>
                  <td>
                    <div class="inline-actions">
                      <?php if ($status === 'Available'): ?>
                        <button type="button" class="btn btn-outline btn-sm" style="font-size: 0.76rem; padding: 0.25rem 0.55rem;" onclick="openCheckoutEquipmentModal(<?= (int)$eq['equipment_id'] ?>, '<?= h($eq['equipment_code']) ?>', '<?= h(addslashes($eq['name'])) ?>')">
                          <?= icon('user', '', 13) ?> Check Out
                        </button>
                      <?php elseif ($status === 'In Use'): ?>
                        <form method="post" action="equipment.php" style="margin: 0; display: inline;">
                          <input type="hidden" name="action" value="return_equipment">
                          <input type="hidden" name="equipment_id" value="<?= (int)$eq['equipment_id'] ?>">
                          <button type="submit" class="btn btn-outline btn-sm" style="font-size: 0.76rem; padding: 0.25rem 0.55rem;">
                            <?= icon('check', '', 13) ?> Return
                          </button>
                        </form>
                      <?php else: ?>
                        <button type="button" class="btn btn-outline-danger btn-sm" style="font-size: 0.76rem; padding: 0.25rem 0.55rem;" onclick="openRequestSuppliesModal('<?= h(addslashes($eq['name'])) ?>', '<?= h(addslashes($eq['location'])) ?>')">
                          <?= icon('package', '', 13) ?> Restock
                        </button>
                      <?php endif; ?>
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

<!-- Filter Script for Equipment Table -->
<script>
function searchEquipmentTable(query) {
  const q = query.toLowerCase().trim();
  const rows = document.querySelectorAll('#equipmentTable tbody tr');
  rows.forEach(row => {
    const searchData = row.getAttribute('data-search') || '';
    row.style.display = (!q || searchData.includes(q)) ? '' : 'none';
  });
}

function filterEquipmentCategory(cat) {
  const rows = document.querySelectorAll('#equipmentTable tbody tr');
  rows.forEach(row => {
    const rowCat = row.getAttribute('data-category');
    row.style.display = (cat === 'all' || rowCat === cat) ? '' : 'none';
  });
}

function filterEquipmentTableStatus(status) {
  const select = document.getElementById('equipmentStatusFilter');
  if (select) select.value = status;
  const rows = document.querySelectorAll('#equipmentTable tbody tr');
  rows.forEach(row => {
    const rowStatus = row.getAttribute('data-status');
    row.style.display = (status === 'all' || rowStatus === status) ? '' : 'none';
  });
}
</script>
