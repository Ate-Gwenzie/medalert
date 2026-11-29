<!-- ========================================== -->
<!-- 1. STUDENT HOME VIEW (Main Page)            -->
<!-- ========================================== -->
<div style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
      <div>
        <div class="eyebrow">Student Health Portal</div>
        <h1>Campus Medical Support</h1>
        <p class="muted" style="margin: 0;">Instant triage, live first-responder dispatch, and direct clinic assistance on campus.</p>
      </div>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <button class="btn btn-outline btn-sm" onclick="openEmergencyModal()"><?= icon('phone', '', 15) ?> Campus Hotlines</button>
        <button class="btn btn-outline-danger btn-sm" onclick="openSosModal()"><?= icon('bolt', '', 15) ?> 1-Tap SOS Beacon</button>
      </div>
    </div>

    <div class="grid cols">
      <!-- Dark Hero Banner Section -->
      <section class="hero">
        <div class="eyebrow">NEED IMMEDIATE ASSISTANCE?</div>
        <h2>Campus medical help. Within reach.</h2>
        <p>Send your exact building, symptoms, and urgency directly to the campus health center for rapid on-scene medical response.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="form.php">Start Medical Request →</a>
          <button class="btn btn-outline btn-sm" style="color: #fff; border-color: rgba(255,255,255,0.3); background: rgba(255,255,255,0.08);" onclick="openSosModal()">
            <?= icon('siren', '', 16) ?> One-Tap Emergency SOS
          </button>
        </div>
      </section>

      <!-- Active / Last Request Status Card -->
      <section class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
          <h2 style="margin: 0;">Current Response Status</h2>
          <?php if ($last): ?>
            <?= badge($last['status']) ?>
          <?php else: ?>
            <span class="badge" style="background: var(--gray-100); color: var(--gray-600); border: 1px solid var(--gray-300);">0</span>
          <?php endif; ?>
        </div>

        <?php if ($last): ?>
          <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 12px; padding: 1rem; margin-bottom: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span class="rid"><?= h($last['id']) ?></span>
              <?= urgencyBadge($last['urgency']) ?>
            </div>
            <h3 style="margin: 0.4rem 0 0.2rem; font-size: 1.1rem; color: var(--navy);"><?= h($last['issue']) ?></h3>
            <p class="small muted" style="margin: 0; display: flex; align-items: center; gap: 0.35rem;"><?= icon('location', '', 14) ?> <?= h($last['location']) ?></p>

            <?php if ($last['assigned_to']): ?>
              <div style="margin-top: 0.6rem; padding-top: 0.6rem; border-top: 1px dashed var(--gray-300); font-size: 0.82rem;">
                <strong>Assigned:</strong> <?= h($last['assigned_to']) ?>
                <?php if ($last['eta']): ?>
                  <span class="badge info" style="margin-left: 0.4rem;">ETA: <?= h($last['eta']) ?></span>
                <?php endif; ?>
              </div>
            <?php endif; ?>
          </div>

          <!-- Timeline Steps -->
          <div class="timeline">
            <?php foreach ($last['timeline'] as $step): ?>
              <div class="step <?= $step['done'] ? 'done' : '' ?>">
                <span class="dot"></span>
                <div>
                  <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem;">
                    <strong style="font-size: 0.88rem; color: var(--navy);"><?= h($step['title']) ?></strong>
                    <span class="step-time"><?= h($step['time']) ?></span>
                  </div>
                  <p><?= h($step['desc']) ?></p>
                </div>
              </div>
            <?php endforeach; ?>
          </div>

          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1.25rem;">
            <button class="btn btn-light btn-sm" onclick="showRequestModal('<?= h($last['id']) ?>')">
              <?= icon('eye', '', 15) ?> View Incident Details
            </button>
            <a class="btn btn-outline btn-sm" href="history.php">All Past Requests</a>
            <?php if ($last['status'] !== 'Completed' && $last['status'] !== 'Cancelled'): ?>
              <button class="btn btn-outline-danger btn-sm" onclick="openCancelModal('<?= h($last['id']) ?>')">
                <?= icon('x', '', 14) ?> Cancel Request
              </button>
            <?php endif; ?>
          </div>
        <?php else: ?>
          <div style="text-align: center; padding: 2.5rem 1rem; color: var(--gray-500);">
            <div style="margin-bottom: 0.75rem; color: var(--gray-400); display: flex; justify-content: center;"><?= icon('clipboard', '', 44) ?></div>
            <p style="font-weight: 700; color: var(--navy); margin-bottom: 0.25rem; font-size: 1.05rem;">No Active Requests (0)</p>
            <p class="small muted" style="margin-bottom: 1.25rem;">There are currently no active emergency or medical incidents logged in the database.</p>
            <a class="btn btn-primary btn-sm" href="form.php"><?= icon('plus', '', 15) ?> Submit a new request</a>
          </div>
        <?php endif; ?>
      </section>
    </div>

    <!-- 3 Key Feature Benefit Cards Below Hero (Matches Figma Screen 1) -->
    <div class="feature-grid">
      <div class="feature-card">
        <div class="feature-icon-wrap" style="background: #FEF2F2; color: #DC2626;"><?= icon('bolt', '', 22) ?></div>
        <h3 style="margin: 0.25rem 0 0; font-size: 1rem; font-weight: 700; color: var(--navy);">Fast Campus Dispatch</h3>
        <p class="small muted" style="margin: 0; line-height: 1.5;">Direct coordination with on-duty nurses and mobile first responders stationed near your campus zone.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon-wrap" style="background: #EFF6FF; color: #2563EB;"><?= icon('location', '', 22) ?></div>
        <h3 style="margin: 0.25rem 0 0; font-size: 1rem; font-weight: 700; color: var(--navy);">Precise On-Scene Triage</h3>
        <p class="small muted" style="margin: 0; line-height: 1.5;">Pinpoint exact buildings, floors, and study rooms so emergency responders find you without delay.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon-wrap" style="background: #F0FDF4; color: #16A34A;"><?= icon('shield', '', 22) ?></div>
        <h3 style="margin: 0.25rem 0 0; font-size: 1rem; font-weight: 700; color: var(--navy);">Confidential & Approved Care</h3>
        <p class="small muted" style="margin: 0; line-height: 1.5;">Incident logs and medical care are managed securely under certified campus healthcare protocols.</p>
      </div>
    </div>

    <!-- Quick Emergency Contact Grid -->
    <div style="margin-top: 2rem;">
      <h2>Immediate Campus Emergency Services</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;">
        <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 1.25rem;">
          <div>
            <strong style="display: block; font-size: 1rem; color: var(--navy);">Campus Police & Security</strong>
            <span class="small muted">24/7 Security Dispatch & Rapid Escort</span>
          </div>
          <a class="btn btn-danger btn-sm" href="tel:5550199"><?= icon('phone', '', 14) ?> (555) 0199</a>
        </div>
        <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 1.25rem;">
          <div>
            <strong style="display: block; font-size: 1rem; color: var(--navy);">Student Health Center</strong>
            <span class="small muted">Clinic Triage & Registered Nurse Desk</span>
          </div>
          <a class="btn btn-primary btn-sm" href="tel:5550144"><?= icon('phone', '', 14) ?> (555) 0144</a>
        </div>
        <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 1.25rem;">
          <div>
            <strong style="display: block; font-size: 1rem; color: var(--navy);">Mental Health Crisis Line</strong>
            <span class="small muted">Confidential 24/7 Counselor On-Call</span>
          </div>
          <a class="btn btn-outline btn-sm" href="tel:5550188"><?= icon('phone', '', 14) ?> (555) 0188</a>
        </div>
      </div>
    </div>

    <!-- Stats overview -->
    <div class="stats">
      <div class="stat" onclick="location.href='history.php'">
        <strong><?= $totalCount > 0 ? $totalCount : 0 ?></strong>
        <span>Total Logged Requests</span>
      </div>
      <div class="stat" onclick="location.href='history.php?filter=ongoing'">
        <strong style="color: <?= $activeCount > 0 ? 'var(--amber)' : 'inherit' ?>;"><?= $activeCount > 0 ? $activeCount : 0 ?></strong>
        <span>Active & En Route</span>
      </div>
      <div class="stat" onclick="location.href='history.php?filter=completed'">
        <strong style="color: var(--green);"><?= $completedCount > 0 ? $completedCount : 0 ?></strong>
        <span>Resolved Incidents</span>
      </div>
      <div class="stat" onclick="openEmergencyModal()">
        <strong style="color: var(--primary);">24/7</strong>
        <span>Clinic Triage Active</span>
      </div>
    </div>
