<!-- ========================================== -->
<!-- 2. NEW REQUEST FORM VIEW                    -->
<!-- ========================================== -->
<div style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
      <div>
        <div class="eyebrow">Assistance Intake</div>
        <h1>Request Medical Assistance</h1>
        <p class="muted" style="margin: 0;">Provide your location and symptoms so the on-duty medical response team can triage effectively.</p>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button type="button" class="btn btn-outline btn-sm" onclick="fillSampleForm('asthma')"><?= icon('bolt', '', 14) ?> Fill Sample (Asthma)</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="fillSampleForm('injury')"><?= icon('bolt', '', 14) ?> Fill Sample (Sprain)</button>
      </div>
    </div>

    <?php if ($errors): ?>
      <div class="alert-banner" style="background: #FEF2F2; border-color: #FECACA;">
        <div class="alert-banner-text">
          <span class="alert-icon"><?= icon('warning', '', 20) ?></span>
          <div>
            <strong style="color: var(--primary);">Please correct the following:</strong>
            <ul style="margin: 0.25rem 0 0; padding-left: 1.25rem; font-size: 0.85rem; color: #991B1B;">
              <?php foreach ($errors as $err): ?>
                <li><?= h($err) ?></li>
              <?php endforeach; ?>
            </ul>
          </div>
        </div>
      </div>
    <?php endif; ?>

    <!-- 2-Column Responsive Layout matching Figma Screen 2 -->
    <div class="grid cols">
      <!-- Left Column: Form -->
      <form class="card" method="post" action="form.php" id="medicalRequestForm">
        <input type="hidden" name="action" value="create">

        <div class="formgrid">
          <!-- Requester Info -->
          <div class="field">
            <label for="student_name">Your Name</label>
            <input id="student_name" name="student_name" value="<?= h($_SESSION['user']['name'] ?? '') ?>" placeholder="Enter your full name" required>
          </div>

          <div class="field">
            <label for="student_phone">Contact Phone Number</label>
            <input id="student_phone" name="student_phone" value="<?= h($_SESSION['user']['phone'] ?? '') ?>" placeholder="e.g. (555) 000-0000" required>
          </div>

          <!-- Issue type -->
          <div class="field full">
            <label for="issue">Primary Concern / Issue Type</label>
            <select id="issue" name="issue" required onchange="updateUrgencyRecommendation(this.value)">
              <option value="">-- Select an issue type --</option>
              <option value="Feeling unwell">Feeling unwell / Dizziness / Nausea</option>
              <option value="Injury">Physical Injury / Fall / Fracture</option>
              <option value="Pain">Severe Pain / Acute Discomfort</option>
              <option value="Breathing concern">Breathing concern / Asthma attack</option>
              <option value="Allergic reaction">Allergic reaction / Swelling</option>
              <option value="Other">Other Medical Issue</option>
            </select>
            <div class="chips">
              <span class="chip" onclick="quickSelectConcern('Breathing concern', 'High', 'Shortness of breath and wheezing.')"><?= icon('lungs', '', 14) ?> Asthma Flare</span>
              <span class="chip" onclick="quickSelectConcern('Injury', 'Medium', 'Sprained ankle with severe swelling.')"><?= icon('bandage', '', 14) ?> Sprained Ankle</span>
              <span class="chip" onclick="quickSelectConcern('Feeling unwell', 'High', 'Lightheadedness, dizziness, and cold sweats.')"><?= icon('pulse', '', 14) ?> Dizziness / Faint</span>
              <span class="chip" onclick="quickSelectConcern('Allergic reaction', 'High', 'Hives, facial itching, and lip swelling.')"><?= icon('warning', '', 14) ?> Allergic Reaction</span>
            </div>
          </div>

          <!-- Location -->
          <div class="field full">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <label for="location">Exact Campus Location</label>
              <button type="button" class="btn btn-outline btn-sm" style="padding: 0.2rem 0.5rem; font-size: 0.75rem;" onclick="detectLocation()">
                <?= icon('location', '', 13) ?> Use My Location
              </button>
            </div>
            <input id="location" name="location" placeholder="e.g. Science Complex • 3rd Floor Lab 302" required>
            <div class="chips">
              <span class="chip" onclick="setLocation('Main Campus • Library 2nd Floor Quiet Study')"><?= icon('book', '', 14) ?> Library 2nd Fl</span>
              <span class="chip" onclick="setLocation('Science Complex • Lab 302')"><?= icon('microscope', '', 14) ?> Science Lab 302</span>
              <span class="chip" onclick="setLocation('Campus Recreation • Gymnasium Court B')"><?= icon('basketball', '', 14) ?> Gym Court B</span>
              <span class="chip" onclick="setLocation('Student Union • Main Dining Area')"><?= icon('burger', '', 14) ?> Student Union</span>
              <span class="chip" onclick="setLocation('North Dormitories • Quad Lawn')"><?= icon('building', '', 14) ?> North Quad</span>
            </div>
          </div>

          <!-- Symptoms -->
          <div class="field full">
            <label for="symptoms">Symptoms or What is Happening</label>
            <textarea id="symptoms" name="symptoms" placeholder="Describe symptoms: e.g. when it started, severity, whether you can walk or sit comfortably..."></textarea>
          </div>

          <!-- Urgency Selection with 3 Cards matching Figma -->
          <div class="field full">
            <label>Urgency Level</label>
            <div class="urgency-selector" id="urgencySelector">
              <label class="urg-option" id="opt-low" onclick="selectUrgency('Low')">
                <input type="radio" name="urgency" value="Low">
                <div class="urg-title">
                  <span style="display: inline-flex; align-items: center; gap: 0.35rem;"><?= icon('dot-green', '', 12) ?> Low Urgency</span>
                  <span class="badge urg-low">Routine</span>
                </div>
                <div class="urg-desc">Minor cuts, mild headache, advice, non-urgent assistance.</div>
              </label>

              <label class="urg-option selected-med" id="opt-med" onclick="selectUrgency('Medium')">
                <input type="radio" name="urgency" value="Medium" checked>
                <div class="urg-title">
                  <span style="display: inline-flex; align-items: center; gap: 0.35rem;"><?= icon('dot-yellow', '', 12) ?> Medium Urgency</span>
                  <span class="badge urg-med">Standard</span>
                </div>
                <div class="urg-desc">Sprains, persistent dizziness, moderate bleeding, severe nausea.</div>
              </label>

              <label class="urg-option" id="opt-high" onclick="selectUrgency('High')">
                <input type="radio" name="urgency" value="High">
                <div class="urg-title">
                  <span style="display: inline-flex; align-items: center; gap: 0.35rem;"><?= icon('dot-red', '', 12) ?> High Urgency</span>
                  <span class="badge urg-high">Critical</span>
                </div>
                <div class="urg-desc">Chest pain, breathing distress, unconsciousness, severe trauma.</div>
              </label>
            </div>
          </div>

          <!-- Additional details -->
          <div class="field full">
            <label for="details">Additional Notes for Responders (Optional)</label>
            <textarea id="details" name="details" placeholder="Any access codes, allergies, emergency contacts, or landmarks to help responders find you quickly..."></textarea>
          </div>
        </div>

        <div style="display: flex; gap: 0.85rem; flex-wrap: wrap; margin-top: 1.5rem; align-items: center;">
          <button class="btn btn-primary" type="submit" id="submitRequestBtn">
            Send Medical Request →
          </button>
          <a class="btn btn-outline" href="mainpage.php">Cancel</a>
          <span class="small muted" style="margin-left: auto; display: inline-flex; align-items: center; gap: 0.3rem;">
            <?= icon('lock', '', 13) ?> Confidential campus health triage.
          </span>
        </div>
      </form>

      <!-- Right Column: Sidebar Guidance Cards matching Figma Screen 2 -->
      <div style="display: flex; flex-direction: column; gap: 1.25rem;">
        <!-- Emergency Callout Card -->
        <div class="card" style="background: #FEF2F2; border-color: #FECACA; padding: 1.4rem;">
          <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
            <span style="color: var(--primary); display: flex; margin-top: 2px;"><?= icon('siren', '', 26) ?></span>
            <div>
              <strong style="color: var(--primary); font-size: 1.05rem; display: block;">Life-Threatening Emergency?</strong>
              <p class="small" style="color: #7F1D1D; margin: 0.35rem 0 0.85rem; line-height: 1.5;">
                If a person is unconscious, unresponsive, choking, or in cardiac arrest, dial 911 immediately or contact Campus Police dispatch directly.
              </p>
              <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <a class="btn btn-danger btn-sm" href="tel:911"><?= icon('phone', '', 14) ?> Dial 911</a>
                <a class="btn btn-outline btn-sm" style="background: white;" href="tel:5550199">Campus Police: (555) 0199</a>
              </div>
            </div>
          </div>
        </div>

        <!-- What Happens Next Guide -->
        <div class="card" style="padding: 1.4rem;">
          <h3 style="margin: 0 0 0.85rem; font-size: 1.05rem; color: var(--navy); display: flex; align-items: center; gap: 0.4rem;">
            What Happens Next?
          </h3>
          <div style="display: flex; flex-direction: column; gap: 0.85rem; font-size: 0.86rem;">
            <div style="display: flex; gap: 0.75rem;">
              <span style="width: 24px; height: 24px; border-radius: 50%; background: #FEF2F2; color: #DC2626; font-weight: 800; display: grid; place-items: center; flex-shrink: 0; font-size: 0.75rem;">1</span>
              <div>
                <strong style="color: var(--navy);">RN Triage Desk Review</strong>
                <p class="small muted" style="margin: 0.15rem 0 0;">An on-duty registered nurse reviews your symptoms and urgency level immediately.</p>
              </div>
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <span style="width: 24px; height: 24px; border-radius: 50%; background: #EFF6FF; color: #2563EB; font-weight: 800; display: grid; place-items: center; flex-shrink: 0; font-size: 0.75rem;">2</span>
              <div>
                <strong style="color: var(--navy);">Nearest Responder Dispatched</strong>
                <p class="small muted" style="margin: 0.15rem 0 0;">A mobile responder or clinic paramedic is dispatched with appropriate medical equipment.</p>
              </div>
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <span style="width: 24px; height: 24px; border-radius: 50%; background: #F0FDF4; color: #16A34A; font-weight: 800; display: grid; place-items: center; flex-shrink: 0; font-size: 0.75rem;">3</span>
              <div>
                <strong style="color: var(--navy);">On-Scene Medical Care</strong>
                <p class="small muted" style="margin: 0.15rem 0 0;">Evaluation, first-aid, vital check, or safe escort to the health center is provided.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Clinic Hours & Info Card -->
        <div class="card" style="padding: 1.4rem;">
          <h3 style="margin: 0 0 0.5rem; font-size: 1.05rem; color: var(--navy);">Campus Health Pavilion</h3>
          <div class="small muted" style="margin-bottom: 0.65rem;">Building 4 • Central Quad Commons</div>
          <div style="font-size: 0.84rem; display: flex; flex-direction: column; gap: 0.35rem; color: var(--gray-700);">
            <div style="display: flex; justify-content: space-between;">
              <span>Monday – Friday:</span>
              <strong>8:00 AM – 8:00 PM</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Saturday – Sunday:</span>
              <strong>9:00 AM – 5:00 PM</strong>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px dashed var(--gray-200); padding-top: 0.4rem; margin-top: 0.2rem;">
              <span>Direct Clinic Line:</span>
              <strong style="color: var(--primary);">(555) 0144</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
