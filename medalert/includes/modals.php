<!-- 1. INCIDENT DETAILS MODAL -->
<div class="modal-backdrop" id="requestDetailModal">
  <div class="modal-card">
    <div class="modal-header">
      <div>
        <span class="eyebrow" id="modalReqEyebrow">INCIDENT DETAILS</span>
        <h3 id="modalReqId">Incident Details</h3>
      </div>
      <button class="modal-close" onclick="closeModal('requestDetailModal')">×</button>
    </div>
    <div class="modal-body" id="modalReqBody">
      <!-- Injected via JavaScript -->
    </div>
    <div class="modal-footer" id="modalReqFooter">
      <button class="btn btn-outline" onclick="closeModal('requestDetailModal')">Close</button>
    </div>
  </div>
</div>

<!-- 2. EMERGENCY HOTLINES MODAL -->
<div class="modal-backdrop" id="emergencyHotlineModal">
  <div class="modal-card" style="max-width: 520px;">
    <div class="modal-header" style="background: #FEF2F2; border-color: #FECACA;">
      <div>
        <span class="eyebrow" style="color: var(--primary);">IMMEDIATE ASSISTANCE</span>
        <h3 style="color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
          <?= icon('siren', '', 20) ?> Emergency Hotlines
        </h3>
      </div>
      <button class="modal-close" onclick="closeModal('emergencyHotlineModal')">×</button>
    </div>
    <div class="modal-body">
      <p class="small muted" style="margin-bottom: 1.25rem;">
        Click any hotline to dial immediately, or copy the direct response number for your campus:
      </p>

      <div style="display: flex; flex-direction: column; gap: 0.85rem;">
        <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 12px; padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="color: var(--primary); font-size: 1.05rem;">National Emergency Services</strong>
            <div class="small muted">Police, Fire & City Ambulance</div>
          </div>
          <a class="btn btn-danger btn-sm" href="tel:911"><?= icon('phone', '', 14) ?> Dial 911</a>
        </div>

        <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 12px; padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="color: var(--navy); font-size: 1.05rem;">Campus Police & Safety</strong>
            <div class="small muted">On-campus rapid squad (555) 0199</div>
          </div>
          <div style="display: flex; gap: 0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="copyToClipboard('(555) 0199')"><?= icon('clipboard', '', 14) ?> Copy</button>
            <a class="btn btn-dark btn-sm" href="tel:5550199"><?= icon('phone', '', 14) ?> Call</a>
          </div>
        </div>

        <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 12px; padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="color: var(--primary); font-size: 1.05rem;">Student Health Center</strong>
            <div class="small muted">Registered Nurse Triage (555) 0144</div>
          </div>
          <div style="display: flex; gap: 0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="copyToClipboard('(555) 0144')"><?= icon('clipboard', '', 14) ?> Copy</button>
            <a class="btn btn-primary btn-sm" href="tel:5550144"><?= icon('phone', '', 14) ?> Call</a>
          </div>
        </div>

        <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 12px; padding: 1rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="color: var(--purple); font-size: 1.05rem;">Crisis Counseling Support</strong>
            <div class="small muted">Confidential Emotional Support (555) 0188</div>
          </div>
          <div style="display: flex; gap: 0.35rem;">
            <button class="btn btn-outline btn-sm" onclick="copyToClipboard('(555) 0188')"><?= icon('clipboard', '', 14) ?> Copy</button>
            <a class="btn btn-outline btn-sm" href="tel:5550188" style="color: var(--purple);"><?= icon('phone', '', 14) ?> Call</a>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal('emergencyHotlineModal')">Close</button>
    </div>
  </div>
</div>

