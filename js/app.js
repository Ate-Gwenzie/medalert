/**
 * MedAlert - Static Page Controllers & Reactive View Renderer
 * Works completely client-side with localStorage (no database, Vercel-ready).
 */
(function (global) {
  'use strict';

  const Store = global.MedAlertStore;
  const UI = global.MedAlertUI;
  const h = UI.escapeHtml;
  const icon = UI.icon;

  // Local filter states per page
  const queryParams = new URLSearchParams(global.location.search);
  let historyFilter = queryParams.get('filter') || 'all';
  let historySearch = '';

  let adminTab = queryParams.get('tab') || 'queue';
  let adminSearch = '';
  let adminStatusFilter = 'all';
  let adminUrgencyFilter = 'all';

  let staffSearch = '';
  let staffRoleFilter = 'all';
  let staffStatusFilter = 'all';

  let eqSearch = '';
  let eqCategoryFilter = 'all';
  let eqStatusFilter = 'all';

  let trackCode = queryParams.get('code') || '';
  let qrScannerOpen = false;
  let qrMediaStream = null;
  let qrScanRaf = null;
  let adminConsoleTab = queryParams.get('tab') || 'progress';
  let consoleHistoryFilter = 'all';
  let consoleHistorySearch = '';
  let consoleUrgencyFilter = 'all';
  let consoleAccountSearch = '';

  // =========================================================================
  // 1. MAINPAGE (Student Health Portal)
  // =========================================================================
  function renderMainpage() {
    const main = document.getElementById('app-main');
    if (!main) return;

    main.innerHTML = `
      <div class="page-head">
        <div>
          <div class="eyebrow">Student Health Portal</div>
          <h1>Campus Medical Support</h1>
          <p class="muted" style="margin:0;">Instant triage, live first-responder dispatch, and direct clinic assistance on campus.</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a class="btn btn-outline btn-sm" href="track.html">${icon('search', '', 15)} Track Request</a>
          <button type="button" class="btn btn-outline btn-sm" onclick="openEmergencyModal()">${icon('phone', '', 15)} Campus Hotlines</button>
          <button type="button" class="btn btn-outline-danger btn-sm" onclick="openSosModal()">${icon('bolt', '', 15)} 1-Tap SOS Beacon</button>
        </div>
      </div>

      <div class="grid cols">
        <!-- Dark Hero Banner -->
        <section class="hero">
          <div class="eyebrow">NEED IMMEDIATE ASSISTANCE?</div>
          <h2>Campus medical help. Within reach.</h2>
          <p>Send your exact building, symptoms, and urgency directly to the campus health center for rapid on-scene medical response.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="form.html">Start Medical Request &rarr;</a>
            <a class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.08);" href="track.html">
              ${icon('search', '', 16)} Track Request Code
            </a>
            <button type="button" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.3);background:rgba(255,255,255,0.08);" onclick="openSosModal()">
              ${icon('siren', '', 16)} One-Tap Emergency SOS
            </button>
          </div>
        </section>

        <!-- Track Request Lookup Card (Details only shown on Track Request page) -->
        <section class="card" style="display:flex;flex-direction:column;gap:1.15rem;">
          <div>
            <div class="eyebrow">Request Progress Lookup</div>
            <h2 style="margin:0.25rem 0 0.4rem;">Track Your Medical Request</h2>
            <p class="small muted" style="margin:0 0 1rem;line-height:1.5;">
              Submitted a request? Enter your assigned tracking code to view live nurse triage, responder ETA, and step-by-step progress.
            </p>

            <form id="homeTrackForm" style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.15rem;">
              <input id="homeTrackCode" placeholder="Enter assigned code (e.g. MA-2026-1051)" style="flex:1;min-width:190px;font-family:monospace;font-weight:600;" required>
              <button type="submit" class="btn btn-primary btn-sm">${icon('search', '', 14)} Track Progress</button>
            </form>

            <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:12px;padding:1rem;display:flex;flex-direction:column;gap:0.65rem;font-size:0.84rem;">
              <div style="display:flex;align-items:center;gap:0.6rem;">
                <span style="width:22px;height:22px;border-radius:50%;background:var(--primary-soft);color:var(--primary);font-weight:800;font-size:0.74rem;display:grid;place-items:center;flex-shrink:0;">1</span>
                <span><strong>Submit Request:</strong> Receive an assigned code immediately after intake.</span>
              </div>
              <div style="display:flex;align-items:center;gap:0.6rem;">
                <span style="width:22px;height:22px;border-radius:50%;background:var(--blue-bg);color:var(--blue);font-weight:800;font-size:0.74rem;display:grid;place-items:center;flex-shrink:0;">2</span>
                <span><strong>Nurse Triage:</strong> On-duty clinic staff reviews symptoms and assigns a responder.</span>
              </div>
              <div style="display:flex;align-items:center;gap:0.6rem;">
                <span style="width:22px;height:22px;border-radius:50%;background:var(--green-bg);color:var(--green);font-weight:800;font-size:0.74rem;display:grid;place-items:center;flex-shrink:0;">3</span>
                <span><strong>Live Tracking:</strong> View full timeline &amp; ETA anytime on the Track Request page.</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- 3 Key Feature Benefit Cards -->
      <div class="feature-grid">
        <div class="feature-card">
          <div class="feature-icon-wrap" style="background:#FEF2F2;color:#DC2626;">${icon('bolt', '', 22)}</div>
          <h3 style="margin:0.25rem 0 0;font-size:1rem;font-weight:700;color:var(--navy);">Fast Campus Dispatch</h3>
          <p class="small muted" style="margin:0;line-height:1.5;">Direct coordination with on-duty nurses and mobile first responders stationed near your campus zone.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon-wrap" style="background:#EFF6FF;color:#2563EB;">${icon('location', '', 22)}</div>
          <h3 style="margin:0.25rem 0 0;font-size:1rem;font-weight:700;color:var(--navy);">Precise On-Scene Triage</h3>
          <p class="small muted" style="margin:0;line-height:1.5;">Pinpoint exact buildings, floors, and study rooms so emergency responders find you without delay.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon-wrap" style="background:#F0FDF4;color:#16A34A;">${icon('shield', '', 22)}</div>
          <h3 style="margin:0.25rem 0 0;font-size:1rem;font-weight:700;color:var(--navy);">Confidential &amp; Approved Care</h3>
          <p class="small muted" style="margin:0;line-height:1.5;">Incident logs and medical care are managed securely under certified campus healthcare protocols.</p>
        </div>
      </div>

      <!-- Quick Emergency Contact Grid -->
      <div style="margin-top:2rem;">
        <h2>Immediate Campus Emergency Services</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;">
          <div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:1.25rem;">
            <div>
              <strong style="display:block;font-size:1rem;color:var(--navy);">Student Health Center</strong>
              <span class="small muted">Clinic Triage &amp; Registered Nurse Desk</span>
            </div>
            <a class="btn btn-primary btn-sm" href="tel:5550144">${icon('phone', '', 14)} (555) 0144</a>
          </div>
          <div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:1.25rem;">
            <div>
              <strong style="display:block;font-size:1rem;color:var(--navy);">Mental Health Crisis Line</strong>
              <span class="small muted">Confidential 24/7 Counselor On-Call</span>
            </div>
            <a class="btn btn-outline btn-sm" href="tel:5550188">${icon('phone', '', 14)} (555) 0188</a>
          </div>
        </div>
      </div>
    `;

    const homeTrackForm = document.getElementById('homeTrackForm');
    if (homeTrackForm) {
      homeTrackForm.addEventListener('submit', e => {
        e.preventDefault();
        const code = (document.getElementById('homeTrackCode').value || '').trim();
        if (code) {
          global.location.href = `track.html?code=${encodeURIComponent(code)}`;
        }
      });
    }
  }

  // =========================================================================
  // 2. FORM VIEW (New Medical Request Intake)
  // =========================================================================
  function parseFullName(fullName) {
    const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { first: '', middle: '', last: '' };
    if (parts.length === 1) return { first: parts[0], middle: '', last: '' };
    if (parts.length === 2) return { first: parts[0], middle: '', last: parts[1] };
    return { first: parts[0], middle: parts[1], last: parts.slice(2).join(' ') };
  }

  function formatFullName(first, middle, last) {
    const f = (first || '').trim();
    const l = (last || '').trim();
    let m = (middle || '').trim();
    if (m && m.length === 1) m = `${m.toUpperCase()}.`;
    return [f, m, l].filter(Boolean).join(' ');
  }

  function renderForm() {
    const main = document.getElementById('app-main');
    if (!main) return;
    const user = Store.getUser();
    const parsedName = parseFullName(user ? user.name : '');
    let currentFormStep = 1;

    main.innerHTML = `
      <div class="page-head">
        <div>
          <div class="eyebrow">Assistance Intake</div>
          <h1>Request Medical Assistance</h1>
          <p class="muted" style="margin:0;">Complete the 3 steps below so the on-duty medical response team can triage effectively.</p>
        </div>
        <div style="display:flex;gap:0.5rem;">
          <button type="button" class="btn btn-outline btn-sm" onclick="fillSampleForm('asthma')">${icon('bolt', '', 14)} Fill Sample (Asthma)</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="fillSampleForm('injury')">${icon('bolt', '', 14)} Fill Sample (Sprain)</button>
        </div>
      </div>

      <div id="formErrorBanner" class="alert-banner" style="background:#FEF2F2;border-color:#FECACA;display:none;"></div>

      <div class="grid cols">
        <form class="card" id="medicalRequestForm" novalidate>
          <!-- 3-Step Wizard Stepper -->
          <div class="wizard-stepper" role="tablist" aria-label="Medical Request Steps">
            <button type="button" class="wizard-step active" id="wstep-btn-1" onclick="goFormStep(1)">
              <span class="wizard-num">1</span>
              <span>
                <span style="display:block;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;opacity:0.75;">Step 1</span>
                Patient Details
              </span>
            </button>
            <button type="button" class="wizard-step" id="wstep-btn-2" onclick="goFormStep(2)">
              <span class="wizard-num">2</span>
              <span>
                <span style="display:block;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;opacity:0.75;">Step 2</span>
                Concern &amp; Location
              </span>
            </button>
            <button type="button" class="wizard-step" id="wstep-btn-3" onclick="goFormStep(3)">
              <span class="wizard-num">3</span>
              <span>
                <span style="display:block;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.06em;opacity:0.75;">Step 3</span>
                Urgency &amp; Supplies
              </span>
            </button>
          </div>

          <!-- STEP 1: PATIENT DETAILS -->
          <div id="form-step-1" class="form-step-panel">
            <div style="margin-bottom:1.1rem;">
              <h2 style="margin:0 0 0.2rem;font-size:1.15rem;">Step 1: Enter Patient Details</h2>
              <p class="small muted" style="margin:0;">Provide the patient's name and contact phone number for responder coordination.</p>
            </div>

            <div class="formgrid">
              <div class="name-row-3">
                <div class="field">
                  <label for="first_name">First Name *</label>
                  <input id="first_name" name="first_name" value="${h(parsedName.first)}" placeholder="e.g. Jordan" required>
                </div>
                <div class="field">
                  <label for="middle_initial">M.I. <span class="small muted" style="font-weight:500;">(Optional)</span></label>
                  <input id="middle_initial" name="middle_initial" value="${h(parsedName.middle)}" placeholder="e.g. A." maxlength="4">
                </div>
                <div class="field">
                  <label for="last_name">Last Name *</label>
                  <input id="last_name" name="last_name" value="${h(parsedName.last)}" placeholder="e.g. Miller" required>
                </div>
              </div>

              <div class="field">
                <label for="student_phone">Contact Phone Number *</label>
                <input id="student_phone" name="student_phone" value="${h(user && user.phone ? user.phone : '')}" placeholder="e.g. (555) 000-0000" required>
              </div>
              <div class="field">
                <label for="student_email">Gmail Address * <span class="small muted" style="font-weight:500;">(For request receipt)</span></label>
                <input id="student_email" name="student_email" type="email" value="${h(user && user.email && !user.email.endsWith('@campus.edu') ? user.email : '')}" placeholder="e.g. yourname@gmail.com" required>
              </div>
            </div>

            <div class="wizard-footer">
              <a class="btn btn-outline" href="mainpage.html">Cancel</a>
              <button type="button" class="btn btn-primary" onclick="goFormStep(2)">Next: Concern &amp; Location &rarr;</button>
            </div>
          </div>

          <!-- STEP 2: MEDICAL CONCERN & LOCATION -->
          <div id="form-step-2" class="form-step-panel" style="display:none;">
            <div style="margin-bottom:1.1rem;">
              <h2 style="margin:0 0 0.2rem;font-size:1.15rem;">Step 2: Medical Concern &amp; Campus Location</h2>
              <p class="small muted" style="margin:0;">Tell the clinic what is happening and where responders should meet you.</p>
            </div>

            <div class="formgrid">
              <div class="field full">
                <label for="issue">Primary Concern / Issue Type *</label>
                <select id="issue" name="issue" required onchange="updateUrgencyRecommendation(this.value)">
                  <option value="">-- Select an issue type --</option>
                  <option value="Feeling unwell">Feeling unwell / Dizziness / Nausea</option>
                  <option value="Injury">Physical Injury / Fall / Fracture</option>
                  <option value="Pain">Severe Pain / Acute Discomfort</option>
                  <option value="Breathing concern">Breathing concern / Asthma attack</option>
                  <option value="Allergic reaction">Allergic reaction / Swelling</option>
                  <option value="Other">Other Medical Issue (Specify)...</option>
                </select>
                <div id="issueOtherWrap" style="display:none;gap:0.45rem;align-items:center;">
                  <input id="issue_other" name="issue_other" placeholder="Specify exact medical concern (e.g. Nosebleed, Migraine, Fever)..." style="flex:1;">
                  <button type="button" id="issueResetBtn" class="btn btn-outline btn-sm" title="Back to concern dropdown">&larr; List</button>
                </div>
                <div class="chips">
                  <span class="chip" onclick="quickSelectConcern('Breathing concern', 'High', 'Shortness of breath and wheezing.')">${icon('lungs', '', 14)} Asthma Flare</span>
                  <span class="chip" onclick="quickSelectConcern('Injury', 'Medium', 'Sprained ankle with severe swelling.')">${icon('bandage', '', 14)} Sprained Ankle</span>
                  <span class="chip" onclick="quickSelectConcern('Feeling unwell', 'High', 'Lightheadedness, dizziness, and cold sweats.')">${icon('pulse', '', 14)} Dizziness / Faint</span>
                  <span class="chip" onclick="quickSelectConcern('Allergic reaction', 'High', 'Hives, facial itching, and lip swelling.')">${icon('warning', '', 14)} Allergic Reaction</span>
                </div>
              </div>

              <div class="field full">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <label for="location">Exact Campus Location *</label>
                  <button type="button" class="btn btn-outline btn-sm" style="padding:0.2rem 0.5rem;font-size:0.75rem;" onclick="detectLocation()">
                    ${icon('location', '', 13)} Use My Location
                  </button>
                </div>
                <input id="location" name="location" placeholder="e.g. Science Complex • 3rd Floor Lab 302" required>
                <div class="chips">
                  <span class="chip" onclick="setLocation('Main Campus • Library 2nd Floor Quiet Study')">${icon('book', '', 14)} Library 2nd Fl</span>
                  <span class="chip" onclick="setLocation('Science Complex • Lab 302')">${icon('microscope', '', 14)} Science Lab 302</span>
                  <span class="chip" onclick="setLocation('Campus Recreation • Gymnasium Court B')">${icon('basketball', '', 14)} Gym Court B</span>
                  <span class="chip" onclick="setLocation('Student Union • Main Dining Area')">${icon('burger', '', 14)} Student Union</span>
                  <span class="chip" onclick="setLocation('North Dormitories • Quad Lawn')">${icon('building', '', 14)} North Quad</span>
                </div>
              </div>

              <div class="field full">
                <label for="symptoms">Symptoms or What is Happening <span class="small muted" style="font-weight:500;">(Optional)</span></label>
                <textarea id="symptoms" name="symptoms" placeholder="Describe symptoms: e.g. when it started, severity, whether you can walk or sit comfortably..."></textarea>
              </div>
            </div>

            <div class="wizard-footer">
              <button type="button" class="btn btn-outline" onclick="goFormStep(1)">&larr; Back</button>
              <button type="button" class="btn btn-primary" onclick="goFormStep(3)">Next: Urgency &amp; Supplies &rarr;</button>
            </div>
          </div>

          <!-- STEP 3: URGENCY, MEDICINE/EQUIPMENT & SUBMIT -->
          <div id="form-step-3" class="form-step-panel" style="display:none;">
            <div style="margin-bottom:1.1rem;">
              <h2 style="margin:0 0 0.2rem;font-size:1.15rem;">Step 3: Urgency Level, Supplies &amp; Review</h2>
              <p class="small muted" style="margin:0;">Select urgency, request any optional medicine or equipment, and submit your request.</p>
            </div>

            <div class="formgrid">
              <div class="field full">
                <label>Urgency Level *</label>
                <div class="urgency-selector" id="urgencySelector">
                  <label class="urg-option" id="opt-low" onclick="selectUrgency('Low')">
                    <input type="radio" name="urgency" value="Low">
                    <div class="urg-title">
                      <span style="display:inline-flex;align-items:center;gap:0.35rem;">${icon('dot-green', '', 12)} Low Urgency</span>
                      <span class="badge urg-low">Routine</span>
                    </div>
                    <div class="urg-desc">Minor cuts, mild headache, advice, non-urgent assistance.</div>
                  </label>
                  <label class="urg-option selected-med" id="opt-med" onclick="selectUrgency('Medium')">
                    <input type="radio" name="urgency" value="Medium" checked>
                    <div class="urg-title">
                      <span style="display:inline-flex;align-items:center;gap:0.35rem;">${icon('dot-yellow', '', 12)} Medium Urgency</span>
                      <span class="badge urg-med">Standard</span>
                    </div>
                    <div class="urg-desc">Sprains, persistent dizziness, moderate bleeding, severe nausea.</div>
                  </label>
                  <label class="urg-option" id="opt-high" onclick="selectUrgency('High')">
                    <input type="radio" name="urgency" value="High">
                    <div class="urg-title">
                      <span style="display:inline-flex;align-items:center;gap:0.35rem;">${icon('dot-red', '', 12)} High Urgency</span>
                      <span class="badge urg-high">Critical</span>
                    </div>
                    <div class="urg-desc">Chest pain, breathing distress, unconsciousness, severe trauma.</div>
                  </label>
                </div>
              </div>

              <div class="field full">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
                  <label for="needed_items">Medicine / Equipment Needed <span class="small muted" style="font-weight:500;">(Optional)</span></label>
                  <span class="small muted">Click items to add or type your own</span>
                </div>
                <input id="needed_items" name="needed_items" placeholder="Optional: e.g. Asthma Inhaler, Ice Pack, Bandages, Wheelchair...">
                <div class="chips" id="neededItemsChips">
                  <span class="chip" onclick="toggleNeededItem('Asthma Inhaler / Nebulizer')">${icon('lungs', '', 14)} Inhaler / Nebulizer</span>
                  <span class="chip" onclick="toggleNeededItem('Ice Pack / Cold Compress')">${icon('package', '', 14)} Ice Pack</span>
                  <span class="chip" onclick="toggleNeededItem('Bandages & Antiseptic')">${icon('bandage', '', 14)} Bandages &amp; Antiseptic</span>
                  <span class="chip" onclick="toggleNeededItem('Pain Reliever')">${icon('pulse', '', 14)} Pain Reliever</span>
                  <span class="chip" onclick="toggleNeededItem('Epinephrine / Antihistamine')">${icon('warning', '', 14)} Allergy / Epi-Kit</span>
                  <span class="chip" onclick="toggleNeededItem('Wheelchair / Crutches')">${icon('user', '', 14)} Wheelchair / Crutches</span>
                  <span class="chip" onclick="toggleNeededItem('Portable Oxygen Kit')">${icon('siren', '', 14)} Oxygen Kit</span>
                </div>
              </div>

              <div class="field full">
                <label for="details">Additional Notes for Responders <span class="small muted" style="font-weight:500;">(Optional)</span></label>
                <textarea id="details" name="details" placeholder="Any access codes, allergies, emergency contacts, or landmarks to help responders find you quickly..."></textarea>
              </div>

              <div class="field full">
                <div id="formReviewBox" style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:0.9rem 1rem;font-size:0.84rem;"></div>
              </div>
            </div>

            <div class="wizard-footer">
              <button type="button" class="btn btn-outline" onclick="goFormStep(2)">&larr; Back</button>
              <button class="btn btn-primary" type="submit" id="submitRequestBtn">Send Medical Request &rarr;</button>
            </div>
          </div>
        </form>

        <!-- Sidebar Guidance Cards -->
        <div style="display:flex;flex-direction:column;gap:1.25rem;">
          <div class="card" style="background:#FEF2F2;border-color:#FECACA;padding:1.4rem;">
            <div style="display:flex;align-items:flex-start;gap:0.75rem;">
              <span style="color:var(--primary);display:flex;margin-top:2px;">${icon('siren', '', 26)}</span>
              <div>
                <strong style="color:var(--primary);font-size:1.05rem;display:block;">Life-Threatening Emergency?</strong>
                <p class="small" style="color:#7F1D1D;margin:0.35rem 0 0.85rem;line-height:1.5;">
                  If a person is unconscious, unresponsive, choking, or needs immediate medical care, contact the Campus Health Clinic directly.
                </p>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                  <a class="btn btn-danger btn-sm" href="tel:5550144">${icon('phone', '', 14)} Contact Campus Health Clinic: (555) 0144</a>
                </div>
              </div>
            </div>
          </div>

          <div class="card" style="padding:1.4rem;">
            <h3 style="margin:0 0 0.85rem;font-size:1.05rem;color:var(--navy);">What Happens Next?</h3>
            <div style="display:flex;flex-direction:column;gap:0.85rem;font-size:0.86rem;">
              <div style="display:flex;gap:0.75rem;">
                <span style="width:24px;height:24px;border-radius:50%;background:#FEF2F2;color:#DC2626;font-weight:800;display:grid;place-items:center;flex-shrink:0;font-size:0.75rem;">1</span>
                <div>
                  <strong style="color:var(--navy);">RN Triage Desk Review</strong>
                  <p class="small muted" style="margin:0.15rem 0 0;">An on-duty registered nurse reviews your symptoms and urgency level immediately.</p>
                </div>
              </div>
              <div style="display:flex;gap:0.75rem;">
                <span style="width:24px;height:24px;border-radius:50%;background:#EFF6FF;color:#2563EB;font-weight:800;display:grid;place-items:center;flex-shrink:0;font-size:0.75rem;">2</span>
                <div>
                  <strong style="color:var(--navy);">Nearest Responder Dispatched</strong>
                  <p class="small muted" style="margin:0.15rem 0 0;">A mobile responder or clinic paramedic is dispatched with appropriate medical equipment.</p>
                </div>
              </div>
              <div style="display:flex;gap:0.75rem;">
                <span style="width:24px;height:24px;border-radius:50%;background:#F0FDF4;color:#16A34A;font-weight:800;display:grid;place-items:center;flex-shrink:0;font-size:0.75rem;">3</span>
                <div>
                  <strong style="color:var(--navy);">On-Scene Medical Care</strong>
                  <p class="small muted" style="margin:0.15rem 0 0;">Evaluation, first-aid, vital check, or safe escort to the health center is provided.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="card" style="padding:1.4rem;">
            <h3 style="margin:0 0 0.5rem;font-size:1.05rem;color:var(--navy);">Campus Health Pavilion</h3>
            <div class="small muted" style="margin-bottom:0.65rem;">Building 4 • Central Quad Commons</div>
            <div style="font-size:0.84rem;display:flex;flex-direction:column;gap:0.35rem;color:var(--gray-700);">
              <div style="display:flex;justify-content:space-between;"><span>Monday – Friday:</span><strong>8:00 AM – 8:00 PM</strong></div>
              <div style="display:flex;justify-content:space-between;"><span>Saturday – Sunday:</span><strong>9:00 AM – 5:00 PM</strong></div>
              <div style="display:flex;justify-content:space-between;border-top:1px dashed var(--gray-200);padding-top:0.4rem;margin-top:0.2rem;">
                <span>Direct Clinic Line:</span><strong style="color:var(--primary);">(555) 0144</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    function showFormErrors(errs) {
      const errBanner = document.getElementById('formErrorBanner');
      if (!errBanner) return;
      if (!errs || errs.length === 0) {
        errBanner.style.display = 'none';
        errBanner.innerHTML = '';
        return;
      }
      errBanner.style.display = 'flex';
      errBanner.innerHTML = `
        <div class="alert-banner-text">
          <span class="alert-icon">${icon('warning', '', 20)}</span>
          <div>
            <strong style="color:var(--primary);">Please correct the following:</strong>
            <ul style="margin:0.25rem 0 0;padding-left:1.25rem;font-size:0.85rem;color:#991B1B;">
              ${errs.map(er => `<li>${h(er)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
      errBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function validateFormStep(stepNum) {
      const errs = [];
      if (stepNum === 1) {
        if (!document.getElementById('first_name').value.trim()) errs.push('Please enter the patient first name.');
        if (!document.getElementById('last_name').value.trim()) errs.push('Please enter the patient last name.');
        if (!document.getElementById('student_phone').value.trim()) errs.push('Please enter a contact phone number.');
        const emailVal = (document.getElementById('student_email').value || '').trim();
        if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          errs.push('Please enter a valid Gmail address.');
        }
      } else if (stepNum === 2) {
        if (!UI.getSelectOrOtherValue('issue', 'issue_other')) errs.push('Please select or specify a primary medical concern.');
        if (!document.getElementById('location').value.trim()) errs.push('Please enter your exact campus location.');
      }
      return errs;
    }

    global.updateFormReview = function () {
      const box = document.getElementById('formReviewBox');
      if (!box) return;
      const fullName = formatFullName(
        document.getElementById('first_name').value,
        document.getElementById('middle_initial').value,
        document.getElementById('last_name').value
      ) || 'Not entered';
      const phone = document.getElementById('student_phone').value.trim() || 'Not entered';
      const email = document.getElementById('student_email').value.trim() || 'Not entered';
      const issue = UI.getSelectOrOtherValue('issue', 'issue_other') || 'Not selected';
      const loc = document.getElementById('location').value.trim() || 'Not entered';
      box.innerHTML = `
        <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--gray-500);margin-bottom:0.45rem;">Request Summary</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem 1rem;">
          <div><span class="muted">Patient:</span> <strong>${h(fullName)}</strong></div>
          <div><span class="muted">Phone:</span> <strong>${h(phone)}</strong></div>
          <div><span class="muted">Gmail:</span> <strong>${h(email)}</strong></div>
          <div><span class="muted">Concern:</span> <strong>${h(issue)}</strong></div>
          <div style="grid-column:1 / -1;"><span class="muted">Location:</span> <strong>${h(loc)}</strong></div>
        </div>
      `;
    };

    global.goFormStep = function (targetStep) {
      if (targetStep > currentFormStep) {
        for (let s = currentFormStep; s < targetStep; s++) {
          const errs = validateFormStep(s);
          if (errs.length > 0) {
            if (s !== currentFormStep) global.goFormStep(s);
            showFormErrors(errs);
            return;
          }
        }
      }
      showFormErrors([]);
      currentFormStep = targetStep;
      [1, 2, 3].forEach(n => {
        const panel = document.getElementById(`form-step-${n}`);
        const btn = document.getElementById(`wstep-btn-${n}`);
        if (panel) panel.style.display = n === targetStep ? 'block' : 'none';
        if (btn) {
          btn.classList.remove('active', 'done');
          if (n === targetStep) btn.classList.add('active');
          else if (n < targetStep) btn.classList.add('done');
        }
      });
      if (targetStep === 3) global.updateFormReview();
    };

    UI.bindOtherSelect('issue', 'issueOtherWrap', 'issue_other', 'issueResetBtn', 'Other', '');

    const form = document.getElementById('medicalRequestForm');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const step1Errs = validateFormStep(1);
      if (step1Errs.length > 0) {
        global.goFormStep(1);
        showFormErrors(step1Errs);
        return;
      }
      const step2Errs = validateFormStep(2);
      if (step2Errs.length > 0) {
        global.goFormStep(2);
        showFormErrors(step2Errs);
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting & Sending Email...';
      }

      const studentName = formatFullName(
        document.getElementById('first_name').value,
        document.getElementById('middle_initial').value,
        document.getElementById('last_name').value
      );
      const studentPhone = document.getElementById('student_phone').value.trim();
      const studentEmail = document.getElementById('student_email').value.trim();
      const issue = UI.getSelectOrOtherValue('issue', 'issue_other');
      const location = document.getElementById('location').value.trim();
      const symptoms = document.getElementById('symptoms').value.trim();
      const neededItems = document.getElementById('needed_items').value.trim();
      const details = document.getElementById('details').value.trim();
      const urgEl = form.querySelector('input[name="urgency"]:checked');
      const urgency = urgEl ? urgEl.value : 'Medium';

      const req = Store.createRequest({
        student_name: studentName,
        student_email: studentEmail,
        student_phone: studentPhone || '(555) 234-8831',
        issue,
        location,
        needed_items: neededItems,
        symptoms,
        details,
        urgency
      });

      const emailRes = await Store.sendRequestEmail(req.id, { attachPdf: false });
      if (emailRes.ok) {
        Store.setFlashToast('success', `Medical request ${req.id} submitted and automatically emailed to ${studentEmail}!`);
      } else if (emailRes.missingEnv) {
        Store.setFlashToast('warning', `Request ${req.id} saved. Configure GMAIL_USER & GMAIL_APP_PASSWORD in Vercel for auto-email.`);
      } else {
        Store.setFlashToast('warning', `Request ${req.id} saved. Auto-email notice: ${emailRes.error}`);
      }
      global.location.href = 'sent.html';
    });
  }

  // =========================================================================
  // 3. SENT VIEW (Confirmation & Live Timeline)
  // =========================================================================
  function renderSent() {
    const main = document.getElementById('app-main');
    if (!main) return;
    const last = Store.getLastRequest();

    main.innerHTML = `
      <section class="card" style="max-width:760px;margin:2rem auto;padding:clamp(1.5rem,5vw,3rem);text-align:center;">
        <div style="width:76px;height:76px;margin:0 auto 1.25rem;background:#F0FDF4;color:#16A34A;display:grid;place-items:center;border-radius:50%;box-shadow:0 0 0 8px #DCFCE7;">
          ${icon('check', '', 36)}
        </div>
        <div class="eyebrow">Request Dispatched</div>
        <h1>Medical Response Requested!</h1>
        <p class="muted">Your alert has been received by the campus health center triage desk.</p>

        ${last ? `
          <div style="background:linear-gradient(135deg,#FEF2F2 0%,#FFF 100%);border:2px dashed #FCA5A5;border-radius:var(--radius);padding:1.25rem 1.4rem;margin:1.5rem 0 1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1.25rem;text-align:left;">
            <div style="flex:1;min-width:220px;">
              <span class="small" style="font-weight:700;color:var(--primary);letter-spacing:0.06em;text-transform:uppercase;display:block;">Your Assigned Tracking Code &amp; QR</span>
              <div style="font-size:1.55rem;font-weight:900;color:var(--navy);font-family:monospace;letter-spacing:0.03em;margin-top:0.15rem;">${h(last.id)}</div>
              <span class="small muted" style="display:block;margin-bottom:0.85rem;">Scan the QR code on any scanner or enter your code on the Track Request page.</span>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" onclick="copyToClipboard('${h(last.id)}')">${icon('clipboard', '', 14)} Copy Code</button>
                <a class="btn btn-primary btn-sm" href="track.html?code=${encodeURIComponent(last.id)}">${icon('search', '', 14)} Track Progress &rarr;</a>
                <button type="button" class="btn btn-outline btn-sm" onclick="downloadTrackQrPng('${h(last.id)}')">${icon('download', '', 14)} Save QR (.png)</button>
              </div>
            </div>
            <div class="qr-box">
              ${global.MedAlertQR ? global.MedAlertQR.renderSvg(Store.getTrackUrl(last.id), 124) : ''}
              <span style="font-size:0.68rem;font-weight:700;color:var(--gray-500);">Scan on any QR scanner</span>
            </div>
          </div>

          <div style="background:#FFF;border:1px solid var(--gray-200);border-radius:var(--radius);padding:1rem 1.25rem;text-align:left;margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
            <div>
              <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--gray-500);">Automatic Gmail Delivery &amp; PDF Report</div>
              <div style="font-size:0.86rem;color:var(--navy);margin-top:0.15rem;">
                Target Gmail: <strong>${h(last.student_email || 'Not provided')}</strong>
                ${last.last_email_status ? `<span class="badge done" style="margin-left:0.4rem;font-size:0.7rem;">${h(last.last_email_status)}</span>` : ''}
              </div>
              <div class="small muted" style="margin-top:0.15rem;">
                ${last.status === 'Completed'
                  ? 'Request is Completed: official .pdf report is unlocked for automatic email attachment and download.'
                  : 'Confirmation is sent automatically on submit. The generated .pdf report attaches automatically once status is Completed.'}
              </div>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertUI.sendViaGmail('${h(last.id)}', false)">${icon('mail', '', 14)} Resend via Gmail</button>
              ${last.status === 'Completed' ? `
                <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertUI.downloadCompletedPdf('${h(last.id)}')">${icon('file-text', '', 14)} Download PDF</button>
                <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.sendViaGmail('${h(last.id)}', true)">${icon('mail', '', 14)} Send Completed PDF</button>
              ` : ''}
            </div>
          </div>

          <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:var(--radius);padding:1.25rem 1.5rem;text-align:left;margin:1rem 0 1.75rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
              <div>
                <span class="small muted">INCIDENT REFERENCE</span>
                <div style="font-size:1.15rem;font-weight:800;color:var(--navy);">${h(last.id)}</div>
              </div>
              ${UI.urgencyBadge(last.urgency)}
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.75rem;margin-top:0.75rem;padding-top:0.75rem;border-top:1px solid var(--gray-200);">
              <div>
                <span class="small muted" style="display:block;">Primary Concern</span>
                <strong>${h(last.issue)}</strong>
              </div>
              <div>
                <span class="small muted" style="display:block;">Current Location</span>
                <strong>${h(last.location)}</strong>
              </div>
              <div>
                <span class="small muted" style="display:block;">Requester</span>
                <strong>${h(last.student_name)}</strong>
              </div>
              <div>
                <span class="small muted" style="display:block;">Current Status</span>
                <div>${UI.badge(last.status)}</div>
              </div>
              ${last.needed_items ? `
                <div style="grid-column:1 / -1;">
                  <span class="small muted" style="display:block;">Medicine / Equipment Requested</span>
                  <strong style="color:var(--primary);display:inline-flex;align-items:center;gap:0.3rem;">${icon('package', '', 14)} ${h(last.needed_items)}</strong>
                </div>
              ` : ''}
            </div>
          </div>

          <div class="timeline" style="text-align:left;">
            ${last.timeline.map(step => `
              <div class="step ${step.done ? 'done' : ''}">
                <span class="dot"></span>
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
                    <strong style="font-size:0.88rem;color:var(--navy);">${h(step.title)}</strong>
                    <span class="step-time">${h(step.time)}</span>
                  </div>
                  <p>${h(step.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<p class="muted">No active incident selected.</p>`}

        <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;margin-top:2rem;">
          ${last ? `
            <a class="btn btn-primary" href="track.html?code=${encodeURIComponent(last.id)}">${icon('search', '', 15)} Open Live Tracker</a>
            <button type="button" class="btn btn-outline" onclick="openEditRequestModal('${h(last.id)}')">${icon('edit', '', 15)} Edit Request</button>
          ` : ''}
          <a class="btn btn-outline" href="history.html">View Request History</a>
          <a class="btn btn-dark" href="mainpage.html">&larr; Back to Portal</a>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 4. HISTORY VIEW
  // =========================================================================
  function renderHistory() {
    const main = document.getElementById('app-main');
    if (!main) return;

    const all = Store.getScopedRequests();
    const metrics = Store.getScopedMetrics();
    const ongoingStatuses = ['Ongoing', 'Responder assigned', 'En route'];

    const filtered = all.filter(r => {
      if (historyFilter === 'ongoing' && !ongoingStatuses.includes(r.status)) return false;
      if (historyFilter === 'completed' && r.status !== 'Completed') return false;
      if (historyFilter === 'high' && r.urgency !== 'High') return false;
      if (historySearch) {
        const hay = `${r.id} ${r.issue} ${r.location} ${r.student_name} ${r.assigned_to || ''}`.toLowerCase();
        if (!hay.includes(historySearch)) return false;
      }
      return true;
    });

    main.innerHTML = `
      <div class="print-only-header">
        <div>
          <strong style="font-size:1.15rem;">MedAlert — Incident History Report</strong>
          <div style="font-size:0.8rem;color:#475569;">Filter: ${h(historyFilter.toUpperCase())} &bull; Records: ${filtered.length}</div>
        </div>
        <div style="font-size:0.8rem;color:#475569;">Printed ${new Date().toLocaleString()}</div>
      </div>

      <div class="page-head">
        <div>
          <div class="eyebrow">Student Medical Records</div>
          <h1>Request History &amp; Status</h1>
          <p class="muted" style="margin:0;">Review active responses, previous campus health visits, and incident summaries.</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;" class="no-print">
          <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon('printer', '', 15)} Print Report</button>
          ${Store.isAdmin() ? `
            <button type="button" class="btn btn-outline btn-sm" onclick="exportFilteredHistorySql()">${icon('download', '', 15)} Export SQL (.sql)</button>
          ` : ''}
          <button type="button" class="btn btn-primary btn-sm" onclick="exportFilteredHistoryExcel()">${icon('download', '', 15)} Export Excel (.xlsx)</button>
          <a class="btn btn-outline btn-sm" href="form.html">${icon('plus', '', 15)} New Request</a>
        </div>
      </div>

      <div class="pills">
        <button type="button" class="pill ${historyFilter === 'all' ? 'active' : ''}" onclick="filterHistory('all')">
          All Requests <span class="pill-count">${metrics.total}</span>
        </button>
        <button type="button" class="pill ${historyFilter === 'ongoing' ? 'active' : ''}" onclick="filterHistory('ongoing')">
          Active / Dispatched <span class="pill-count">${metrics.active}</span>
        </button>
        <button type="button" class="pill ${historyFilter === 'high' ? 'active' : ''}" onclick="filterHistory('high')">
          High Urgency <span class="pill-count">${all.filter(r => r.urgency === 'High').length}</span>
        </button>
        <button type="button" class="pill ${historyFilter === 'completed' ? 'active' : ''}" onclick="filterHistory('completed')">
          Completed <span class="pill-count">${metrics.completed}</span>
        </button>
      </div>

      <div class="filter-bar">
        <div class="filter-search">
          <span class="search-icon">${icon('search', '', 16)}</span>
          <input type="text" id="historySearchInput" value="${h(historySearch)}" placeholder="Search by ID, concern, building, or name..." oninput="searchHistoryList(this.value)">
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="historyFilterReset()">Clear Filter</button>
      </div>

      <div class="request-list" id="historyRequestList">
        ${filtered.length === 0 ? `
          <div class="card" style="text-align:center;padding:3rem 1rem;color:var(--gray-500);">
            <div style="margin-bottom:0.75rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('inbox', '', 44)}</div>
            <h3 style="margin:0.25rem 0;color:var(--navy);">No Requests Found</h3>
            <p class="small muted">No incident records match your current search or filter.</p>
            <a class="btn btn-primary btn-sm" href="form.html" style="margin-top:0.5rem;">${icon('plus', '', 15)} Create New Request</a>
          </div>
        ` : filtered.map(r => `
          <article class="request" onclick="showRequestModal('${h(r.id)}')">
            <div class="request-main">
              <div style="display:flex;align-items:center;gap:0.6rem;">
                <span class="rid">${h(r.id)}</span>
                ${UI.urgencyBadge(r.urgency)}
              </div>
              <h3>${h(r.issue)}</h3>
              <div class="small muted" style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                <span style="display:inline-flex;align-items:center;gap:0.25rem;">${icon('clock', '', 13)} ${h(r.created)}</span>
                <span>&middot;</span>
                <span style="display:inline-flex;align-items:center;gap:0.25rem;">${icon('location', '', 13)} ${h(r.location)}</span>
              </div>
              <div class="small" style="color:var(--gray-700);margin-top:0.2rem;">
                <strong>Requester:</strong> ${h(r.student_name)}
                ${r.assigned_to ? ` &middot; <strong>Responder:</strong> ${h(r.assigned_to)}` : ''}
                ${r.needed_items ? ` &middot; <strong style="color:var(--primary);">Items:</strong> ${h(r.needed_items)}` : ''}
              </div>
            </div>
            <div class="request-right">
              ${UI.badge(r.status)}
              <button type="button" class="btn btn-light btn-sm" style="margin-top:0.35rem;" onclick="event.stopPropagation(); showRequestModal('${h(r.id)}')">
                ${icon('eye', '', 14)} View All Info
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // =========================================================================
  // 5. ADMIN DISPATCH DASHBOARD
  // =========================================================================
  function renderAdminSidebar(activeSection) {
    const metrics = Store.getScopedMetrics();
    const eqStats = Store.getEquipmentStats();
    const staffList = Store.getStaff();
    const staffStats = Store.getStaffStats();
    const user = Store.getUser();
    const isAdmin = Store.isAdmin();

    const quickResp = isAdmin ? staffList.slice(0, 3).map(st => {
      const color = st.availability === 'available' ? '#34D399' : (st.availability === 'busy' ? '#60A5FA' : '#94A3B8');
      const label = st.availability === 'available' ? 'Available' : (st.availability === 'busy' ? 'On Call' : 'Off Duty');
      return `
        <div style="display:flex;justify-content:space-between;">
          <span>&bull; ${h(st.full_name)}</span>
          <span style="color:${color};font-weight:600;">${label}</span>
        </div>
      `;
    }).join('') : '';

    return `
      <aside class="side">
        <div>
          <div class="side-brand">
            <div class="brand-icon" style="width:32px;height:32px;"><img src="assets/medalert-logo.jpg" alt="MedAlert Logo"></div>
            <span style="font-weight:800;font-size:1.15rem;color:#fff;">Med<span style="color:#DC2626;">Alert</span></span>
          </div>

          <div class="side-label">${isAdmin ? 'Dispatch Operations' : 'Medical Support'}</div>
          <nav class="side-nav">
            ${isAdmin ? `
              <a class="side-link ${activeSection === 'admin-console' ? 'active' : ''}" href="admin-console.html">
                <span>${icon('shield', '', 15)} &nbsp; Admin Control Center</span>
              </a>
              <a class="side-link ${activeSection === 'queue' ? 'active' : ''}" href="admin.html?tab=queue">
                <span>${icon('grid', '', 15)} &nbsp; Live Queue</span>
                ${metrics.active > 0 ? `<span class="side-badge" style="background:var(--primary);">${metrics.active}</span>` : ''}
              </a>
            ` : `
              <a class="side-link ${(activeSection === 'my_assignments' || activeSection === 'queue') ? 'active' : ''}" href="admin.html">
                <span>${icon('user', '', 15)} &nbsp; My Medical Support</span>
                <span class="side-badge" style="background:var(--primary);">${metrics.total}</span>
              </a>
            `}
            <a class="side-link ${activeSection === 'equipment' ? 'active' : ''}" href="equipment.html">
              <span>${icon('bandage', '', 15)} &nbsp; Medical Tools &amp; Equipment</span>
              ${eqStats.alert_count > 0 ? `<span class="side-badge" style="background:var(--amber);">${eqStats.alert_count}</span>` : ''}
            </a>
            ${isAdmin ? `
              <a class="side-link ${activeSection === 'staff' ? 'active' : ''}" href="staff.html">
                <span>${icon('doctor', '', 15)} &nbsp; Staff Management</span>
                <span class="side-badge">${staffStats.total}</span>
              </a>
            ` : ''}
            <a class="side-link" href="history.html">
              <span>${icon('list', '', 15)} &nbsp; ${isAdmin ? 'Full Incident Log' : 'My Support History'}</span>
              <span class="side-badge">${metrics.total}</span>
            </a>
            <a class="side-link" href="form.html">
              <span>${icon('plus', '', 15)} &nbsp; Intake New Request</span>
            </a>
          </nav>

          ${isAdmin ? `
            <div class="side-label" style="margin-top:1.25rem;">Quick Responders</div>
            <div style="font-size:0.78rem;color:#94a3b8;display:flex;flex-direction:column;gap:0.4rem;padding:0 0.5rem;">
              ${quickResp}
            </div>
          ` : ''}

          <div class="side-label" style="margin-top:1.25rem;">Active Operator</div>
          <div style="padding:0 0.5rem;font-size:0.82rem;color:#E2E8F0;">
            <div style="font-weight:700;">${h(user ? user.name : 'Nurse Elena Vance')}</div>
            <div style="color:#94A3B8;font-size:0.72rem;">${h(user ? user.role : 'Registered Nurse')} &bull; Local Mode</div>
          </div>
        </div>

        <div class="side-bottom">
          ${activeSection === 'equipment' ? `
            <button type="button" class="btn btn-outline btn-sm" style="width:100%;font-size:0.75rem;background:#1F2937;color:#CBD5E1;border-color:#374151;" onclick="openAddEquipmentModal()">
              ${icon('plus', '', 14)} Log New Equipment
            </button>
          ` : activeSection === 'staff' ? `
            <button type="button" class="btn btn-outline btn-sm" style="width:100%;font-size:0.75rem;background:#1F2937;color:#CBD5E1;border-color:#374151;" onclick="openAddStaffModal()">
              ${icon('plus', '', 14)} Add Staff Responder
            </button>
          ` : `
            <button type="button" class="btn btn-outline btn-sm" style="width:100%;font-size:0.75rem;background:#1F2937;color:#CBD5E1;border-color:#374151;" onclick="handleResetDemo()">
              ${icon('refresh', '', 14)} Reset Demo Data
            </button>
          `}
          <div style="font-size:0.72rem;color:#64748b;text-align:center;">MedAlert Clinic Console v2.6</div>
        </div>
      </aside>
    `;
  }

  function renderAuthGate(requiredLevel) {
    const main = document.getElementById('app-main');
    if (!main) return;
    const isAdminGate = requiredLevel === 'admin';
    const currentUser = Store.getUser();

    main.innerHTML = `
      <section class="card" style="max-width:540px;margin:2.5rem auto;padding:2rem;">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1rem;">
          <div style="width:44px;height:44px;border-radius:12px;background:var(--primary-soft);color:var(--primary);display:grid;place-items:center;">
            ${icon(isAdminGate ? 'shield' : 'lock', '', 22)}
          </div>
          <div>
            <div class="eyebrow">${isAdminGate ? 'Administrator Access Required' : 'Clinic Staff &amp; Admin Access'}</div>
            <h2 style="margin:0;">${isAdminGate ? 'Admin Sign In Required' : 'Sign In to Clinic Console'}</h2>
          </div>
        </div>
        <p class="muted small" style="margin-bottom:1.25rem;line-height:1.5;">
          ${currentUser && !isAdminGate
            ? 'Your current session does not have clinic staff permissions.'
            : (currentUser && isAdminGate
              ? `Signed in as <strong>${h(currentUser.name)}</strong> (${h(currentUser.role)}). Administrator credentials are required for the Admin User Control Center.`
              : 'Students do not need an account to request or track medical assistance. Only clinic staff and administrators sign in here.')}
        </p>

        <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:0.9rem;margin-bottom:1.25rem;">
          <div class="small muted" style="font-weight:700;margin-bottom:0.5rem;">Quick Demo Credentials:</div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" onclick="quickSignInDemo('Admin Coordinator', 'admin', '${isAdminGate ? 'admin-console.html' : 'admin.html'}')">
              ${icon('shield', '', 14)} Sign In as Admin
            </button>
            ${!isAdminGate ? `
              <button type="button" class="btn btn-outline btn-sm" onclick="quickSignInDemo('Nurse Elena Vance', 'nurse', 'admin.html')">
                ${icon('doctor', '', 14)} Sign In as Nurse Vance
              </button>
            ` : ''}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <a href="login.html${isAdminGate ? '?role=admin' : '?role=staff'}" class="btn btn-outline btn-sm">Open Full Login Page &rarr;</a>
          <a href="mainpage.html" class="staff-link">&larr; Back to Student Portal</a>
        </div>
      </section>
    `;
  }

  function buildAdminAnalyticsHtml(requests) {
    const list = Array.isArray(requests) ? requests : [];
    const total = list.length;

    // 1. Status distribution for SVG donut
    const statusDefs = [
      { key: 'Ongoing', label: 'Ongoing / Review', color: '#D97706' },
      { key: 'Responder assigned', label: 'Responder Assigned', color: '#2563EB' },
      { key: 'En route', label: 'En Route', color: '#4F46E5' },
      { key: 'Completed', label: 'Completed', color: '#16A34A' },
      { key: 'Cancelled', label: 'Cancelled', color: '#64748B' }
    ];
    const statusCounts = {};
    list.forEach(r => {
      statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
    });

    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const donutSegments = total > 0 ? statusDefs.map(sd => {
      const count = statusCounts[sd.key] || 0;
      if (count <= 0) return '';
      const dash = (count / total) * circumference;
      const seg = `<circle cx="60" cy="60" r="${radius}" fill="none" stroke="${sd.color}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 60 60)"><title>${h(sd.label)}: ${count}</title></circle>`;
      offset += dash;
      return seg;
    }).join('') : '';

    const completedCount = statusCounts['Completed'] || 0;
    const completionPct = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    const unassignedActive = list.filter(r => !r.assigned_to && r.status !== 'Completed' && r.status !== 'Cancelled').length;

    // 2. Urgency distribution bars
    const urgencyDefs = [
      { key: 'High', label: 'High Urgency', color: '#DC2626' },
      { key: 'Medium', label: 'Medium Urgency', color: '#D97706' },
      { key: 'Low', label: 'Low Urgency', color: '#16A34A' }
    ];

    // 3. Top reported medical concerns for SVG vertical bar graph
    const issueMap = {};
    list.forEach(r => {
      const k = (r.issue || 'Other').trim();
      issueMap[k] = (issueMap[k] || 0) + 1;
    });
    const topIssues = Object.entries(issueMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const maxIssueCount = Math.max(1, ...topIssues.map(i => i[1]));
    const barColors = ['#DC2626', '#2563EB', '#0F172A', '#D97706', '#16A34A'];
    const chartW = 320;
    const chartH = 152;
    const plotTop = 20;
    const plotBottom = 114;
    const plotH = plotBottom - plotTop;
    const slotW = topIssues.length > 0 ? (chartW - 28) / topIssues.length : 56;
    const barW = Math.min(34, Math.max(18, slotW * 0.56));

    const issueBarsSvg = topIssues.map((entry, idx) => {
      const [label, count] = entry;
      const barH = Math.max(4, Math.round((count / maxIssueCount) * plotH));
      const cx = 22 + idx * slotW + slotW / 2;
      const bx = cx - barW / 2;
      const by = plotBottom - barH;
      const shortLabel = label.length > 10 ? label.slice(0, 9) + '…' : label;
      const color = barColors[idx % barColors.length];
      return `
        <g>
          <rect x="${bx.toFixed(1)}" y="${by}" width="${barW.toFixed(1)}" height="${barH}" rx="4" fill="${color}">
            <title>${h(label)}: ${count} case(s)</title>
          </rect>
          <text x="${cx.toFixed(1)}" y="${by - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">${count}</text>
          <text x="${cx.toFixed(1)}" y="${plotBottom + 15}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">${h(shortLabel)}</text>
        </g>
      `;
    }).join('');

    return `
      <section class="analytics-shell" aria-label="Incident Data Analysis">
        <div class="analytics-head">
          <div>
            <div class="eyebrow">Real-Time Data Analysis</div>
            <h2 style="margin:0.15rem 0 0;font-size:1.1rem;">Incident Analytics &amp; Response Trends</h2>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
            <span class="badge info">${total} Total Logged</span>
            <span class="badge done">${completionPct}% Resolution Rate</span>
            ${unassignedActive > 0 ? `<span class="badge pending">${unassignedActive} Awaiting Admin Validation</span>` : ''}
          </div>
        </div>

        <div class="analytics-grid">
          <!-- Chart 1: Status Donut -->
          <div class="chart-card">
            <div>
              <h3>Status Breakdown</h3>
              <div class="chart-sub">Distribution across triage &amp; resolution stages</div>
            </div>
            <div class="donut-wrap">
              <svg width="116" height="116" viewBox="0 0 120 120" role="img" aria-label="Incident status donut chart">
                <circle cx="60" cy="60" r="${radius}" fill="none" stroke="#E2E8F0" stroke-width="14"></circle>
                ${donutSegments}
                <text x="60" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="#0F172A">${completionPct}%</text>
                <text x="60" y="72" text-anchor="middle" font-size="9.5" font-weight="600" fill="#64748B">Resolved</text>
              </svg>
              <div class="donut-legend">
                ${statusDefs.map(sd => {
                  const count = statusCounts[sd.key] || 0;
                  return `
                    <div class="donut-legend-row">
                      <span style="display:flex;align-items:center;"><span class="legend-dot" style="background:${sd.color};"></span>${h(sd.label)}</span>
                      <strong>${count}</strong>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Chart 2: Medical Concern Volume Column Graph -->
          <div class="chart-card">
            <div>
              <h3>Cases by Medical Concern</h3>
              <div class="chart-sub">Top reported incident categories (${total} total)</div>
            </div>
            ${topIssues.length === 0 ? `
              <div class="small muted" style="padding:1.5rem 0;text-align:center;">No incidents logged yet.</div>
            ` : `
              <svg width="100%" viewBox="0 0 ${chartW} ${chartH}" role="img" aria-label="Cases by medical concern bar graph" style="display:block;overflow:visible;">
                <line x1="18" y1="${plotTop}" x2="${chartW - 6}" y2="${plotTop}" stroke="#E2E8F0" stroke-dasharray="3 3"></line>
                <line x1="18" y1="${Math.round((plotTop + plotBottom) / 2)}" x2="${chartW - 6}" y2="${Math.round((plotTop + plotBottom) / 2)}" stroke="#E2E8F0" stroke-dasharray="3 3"></line>
                <line x1="18" y1="${plotBottom}" x2="${chartW - 6}" y2="${plotBottom}" stroke="#CBD5E1"></line>
                <text x="12" y="${plotTop + 3}" text-anchor="end" font-size="9" fill="#94A3B8">${maxIssueCount}</text>
                <text x="12" y="${plotBottom + 3}" text-anchor="end" font-size="9" fill="#94A3B8">0</text>
                ${issueBarsSvg}
              </svg>
            `}
          </div>

          <!-- Chart 3: Urgency Severity Distribution -->
          <div class="chart-card">
            <div>
              <h3>Urgency &amp; Severity Mix</h3>
              <div class="chart-sub">Share of high, medium, and low priority calls</div>
            </div>
            <div class="hbar-list">
              ${urgencyDefs.map(ud => {
                const count = list.filter(r => r.urgency === ud.key).length;
                const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                return `
                  <div class="hbar-row">
                    <div class="hbar-label">
                      <span>${h(ud.label)}</span>
                      <span>${count} (${pct}%)</span>
                    </div>
                    <div class="hbar-track">
                      <div class="hbar-fill" style="width:${pct}%;background:${ud.color};"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAdmin() {
    const main = document.getElementById('app-main');
    if (!main) return;
    if (!Store.isStaff()) { renderAuthGate('staff'); return; }

    const isAdmin = Store.isAdmin();
    const currentUser = Store.getUser();
    const baseList = Store.getScopedRequests();
    const metrics = Store.getScopedMetrics();
    const activeStatuses = ['Ongoing', 'Responder assigned', 'En route'];

    const tableList = baseList.filter(r => {
      if (adminStatusFilter === 'active' && !activeStatuses.includes(r.status)) return false;
      if (adminStatusFilter !== 'all' && adminStatusFilter !== 'active' && r.status !== adminStatusFilter) return false;
      if (adminUrgencyFilter !== 'all' && r.urgency !== adminUrgencyFilter) return false;
      if (adminSearch) {
        const hay = `${r.id} ${r.student_name} ${r.issue} ${r.location} ${r.assigned_to || ''}`.toLowerCase();
        if (!hay.includes(adminSearch)) return false;
      }
      return true;
    });

    main.innerHTML = `
      <section class="dash">
        ${renderAdminSidebar(isAdmin ? 'queue' : 'my_assignments')}

        <section class="dashmain">
          <div class="dashhead">
            <div>
              <div class="eyebrow">${isAdmin ? 'Clinic Dispatch Console' : 'Medical Support Portal'}</div>
              <h1 style="margin:0.2rem 0;">${isAdmin ? 'Emergency Dispatch & Triage' : 'My Assigned Medical Support'}</h1>
              <p class="muted" style="margin:0;">
                ${isAdmin
                  ? 'Monitor incoming campus requests, edit incidents, assign responders, and track resolution.'
                  : `Displaying only medical support cases assigned to ${h(currentUser ? currentUser.name : 'you')}.`}
              </p>
            </div>
            <div class="dash-actions">
              <a href="equipment.html" class="btn btn-outline btn-sm">${icon('bandage', '', 15)} Medical Tools &amp; Supplies</a>
              ${isAdmin ? `<button type="button" class="btn btn-outline btn-sm" onclick="MedAlertStore.exportSqlDatabase()">${icon('download', '', 15)} Export SQL (.sql)</button>` : ''}
              <button type="button" class="btn btn-primary btn-sm" onclick="exportScopedExcel()">${icon('download', '', 15)} Export Excel (.xlsx)</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon('printer', '', 15)} Print Log</button>
              ${isAdmin ? `<button type="button" class="btn btn-danger btn-sm" onclick="openSosModal()">${icon('bolt', '', 15)} Test SOS Alert</button>` : ''}
            </div>
          </div>

          ${metrics.highUrgency > 0 ? `
            <div class="alert-banner">
              <div class="alert-banner-text">
                <span class="alert-icon">${icon('siren', '', 22)}</span>
                <div>
                  <strong style="color:var(--primary);">Action Required: ${metrics.highUrgency} High Urgency Incident(s)</strong>
                  <div class="small" style="color:#7F1D1D;">Review incoming queue to ensure responder dispatch and ETA confirmation.</div>
                </div>
              </div>
              <button type="button" class="btn btn-danger btn-sm" onclick="filterTableByUrgency('High')">View Urgent</button>
            </div>
          ` : ''}

          <div class="stats" style="margin:0 0 1.25rem;">
            <div class="stat" onclick="filterTableByStatus('all')">
              <strong>${metrics.total}</strong>
              <span>Total Requests</span>
            </div>
            <div class="stat" onclick="filterTableByStatus('active')">
              <strong style="color:${metrics.active > 0 ? 'var(--amber)' : 'inherit'};">${metrics.active}</strong>
              <span>Active Dispatches</span>
            </div>
            <div class="stat" onclick="filterTableByUrgency('High')">
              <strong style="color:${metrics.highUrgency > 0 ? 'var(--primary)' : 'inherit'};">${metrics.highUrgency}</strong>
              <span>High Urgency</span>
            </div>
            <div class="stat" onclick="filterTableByStatus('Completed')">
              <strong style="color:${metrics.completed > 0 ? 'var(--green)' : 'inherit'};">${metrics.completed}</strong>
              <span>Resolved</span>
            </div>
          </div>

          ${Store.isAdmin() ? buildAdminAnalyticsHtml(baseList) : ''}

          <div class="card" style="padding:1.25rem;">
            <div class="filter-bar">
              <div class="filter-search">
                <span class="search-icon">${icon('search', '', 16)}</span>
                <input type="text" id="adminTableSearch" value="${h(adminSearch)}" placeholder="Filter table by ID, student, concern, location..." oninput="searchAdminTable(this.value)">
              </div>
              <select id="adminStatusFilter" onchange="filterAdminTableSelect(this.value)" style="width:auto;min-width:140px;padding:0.55rem 0.8rem;">
                <option value="all" ${adminStatusFilter === 'all' ? 'selected' : ''}>All Statuses</option>
                <option value="active" ${adminStatusFilter === 'active' ? 'selected' : ''}>Active Only</option>
                <option value="Ongoing" ${adminStatusFilter === 'Ongoing' ? 'selected' : ''}>Ongoing</option>
                <option value="Responder assigned" ${adminStatusFilter === 'Responder assigned' ? 'selected' : ''}>Responder assigned</option>
                <option value="En route" ${adminStatusFilter === 'En route' ? 'selected' : ''}>En route</option>
                <option value="Completed" ${adminStatusFilter === 'Completed' ? 'selected' : ''}>Completed</option>
                <option value="Cancelled" ${adminStatusFilter === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
              </select>
              <select id="adminUrgencyFilter" onchange="filterAdminTableUrgency(this.value)" style="width:auto;min-width:130px;padding:0.55rem 0.8rem;">
                <option value="all" ${adminUrgencyFilter === 'all' ? 'selected' : ''}>All Urgency</option>
                <option value="High" ${adminUrgencyFilter === 'High' ? 'selected' : ''}>High Urgency</option>
                <option value="Medium" ${adminUrgencyFilter === 'Medium' ? 'selected' : ''}>Medium Urgency</option>
                <option value="Low" ${adminUrgencyFilter === 'Low' ? 'selected' : ''}>Low Urgency</option>
              </select>
            </div>

            <div class="tablewrap">
              <table id="adminRequestsTable">
                <thead>
                  <tr>
                    <th>Incident Ref</th>
                    <th>Student / Contact</th>
                    <th>Concern &amp; Location</th>
                    <th>Urgency</th>
                    <th>Status</th>
                    <th>Assigned Responder</th>
                    <th>Quick Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${tableList.length === 0 ? `
                    <tr>
                      <td colspan="7" style="text-align:center;padding:3rem 1rem;color:var(--gray-500);">
                        <div style="margin-bottom:0.75rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('clipboard', '', 40)}</div>
                        <strong style="color:var(--navy);display:block;font-size:1.05rem;margin-bottom:0.25rem;">No Matching Incidents</strong>
                        <span class="small muted">Adjust your filters or submit a new request.</span>
                      </td>
                    </tr>
                  ` : tableList.map(r => `
                    <tr>
                      <td>
                        <button type="button" class="btn btn-outline btn-sm" onclick="showRequestModal('${h(r.id)}')">
                          <strong>${h(r.id)}</strong>
                        </button>
                        <span class="small muted" style="display:block;margin-top:0.25rem;font-size:0.72rem;">${h(r.created)}</span>
                      </td>
                      <td>
                        <strong>${h(r.student_name)}</strong>
                        <span class="small muted" style="display:block;margin-top:0.15rem;">
                          <a href="tel:${h((r.student_phone || '').replace(/[^0-9]/g, ''))}" style="color:var(--primary);font-weight:600;display:inline-flex;align-items:center;gap:0.25rem;">
                            ${icon('phone', '', 13)} ${h(r.student_phone)}
                          </a>
                        </span>
                      </td>
                      <td>
                        <strong style="color:var(--navy);">${h(r.issue)}</strong>
                        <span class="small muted" style="display:flex;align-items:center;gap:0.25rem;margin-top:0.2rem;">
                          ${icon('location', '', 13)} ${h(r.location)}
                        </span>
                        ${r.needed_items ? `<span class="small" style="display:inline-flex;align-items:center;gap:0.25rem;margin-top:0.2rem;color:var(--primary);font-weight:600;">${icon('package', '', 12)} ${h(r.needed_items)}</span>` : ''}
                      </td>
                      <td>${UI.urgencyBadge(r.urgency)}</td>
                      <td>${UI.badge(r.status)}</td>
                      <td>
                        ${r.assigned_to ? `
                          <div style="font-weight:600;font-size:0.82rem;color:var(--navy);">${h(r.assigned_to)}</div>
                          <div style="display:flex;flex-wrap:wrap;gap:0.25rem;margin-top:0.2rem;">
                            ${r.eta ? `<span class="badge info" style="font-size:0.68rem;">ETA: ${h(r.eta)}</span>` : ''}
                            ${r.pending_reassignment ? `<span class="badge pending" style="font-size:0.68rem;" title="Reason: ${h(r.pending_reassignment.reason)}">Reassign Pending</span>` : ''}
                          </div>
                        ` : (Store.isAdmin() ? `
                          <button type="button" class="btn btn-outline-danger btn-sm" style="font-size:0.75rem;padding:0.25rem 0.5rem;" onclick="openAssignModal('${h(r.id)}')">
                            ${icon('plus', '', 12)} Assign Nurse
                          </button>
                        ` : `
                          <span class="badge pending" style="font-size:0.72rem;">Awaiting Admin</span>
                        `)}
                      </td>
                      <td>
                        <div class="inline-actions">
                          ${(Store.isAdmin() || r.assigned_to) ? `
                            <select id="status-sel-${h(r.id)}" style="width:auto;padding:0.35rem 0.5rem;font-size:0.78rem;">
                              ${['Ongoing', 'Responder assigned', 'En route', 'Completed', 'Cancelled'].map(s => `
                                <option value="${h(s)}" ${r.status === s ? 'selected' : ''}>${h(s)}</option>
                              `).join('')}
                            </select>
                            <button type="button" class="btn btn-primary btn-sm" onclick="saveRowStatus('${h(r.id)}')" title="Update status">Save</button>
                          ` : `
                            <span class="small muted" style="font-size:0.74rem;padding:0 0.25rem;">Admin must assign nurse</span>
                          `}
                          <button type="button" class="btn btn-outline btn-sm" onclick="showRequestModal('${h(r.id)}')" title="View Entire Request Details">${icon('eye', '', 14)} View All Info</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </section>
    `;
  }

  // =========================================================================
  // 6. STAFF MANAGEMENT VIEW
  // =========================================================================
  function renderStaff() {
    const main = document.getElementById('app-main');
    if (!main) return;
    if (!Store.isAdmin()) { renderAuthGate('admin'); return; }

    const allStaff = Store.getStaff();
    const staffStats = Store.getStaffStats();

    const filtered = allStaff.filter(st => {
      if (staffStatusFilter !== 'all' && st.availability !== staffStatusFilter) return false;
      if (staffRoleFilter !== 'all' && st.responder_type !== staffRoleFilter) return false;
      if (staffSearch) {
        const hay = `${st.full_name} ${st.badge_number} ${st.responder_type} ${st.email} ${st.phone}`.toLowerCase();
        if (!hay.includes(staffSearch)) return false;
      }
      return true;
    });

    main.innerHTML = `
      <section class="dash">
        ${renderAdminSidebar('staff')}

        <section class="dashmain">
          <div class="dashhead">
            <div>
              <div class="eyebrow">CAMPUS HEALTH &amp; FIRST RESPONSE ROSTER</div>
              <h1 style="margin:0.2rem 0;">Staff &amp; Responder Management</h1>
              <p class="muted" style="margin:0;">Coordinate on-duty clinic nurses, emergency paramedics, doctors, and rapid response personnel across campus.</p>
            </div>
            <div class="dash-actions">
              <button type="button" class="btn btn-primary btn-sm" onclick="openAddStaffModal()">${icon('plus', '', 15)} Add Staff Responder</button>
              <a href="equipment.html" class="btn btn-outline btn-sm">${icon('bandage', '', 15)} Medical Equipment</a>
              <a href="admin.html" class="btn btn-outline btn-sm">${icon('grid', '', 15)} Dispatch Console &rarr;</a>
            </div>
          </div>

          <div class="stats" style="margin:0 0 1.25rem;">
            <div class="stat" onclick="filterStaffTableStatus('all')">
              <strong>${staffStats.total}</strong>
              <span>Total Staff</span>
            </div>
            <div class="stat" onclick="filterStaffTableStatus('available')">
              <strong style="color:var(--green);">${staffStats.available}</strong>
              <span>Available</span>
            </div>
            <div class="stat" onclick="filterStaffTableStatus('busy')">
              <strong style="color:var(--blue);">${staffStats.busy}</strong>
              <span>Dispatched</span>
            </div>
            <div class="stat" onclick="filterStaffTableStatus('off_duty')">
              <strong style="color:var(--gray-500);">${staffStats.off_duty}</strong>
              <span>Off Duty</span>
            </div>
          </div>

          <div class="card" style="padding:1.25rem;">
            <div class="filter-bar" style="margin-bottom:1rem;">
              <div class="filter-search">
                <span class="search-icon">${icon('search', '', 16)}</span>
                <input type="text" id="staffSearchInput" value="${h(staffSearch)}" placeholder="Search staff by name, badge, role, or email..." oninput="searchStaffTable(this.value)">
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <select id="staffRoleFilter" onchange="filterStaffRole(this.value)" style="padding:0.45rem 0.75rem;border:1px solid var(--gray-300);border-radius:8px;font-size:0.85rem;">
                  <option value="all" ${staffRoleFilter === 'all' ? 'selected' : ''}>All Roles &amp; Types</option>
                  <option value="nurse" ${staffRoleFilter === 'nurse' ? 'selected' : ''}>Nurse</option>
                  <option value="paramedic" ${staffRoleFilter === 'paramedic' ? 'selected' : ''}>Paramedic</option>
                  <option value="physician" ${staffRoleFilter === 'physician' ? 'selected' : ''}>Physician / Doctor</option>
                  <option value="first_aid" ${staffRoleFilter === 'first_aid' ? 'selected' : ''}>First Aid Responder</option>
                  <option value="campus_safety" ${staffRoleFilter === 'campus_safety' ? 'selected' : ''}>Campus Safety</option>
                </select>
                <select id="staffStatusFilter" onchange="filterStaffTableStatus(this.value)" style="padding:0.45rem 0.75rem;border:1px solid var(--gray-300);border-radius:8px;font-size:0.85rem;">
                  <option value="all" ${staffStatusFilter === 'all' ? 'selected' : ''}>All Duty Statuses</option>
                  <option value="available" ${staffStatusFilter === 'available' ? 'selected' : ''}>Available</option>
                  <option value="busy" ${staffStatusFilter === 'busy' ? 'selected' : ''}>Busy / Dispatched</option>
                  <option value="off_duty" ${staffStatusFilter === 'off_duty' ? 'selected' : ''}>Off Duty</option>
                </select>
                <button type="button" class="btn btn-outline btn-sm" onclick="clearStaffFilters()">Clear Filters</button>
              </div>
            </div>

            <div class="tablewrap">
              <table id="staffTable">
                <thead>
                  <tr>
                    <th>Staff Member &amp; Details</th>
                    <th>Badge</th>
                    <th>Role / Specialty</th>
                    <th>Duty Status</th>
                    <th>Active Assignment</th>
                    <th style="text-align:right;">Quick Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.length === 0 ? `
                    <tr>
                      <td colspan="6" style="text-align:center;padding:2.5rem 1rem;color:var(--gray-500);">
                        <div style="margin-bottom:0.5rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('user', '', 36)}</div>
                        <strong>0 Staff Members Found</strong>
                        <div class="small muted">No responders match the current filter criteria.</div>
                      </td>
                    </tr>
                  ` : filtered.map(st => {
                    const avail = st.availability || 'available';
                    const availLabel = avail.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                    const roleLabel = (st.responder_type || 'Staff').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                    return `
                      <tr>
                        <td>
                          <div style="display:flex;align-items:center;gap:0.65rem;">
                            <div style="width:36px;height:36px;border-radius:50%;background:#FEE2E2;color:#DC2626;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;flex-shrink:0;">
                              ${h((st.full_name || 'U').charAt(0).toUpperCase())}
                            </div>
                            <div>
                              <div style="font-weight:700;color:var(--navy);font-size:0.92rem;">${h(st.full_name)}</div>
                              <div class="small muted" style="font-size:0.76rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
                                <span style="display:inline-flex;align-items:center;gap:0.2rem;">${icon('mail', '', 12)} ${h(st.email)}</span>
                                <span style="display:inline-flex;align-items:center;gap:0.2rem;">${icon('phone', '', 12)} ${h(st.phone)}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span style="font-family:monospace;font-weight:700;font-size:0.85rem;background:var(--gray-100);padding:0.2rem 0.45rem;border-radius:6px;border:1px solid var(--gray-200);">
                            #${h(st.badge_number || '0')}
                          </span>
                        </td>
                        <td>
                          <span class="badge" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE;">${h(roleLabel)}</span>
                        </td>
                        <td>
                          <span class="avail-badge avail-${h(avail)}">
                            <span class="avail-dot"></span>
                            ${h(availLabel)}
                          </span>
                        </td>
                        <td>
                          ${st.active_assignment
                            ? `<div style="font-size:0.82rem;font-weight:600;color:var(--primary);">${icon('location', '', 13)} ${h(st.active_assignment)}</div>`
                            : `<span class="small muted">Unassigned</span>`}
                        </td>
                        <td style="text-align:right;">
                          <div style="display:inline-flex;align-items:center;gap:0.35rem;">
                            <select onchange="changeStaffStatus(${st.responder_id}, this.value)" style="padding:0.25rem 0.5rem;border-radius:6px;font-size:0.78rem;border:1px solid var(--gray-300);background:#fff;">
                              <option value="available" ${avail === 'available' ? 'selected' : ''}>Available</option>
                              <option value="busy" ${avail === 'busy' ? 'selected' : ''}>Busy</option>
                              <option value="off_duty" ${avail === 'off_duty' ? 'selected' : ''}>Off Duty</option>
                            </select>
                            <button type="button" class="btn btn-outline btn-sm" onclick="openEditStaffModal(${st.responder_id})" title="Edit Staff Member">
                              ${icon('edit', '', 14)}
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </section>
    `;
  }

  // =========================================================================
  // 7. EQUIPMENT MANAGEMENT VIEW
  // =========================================================================
  function renderEquipment() {
    const main = document.getElementById('app-main');
    if (!main) return;
    if (!Store.isStaff()) { renderAuthGate('staff'); return; }

    const isAdmin = Store.isAdmin();
    const allEq = Store.getEquipment().filter(eq => {
      if (isAdmin) return true;
      return !eq.assigned_to || Store.isAssignedToCurrentUser(eq.assigned_to);
    });
    const eqStats = isAdmin ? Store.getEquipmentStats() : {
      total: allEq.length,
      available: allEq.filter(e => e.status === 'Available').length,
      in_use: allEq.filter(e => e.status === 'In Use').length,
      alert_count: allEq.filter(e => e.status === 'Restock Required' || e.status === 'Low Stock' || Number(e.quantity) <= Number(e.minimum_quantity)).length
    };

    const filtered = allEq.filter(eq => {
      if (eqCategoryFilter !== 'all' && eq.category !== eqCategoryFilter) return false;
      if (eqStatusFilter !== 'all' && eq.status !== eqStatusFilter) return false;
      if (eqSearch) {
        const hay = `${eq.equipment_code} ${eq.name} ${eq.category} ${eq.location} ${eq.assigned_to || ''}`.toLowerCase();
        if (!hay.includes(eqSearch)) return false;
      }
      return true;
    });

    main.innerHTML = `
      <section class="dash">
        ${renderAdminSidebar('equipment')}

        <section class="dashmain">
          <div class="dashhead">
            <div>
              <div class="eyebrow">CLINIC LOGISTICS &amp; LIFE SUPPORT</div>
              <h1 style="margin:0.2rem 0;">Medical Tools &amp; Equipment</h1>
              <p class="muted" style="margin:0;">Real-time tracking of on-campus emergency hardware, AED defibrillators, oxygen reserves, trauma bags, and supplies.</p>
            </div>
            <div class="dash-actions">
              <button type="button" class="btn btn-outline btn-sm" onclick="openRequestSuppliesModal()">${icon('package', '', 15)} Request Supplies</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="openAddEquipmentModal()">${icon('plus', '', 15)} Add Equipment</button>
              <a href="admin.html" class="btn btn-outline btn-sm">${icon('grid', '', 15)} Dispatch Console &rarr;</a>
            </div>
          </div>

          ${eqStats.alert_count > 0 ? `
            <div class="alert-banner" style="background:#FFFBEB;border-color:#FDE68A;">
              <div class="alert-banner-text">
                <span class="alert-icon" style="color:var(--amber);">${icon('warning', '', 22)}</span>
                <div>
                  <strong style="color:var(--amber);">Emergency Supplies Alert: ${eqStats.alert_count} Item(s) in Need of Supplies / Restock</strong>
                  <div class="small" style="color:#92400E;">Certain campus trauma packs or medical kits have fallen below their minimum reserve levels.</div>
                </div>
              </div>
              <button type="button" class="btn btn-outline-danger btn-sm" onclick="openRequestSuppliesModal()">${icon('package', '', 14)} Restock Supplies Now</button>
            </div>
          ` : ''}

          <div class="stats" style="margin:0 0 1.25rem;">
            <div class="stat" onclick="filterEquipmentTableStatus('all')">
              <strong>${eqStats.total}</strong>
              <span>Total Items</span>
            </div>
            <div class="stat" onclick="filterEquipmentTableStatus('Available')">
              <strong style="color:var(--green);">${eqStats.available}</strong>
              <span>Ready</span>
            </div>
            <div class="stat" onclick="filterEquipmentTableStatus('In Use')">
              <strong style="color:var(--blue);">${eqStats.in_use}</strong>
              <span>In Use</span>
            </div>
            <div class="stat" onclick="filterEquipmentTableStatus('Restock Required')">
              <strong style="color:${eqStats.alert_count > 0 ? 'var(--primary)' : 'inherit'};">${eqStats.alert_count}</strong>
              <span>Restock Needed</span>
            </div>
          </div>

          <div class="card" style="padding:1.25rem;">
            <div class="filter-bar">
              <div class="filter-search">
                <span class="search-icon">${icon('search', '', 16)}</span>
                <input type="text" id="equipmentSearchInput" value="${h(eqSearch)}" placeholder="Filter equipment by code, name, category, or station..." oninput="searchEquipmentTable(this.value)">
              </div>
              <select id="equipmentCategoryFilter" onchange="filterEquipmentCategory(this.value)" style="width:auto;min-width:170px;padding:0.55rem 0.8rem;">
                <option value="all" ${eqCategoryFilter === 'all' ? 'selected' : ''}>All Categories</option>
                <option value="Life Support & Resuscitation" ${eqCategoryFilter === 'Life Support & Resuscitation' ? 'selected' : ''}>Life Support &amp; AED</option>
                <option value="First Aid & Trauma" ${eqCategoryFilter === 'First Aid & Trauma' ? 'selected' : ''}>First Aid &amp; Trauma</option>
                <option value="Respiratory Support" ${eqCategoryFilter === 'Respiratory Support' ? 'selected' : ''}>Respiratory &amp; Oxygen</option>
                <option value="Mobility & Evacuation" ${eqCategoryFilter === 'Mobility & Evacuation' ? 'selected' : ''}>Mobility &amp; Evacuation</option>
                <option value="Diagnostics & Monitoring" ${eqCategoryFilter === 'Diagnostics & Monitoring' ? 'selected' : ''}>Diagnostics &amp; Monitoring</option>
                <option value="Orthopedic & Splints" ${eqCategoryFilter === 'Orthopedic & Splints' ? 'selected' : ''}>Orthopedic &amp; Splints</option>
              </select>
              <select id="equipmentStatusFilter" onchange="filterEquipmentTableStatus(this.value)" style="width:auto;min-width:140px;padding:0.55rem 0.8rem;">
                <option value="all" ${eqStatusFilter === 'all' ? 'selected' : ''}>All Statuses</option>
                <option value="Available" ${eqStatusFilter === 'Available' ? 'selected' : ''}>Available</option>
                <option value="In Use" ${eqStatusFilter === 'In Use' ? 'selected' : ''}>In Use</option>
                <option value="Low Stock" ${eqStatusFilter === 'Low Stock' ? 'selected' : ''}>Low Stock</option>
                <option value="Restock Required" ${eqStatusFilter === 'Restock Required' ? 'selected' : ''}>Restock Required</option>
                <option value="Maintenance" ${eqStatusFilter === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
              </select>
            </div>

            <div class="tablewrap">
              <table id="equipmentTable">
                <thead>
                  <tr>
                    <th>Code / Reference</th>
                    <th>Tool &amp; Description</th>
                    <th>Category</th>
                    <th>Campus Placement</th>
                    <th>Reserve Stock</th>
                    <th>Status</th>
                    <th>Assigned Responder</th>
                    <th>Quick Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.length === 0 ? `
                    <tr>
                      <td colspan="8" style="text-align:center;padding:3rem 1rem;color:var(--gray-500);">
                        <div style="margin-bottom:0.75rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('package', '', 40)}</div>
                        <strong style="color:var(--navy);display:block;font-size:1.05rem;margin-bottom:0.25rem;">No Matching Equipment</strong>
                        <span class="small muted">Add a new equipment item or adjust your filters.</span>
                      </td>
                    </tr>
                  ` : filtered.map(eq => {
                    const status = eq.status;
                    const badgeCls = status === 'Available' ? 'done' : (status === 'In Use' ? 'info' : (status === 'Restock Required' ? 'urg-high' : 'urg-med'));
                    const qty = Number(eq.quantity) || 0;
                    const minQty = Math.max(1, Number(eq.minimum_quantity) || 1);
                    const pct = Math.min(100, Math.round((qty / (minQty * 1.5)) * 100));
                    const fillCls = qty === 0 ? 'danger' : (qty < minQty ? 'warning' : 'good');
                    return `
                      <tr>
                        <td>
                          <span class="badge" style="background:var(--gray-100);color:var(--navy);border:1px solid var(--gray-300);font-weight:700;">${h(eq.equipment_code)}</span>
                          ${eq.last_inspected ? `<span class="small muted" style="display:block;margin-top:0.25rem;font-size:0.72rem;">Inspected: ${h(eq.last_inspected)}</span>` : ''}
                        </td>
                        <td>
                          <strong style="color:var(--navy);font-size:0.92rem;">${h(eq.name)}</strong>
                          ${eq.notes ? `<span class="small muted" style="display:block;margin-top:0.2rem;font-size:0.76rem;max-width:300px;line-height:1.4;">${h(eq.notes)}</span>` : ''}
                        </td>
                        <td><span class="badge" style="background:var(--gray-100);color:var(--gray-700);font-size:0.75rem;">${h(eq.category)}</span></td>
                        <td><span style="display:flex;align-items:center;gap:0.3rem;font-size:0.84rem;color:var(--gray-800);">${icon('location', '', 14)} ${h(eq.location)}</span></td>
                        <td style="min-width:120px;">
                          <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:600;">
                            <span>${qty} in stock</span>
                            <span class="small muted">min: ${minQty}</span>
                          </div>
                          <div class="stock-bar"><div class="stock-fill ${fillCls}" style="width:${pct}%;"></div></div>
                        </td>
                        <td><span class="badge ${badgeCls}">${h(status)}</span></td>
                        <td>${eq.assigned_to ? `<div style="font-weight:600;font-size:0.82rem;color:var(--navy);">${h(eq.assigned_to)}</div>` : `<span class="small muted">Station Inventory</span>`}</td>
                        <td>
                          <div class="inline-actions">
                            ${status === 'Available' ? `
                              <button type="button" class="btn btn-outline btn-sm" style="font-size:0.76rem;padding:0.25rem 0.55rem;" onclick="openCheckoutEquipmentModal(${eq.equipment_id}, '${h(eq.equipment_code)}', '${h(eq.name).replace(/'/g, "\\'")}')">
                                ${icon('user', '', 13)} Check Out
                              </button>
                            ` : status === 'In Use' ? `
                              <button type="button" class="btn btn-outline btn-sm" style="font-size:0.76rem;padding:0.25rem 0.55rem;" onclick="handleReturnEquipment(${eq.equipment_id})">
                                ${icon('check', '', 13)} Return
                              </button>
                            ` : `
                              <button type="button" class="btn btn-outline-danger btn-sm" style="font-size:0.76rem;padding:0.25rem 0.55rem;" onclick="openRequestSuppliesModal('${h(eq.name).replace(/'/g, "\\'")}', '${h(eq.location).replace(/'/g, "\\'")}')">
                                ${icon('package', '', 13)} Restock
                              </button>
                            `}
                            <button type="button" class="btn btn-outline btn-sm" onclick="openEditEquipmentModal(${eq.equipment_id})" title="Edit Equipment">
                              ${icon('edit', '', 14)}
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </section>
    `;
  }

  // =========================================================================
  // 8. LOGIN VIEW
  // =========================================================================
  function renderLogin() {
    const main = document.getElementById('app-main');
    if (!main) return;
    const roleParam = queryParams.get('role') || 'admin';
    const isAdminTab = roleParam === 'admin';

    main.innerHTML = `
      <div class="login-container">
        <div class="login-left">
          <div>
            <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:2rem;">
              <div class="brand-icon"><img src="assets/medalert-logo.jpg" alt="MedAlert Logo"></div>
              <span class="brand" style="color:white;">Med<span style="color:#DC2626;">Alert</span></span>
            </div>
            <div class="eyebrow" style="color:#F87171;">
              ${isAdminTab ? 'System Administration Portal' : 'Clinic Dispatch &amp; Provider Portal'}
            </div>
            <h2 style="font-size:2.2rem;font-weight:800;color:white;line-height:1.2;margin:0.5rem 0 1rem;">
              ${isAdminTab ? 'Full campus clinic &amp; nurse administration.' : 'Fast, coordinated emergency response console.'}
            </h2>
            <p style="color:#CBD5E1;font-size:0.95rem;line-height:1.6;max-width:440px;">
              ${isAdminTab
                ? 'Campus administrators sign in here to manage nurses, review full incident history, export reports &amp; databases, and administer user accounts.'
                : 'Authorized nurses, paramedics, and physicians sign in to monitor live requests, dispatch responders, and manage medical equipment.'}
            </p>
            <div style="margin-top:2rem;display:flex;flex-direction:column;gap:0.75rem;font-size:0.88rem;color:#E2E8F0;">
              <div style="display:flex;align-items:center;gap:0.5rem;"><span style="color:#34D399;display:inline-flex;align-items:center;">${icon('check', '', 16)}</span> Students submit &amp; track requests with zero login</div>
              <div style="display:flex;align-items:center;gap:0.5rem;"><span style="color:#34D399;display:inline-flex;align-items:center;">${icon('check', '', 16)}</span> Role-based access for Admins &amp; Clinic Nurses</div>
              <div style="display:flex;align-items:center;gap:0.5rem;"><span style="color:#34D399;display:inline-flex;align-items:center;">${icon('check', '', 16)}</span> Printable reports, CSV, and SQL/JSON database export</div>
            </div>
          </div>
          <div style="padding-top:2rem;border-top:1px solid rgba(255,255,255,0.15);font-size:0.8rem;color:#94A3B8;">
            Life-threatening emergency? Call <strong>911</strong> or campus dispatch at <strong>(555) 0199</strong>.
          </div>
        </div>

        <div class="login-right">
          <div style="max-width:420px;width:100%;margin:0 auto;">
            <div class="pills" style="margin-bottom:1.25rem;">
              <a href="login.html?role=admin" class="pill ${isAdminTab ? 'active' : ''}">${icon('shield', '', 14)} Admin Login</a>
              <a href="login.html?role=staff" class="pill ${!isAdminTab ? 'active' : ''}">${icon('doctor', '', 14)} Nurse / Staff Login</a>
            </div>

            ${isAdminTab ? `
              <div class="eyebrow" style="color:var(--primary);">ADMINISTRATOR AUTHENTICATION</div>
              <h2 style="font-size:1.75rem;font-weight:800;color:var(--navy);margin:0.25rem 0 0.5rem;">Admin User Sign In</h2>
              <p class="muted small" style="margin-bottom:1.25rem;">Sign in with your administrator credentials to open the Admin Control Center.</p>

              <div style="margin-bottom:1.25rem;background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:0.85rem;">
                <span class="small muted" style="display:block;font-weight:700;margin-bottom:0.5rem;">
                  ${icon('shield', '', 14)} Demo Admin Credential:
                </span>
                <button type="button" class="btn btn-outline btn-sm" style="width:100%;justify-content:flex-start;text-align:left;padding:0.45rem 0.75rem;font-size:0.82rem;" onclick="fillStaff('Admin Coordinator', 'admin')">
                  <strong>Admin Coordinator</strong> <span class="small muted">(admin@campus.edu &bull; Full Access)</span>
                </button>
              </div>

              <form id="loginForm">
                <input type="hidden" id="login_role" value="admin">
                <div class="field" style="margin-bottom:1.1rem;">
                  <label for="login_user">Admin Name or Email</label>
                  <input id="login_user" value="Admin Coordinator" placeholder="e.g. Admin Coordinator" required>
                </div>
                <div class="field" style="margin-bottom:1.2rem;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <label for="login_pass">Admin Password</label>
                    <span class="small muted">Demo: any key</span>
                  </div>
                  <input type="password" id="login_pass" value="admin123" placeholder="Enter admin password" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%;font-size:1rem;padding:0.85rem;">Sign In to Admin Console &rarr;</button>
              </form>
            ` : `
              <div class="eyebrow" style="color:var(--primary);">CLINIC DISPATCH AUTHENTICATION</div>
              <h2 style="font-size:1.75rem;font-weight:800;color:var(--navy);margin:0.25rem 0 0.5rem;">Staff &amp; Responder Sign In</h2>
              <p class="muted small" style="margin-bottom:1.25rem;">Sign in with your campus healthcare provider ID to open the Clinic Dashboard.</p>

              <div style="margin-bottom:1.25rem;background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:0.85rem;">
                <span class="small muted" style="display:block;font-weight:700;margin-bottom:0.5rem;">
                  ${icon('doctor', '', 14)} Select Active Staff Profile (Demo):
                </span>
                <div style="display:flex;flex-direction:column;gap:0.4rem;">
                  <button type="button" class="btn btn-outline btn-sm" style="justify-content:flex-start;text-align:left;padding:0.45rem 0.75rem;font-size:0.82rem;" onclick="fillStaff('Nurse Elena Vance', 'nurse')">
                    <strong>Nurse Elena Vance</strong> <span class="small muted">(RN &bull; Badge #402)</span>
                  </button>
                  <button type="button" class="btn btn-outline btn-sm" style="justify-content:flex-start;text-align:left;padding:0.45rem 0.75rem;font-size:0.82rem;" onclick="fillStaff('Paramedic Jason Lee', 'paramedic')">
                    <strong>Paramedic Jason Lee</strong> <span class="small muted">(EMT &bull; Badge #118)</span>
                  </button>
                  <button type="button" class="btn btn-outline btn-sm" style="justify-content:flex-start;text-align:left;padding:0.45rem 0.75rem;font-size:0.82rem;" onclick="fillStaff('Dr. Aris Thorne', 'physician')">
                    <strong>Dr. Aris Thorne</strong> <span class="small muted">(Attending Physician)</span>
                  </button>
                </div>
              </div>

              <form id="loginForm">
                <input type="hidden" id="login_role" value="nurse">
                <div class="field" style="margin-bottom:1.1rem;">
                  <label for="login_user">Staff Name or Medical ID</label>
                  <input id="login_user" value="Nurse Elena Vance" placeholder="e.g. Nurse Elena Vance" required>
                </div>
                <div class="field" style="margin-bottom:1.2rem;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <label for="login_pass">Clinic Access Password</label>
                    <span class="small muted">Demo: any key</span>
                  </div>
                  <input type="password" id="login_pass" value="demo123" placeholder="Enter password" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%;font-size:1rem;padding:0.85rem;">Sign In to Clinic Dashboard &rarr;</button>
              </form>
            `}

            <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--gray-200);text-align:center;">
              <span class="small muted" style="display:block;margin-bottom:0.5rem;">Are you a student? No login required.</span>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <a href="mainpage.html" class="btn btn-outline btn-sm" style="flex:1;">Student Portal</a>
                <a href="track.html" class="btn btn-outline btn-sm" style="flex:1;">Track Request</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const form = document.getElementById('loginForm');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const username = document.getElementById('login_user').value;
      const role = document.getElementById('login_role').value;
      const user = Store.loginUser(username, role);
      if (user.role === 'admin') {
        Store.setFlashToast('success', `Signed in as ${user.name}. Admin Control Center ready.`);
        global.location.href = 'admin-console.html';
      } else {
        Store.setFlashToast('success', `Logged in as Clinic Staff: ${user.name}. Clinic Dashboard active.`);
        global.location.href = 'admin.html';
      }
    });
  }

  // =========================================================================
  // GLOBAL HELPER HANDLERS USED BY INLINE ATTRIBUTES
  // =========================================================================
  global.selectUrgency = function (level) {
    document.querySelectorAll('.urg-option').forEach(el => el.classList.remove('selected-low', 'selected-med', 'selected-high'));
    const map = { Low: 'low', Medium: 'med', High: 'high' };
    const opt = document.getElementById(`opt-${map[level] || 'med'}`);
    if (opt) {
      opt.classList.add(`selected-${map[level] || 'med'}`);
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    }
  };

  global.setLocation = function (loc) {
    const el = document.getElementById('location');
    if (el) el.value = loc;
  };

  global.toggleNeededItem = function (itemLabel) {
    const inp = document.getElementById('needed_items');
    if (!inp) return;
    const parts = inp.value
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const idx = parts.findIndex(p => p.toLowerCase() === itemLabel.toLowerCase());
    if (idx >= 0) {
      parts.splice(idx, 1);
    } else {
      parts.push(itemLabel);
    }
    inp.value = parts.join(', ');
  };

  global.quickSelectConcern = function (issue, urgency, symptoms) {
    UI.setSelectOrOtherValue('issue', 'issueOtherWrap', 'issue_other', issue);
    const symptomsEl = document.getElementById('symptoms');
    if (symptomsEl) symptomsEl.value = symptoms;
    global.selectUrgency(urgency);
  };

  global.updateUrgencyRecommendation = function (issue) {
    if (issue === 'Breathing concern' || issue === 'Allergic reaction') global.selectUrgency('High');
    else if (issue === 'Injury' || issue === 'Pain') global.selectUrgency('Medium');
  };

  global.detectLocation = function () {
    const locInput = document.getElementById('location');
    if (!locInput) return;
    if (navigator.geolocation) {
      locInput.value = 'Locating campus coordinates...';
      navigator.geolocation.getCurrentPosition(
        pos => {
          locInput.value = `Campus Geolocation • [${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}]`;
        },
        () => {
          locInput.value = 'Main Campus • Student Pavilion (GPS fallback)';
        },
        { timeout: 5000 }
      );
    } else {
      locInput.value = 'Main Campus • Student Pavilion';
    }
  };

  global.fillSampleForm = function (type) {
    if (type === 'asthma') {
      document.getElementById('first_name').value = 'Jordan';
      document.getElementById('middle_initial').value = 'A.';
      document.getElementById('last_name').value = 'Miller';
      document.getElementById('student_phone').value = '(555) 723-9941';
      document.getElementById('student_email').value = 'jordan.miller@gmail.com';
      UI.setSelectOrOtherValue('issue', 'issueOtherWrap', 'issue_other', 'Breathing concern');
      document.getElementById('location').value = 'Science Complex • 3rd Floor Lab 302';
      document.getElementById('symptoms').value = 'Experiencing sudden shortness of breath and wheezing after chemical lab. Inhaler is in dormitory.';
      document.getElementById('needed_items').value = 'Asthma Inhaler / Nebulizer, Portable Oxygen Kit';
      document.getElementById('details').value = 'Lab instructor is present. Please bring emergency nebulizer.';
      global.selectUrgency('High');
    } else if (type === 'injury') {
      document.getElementById('first_name').value = 'Casey';
      document.getElementById('middle_initial').value = '';
      document.getElementById('last_name').value = 'Brooks';
      document.getElementById('student_phone').value = '(555) 431-8890';
      document.getElementById('student_email').value = 'casey.brooks@gmail.com';
      UI.setSelectOrOtherValue('issue', 'issueOtherWrap', 'issue_other', 'Injury');
      document.getElementById('location').value = 'Campus Recreation • Gymnasium Court B';
      document.getElementById('symptoms').value = 'Severe ankle sprain from landing awkwardly. Ankle is rapidly swelling and unable to bear any weight.';
      document.getElementById('needed_items').value = 'Ice Pack / Cold Compress, Wheelchair / Crutches';
      document.getElementById('details').value = 'Sitting on bench by court entrance. Need cold compress and wheelchair.';
      global.selectUrgency('Medium');
    }
    if (typeof global.updateFormReview === 'function') global.updateFormReview();
    UI.showToast('info', 'Sample details filled across all 3 steps.');
  };

  global.filterHistory = function (filter) {
    historyFilter = filter;
    renderHistory();
  };

  global.searchHistoryList = function (val) {
    historySearch = (val || '').toLowerCase().trim();
    renderHistory();
    const inp = document.getElementById('historySearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  global.historyFilterReset = function () {
    historyFilter = 'all';
    historySearch = '';
    renderHistory();
  };

  global.searchAdminTable = function (val) {
    adminSearch = (val || '').toLowerCase().trim();
    renderAdmin();
    const inp = document.getElementById('adminTableSearch');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  global.filterAdminTableSelect = function (status) {
    adminStatusFilter = status;
    renderAdmin();
  };

  global.filterAdminTableUrgency = function (urgency) {
    adminUrgencyFilter = urgency;
    renderAdmin();
  };

  global.filterTableByStatus = function (status) {
    adminStatusFilter = status;
    renderAdmin();
  };

  global.filterTableByUrgency = function (urgency) {
    adminUrgencyFilter = urgency;
    renderAdmin();
  };

  global.saveRowStatus = function (id) {
    const sel = document.getElementById(`status-sel-${id}`);
    if (!sel) return;
    const prevReq = Store.getRequestById(id);
    const prevStatus = prevReq ? prevReq.status : '';
    Store.updateRequestStatus(id, sel.value);
    UI.showToast('info', `Request ${id} status updated to "${sel.value}".`);
    UI.triggerRefresh();
    UI.notifyCompletionEmailIfNeeded(id, prevStatus, sel.value);
  };

  global.handleResetDemo = function () {
    if (confirm('Reset all requests, staff, equipment, and notifications back to initial demo defaults?')) {
      Store.resetDemoData();
      UI.showToast('info', 'All demo records reset to verified defaults.');
      UI.triggerRefresh();
    }
  };

  global.searchStaffTable = function (val) {
    staffSearch = (val || '').toLowerCase().trim();
    renderStaff();
    const inp = document.getElementById('staffSearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  global.filterStaffRole = function (role) {
    staffRoleFilter = role;
    renderStaff();
  };

  global.filterStaffTableStatus = function (status) {
    staffStatusFilter = status;
    renderStaff();
  };

  global.clearStaffFilters = function () {
    staffSearch = '';
    staffRoleFilter = 'all';
    staffStatusFilter = 'all';
    renderStaff();
  };

  global.changeStaffStatus = function (id, status) {
    Store.updateStaffStatus(id, status);
    UI.showToast('info', `Staff duty status updated to "${status}".`);
    UI.triggerRefresh();
  };

  global.searchEquipmentTable = function (val) {
    eqSearch = (val || '').toLowerCase().trim();
    renderEquipment();
    const inp = document.getElementById('equipmentSearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  global.filterEquipmentCategory = function (cat) {
    eqCategoryFilter = cat;
    renderEquipment();
  };

  global.filterEquipmentTableStatus = function (status) {
    eqStatusFilter = status;
    renderEquipment();
  };

  global.handleReturnEquipment = function (id) {
    Store.returnEquipment(id);
    UI.showToast('info', 'Equipment returned to active station inventory.');
    UI.triggerRefresh();
  };

  global.fillStaff = function (name, role) {
    const u = document.getElementById('login_user');
    const r = document.getElementById('login_role');
    if (u) u.value = name;
    if (r) r.value = role;
  };

  // =========================================================================
  // 9. TRACK REQUEST VIEW (Student Tracking by Assigned Code)
  // =========================================================================
  function renderTrack() {
    const main = document.getElementById('app-main');
    if (!main) return;

    const allReqs = Store.getRequests();
    const activeCode = (trackCode || '').trim();
    const found = activeCode ? Store.getRequestByCode(activeCode) : null;

    let progressPct = 0;
    let staffMatch = null;
    if (found) {
      const doneSteps = (found.timeline || []).filter(s => s.done).length;
      const totalSteps = Math.max(1, (found.timeline || []).length);
      progressPct = found.status === 'Cancelled' ? 100 : Math.round((doneSteps / totalSteps) * 100);
      if (found.assigned_to) {
        staffMatch = Store.getStaff().find(s => found.assigned_to.includes(s.full_name)) || null;
      }
    }

    const sampleCodes = allReqs.slice(0, 4).map(r => r.id);

    main.innerHTML = `
      <div class="page-head">
        <div>
          <div class="eyebrow">Student Request Tracker</div>
          <h1>Track Medical Assistance Progress</h1>
          <p class="muted" style="margin:0;">Enter the assigned request code given after submission to view live nurse triage, ETA, and care steps.</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;" class="no-print">
          ${found ? `<button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon('printer', '', 15)} Print Status</button>` : ''}
          <a class="btn btn-primary btn-sm" href="form.html">${icon('plus', '', 15)} New Request</a>
          <a class="btn btn-outline btn-sm" href="mainpage.html">&larr; Student Portal</a>
        </div>
      </div>

      <!-- Tracking Code & QR Scanner Lookup Card -->
      <section class="card" style="margin-bottom:1.5rem;padding:1.4rem;">
        <form id="trackLookupForm" style="display:flex;gap:0.75rem;flex-wrap:wrap;align-items:flex-end;">
          <div class="field" style="flex:1;min-width:240px;">
            <label for="trackCodeInput">Assigned Tracking Code</label>
            <input id="trackCodeInput" value="${h(activeCode)}" placeholder="Type tracking code (e.g. MA-2026-1051)" style="font-family:monospace;font-weight:700;letter-spacing:0.03em;" required>
          </div>
          <button type="submit" class="btn btn-primary" style="height:44px;">${icon('search', '', 16)} Track Request</button>
          <button type="button" class="btn ${qrScannerOpen ? 'btn-dark' : 'btn-outline'}" style="height:44px;" onclick="toggleTrackQrScanner()">${icon('qr', '', 16)} ${qrScannerOpen ? 'Close QR Scanner' : 'Scan QR Code'}</button>
          <button type="button" class="btn btn-outline" style="height:44px;" onclick="UI.triggerRefresh()">${icon('refresh', '', 15)} Refresh</button>
        </form>
        ${qrScannerOpen ? `
          <div class="qr-scanner-panel" id="qrScannerPanel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
              <div>
                <strong style="color:var(--navy);font-size:0.92rem;">Scan Tracking QR Code</strong>
                <div class="small muted">Use your device camera or upload a saved QR code image to load your request instantly.</div>
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" onclick="startLiveQrCamera()">${icon('camera', '', 14)} Use Camera</button>
                <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                  ${icon('download', '', 14)} Upload QR Image
                  <input type="file" accept="image/*" style="display:none;" onchange="handleQrImageUpload(event)">
                </label>
              </div>
            </div>
            <div id="qrCameraContainer" class="qr-video-wrap" style="display:none;">
              <video id="qrScannerVideo" autoplay playsinline muted></video>
            </div>
            <div id="qrScannerStatus" class="small muted" style="margin-top:0.55rem;text-align:center;"></div>
          </div>
        ` : ''}
        ${sampleCodes.length > 0 ? `
          <div class="chips" style="margin-top:0.85rem;align-items:center;">
            <span class="small muted" style="font-weight:600;">Recent codes:</span>
            ${sampleCodes.map(c => `
              <span class="chip" style="font-family:monospace;${found && found.id === c ? 'border-color:var(--primary);color:var(--primary);background:var(--primary-soft);' : ''}" onclick="lookupTrackCode('${h(c)}')">${h(c)}</span>
            `).join('')}
          </div>
        ` : ''}
      </section>

      ${found ? `
        <div class="grid cols">
          <!-- Left: Progress Bar + Live Timeline -->
          <section class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">
              <div>
                <span class="small muted">ASSIGNED TRACKING CODE</span>
                <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <h2 style="margin:0;font-family:monospace;">${h(found.id)}</h2>
                  <button type="button" class="btn btn-outline btn-sm" style="padding:0.2rem 0.5rem;font-size:0.74rem;" onclick="copyToClipboard('${h(found.id)}')">${icon('clipboard', '', 12)} Copy</button>
                </div>
              </div>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                ${UI.urgencyBadge(found.urgency)}
                ${UI.badge(found.status)}
              </div>
            </div>

            <!-- Visual Progress Bar -->
            <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:12px;padding:1rem;margin-bottom:1.25rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;font-weight:700;margin-bottom:0.45rem;">
                <span>Overall Response Progress</span>
                <span style="color:${found.status === 'Cancelled' ? 'var(--gray-500)' : (found.status === 'Completed' ? 'var(--green)' : 'var(--primary)')};">
                  ${found.status === 'Cancelled' ? 'Cancelled' : `${progressPct}% Complete`}
                </span>
              </div>
              <div class="stock-bar" style="height:10px;">
                <div class="stock-fill ${found.status === 'Completed' ? 'good' : (found.status === 'Cancelled' ? 'danger' : 'warning')}" style="width:${progressPct}%;background:${found.status === 'Completed' ? 'var(--green)' : (found.status === 'Cancelled' ? 'var(--gray-400)' : 'var(--primary)')};"></div>
              </div>
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-top:0.6rem;font-size:0.8rem;color:var(--gray-600);">
                <span>Submitted: <strong>${h(found.created)}</strong></span>
                <span>Estimated ETA: <strong style="color:var(--navy);">${h(found.eta || 'Updating...')}</strong></span>
              </div>
            </div>

            <h3 style="margin:0 0 0.75rem;">Step-by-Step Progress</h3>
            <div class="timeline">
              ${found.timeline.map(step => `
                <div class="step ${step.done ? 'done' : ''}">
                  <span class="dot"></span>
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
                      <strong style="font-size:0.9rem;color:var(--navy);">${h(step.title)}</strong>
                      <span class="step-time">${h(step.time)}</span>
                    </div>
                    <p>${h(step.desc)}</p>
                  </div>
                </div>
              `).join('')}
            </div>

            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:1.25rem;padding-top:1rem;border-top:1px solid var(--gray-200);">
              <button type="button" class="btn btn-outline btn-sm" onclick="openNoteModal('${h(found.id)}')">${icon('note', '', 14)} Add Update Note</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="copyTrackShareLink('${h(found.id)}')">${icon('clipboard', '', 14)} Copy Tracking Link</button>
              ${found.status !== 'Completed' && found.status !== 'Cancelled' ? `
                <button type="button" class="btn btn-outline-danger btn-sm" onclick="openCancelModal('${h(found.id)}')">${icon('x', '', 14)} Cancel Request</button>
              ` : ''}
            </div>
          </section>

          <!-- Right: Incident Details, Responder Card & Clinic Notes -->
          <div style="display:flex;flex-direction:column;gap:1.25rem;">
            <section class="card">
              <h3 style="margin:0 0 0.85rem;">Request Summary</h3>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.85rem;font-size:0.86rem;">
                <div>
                  <span class="muted small" style="display:block;">Requester</span>
                  <strong>${h(found.student_name)}</strong>
                </div>
                <div>
                  <span class="muted small" style="display:block;">Contact Phone</span>
                  <strong>${h(found.student_phone)}</strong>
                </div>
                <div style="grid-column:1 / -1;">
                  <span class="muted small" style="display:block;">Gmail Address</span>
                  <strong>${h(found.student_email || 'Not provided')}</strong>
                </div>
                <div style="grid-column:1 / -1;">
                  <span class="muted small" style="display:block;">Primary Concern</span>
                  <strong>${h(found.issue)}</strong>
                </div>
                <div style="grid-column:1 / -1;">
                  <span class="muted small" style="display:block;">Campus Location</span>
                  <strong>${icon('location', '', 13)} ${h(found.location)}</strong>
                </div>
                <div style="grid-column:1 / -1;">
                  <span class="muted small" style="display:block;">Medicine / Equipment Needed</span>
                  <strong style="color:${found.needed_items ? 'var(--primary)' : 'var(--gray-500)'};">
                    ${found.needed_items ? `${icon('package', '', 13)} ${h(found.needed_items)}` : 'None specified'}
                  </strong>
                </div>
                <div style="grid-column:1 / -1;">
                  <span class="muted small" style="display:block;">Details &amp; Symptoms</span>
                  <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:8px;padding:0.65rem;margin-top:0.25rem;">
                    ${h(found.details || found.issue)}
                  </div>
                </div>
              </div>
            </section>

            <section class="card">
              <h3 style="margin:0 0 0.75rem;">Scannable QR Code &amp; Gmail Report</h3>
              <div style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap;">
                <div class="qr-box">
                  ${global.MedAlertQR ? global.MedAlertQR.renderSvg(Store.getTrackUrl(found.id), 120) : ''}
                  <span style="font-size:0.68rem;font-weight:700;font-family:monospace;color:var(--navy);">${h(found.id)}</span>
                </div>
                <div style="flex:1;min-width:190px;display:flex;flex-direction:column;gap:0.5rem;">
                  <p class="small muted" style="margin:0;">Scan with any camera/scanner site to open this tracker directly.</p>
                  <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline btn-sm" onclick="downloadTrackQrPng('${h(found.id)}')">${icon('download', '', 14)} Download QR (.png)</button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertUI.sendViaGmail('${h(found.id)}', false)">${icon('mail', '', 14)} Send via Gmail</button>
                  </div>
                  ${found.status === 'Completed' ? `
                    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;padding-top:0.25rem;">
                      <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.downloadCompletedPdf('${h(found.id)}')">${icon('file-text', '', 14)} Download PDF</button>
                      <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.sendViaGmail('${h(found.id)}', true)">${icon('mail', '', 14)} Send PDF via Gmail</button>
                    </div>
                  ` : `
                    <span class="badge pending" style="align-self:flex-start;">PDF report unlocks only when Completed</span>
                  `}
                </div>
              </div>
            </section>

            <section class="card">
              <h3 style="margin:0 0 0.75rem;">Assigned Nurse / Responder</h3>
              ${found.assigned_to ? `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:0.9rem;">
                  <div>
                    <div style="font-weight:700;color:var(--navy);font-size:0.95rem;">${icon('doctor', '', 15)} ${h(found.assigned_to)}</div>
                    ${staffMatch ? `<div class="small muted" style="margin-top:0.2rem;">${h(staffMatch.responder_type.replace(/_/g, ' '))} &bull; ${h(staffMatch.phone)}</div>` : ''}
                  </div>
                  ${found.eta ? `<span class="badge info">ETA: ${h(found.eta)}</span>` : ''}
                </div>
              ` : `
                <div class="small muted" style="background:var(--amber-bg);border:1px solid var(--amber-border);border-radius:10px;padding:0.85rem;color:#92400E;">
                  Clinic triage desk is reviewing your request and assigning the nearest available nurse or responder.
                </div>
              `}
            </section>

            <section class="card">
              <h3 style="margin:0 0 0.75rem;">Clinic &amp; Triage Notes</h3>
              ${found.notes && found.notes.length > 0 ? `
                <div style="display:flex;flex-direction:column;gap:0.6rem;">
                  ${found.notes.map(n => `
                    <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:8px;padding:0.65rem 0.85rem;font-size:0.82rem;">
                      <div style="display:flex;justify-content:space-between;font-weight:700;color:var(--gray-700);">
                        <span>${h(n.by)}</span>
                        <span class="small muted">${h(n.time)}</span>
                      </div>
                      <div style="margin-top:0.2rem;color:var(--gray-800);">${h(n.text)}</div>
                    </div>
                  `).join('')}
                </div>
              ` : `<p class="small muted" style="margin:0;">No notes logged yet.</p>`}
            </section>
          </div>
        </div>
      ` : `
        <section class="card" style="text-align:center;padding:3rem 1.5rem;">
          <div style="margin-bottom:0.75rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('search', '', 42)}</div>
          <h2 style="margin:0 0 0.35rem;">${activeCode ? `No Request Found for "${h(activeCode)}"` : 'Enter Your Assigned Tracking Code'}</h2>
          <p class="muted small" style="max-width:460px;margin:0 auto 1.25rem;">
            ${activeCode
              ? 'Double-check the assigned code from your submission confirmation screen (for example <strong style="font-family:monospace;">MA-2026-1051</strong>), or submit a new request.'
              : 'Enter the assigned code provided when you submitted your medical assistance request (or select a sample code above) to view live progress.'}
          </p>
          <a class="btn btn-primary btn-sm" href="form.html">${icon('plus', '', 14)} Submit Medical Request</a>
        </section>
      `}
    `;

    const lookupForm = document.getElementById('trackLookupForm');
    if (lookupForm) {
      lookupForm.addEventListener('submit', e => {
        e.preventDefault();
        trackCode = document.getElementById('trackCodeInput').value.trim();
        renderTrack();
      });
    }
  }

  // =========================================================================
  // 10. ADMIN USER CONSOLE (Full Admin Management Hub)
  // =========================================================================
  function renderAdminConsole() {
    const main = document.getElementById('app-main');
    if (!main) return;
    if (!Store.isAdmin()) { renderAuthGate('admin'); return; }

    const metrics = Store.getMetrics();
    const staffList = Store.getStaff();
    const staffStats = Store.getStaffStats();
    const eqList = Store.getEquipment();
    const eqStats = Store.getEquipmentStats();
    const allReqs = Store.getRequests();
    const pendingReassigns = Store.getPendingReassignments();
    const accounts = Store.getAccounts();
    const activeStatuses = ['Ongoing', 'Responder assigned', 'En route'];
    const activeReqs = allReqs.filter(r => activeStatuses.includes(r.status));

    const filteredHistory = allReqs.filter(r => {
      if (consoleHistoryFilter === 'active' && !activeStatuses.includes(r.status)) return false;
      if (consoleHistoryFilter !== 'all' && consoleHistoryFilter !== 'active' && r.status !== consoleHistoryFilter) return false;
      if (consoleUrgencyFilter !== 'all' && r.urgency !== consoleUrgencyFilter) return false;
      if (consoleHistorySearch) {
        const hay = `${r.id} ${r.student_name} ${r.student_phone} ${r.issue} ${r.location} ${r.needed_items || ''} ${r.assigned_to || ''}`.toLowerCase();
        if (!hay.includes(consoleHistorySearch)) return false;
      }
      return true;
    });

    const filteredAccounts = accounts.filter(a => {
      if (!consoleAccountSearch) return true;
      const hay = `${a.full_name} ${a.email} ${a.role} ${a.campus_id} ${a.phone}`.toLowerCase();
      return hay.includes(consoleAccountSearch);
    });

    let tabBody = '';

    if (adminConsoleTab === 'progress') {
      const pendingApprovalsHtml = pendingReassigns.length > 0 ? `
        <div class="card" style="padding:1.1rem 1.25rem;margin-bottom:1.1rem;border:1px solid #FDE68A;background:#FFFBEB;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.75rem;flex-wrap:wrap;">
            <div>
              <h2 style="margin:0;color:#92400E;font-size:1.05rem;">Pending Nurse Reassignment Approvals (${pendingReassigns.length})</h2>
              <p class="small" style="margin:0.15rem 0 0;color:#78350F;">Staff-requested reassignments remain inactive until Admin validates the reason and approves.</p>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.65rem;">
            ${pendingReassigns.map(r => {
              const pr = r.pending_reassignment;
              return `
                <div style="background:white;border:1px solid #FDE68A;border-radius:10px;padding:0.85rem 1rem;display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                  <div style="min-width:220px;flex:1;">
                    <div style="font-size:0.86rem;font-weight:700;color:var(--navy);">
                      <span style="font-family:monospace;">${h(r.id)}</span> &mdash; ${h(r.student_name)} (${h(r.issue)})
                    </div>
                    <div style="font-size:0.8rem;color:var(--gray-700);margin-top:0.2rem;">
                      <strong>${h(pr.current_assigned || 'Unassigned')}</strong> &rarr; <strong style="color:var(--primary);">${h(pr.requested_to)}</strong>
                      <span class="small muted">(${h(pr.requested_by || 'Staff')}, ${h(pr.requested_time || '')})</span>
                    </div>
                    <div style="font-size:0.8rem;color:#92400E;margin-top:0.2rem;">
                      <strong>Reason:</strong> ${h(pr.reason)}
                    </div>
                  </div>
                  <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline btn-sm" onclick="showRequestModal('${h(r.id)}')">${icon('eye', '', 14)} View All Info</button>
                    <button type="button" class="btn btn-primary btn-sm" onclick="handleApproveReassignment('${h(r.id)}')">${icon('check', '', 14)} Approve</button>
                    <button type="button" class="btn btn-outline-danger btn-sm" onclick="handleRejectReassignment('${h(r.id)}')">${icon('x', '', 14)} Decline</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      tabBody = `
        ${pendingApprovalsHtml}
        ${buildAdminAnalyticsHtml(allReqs)}
        <div class="card" style="padding:1.25rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h2 style="margin:0;">Active Request Progress Monitor</h2>
              <p class="small muted" style="margin:0.2rem 0 0;">Real-time progress, nurse assignments, requested medicine/equipment, and quick stage controls.</p>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <a href="form.html" class="btn btn-primary btn-sm">${icon('plus', '', 14)} New Request</a>
              <button type="button" class="btn btn-outline btn-sm" onclick="switchAdminConsoleTab('history')">View All History (${allReqs.length})</button>
            </div>
          </div>

          ${activeReqs.length === 0 ? `
            <div style="text-align:center;padding:2.5rem 1rem;color:var(--gray-500);">
              <div style="margin-bottom:0.5rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('check', '', 40)}</div>
              <strong style="color:var(--navy);display:block;">All Requests Resolved</strong>
              <p class="small muted">No active ongoing or en-route cases right now.</p>
            </div>
          ` : `
            <div class="monitor-grid">
              ${activeReqs.map(r => {
                const done = (r.timeline || []).filter(s => s.done).length;
                const total = Math.max(1, (r.timeline || []).length);
                const pct = Math.round((done / total) * 100);
                return `
                  <article class="monitor-card">
                    <div class="monitor-card-head">
                      <div style="min-width:0;">
                        <span class="rid" style="font-family:monospace;">${h(r.id)}</span>
                        <h3 class="monitor-card-title">${h(r.student_name)}</h3>
                        <div class="small" style="font-weight:600;color:var(--gray-700);margin-bottom:0.2rem;">${h(r.issue)}</div>
                        <div class="small muted">${icon('location', '', 12)} ${h(r.location)}</div>
                      </div>
                      <div class="monitor-card-badges">
                        ${UI.urgencyBadge(r.urgency)}
                        ${UI.badge(r.status)}
                      </div>
                    </div>

                    ${r.needed_items ? `
                      <div style="background:var(--primary-soft);border:1px solid var(--primary-border);border-radius:8px;padding:0.45rem 0.7rem;font-size:0.78rem;color:var(--primary);font-weight:600;">
                        ${icon('package', '', 13)} Requested: ${h(r.needed_items)}
                      </div>
                    ` : ''}

                    <div>
                      <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:600;margin-bottom:0.3rem;color:var(--gray-700);">
                        <span>Progress (${done}/${total} steps)</span>
                        <span>${pct}% &bull; ETA: ${h(r.eta || 'TBD')}</span>
                      </div>
                      <div class="stock-bar"><div class="stock-fill good" style="width:${pct}%;background:var(--primary);"></div></div>
                    </div>

                    <div style="font-size:0.82rem;color:var(--gray-700);">
                      <strong>Assigned Responder:</strong> ${h(r.assigned_to || 'Awaiting Admin Validation')}
                    </div>

                    ${r.pending_reassignment ? `
                      <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;padding:0.45rem 0.7rem;font-size:0.78rem;color:#92400E;">
                        <strong>Reassign Request:</strong> &rarr; ${h(r.pending_reassignment.requested_to)}<br>
                        <span style="color:#78350F;">Reason: ${h(r.pending_reassignment.reason)}</span>
                      </div>
                    ` : ''}

                    <div class="monitor-card-footer">
                      <button type="button" class="btn btn-outline btn-sm" onclick="showRequestModal('${h(r.id)}')">
                        ${icon('eye', '', 14)} View All Info
                      </button>
                      ${r.pending_reassignment ? `
                        <button type="button" class="btn btn-primary btn-sm" onclick="handleApproveReassignment('${h(r.id)}')">
                          ${icon('check', '', 14)} Approve Reassign
                        </button>
                      ` : (!r.assigned_to ? `
                        <button type="button" class="btn btn-primary btn-sm" onclick="openAssignModal('${h(r.id)}')">
                          ${icon('doctor', '', 14)} Assign &amp; Validate
                        </button>
                      ` : `
                        <button type="button" class="btn btn-primary btn-sm" onclick="quickAdvanceStatus('${h(r.id)}', 'Completed')">
                          ${icon('check', '', 14)} Complete
                        </button>
                      `)}
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    } else if (adminConsoleTab === 'nurses') {
      tabBody = `
        <div class="card" style="padding:1.25rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h2 style="margin:0;">Manage Nurses &amp; Medical Responders</h2>
              <p class="small muted" style="margin:0.2rem 0 0;">Add nurses, update contact/badge info, toggle duty availability, and inspect active assignments.</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="openAddStaffModal()">${icon('plus', '', 14)} Add Nurse / Responder</button>
          </div>
          <div class="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Nurse / Responder</th>
                  <th>Badge</th>
                  <th>Specialty</th>
                  <th>Duty Status</th>
                  <th>Active Case</th>
                  <th style="text-align:right;">Manage</th>
                </tr>
              </thead>
              <tbody>
                ${staffList.map(st => {
                  const avail = st.availability || 'available';
                  const availLabel = avail.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                  const roleLabel = (st.responder_type || 'nurse').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                  return `
                    <tr>
                      <td>
                        <div style="font-weight:700;color:var(--navy);">${h(st.full_name)}</div>
                        <div class="small muted">${h(st.email)} &bull; ${h(st.phone)}</div>
                      </td>
                      <td><span style="font-family:monospace;font-weight:700;background:var(--gray-100);padding:0.2rem 0.45rem;border-radius:6px;">#${h(st.badge_number || '0')}</span></td>
                      <td><span class="badge info">${h(roleLabel)}</span></td>
                      <td><span class="avail-badge avail-${h(avail)}"><span class="avail-dot"></span>${h(availLabel)}</span></td>
                      <td>${st.active_assignment ? `<span style="color:var(--primary);font-weight:600;font-size:0.82rem;">${h(st.active_assignment)}</span>` : '<span class="small muted">Standby</span>'}</td>
                      <td style="text-align:right;">
                        <div style="display:inline-flex;gap:0.35rem;align-items:center;">
                          <select onchange="changeStaffStatus(${st.responder_id}, this.value)" style="padding:0.28rem 0.5rem;border-radius:6px;font-size:0.78rem;border:1px solid var(--gray-300);">
                            <option value="available" ${avail === 'available' ? 'selected' : ''}>Available</option>
                            <option value="busy" ${avail === 'busy' ? 'selected' : ''}>Busy</option>
                            <option value="off_duty" ${avail === 'off_duty' ? 'selected' : ''}>Off Duty</option>
                          </select>
                          <button type="button" class="btn btn-outline btn-sm" onclick="openEditStaffModal(${st.responder_id})" title="Edit / Delete Nurse">${icon('edit', '', 14)} Edit</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (adminConsoleTab === 'history') {
      tabBody = `
        <div class="card" style="padding:1.25rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h2 style="margin:0;">Complete History Records &amp; Incident Information</h2>
              <p class="small muted" style="margin:0.2rem 0 0;">Search, inspect, edit, print, or export medical assistance records &amp; database backups.</p>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;" class="no-print">
              <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon('printer', '', 14)} Print Report</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="exportConsoleHistorySql()">${icon('download', '', 14)} Export SQL (.sql)</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="exportConsoleHistoryExcel()">${icon('download', '', 14)} Export Excel (.xlsx)</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertStore.exportFullJsonBackup()">${icon('download', '', 14)} Export JSON</button>
            </div>
          </div>

          <div class="filter-bar">
            <div class="filter-search">
              <span class="search-icon">${icon('search', '', 16)}</span>
              <input type="text" id="consoleHistorySearchInput" value="${h(consoleHistorySearch)}" placeholder="Search by tracking code, student, phone, location, medicine, or nurse..." oninput="searchConsoleHistory(this.value)">
            </div>
            <select onchange="filterConsoleHistoryStatus(this.value)" style="width:auto;min-width:140px;padding:0.55rem 0.8rem;">
              <option value="all" ${consoleHistoryFilter === 'all' ? 'selected' : ''}>All Statuses</option>
              <option value="active" ${consoleHistoryFilter === 'active' ? 'selected' : ''}>Active Only</option>
              <option value="Ongoing" ${consoleHistoryFilter === 'Ongoing' ? 'selected' : ''}>Ongoing</option>
              <option value="Responder assigned" ${consoleHistoryFilter === 'Responder assigned' ? 'selected' : ''}>Responder assigned</option>
              <option value="En route" ${consoleHistoryFilter === 'En route' ? 'selected' : ''}>En route</option>
              <option value="Completed" ${consoleHistoryFilter === 'Completed' ? 'selected' : ''}>Completed</option>
              <option value="Cancelled" ${consoleHistoryFilter === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
            <select onchange="filterConsoleUrgency(this.value)" style="width:auto;min-width:130px;padding:0.55rem 0.8rem;">
              <option value="all" ${consoleUrgencyFilter === 'all' ? 'selected' : ''}>All Urgency</option>
              <option value="High" ${consoleUrgencyFilter === 'High' ? 'selected' : ''}>High Urgency</option>
              <option value="Medium" ${consoleUrgencyFilter === 'Medium' ? 'selected' : ''}>Medium Urgency</option>
              <option value="Low" ${consoleUrgencyFilter === 'Low' ? 'selected' : ''}>Low Urgency</option>
            </select>
          </div>

          <div class="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Tracking Code</th>
                  <th>Student Info</th>
                  <th>Concern, Location &amp; Items</th>
                  <th>Urgency / Status</th>
                  <th>Assigned Nurse</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filteredHistory.length === 0 ? `
                  <tr><td colspan="6" style="text-align:center;padding:2.5rem;color:var(--gray-500);">No matching incident records found.</td></tr>
                ` : filteredHistory.map(r => `
                  <tr>
                    <td>
                      <strong style="font-family:monospace;color:var(--navy);">${h(r.id)}</strong>
                      <div class="small muted">${h(r.created)}</div>
                    </td>
                    <td>
                      <strong>${h(r.student_name)}</strong>
                      <div class="small muted">${h(r.student_phone)}</div>
                    </td>
                    <td>
                      <strong>${h(r.issue)}</strong>
                      <div class="small muted">${icon('location', '', 12)} ${h(r.location)}</div>
                      ${r.needed_items ? `<div class="small" style="color:var(--primary);font-weight:600;">${icon('package', '', 12)} ${h(r.needed_items)}</div>` : ''}
                    </td>
                    <td>
                      <div style="display:flex;flex-direction:column;gap:0.25rem;align-items:flex-start;">
                        ${UI.urgencyBadge(r.urgency)}
                        ${UI.badge(r.status)}
                      </div>
                    </td>
                    <td>
                      ${r.assigned_to ? `<span style="font-size:0.82rem;font-weight:600;">${h(r.assigned_to)}</span>` : '<span class="small muted">Unassigned</span>'}
                    </td>
                    <td>
                      <button type="button" class="btn btn-outline btn-sm" onclick="showRequestModal('${h(r.id)}')" title="View Entire Request Details">
                        ${icon('eye', '', 14)} View All Info
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (adminConsoleTab === 'equipment') {
      tabBody = `
        <div class="card" style="padding:1.25rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h2 style="margin:0;">Medical Equipment &amp; Supplies Control</h2>
              <p class="small muted" style="margin:0.2rem 0 0;">Edit inventory quantities, check out kits to responders, or trigger restock alerts.</p>
            </div>
            <div style="display:flex;gap:0.5rem;">
              <button type="button" class="btn btn-outline btn-sm" onclick="openRequestSuppliesModal()">${icon('package', '', 14)} Request Supplies</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="openAddEquipmentModal()">${icon('plus', '', 14)} Add Item</button>
            </div>
          </div>
          <div class="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Equipment / Supply</th>
                  <th>Station</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${eqList.map(eq => `
                  <tr>
                    <td><strong style="font-family:monospace;">${h(eq.equipment_code)}</strong></td>
                    <td>
                      <strong>${h(eq.name)}</strong>
                      <div class="small muted">${h(eq.category)}</div>
                    </td>
                    <td>${h(eq.location)}</td>
                    <td><strong>${eq.quantity}</strong> <span class="small muted">/ min ${eq.minimum_quantity}</span></td>
                    <td><span class="badge ${eq.status === 'Available' ? 'done' : (eq.status === 'In Use' ? 'info' : 'urg-high')}">${h(eq.status)}</span></td>
                    <td>
                      <div class="inline-actions">
                        ${eq.status === 'Available'
                          ? `<button type="button" class="btn btn-outline btn-sm" onclick="openCheckoutEquipmentModal(${eq.equipment_id}, '${h(eq.equipment_code)}', '${h(eq.name).replace(/'/g, "\\'")}')">Check Out</button>`
                          : (eq.status === 'In Use'
                            ? `<button type="button" class="btn btn-outline btn-sm" onclick="handleReturnEquipment(${eq.equipment_id})">Return</button>`
                            : `<button type="button" class="btn btn-outline-danger btn-sm" onclick="openRequestSuppliesModal('${h(eq.name).replace(/'/g, "\\'")}', '${h(eq.location).replace(/'/g, "\\'")}')">Restock</button>`)}
                        <button type="button" class="btn btn-outline btn-sm" onclick="openEditEquipmentModal(${eq.equipment_id})">${icon('edit', '', 14)} Edit</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      // 'users' tab
      tabBody = `
        <div class="card" style="padding:1.25rem;margin-bottom:1.25rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
            <div>
              <h2 style="margin:0;">Campus User Accounts Directory</h2>
              <p class="small muted" style="margin:0.2rem 0 0;">Manage students, nurses, responders, and administrator accounts.</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="openAccountModal()">${icon('plus', '', 14)} Add Campus User</button>
          </div>
          <div class="filter-bar">
            <div class="filter-search">
              <span class="search-icon">${icon('search', '', 16)}</span>
              <input type="text" id="consoleAcctSearchInput" value="${h(consoleAccountSearch)}" placeholder="Search users by name, email, campus ID, or role..." oninput="searchConsoleAccounts(this.value)">
            </div>
          </div>
          <div class="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>User Name</th>
                  <th>Campus / Badge ID</th>
                  <th>Role</th>
                  <th>Contact</th>
                  <th>Status</th>
                  <th style="text-align:right;">Manage</th>
                </tr>
              </thead>
              <tbody>
                ${filteredAccounts.length === 0 ? `
                  <tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--gray-500);">No matching accounts found.</td></tr>
                ` : filteredAccounts.map(a => `
                  <tr>
                    <td><strong>${h(a.full_name)}</strong></td>
                    <td><span style="font-family:monospace;background:var(--gray-100);padding:0.2rem 0.45rem;border-radius:6px;font-size:0.82rem;">${h(a.campus_id)}</span></td>
                    <td><span class="badge ${a.role === 'admin' ? 'urg-high' : (a.role === 'student' ? 'pending' : 'info')}">${h(a.role.toUpperCase())}</span></td>
                    <td>
                      <div class="small">${h(a.email)}</div>
                      <div class="small muted">${h(a.phone)}</div>
                    </td>
                    <td><span class="badge ${a.status === 'Active' ? 'done' : 'cancelled'}">${h(a.status)}</span></td>
                    <td style="text-align:right;">
                      <button type="button" class="btn btn-outline btn-sm" onclick="openAccountModal(${a.account_id})">${icon('edit', '', 14)} Edit</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card" style="padding:1.25rem;">
          <h3 style="margin:0 0 0.5rem;">System Data, Reports &amp; Database Backup</h3>
          <p class="small muted" style="margin:0 0 1rem;">Print clinic reports, export incidents as Excel (.xlsx), or download/restore the full database (.sql or .json) without any server database required.</p>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon('printer', '', 14)} Print Full Report</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertStore.exportSqlDatabase()">${icon('download', '', 14)} Export SQL (.sql)</button>
            <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertStore.exportRequestsExcel()">${icon('download', '', 14)} Export Excel (.xlsx)</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertStore.exportFullJsonBackup()">${icon('download', '', 14)} Export JSON Database (.json)</button>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              ${icon('refresh', '', 14)} Import JSON Database
              <input type="file" accept=".json,application/json" style="display:none;" onchange="handleImportJsonDb(event)">
            </label>
            <button type="button" class="btn btn-danger btn-sm" onclick="openSosModal()">${icon('siren', '', 14)} Trigger Test SOS</button>
            <button type="button" class="btn btn-outline-danger btn-sm" onclick="handleResetDemo()">${icon('refresh', '', 14)} Reset All Demo Data</button>
          </div>
        </div>
      `;
    }

    main.innerHTML = `
      <div class="print-only-header">
        <div>
          <strong style="font-size:1.15rem;">MedAlert — Administrator Report (${h(adminConsoleTab.toUpperCase())})</strong>
          <div style="font-size:0.8rem;color:#475569;">Total Incidents: ${metrics.total} &bull; Active: ${metrics.active} &bull; Staff: ${staffStats.total}</div>
        </div>
        <div style="font-size:0.8rem;color:#475569;">Printed ${new Date().toLocaleString()}</div>
      </div>

      <section class="dash">
        ${renderAdminSidebar('admin-console')}

        <section class="dashmain">
          <div class="dashhead">
            <div>
              <div class="eyebrow">Admin User Control Center</div>
              <h1 style="margin:0.2rem 0;">MedAlert Administration Hub</h1>
              <p class="muted" style="margin:0;">Manage nurses, monitor live request progress, inspect history records, and export reports &amp; databases.</p>
            </div>
            <div class="dash-actions">
              <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${icon('printer', '', 15)} Print Report</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertStore.exportSqlDatabase()">${icon('download', '', 15)} Export SQL (.sql)</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertStore.exportRequestsExcel()">${icon('download', '', 15)} Export Excel (.xlsx)</button>
            </div>
          </div>

          <div class="stats" style="margin:0 0 1.25rem;">
            <div class="stat" onclick="switchAdminConsoleTab('progress')">
              <strong style="color:var(--amber);">${metrics.active}</strong>
              <span>Active In Progress</span>
            </div>
            <div class="stat" onclick="switchAdminConsoleTab('nurses')">
              <strong style="color:var(--green);">${staffStats.available} / ${staffStats.total}</strong>
              <span>Nurses Available</span>
            </div>
            <div class="stat" onclick="switchAdminConsoleTab('history')">
              <strong>${metrics.total}</strong>
              <span>Total History Records</span>
            </div>
            <div class="stat" onclick="switchAdminConsoleTab('equipment')">
              <strong style="color:${eqStats.alert_count > 0 ? 'var(--primary)' : 'inherit'};">${eqStats.alert_count}</strong>
              <span>Supply Alerts</span>
            </div>
            <div class="stat" onclick="switchAdminConsoleTab('users')">
              <strong style="color:var(--blue);">${accounts.length}</strong>
              <span>Campus Users</span>
            </div>
          </div>

          <div class="pills" style="margin-bottom:1.25rem;">
            <button type="button" class="pill ${adminConsoleTab === 'progress' ? 'active' : ''}" onclick="switchAdminConsoleTab('progress')">
              ${icon('pulse', '', 14)} Live Progress <span class="pill-count">${activeReqs.length}</span>
            </button>
            <button type="button" class="pill ${adminConsoleTab === 'nurses' ? 'active' : ''}" onclick="switchAdminConsoleTab('nurses')">
              ${icon('doctor', '', 14)} Manage Nurses &amp; Staff <span class="pill-count">${staffStats.total}</span>
            </button>
            <button type="button" class="pill ${adminConsoleTab === 'history' ? 'active' : ''}" onclick="switchAdminConsoleTab('history')">
              ${icon('list', '', 14)} History &amp; Info <span class="pill-count">${allReqs.length}</span>
            </button>
            <button type="button" class="pill ${adminConsoleTab === 'equipment' ? 'active' : ''}" onclick="switchAdminConsoleTab('equipment')">
              ${icon('bandage', '', 14)} Equipment &amp; Medicine <span class="pill-count">${eqStats.total}</span>
            </button>
            <button type="button" class="pill ${adminConsoleTab === 'users' ? 'active' : ''}" onclick="switchAdminConsoleTab('users')">
              ${icon('user', '', 14)} Users &amp; System <span class="pill-count">${accounts.length}</span>
            </button>
          </div>

          ${tabBody}
        </section>
      </section>
    `;
  }

  global.lookupTrackCode = function (code) {
    stopQrCamera();
    qrScannerOpen = false;
    trackCode = code;
    renderTrack();
  };

  global.copyTrackShareLink = function (code) {
    global.copyToClipboard(Store.getTrackUrl(code));
  };

  global.downloadTrackQrPng = function (code) {
    if (!global.MedAlertQR) return;
    const url = Store.getTrackUrl(code);
    global.MedAlertQR.downloadPng(url, `MedAlert_QR_${code}.png`, 420);
    UI.showToast('success', `Saved QR Code PNG for ${code}.`);
  };

  function stopQrCamera() {
    if (qrScanRaf) {
      cancelAnimationFrame(qrScanRaf);
      qrScanRaf = null;
    }
    if (qrMediaStream) {
      qrMediaStream.getTracks().forEach(t => t.stop());
      qrMediaStream = null;
    }
  }

  function loadJsQrFallback() {
    if (typeof global.jsQR === 'function') return Promise.resolve(global.jsQR);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js';
      s.onload = () => (typeof global.jsQR === 'function' ? resolve(global.jsQR) : reject(new Error('QR decoder unavailable.')));
      s.onerror = () => reject(new Error('QR decoder unavailable offline.'));
      document.head.appendChild(s);
    });
  }

  async function decodeQrFromCanvasOrBitmap(source, width, height) {
    if ('BarcodeDetector' in global) {
      try {
        const detector = new global.BarcodeDetector({ formats: ['qr_code'] });
        const found = await detector.detect(source);
        if (found && found.length > 0 && found[0].rawValue) {
          return found[0].rawValue;
        }
      } catch (e) {
        // Fall back to canvas + jsQR
      }
    }
    const jsQR = await loadJsQrFallback();
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source, 0, 0, width, height);
    const imgData = ctx.getImageData(0, 0, width, height);
    const res = jsQR(imgData.data, width, height);
    return res ? res.data : '';
  }

  function applyScannedQrText(rawText) {
    const code = global.MedAlertQR ? global.MedAlertQR.extractTrackingCode(rawText) : String(rawText || '').trim();
    if (!code) return false;
    stopQrCamera();
    qrScannerOpen = false;
    trackCode = code;
    renderTrack();
    UI.showToast('success', `QR Code scanned: loaded tracking code ${code}.`);
    return true;
  }

  global.toggleTrackQrScanner = function () {
    if (qrScannerOpen) {
      stopQrCamera();
      qrScannerOpen = false;
    } else {
      qrScannerOpen = true;
    }
    renderTrack();
  };

  global.startLiveQrCamera = async function () {
    const statusEl = document.getElementById('qrScannerStatus');
    const wrap = document.getElementById('qrCameraContainer');
    const video = document.getElementById('qrScannerVideo');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (statusEl) statusEl.textContent = 'Camera access unavailable in this browser. Please upload a QR Code image instead.';
      return;
    }
    stopQrCamera();
    try {
      qrMediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (video) {
        video.srcObject = qrMediaStream;
        await video.play();
      }
      if (wrap) wrap.style.display = 'block';
      if (statusEl) statusEl.textContent = 'Point camera at a MedAlert tracking QR code...';

      const scanFrame = async () => {
        if (!qrMediaStream || !video || video.readyState < 2) {
          if (qrMediaStream) qrScanRaf = requestAnimationFrame(scanFrame);
          return;
        }
        try {
          const decoded = await decodeQrFromCanvasOrBitmap(video, video.videoWidth || 320, video.videoHeight || 240);
          if (decoded && applyScannedQrText(decoded)) return;
        } catch (err) {
          if (statusEl) statusEl.textContent = err.message || 'Could not scan live camera; try Upload QR Image.';
          stopQrCamera();
          return;
        }
        qrScanRaf = requestAnimationFrame(scanFrame);
      };
      qrScanRaf = requestAnimationFrame(scanFrame);
    } catch (err) {
      if (statusEl) statusEl.textContent = 'Camera permission denied or no camera found. Use Upload QR Image instead.';
    }
  };

  global.handleQrImageUpload = async function (event) {
    const file = event.target && event.target.files && event.target.files[0];
    if (!file) return;
    const statusEl = document.getElementById('qrScannerStatus');
    if (statusEl) statusEl.textContent = 'Reading QR code image...';
    try {
      const imgUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = async () => {
        try {
          const decoded = await decodeQrFromCanvasOrBitmap(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
          URL.revokeObjectURL(imgUrl);
          if (!decoded || !applyScannedQrText(decoded)) {
            if (statusEl) statusEl.textContent = 'No valid MedAlert QR code detected in that image.';
            UI.showToast('warning', 'Could not detect a QR code in the uploaded image.');
          }
        } catch (err) {
          URL.revokeObjectURL(imgUrl);
          if (statusEl) statusEl.textContent = err.message || 'Failed to decode QR image.';
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(imgUrl);
        if (statusEl) statusEl.textContent = 'Unable to load the selected image.';
      };
      img.src = imgUrl;
    } catch (err) {
      if (statusEl) statusEl.textContent = 'Failed to read image file.';
    }
  };

  global.switchAdminConsoleTab = function (tab) {
    adminConsoleTab = tab;
    renderAdminConsole();
  };

  global.quickAdvanceStatus = function (id, status) {
    const prevReq = Store.getRequestById(id);
    const prevStatus = prevReq ? prevReq.status : '';
    Store.updateRequestStatus(id, status);
    UI.showToast('success', `Incident ${id} updated to "${status}".`);
    UI.triggerRefresh();
    UI.notifyCompletionEmailIfNeeded(id, prevStatus, status);
  };

  global.searchConsoleHistory = function (val) {
    consoleHistorySearch = (val || '').toLowerCase().trim();
    renderAdminConsole();
    const inp = document.getElementById('consoleHistorySearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  global.filterConsoleHistoryStatus = function (val) {
    consoleHistoryFilter = val;
    renderAdminConsole();
  };

  global.filterConsoleUrgency = function (val) {
    consoleUrgencyFilter = val;
    renderAdminConsole();
  };

  global.searchConsoleAccounts = function (val) {
    consoleAccountSearch = (val || '').toLowerCase().trim();
    renderAdminConsole();
    const inp = document.getElementById('consoleAcctSearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  };

  global.handleApproveReassignment = function (id) {
    const res = Store.approveReassignment(id);
    if (!res.ok) {
      UI.showToast('error', res.error || 'Unable to approve reassignment.');
      return;
    }
    UI.showToast('success', `Approved nurse reassignment for ${id}.`);
    UI.triggerRefresh();
  };

  global.handleRejectReassignment = function (id) {
    const res = Store.rejectReassignment(id);
    if (!res.ok) {
      UI.showToast('error', res.error || 'Unable to decline reassignment.');
      return;
    }
    UI.showToast('info', `Declined nurse reassignment for ${id}.`);
    UI.triggerRefresh();
  };

  global.quickSignInDemo = function (name, role, redirectUrl) {
    const user = Store.loginUser(name, role);
    Store.setFlashToast('success', `Signed in as ${user.name}.`);
    global.location.href = redirectUrl || (role === 'admin' ? 'admin-console.html' : 'admin.html');
  };

  function getFilteredHistoryRecords() {
    const all = Store.getScopedRequests();
    const ongoingStatuses = ['Ongoing', 'Responder assigned', 'En route'];
    return all.filter(r => {
      if (historyFilter === 'ongoing' && !ongoingStatuses.includes(r.status)) return false;
      if (historyFilter === 'completed' && r.status !== 'Completed') return false;
      if (historyFilter === 'high' && r.urgency !== 'High') return false;
      if (historySearch) {
        const hay = `${r.id} ${r.issue} ${r.location} ${r.student_name} ${r.assigned_to || ''}`.toLowerCase();
        if (!hay.includes(historySearch)) return false;
      }
      return true;
    });
  }

  function getFilteredConsoleHistoryRecords() {
    const allReqs = Store.getRequests();
    const activeStatuses = ['Ongoing', 'Responder assigned', 'En route'];
    return allReqs.filter(r => {
      if (consoleHistoryFilter === 'active' && !activeStatuses.includes(r.status)) return false;
      if (consoleHistoryFilter !== 'all' && consoleHistoryFilter !== 'active' && r.status !== consoleHistoryFilter) return false;
      if (consoleUrgencyFilter !== 'all' && r.urgency !== consoleUrgencyFilter) return false;
      if (consoleHistorySearch) {
        const hay = `${r.id} ${r.student_name} ${r.student_phone} ${r.issue} ${r.location} ${r.needed_items || ''} ${r.assigned_to || ''}`.toLowerCase();
        if (!hay.includes(consoleHistorySearch)) return false;
      }
      return true;
    });
  }

  global.exportFilteredHistorySql = function () {
    const filtered = getFilteredHistoryRecords();
    Store.exportSqlDatabase(filtered);
    UI.showToast('success', `Exported ${filtered.length} history record(s) to SQL (.sql).`);
  };

  global.exportScopedExcel = function () {
    const list = Store.getScopedRequests();
    Store.exportRequestsExcel(list);
    UI.showToast('success', `Exported ${list.length} record(s) to Excel (.xlsx).`);
  };

  global.exportFilteredHistoryExcel = function () {
    const filtered = getFilteredHistoryRecords();
    Store.exportRequestsExcel(filtered);
    UI.showToast('success', `Exported ${filtered.length} history record(s) to Excel (.xlsx).`);
  };

  global.exportFilteredHistoryCsv = global.exportFilteredHistorySql;

  global.exportConsoleHistorySql = function () {
    const filtered = getFilteredConsoleHistoryRecords();
    Store.exportSqlDatabase(filtered);
    UI.showToast('success', `Exported ${filtered.length} incident record(s) to SQL (.sql).`);
  };

  global.exportConsoleHistoryExcel = function () {
    const filtered = getFilteredConsoleHistoryRecords();
    Store.exportRequestsExcel(filtered);
    UI.showToast('success', `Exported ${filtered.length} incident record(s) to Excel (.xlsx).`);
  };

  global.exportConsoleHistoryCsv = global.exportConsoleHistorySql;

  global.handleImportJsonDb = function (event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        Store.importJsonDatabase(e.target.result);
        UI.showToast('success', 'Database imported successfully.');
        UI.triggerRefresh();
      } catch (err) {
        UI.showToast('danger', `Import failed: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  // =========================================================================
  // BOOTSTRAP PAGE
  // =========================================================================
  global.renderCurrentPage = function () {
    const page = global.MEDALERT_PAGE || 'mainpage';
    switch (page) {
      case 'form':
        renderForm();
        break;
      case 'sent':
        renderSent();
        break;
      case 'track':
        renderTrack();
        break;
      case 'history':
        renderHistory();
        break;
      case 'admin':
        renderAdmin();
        break;
      case 'admin-console':
        renderAdminConsole();
        break;
      case 'staff':
        renderStaff();
        break;
      case 'equipment':
        renderEquipment();
        break;
      case 'login':
        renderLogin();
        break;
      case 'mainpage':
      default:
        renderMainpage();
        break;
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const page = global.MEDALERT_PAGE || 'mainpage';
    UI.renderHeader(page);
    UI.renderMobileNav(page);
    UI.renderFooter();
    UI.renderModals();
    global.renderCurrentPage();

    const flash = Store.consumeFlashToast();
    if (flash && flash.msg) {
      UI.showToast(flash.type || 'info', flash.msg);
    }
  });
})(window);
