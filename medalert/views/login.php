<!-- ========================================== -->
<!-- 6. LOGIN VIEW (STUDENT & STAFF LOGIN)      -->
<!-- ========================================== -->
<?php
$isStaffLogin = ($_GET['role'] ?? '') === 'staff';
?>
<div class="login-container">
      <!-- Left Branding Pane -->
      <div class="login-left">
        <div>
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem;">
            <div class="brand-icon"><?= icon('cross', '', 20) ?></div>
            <span class="brand" style="color: white;">Med<span style="color: #DC2626;">Alert</span></span>
          </div>
          <div class="eyebrow" style="color: #F87171;">
            <?= $isStaffLogin ? 'Clinic Dispatch & Provider Portal' : 'Campus Emergency & Health Response' ?>
          </div>
          <h2 style="font-size: 2.2rem; font-weight: 800; color: white; line-height: 1.2; margin: 0.5rem 0 1rem;">
            <?= $isStaffLogin ? 'Fast, coordinated emergency response console.' : 'Fast, confidential campus medical support.' ?>
          </h2>
          <p style="color: #CBD5E1; font-size: 0.95rem; line-height: 1.6; max-width: 440px;">
            <?= $isStaffLogin 
              ? 'Authorized healthcare staff, paramedics, and triage desk personnel can monitor incoming requests, dispatch responders, and manage supplies.' 
              : 'Log in with your university credentials to manage active medical assistance requests, access incident timelines, and check in with clinic responders.' ?>
          </p>

          <div style="margin-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.88rem; color: #E2E8F0;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="color: #34D399; display: inline-flex; align-items: center;"><?= icon('check', '', 16) ?></span> Instant geolocation pinpointing for quick dispatch
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="color: #34D399; display: inline-flex; align-items: center;"><?= icon('check', '', 16) ?></span> Direct connection to Registered Nurse triage
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="color: #34D399; display: inline-flex; align-items: center;"><?= icon('check', '', 16) ?></span> Real-time responder ETA and tracking updates
            </div>
          </div>
        </div>

        <div style="padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.15); font-size: 0.8rem; color: #94A3B8;">
          Life-threatening emergency? Call <strong>911</strong> or campus dispatch at <strong>(555) 0199</strong>.
        </div>
      </div>

      <!-- Right Login Form Pane -->
      <div class="login-right">
        <div style="max-width: 420px; width: 100%; margin: 0 auto;">
          <?php if ($isStaffLogin): ?>
            <!-- Staff Login Header -->
            <div class="eyebrow" style="color: var(--primary);">CLINIC DISPATCH AUTHENTICATION</div>
            <h2 style="font-size: 1.75rem; font-weight: 800; color: var(--navy); margin: 0.25rem 0 0.5rem;">
              Staff & Responder Sign In
            </h2>
            <p class="muted small" style="margin-bottom: 1.5rem;">
              Sign in with your campus healthcare provider ID to open the Clinic Console.
            </p>

            <!-- Quick Staff Presets -->
            <div style="margin-bottom: 1.5rem; background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 10px; padding: 0.85rem;">
              <span class="small muted" style="display: block; font-weight: 700; margin-bottom: 0.5rem;">
                <?= icon('doctor', '', 14) ?> Select Active Staff Profile (Demo):
              </span>
              <div style="display: flex; flex-direction: column; gap: 0.4rem;">
                <button type="button" class="btn btn-outline btn-sm" style="justify-content: flex-start; text-align: left; padding: 0.45rem 0.75rem; font-size: 0.82rem;" onclick="fillStaff('Nurse Elena Vance', 'elena.vance@example.invalid', 'nurse')">
                  <strong>Nurse Elena Vance</strong> <span class="small muted">(RN • Badge #402)</span>
                </button>
                <button type="button" class="btn btn-outline btn-sm" style="justify-content: flex-start; text-align: left; padding: 0.45rem 0.75rem; font-size: 0.82rem;" onclick="fillStaff('Paramedic Jason Lee', 'jason.lee@example.invalid', 'nurse')">
                  <strong>Paramedic Jason Lee</strong> <span class="small muted">(EMT • Badge #118)</span>
                </button>
                <button type="button" class="btn btn-outline btn-sm" style="justify-content: flex-start; text-align: left; padding: 0.45rem 0.75rem; font-size: 0.82rem;" onclick="fillStaff('Dr. Aris Thorne', 'aris.thorne@example.invalid', 'nurse')">
                  <strong>Dr. Aris Thorne</strong> <span class="small muted">(Attending Physician)</span>
                </button>
              </div>
            </div>

            <form method="post" action="login.php">
              <input type="hidden" name="action" value="login">
              <input type="hidden" name="role" id="login_role" value="nurse">

              <div class="field" style="margin-bottom: 1.2rem;">
                <label for="login_user">Staff Name or Medical ID</label>
                <input id="login_user" name="username" value="Nurse Elena Vance" placeholder="e.g. Nurse Elena Vance" required>
              </div>

              <div class="field" style="margin-bottom: 1.2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <label for="login_pass">Clinic Access Password</label>
                  <span class="small muted">Demo: any key</span>
                </div>
                <input type="password" id="login_pass" name="password" value="demo123" placeholder="Enter password" required>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 1rem; padding: 0.85rem;">
                Sign In to Clinic Dashboard →
              </button>

              <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--gray-200); text-align: center;">
                <a href="login.php" class="staff-link" style="font-size: 0.84rem;">
                  ← Student or campus guest? Go to Student Sign In
                </a>
              </div>
            </form>

          <?php else: ?>
            <!-- Student Login Header -->
            <div class="eyebrow">CAMPUS SSO LOGIN</div>
            <h2 style="font-size: 1.75rem; font-weight: 800; color: var(--navy); margin: 0.25rem 0 0.5rem;">
              Sign in to MedAlert
            </h2>
            <p class="muted small" style="margin-bottom: 1.75rem;">
              Enter your university single sign-on credentials or continue to emergency intake.
            </p>

            <form method="post" action="login.php">
              <input type="hidden" name="action" value="login">
              <input type="hidden" name="role" value="student">

              <div class="field" style="margin-bottom: 1.2rem;">
                <label for="login_user">Student Name or Campus ID</label>
                <input id="login_user" name="username" value="Alex Morgan" placeholder="Enter your full name or student ID" required>
              </div>

              <div class="field" style="margin-bottom: 1.2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <label for="login_pass">Password</label>
                  <a href="#" style="font-size: 0.75rem; color: var(--primary);" onclick="alert('Password reset instructions sent to student email demo.')">Forgot password?</a>
                </div>
                <input type="password" id="login_pass" name="password" value="demo123" placeholder="Enter password" required>
              </div>

              <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; font-size: 0.84rem; color: var(--gray-600);">
                <input type="checkbox" id="remember" checked style="width: auto;">
                <label for="remember" style="font-weight: 500; margin: 0; cursor: pointer;">Remember this device for 30 days</label>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 1rem; padding: 0.85rem;">
                Sign In to Portal →
              </button>

              <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--gray-200); text-align: center;">
                <span class="small muted" style="display: block; margin-bottom: 0.5rem;">Clinic healthcare staff or responder?</span>
                <a href="login.php?role=staff" class="staff-link" style="color: var(--primary); font-weight: 700;">
                  <?= icon('doctor', '', 14) ?> Sign in with Staff Credentials →
                </a>
              </div>

              <div style="margin-top: 1rem; text-align: center;">
                <span class="small muted" style="display: block; margin-bottom: 0.5rem;">Need to report an urgent incident without logging in?</span>
                <a href="form.php" class="btn btn-outline btn-sm" style="width: 100%;">
                  <?= icon('bolt', '', 15) ?> Submit Anonymous / Guest Emergency Request
                </a>
              </div>
            </form>
          <?php endif; ?>
        </div>
      </div>
    </div>

<script>
function fillStaff(name, email, role) {
  const userIn = document.getElementById('login_user');
  const roleIn = document.getElementById('login_role');
  if (userIn) userIn.value = name;
  if (roleIn) roleIn.value = role;
}
</script>