<!-- 3. ONE-TAP EMERGENCY SOS MODAL -->
<div class="modal-backdrop" id="sosModal">
  <div class="modal-card" style="max-width: 480px;">
    <div class="modal-header" style="background: #FEF2F2; border-color: #FECACA;">
      <div>
        <span class="eyebrow" style="color: var(--primary);">HIGH PRIORITY BEACON</span>
        <h3 style="color: var(--primary); display: flex; align-items: center; gap: 0.5rem;"><?= icon('siren', '', 20) ?> Trigger Campus SOS</h3>
      </div>
      <button class="modal-close" onclick="closeModal('sosModal')">×</button>
    </div>
    <form method="post" action="mainpage.php">
      <input type="hidden" name="action" value="quick_sos">
      <div class="modal-body">
        <p style="font-weight: 600; color: var(--navy); margin-bottom: 0.5rem;">
          This triggers an immediate high-priority beacon to campus safety & clinic responders.
        </p>
        <p class="small muted" style="margin-bottom: 1.25rem;">
          Use for severe emergencies requiring instant mobile response.
        </p>

        <div class="field">
          <label for="sos_location">Confirm Your Current Location</label>
          <input id="sos_location" name="location" value="Main Campus • Quad / Library Steps" required>
        </div>
      </div>
      <div class="modal-footer" style="background: #fff;">
        <button type="button" class="btn btn-outline" onclick="closeModal('sosModal')">Cancel</button>
        <button type="submit" class="btn btn-danger"><?= icon('siren', '', 16) ?> Send Instant SOS Now</button>
      </div>
    </form>
  </div>
</div>

<!-- 4. ASSIGN RESPONDER MODAL (ADMIN) -->
<div class="modal-backdrop" id="assignModal">
  <div class="modal-card" style="max-width: 480px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow">STAFF DISPATCH</span>
        <h3 id="assignModalTitle">Assign Medical Responder</h3>
      </div>
      <button class="modal-close" onclick="closeModal('assignModal')">×</button>
    </div>
    <form method="post" action="admin.php">
      <input type="hidden" name="action" value="assign_responder">
      <input type="hidden" name="id" id="assignModalReqId" value="">
      <div class="modal-body">
        <div class="field" style="margin-bottom: 1.2rem;">
          <label for="assignResponderSelect">Select Available Responder</label>
          <select id="assignResponderSelect" name="responder" required>
            <?php foreach ($availableResponders as $resp): ?>
              <option value="<?= h($resp) ?>"><?= h($resp) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div class="field">
          <label for="assignEtaInput">Estimated Arrival Time (ETA)</label>
          <input id="assignEtaInput" name="eta" value="4 mins" placeholder="e.g. 3-5 mins" required>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('assignModal')">Cancel</button>
        <button type="submit" class="btn btn-primary">Dispatch Staff →</button>
      </div>
    </form>
  </div>
</div>

<!-- 5. ADD TRIAGE NOTE MODAL -->
<div class="modal-backdrop" id="noteModal">
  <div class="modal-card" style="max-width: 480px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow">INCIDENT LOG</span>
        <h3 id="noteModalTitle">Add Dispatch / Triage Note</h3>
      </div>
      <button class="modal-close" onclick="closeModal('noteModal')">×</button>
    </div>
    <form method="post" action="admin.php">
      <input type="hidden" name="action" value="add_note">
      <input type="hidden" name="id" id="noteModalReqId" value="">
      <input type="hidden" name="return_view" value="<?= h($view) ?>">
      <div class="modal-body">
        <div class="field" style="margin-bottom: 1rem;">
          <label for="noteAuthor">Logged By</label>
          <input id="noteAuthor" name="author" value="Clinic Triage Desk" required>
        </div>
        <div class="field">
          <label for="noteContent">Note / Update Details</label>
          <textarea id="noteContent" name="note" placeholder="Enter clinical observation, responder location, or follow-up note..." required></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('noteModal')">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Note</button>
      </div>
    </form>
  </div>
</div>

