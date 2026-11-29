<!-- ========================================== -->
<!-- 4. REQUEST HISTORY VIEW                     -->
<!-- ========================================== -->
<div style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
      <div>
        <div class="eyebrow">Student Medical Records</div>
        <h1>Request History & Status</h1>
        <p class="muted" style="margin: 0;">Review active responses, previous campus health visits, and incident summaries.</p>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <a class="btn btn-primary btn-sm" href="form.php"><?= icon('plus', '', 15) ?> New Request</a>
        <button class="btn btn-outline btn-sm" onclick="openEmergencyModal()"><?= icon('siren', '', 15) ?> Hotline</button>
      </div>
    </div>

    <!-- Filter Pills with Active Red state matching Figma -->
    <div class="pills">
      <button class="pill <?= $historyFilter === 'all' ? 'active' : '' ?>" onclick="filterHistory('all')">
        All Requests <span class="pill-count"><?= $totalCount > 0 ? $totalCount : 0 ?></span>
      </button>
      <button class="pill <?= $historyFilter === 'ongoing' ? 'active' : '' ?>" onclick="filterHistory('ongoing')">
        Active / Dispatched <span class="pill-count"><?= $activeCount > 0 ? $activeCount : 0 ?></span>
      </button>
      <button class="pill <?= $historyFilter === 'high' ? 'active' : '' ?>" onclick="filterHistory('high')">
        High Urgency <span class="pill-count"><?= $highUrgencyCount > 0 ? $highUrgencyCount : 0 ?></span>
      </button>
      <button class="pill <?= $historyFilter === 'completed' ? 'active' : '' ?>" onclick="filterHistory('completed')">
        Completed <span class="pill-count"><?= $completedCount > 0 ? $completedCount : 0 ?></span>
      </button>
    </div>

    <!-- Search Input for instant live filtering -->
    <div class="filter-bar">
      <div class="filter-search">
        <span class="search-icon"><?= icon('search', '', 16) ?></span>
        <input type="text" id="historySearchInput" placeholder="Search by ID, concern, building, or name..." oninput="searchHistoryList(this.value)">
      </div>
      <button class="btn btn-outline btn-sm" onclick="document.getElementById('historySearchInput').value=''; searchHistoryList('')">
        Clear Filter
      </button>
    </div>

    <!-- Request List -->
    <div class="request-list" id="historyRequestList">
      <?php if (empty($filteredRequests)): ?>
        <div class="card" style="text-align: center; padding: 3rem 1rem; color: var(--gray-500);">
          <div style="margin-bottom: 0.75rem; color: var(--gray-400); display: flex; justify-content: center;"><?= icon('inbox', '', 44) ?></div>
          <h3 style="margin: 0.25rem 0; color: var(--navy);">No Requests Logged (0)</h3>
          <p class="small muted">There are currently no matching incident records in the database.</p>
          <a class="btn btn-primary btn-sm" href="form.php" style="margin-top: 0.5rem;"><?= icon('plus', '', 15) ?> Create New Request</a>
        </div>
      <?php else: ?>
        <?php foreach ($filteredRequests as $r): ?>
          <article class="request" data-id="<?= h($r['id']) ?>" data-search="<?= strtolower(h($r['id'] . ' ' . $r['issue'] . ' ' . $r['location'] . ' ' . $r['student_name'])) ?>" onclick="showRequestModal('<?= h($r['id']) ?>')">
            <div class="request-main">
              <div style="display: flex; align-items: center; gap: 0.6rem;">
                <span class="rid"><?= h($r['id']) ?></span>
                <?= urgencyBadge($r['urgency']) ?>
              </div>
              <h3><?= h($r['issue']) ?></h3>
              <div class="small muted" style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                <span style="display: inline-flex; align-items: center; gap: 0.25rem;"><?= icon('clock', '', 13) ?> <?= h($r['created']) ?></span>
                <span>·</span>
                <span style="display: inline-flex; align-items: center; gap: 0.25rem;"><?= icon('location', '', 13) ?> <?= h($r['location']) ?></span>
              </div>
              <div class="small" style="color: var(--gray-700); margin-top: 0.2rem;">
                <strong>Requester:</strong> <?= h($r['student_name']) ?>
                <?php if ($r['assigned_to']): ?>
                  · <strong>Responder:</strong> <?= h($r['assigned_to']) ?>
                <?php endif; ?>
              </div>
            </div>

            <div class="request-right">
              <?= badge($r['status']) ?>
              <button class="btn btn-light btn-sm" style="margin-top: 0.5rem;" onclick="event.stopPropagation(); showRequestModal('<?= h($r['id']) ?>')">
                View Details ›
              </button>
            </div>
          </article>
        <?php endforeach; ?>
      <?php endif; ?>
    </div>
