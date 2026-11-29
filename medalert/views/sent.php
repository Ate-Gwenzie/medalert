<!-- ========================================== -->
<!-- 3. REQUEST SENT VIEW                        -->
<!-- ========================================== -->
<section class="card" style="max-width: 760px; margin: 2rem auto; padding: clamp(1.5rem, 5vw, 3rem); text-align: center;">
      <div style="width: 76px; height: 76px; margin: 0 auto 1.25rem; background: #F0FDF4; color: #16A34A; display: grid; place-items: center; border-radius: 50%; box-shadow: 0 0 0 8px #DCFCE7;">
        <?= icon('check', '', 36) ?>
      </div>

      <div class="eyebrow">Request Dispatched</div>
      <h1>Medical Response Requested!</h1>
      <p class="muted">Your alert has been received by the campus health center triage desk.</p>

      <?php if ($last): ?>
        <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: var(--radius); padding: 1.25rem 1.5rem; text-align: left; margin: 1.75rem 0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <div>
              <span class="small muted">INCIDENT REFERENCE</span>
              <div style="font-size: 1.25rem; font-weight: 800; color: var(--navy);"><?= h($last['id']) ?></div>
            </div>
            <?= urgencyBadge($last['urgency']) ?>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.75rem; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--gray-200);">
            <div>
              <span class="small muted" style="display: block;">Primary Concern</span>
              <strong><?= h($last['issue']) ?></strong>
            </div>
            <div>
              <span class="small muted" style="display: block;">Current Location</span>
              <strong><?= h($last['location']) ?></strong>
            </div>
            <div>
              <span class="small muted" style="display: block;">Requester</span>
              <strong><?= h($last['student_name']) ?></strong>
            </div>
            <div>
              <span class="small muted" style="display: block;">Current Status</span>
              <div><?= badge($last['status']) ?></div>
            </div>
          </div>
        </div>

        <!-- Response Progress Timeline -->
        <div class="timeline" style="text-align: left;">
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
      <?php endif; ?>

      <div style="display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap; margin-top: 2rem;">
        <button class="btn btn-primary" onclick="showRequestModal('<?= h($last['id'] ?? '') ?>')">
          <?= icon('eye', '', 15) ?> Live Tracking Details
        </button>
        <a class="btn btn-outline" href="history.php">View Request History</a>
        <a class="btn btn-dark" href="mainpage.php">← Back to Portal</a>
      </div>
    </section>