<!-- 6. CANCEL REQUEST MODAL -->
<div class="modal-backdrop" id="cancelModal">
  <div class="modal-card" style="max-width: 460px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow" style="color: var(--amber);">CANCEL REQUEST</span>
        <h3 id="cancelModalTitle">Cancel Medical Request</h3>
      </div>
      <button class="modal-close" onclick="closeModal('cancelModal')">×</button>
    </div>
    <form method="post" action="<?= h(basename($_SERVER['PHP_SELF'])) ?>">
      <input type="hidden" name="action" value="cancel_request">
      <input type="hidden" name="id" id="cancelModalReqId" value="">
      <input type="hidden" name="return_view" value="<?= h($view) ?>">
      <div class="modal-body">
        <p class="small muted">
          Are you sure you want to cancel this request? Responders will stand down.
        </p>
        <div class="field">
          <label for="cancelReason">Reason for Cancellation</label>
          <select id="cancelReason" name="reason">
            <option value="Resolved on own / Feeling better">Resolved on own / Feeling better</option>
            <option value="Accidental submission">Accidental submission</option>
            <option value="Transported by friend / family">Transported by friend / family</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('cancelModal')">Keep Request</button>
        <button type="submit" class="btn btn-danger">Confirm Cancellation</button>
      </div>
    </form>
  </div>
</div>

<!-- 7. NOTIFICATIONS MODAL (EMERGENCIES & EMERGENCY SUPPLIES) -->
<div class="modal-backdrop" id="notificationsModal">
  <div class="modal-card" style="max-width: 640px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow">LIVE CAMPUS TRIAGE FEED</span>
        <h3 style="display: flex; align-items: center; gap: 0.5rem; margin: 0.2rem 0 0;">
          <?= icon('bell', '', 20) ?> Notifications & Alerts
          <?php if (!empty($unreadNotifCount) && $unreadNotifCount > 0): ?>
            <span class="badge urg-high" style="font-size: 0.72rem; padding: 0.2rem 0.5rem;"><?= $unreadNotifCount ?> Unread</span>
          <?php endif; ?>
        </h3>
      </div>
      <button class="modal-close" onclick="closeModal('notificationsModal')">×</button>
    </div>

    <div class="modal-body" style="padding-top: 1rem;">
      <!-- Filter tabs for notifications -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
        <div class="pills" style="margin: 0;">
          <button type="button" class="pill active" id="notifPill-all" onclick="filterNotifications('all')">
            All (<?= count($notificationsList ?? []) ?>)
          </button>
          <button type="button" class="pill" id="notifPill-emergency" onclick="filterNotifications('emergency')">
            <?= icon('siren', '', 14) ?> Emergencies
          </button>
          <button type="button" class="pill" id="notifPill-emergency_supplies" onclick="filterNotifications('emergency_supplies')">
            <?= icon('package', '', 14) ?> Supplies Needed
          </button>
        </div>

        <?php if (!empty($unreadNotifCount) && $unreadNotifCount > 0): ?>
          <form method="post" action="<?= h(basename($_SERVER['PHP_SELF'])) ?>" style="margin: 0;">
            <input type="hidden" name="action" value="mark_all_notifs_read">
            <button type="submit" class="btn btn-outline btn-sm" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;">
              <?= icon('check', '', 12) ?> Mark all read
            </button>
          </form>
        <?php endif; ?>
      </div>

      <!-- Notification list container -->
      <div class="notif-list" id="notificationsContainer">
        <?php if (empty($notificationsList)): ?>
          <div style="text-align: center; padding: 2.5rem 1rem; color: var(--gray-500);">
            <div style="margin-bottom: 0.5rem; color: var(--gray-400); display: flex; justify-content: center;"><?= icon('check', '', 40) ?></div>
            <strong style="color: var(--navy); display: block; font-size: 1rem;">All caught up!</strong>
            <p class="small muted" style="margin: 0.2rem 0 0;">No unread emergency alerts or supplies requests currently pending.</p>
          </div>
        <?php else: ?>
          <?php foreach ($notificationsList as $notif): 
            $isUnread = empty($notif['is_read']);
            $nType = $notif['notification_type'];
            $cardTypeClass = ($nType === 'emergency') ? 'emergency' : (($nType === 'emergency_supplies') ? 'supplies' : 'dispatch');
            $iconName = ($nType === 'emergency') ? 'siren' : (($nType === 'emergency_supplies') ? 'package' : 'doctor');
          ?>
            <div class="notif-card <?= $cardTypeClass ?> <?= $isUnread ? 'unread' : '' ?>" data-type="<?= h($nType) ?>">
              <div class="notif-card-icon">
                <?= icon($iconName, '', 18) ?>
              </div>
              <div class="notif-card-content">
                <div class="notif-card-header">
                  <span class="notif-card-title"><?= h($notif['title']) ?></span>
                  <span class="notif-card-time"><?= h($notif['time_ago']) ?></span>
                </div>
                <div class="notif-card-desc"><?= h($notif['message']) ?></div>
                <div class="notif-card-actions">
                  <?php if ($nType === 'emergency_supplies'): ?>
                    <a href="equipment.php" class="btn btn-primary btn-sm" style="font-size: 0.74rem; padding: 0.25rem 0.6rem;">
                      <?= icon('bandage', '', 13) ?> View Supplies & Restock
                    </a>
                  <?php elseif ($nType === 'emergency'): ?>
                    <a href="admin.php" class="btn btn-danger btn-sm" style="font-size: 0.74rem; padding: 0.25rem 0.6rem;">
                      <?= icon('siren', '', 13) ?> View Clinic Dispatch
                    </a>
                  <?php endif; ?>

                  <?php if ($isUnread): ?>
                    <form method="post" action="<?= h(basename($_SERVER['PHP_SELF'])) ?>" style="margin: 0; display: inline;">
                      <input type="hidden" name="action" value="mark_notif_read">
                      <input type="hidden" name="notification_id" value="<?= (int)$notif['notification_id'] ?>">
                      <button type="submit" class="btn btn-outline btn-sm" style="font-size: 0.72rem; padding: 0.2rem 0.5rem;">
                        <?= icon('check', '', 12) ?> Mark read
                      </button>
                    </form>
                  <?php endif; ?>
                </div>
              </div>
            </div>
          <?php endforeach; ?>
        <?php endif; ?>
      </div>
    </div>
  </div>
</div>

<!-- 8. REQUEST EMERGENCY SUPPLIES MODAL -->
<div class="modal-backdrop" id="requestSuppliesModal">
  <div class="modal-card" style="max-width: 500px;">
    <div class="modal-header" style="background: #FFFBEB; border-color: #FDE68A;">
      <div>
        <span class="eyebrow" style="color: var(--amber);">SUPPLY REQUISITION</span>
        <h3 style="color: var(--navy); display: flex; align-items: center; gap: 0.5rem; margin: 0.2rem 0 0;">
          <?= icon('package', '', 18) ?> Request Emergency Supplies
        </h3>
      </div>
      <button class="modal-close" onclick="closeModal('requestSuppliesModal')">×</button>
    </div>
    <form method="post" action="<?= h(basename($_SERVER['PHP_SELF'])) ?>">
      <input type="hidden" name="action" value="send_emergency_supplies_request">
      <input type="hidden" name="return_view" value="<?= h(basename($_SERVER['PHP_SELF'])) ?>">
      <div class="modal-body">
        <p class="small muted" style="margin-bottom: 1rem;">
          Notify the clinic triage desk that supplies are needed or depleted at a campus station.
        </p>

        <div class="field" style="margin-bottom: 1rem;">
          <label for="suppliesItemSelect">Supply Item / Kit Needed</label>
          <select id="suppliesItemSelect" name="supply_item" required>
            <option value="Advanced Trauma & Bleeding Control Pack">Advanced Trauma & Bleeding Control Pack</option>
            <option value="Automated External Defibrillator (AED) Adult Pads">AED Adult / Pediatric Electrode Pads</option>
            <option value="Portable Medical Oxygen Tank (O2 5L)">Portable Medical Oxygen Tank (O2 5L)</option>
            <option value="Ultrasonic Emergency Nebulizer & Saline">Ultrasonic Emergency Nebulizer & Saline</option>
            <option value="SAM Splint & Cervical Collar Kit">SAM Splint & Cervical Collar Kit</option>
            <option value="Sterile Gauze, Bandages & Hemostatic Dressings">Sterile Gauze, Bandages & Hemostatic Dressings</option>
            <option value="Transport Wheelchair Replacement">Transport Wheelchair Replacement</option>
            <option value="Other Medical Equipment">Other Medical Equipment / Supplies</option>
          </select>
        </div>

        <div class="field" style="margin-bottom: 1rem;">
          <label for="suppliesLocation">Campus Location / Station</label>
          <input id="suppliesLocation" name="location" value="Campus Recreation • Gymnasium Court B" required>
        </div>

        <div class="field" style="margin-bottom: 1rem;">
          <label for="suppliesUrgency">Priority Level</label>
          <select id="suppliesUrgency" name="urgency">
            <option value="Immediate Emergency">Immediate Emergency (Zero stock remaining)</option>
            <option value="High Priority" selected>High Priority (Low reserve level)</option>
            <option value="Standard Restock">Standard Scheduled Restock</option>
          </select>
        </div>

        <div class="field">
          <label for="suppliesDetails">Additional Details / Quantity</label>
          <textarea id="suppliesDetails" name="details" placeholder="Specify quantity, current stock, or emergency context..."></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('requestSuppliesModal')">Cancel</button>
        <button type="submit" class="btn btn-primary"><?= icon('package', '', 14) ?> Submit Supply Request</button>
      </div>
    </form>
  </div>
</div>

<!-- 9. CHECKOUT EQUIPMENT MODAL -->
<div class="modal-backdrop" id="checkoutEquipmentModal">
  <div class="modal-card" style="max-width: 480px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow">EQUIPMENT DISPATCH</span>
        <h3 id="checkoutModalTitle">Check Out Equipment</h3>
      </div>
      <button class="modal-close" onclick="closeModal('checkoutEquipmentModal')">×</button>
    </div>
    <form method="post" action="equipment.php">
      <input type="hidden" name="action" value="checkout_equipment">
      <input type="hidden" name="equipment_id" id="checkoutEquipmentId" value="">
      <input type="hidden" name="return_view" value="<?= h(basename($_SERVER['PHP_SELF'])) ?>">
      <div class="modal-body">
        <div class="field" style="margin-bottom: 1.1rem;">
          <label for="checkoutResponderSelect">Assign to Responder / Clinic Staff</label>
          <select id="checkoutResponderSelect" name="assigned_to" required>
            <?php foreach ($availableResponders as $resp): ?>
              <option value="<?= h($resp) ?>"><?= h($resp) ?></option>
            <?php endforeach; ?>
            <option value="Clinic Observation Room">Clinic Observation Room</option>
            <option value="First Response Mobile Unit">First Response Mobile Unit</option>
          </select>
        </div>
        <div class="field">
          <label for="checkoutIncidentRef">Associated Incident Ref (Optional)</label>
          <input id="checkoutIncidentRef" name="incident_ref" placeholder="e.g. MA-2026-1051 or Routine On-Duty">
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('checkoutEquipmentModal')">Cancel</button>
        <button type="submit" class="btn btn-primary">Confirm Checkout</button>
      </div>
    </form>
  </div>
</div>

<!-- 10. ADD NEW EQUIPMENT MODAL -->
<div class="modal-backdrop" id="addEquipmentModal">
  <div class="modal-card" style="max-width: 520px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow">INVENTORY MANAGEMENT</span>
        <h3>Add Medical Tool / Equipment</h3>
      </div>
      <button class="modal-close" onclick="closeModal('addEquipmentModal')">×</button>
    </div>
    <form method="post" action="equipment.php">
      <input type="hidden" name="action" value="add_equipment">
      <div class="modal-body">
        <div class="formgrid">
          <div class="field">
            <label for="eqCode">Equipment Code</label>
            <input id="eqCode" name="code" placeholder="e.g. EQ-AED-04">
          </div>
          <div class="field">
            <label for="eqCategory">Category</label>
            <select id="eqCategory" name="category" required>
              <option value="Life Support & Resuscitation">Life Support & Resuscitation</option>
              <option value="First Aid & Trauma">First Aid & Trauma</option>
              <option value="Respiratory Support">Respiratory Support</option>
              <option value="Mobility & Evacuation">Mobility & Evacuation</option>
              <option value="Diagnostics & Monitoring">Diagnostics & Monitoring</option>
              <option value="Orthopedic & Splints">Orthopedic & Splints</option>
            </select>
          </div>
          <div class="field full">
            <label for="eqName">Equipment / Tool Name</label>
            <input id="eqName" name="name" placeholder="e.g. Pediatric Defibrillator Kit" required>
          </div>
          <div class="field full">
            <label for="eqLocation">Campus Station / Location</label>
            <input id="eqLocation" name="location" placeholder="e.g. Science Complex • 2nd Floor Corridor" required>
          </div>
          <div class="field">
            <label for="eqQty">Quantity in Stock</label>
            <input type="number" id="eqQty" name="quantity" value="2" min="0" required>
          </div>
          <div class="field">
            <label for="eqMinQty">Minimum Reserve Level</label>
            <input type="number" id="eqMinQty" name="minimum_quantity" value="1" min="1" required>
          </div>
          <div class="field full">
            <label for="eqNotes">Notes / Specifications</label>
            <textarea id="eqNotes" name="notes" placeholder="Battery status, sterilization date, or accessories included..."></textarea>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('addEquipmentModal')">Cancel</button>
        <button type="submit" class="btn btn-primary">Save to Inventory</button>
      </div>
    </form>
  </div>
</div>

<!-- 11. ADD NEW STAFF RESPONDER MODAL -->
<div class="modal-backdrop" id="addStaffModal">
  <div class="modal-card" style="max-width: 520px;">
    <div class="modal-header">
      <div>
        <span class="eyebrow">CLINIC ROSTER</span>
        <h3>Add Staff Responder</h3>
      </div>
      <button class="modal-close" onclick="closeModal('addStaffModal')">×</button>
    </div>
    <form method="post" action="staff.php">
      <input type="hidden" name="action" value="add_staff">
      <div class="modal-body">
        <div class="formgrid">
          <div class="field full">
            <label for="staffFullName">Full Name & Title</label>
            <input id="staffFullName" name="name" placeholder="e.g. Nurse Clara Oswald, RN" required>
          </div>
          <div class="field">
            <label for="staffBadge">Badge Number</label>
            <input id="staffBadge" name="badge" placeholder="e.g. 405" required>
          </div>
          <div class="field">
            <label for="staffType">Responder Role / Type</label>
            <select id="staffType" name="responder_type" required>
              <option value="nurse">Nurse</option>
              <option value="paramedic">Paramedic</option>
              <option value="physician">Physician / Doctor</option>
              <option value="first_aid">First Aid Responder</option>
              <option value="campus_safety">Campus Safety Officer</option>
            </select>
          </div>
          <div class="field">
            <label for="staffEmail">Campus Email</label>
            <input type="email" id="staffEmail" name="email" placeholder="c.oswald@campus.edu">
          </div>
          <div class="field">
            <label for="staffPhone">Direct Contact Phone</label>
            <input id="staffPhone" name="phone" placeholder="(555) 0148">
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" onclick="closeModal('addStaffModal')">Cancel</button>
        <button type="submit" class="btn btn-primary">Add Staff Member</button>
      </div>
    </form>
  </div>
</div>
