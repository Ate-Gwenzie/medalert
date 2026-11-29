// Store all requests in JS for instant modals & filters
// Global requests array supplied via window.medAlertRequests
const medAlertRequests = window.medAlertRequests || [];

// SVG icon generator helper for dynamic JS templates
function iconSvg(name, size = 15) {
  const stroke = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  switch (name) {
    case 'phone':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    case 'location':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
    case 'note':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`;
    case 'x':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
    case 'bell':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;
    case 'package':
    case 'supplies':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><line x1="16.5" y1="9.4" x2="7.55" y2="4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>`;
    case 'clipboard':
      return `<svg class="svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" ${stroke}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/></svg>`;
    default:
      return '';
  }
}

function findRequest(id) {
  return medAlertRequests.find(r => r.id === id) || null;
}

// Modal open/close functions
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

// Close modal when clicking on backdrop
document.querySelectorAll('.modal-backdrop').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal.id);
  });
});

// Emergency Modal
function openEmergencyModal() {
  openModal('emergencyHotlineModal');
}

// Notifications Modal (Emergencies & Supplies Needed)
function openNotificationsModal() {
  openModal('notificationsModal');
}

function openRequestSuppliesModal(itemName = '', location = '') {
  if (itemName) {
    const sel = document.getElementById('suppliesItemSelect');
    if (sel) sel.value = itemName;
  }
  if (location) {
    const loc = document.getElementById('suppliesLocation');
    if (loc) loc.value = location;
  }
  openModal('requestSuppliesModal');
}

function openCheckoutEquipmentModal(id, code, name) {
  const title = document.getElementById('checkoutModalTitle');
  const idInput = document.getElementById('checkoutEquipmentId');
  if (title) title.textContent = `Check Out: ${code} - ${name}`;
  if (idInput) idInput.value = id;
  openModal('checkoutEquipmentModal');
}

function openAddEquipmentModal() {
  openModal('addEquipmentModal');
}

function openAddStaffModal() {
  openModal('addStaffModal');
}

function filterNotifications(type) {
  document.querySelectorAll('#notificationsModal .pill').forEach(p => p.classList.remove('active'));
  const pill = document.getElementById(`notifPill-${type}`);
  if (pill) pill.classList.add('active');

  const cards = document.querySelectorAll('.notif-card');
  cards.forEach(c => {
    const cType = c.getAttribute('data-type');
    if (type === 'all' || cType === type) {
      c.style.display = 'flex';
    } else {
      c.style.display = 'none';
    }
  });
}

// SOS Modal
function openSosModal() {
  openModal('sosModal');
}

// Cancel Modal
function openCancelModal(id) {
  document.getElementById('cancelModalReqId').value = id;
  document.getElementById('cancelModalTitle').textContent = `Cancel Request ${id}`;
  openModal('cancelModal');
}

// Assign Modal
function openAssignModal(id) {
  document.getElementById('assignModalReqId').value = id;
  document.getElementById('assignModalTitle').textContent = `Assign Staff to ${id}`;
  openModal('assignModal');
}

// Note Modal
function openNoteModal(id) {
  document.getElementById('noteModalReqId').value = id;
  document.getElementById('noteModalTitle').textContent = `Add Triage Note to ${id}`;
  openModal('noteModal');
}

// Request Details Modal
function showRequestModal(id) {
  const r = findRequest(id);
  if (!r) return;

  document.getElementById('modalReqEyebrow').textContent = `INCIDENT ${r.id}`;
  document.getElementById('modalReqId').textContent = r.issue;

  let notesHtml = '';
  if (r.notes && r.notes.length > 0) {
    notesHtml = `
      <div style="margin-top: 1.25rem;">
        <h4 style="margin: 0 0 0.5rem; font-size: 0.95rem; color: var(--navy);">Dispatch & Clinical Notes</h4>
        <div style="background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 10px; padding: 0.85rem; display: flex; flex-direction: column; gap: 0.6rem;">
          ${r.notes.map(n => `
            <div style="font-size: 0.82rem; padding-bottom: 0.5rem; border-bottom: 1px dashed var(--gray-300);">
              <div style="display: flex; justify-content: space-between; font-weight: 700; color: var(--gray-700);">
                <span>${escapeHtml(n.by)}</span>
                <span class="small muted">${escapeHtml(n.time)}</span>
              </div>
              <div style="margin-top: 0.2rem; color: var(--gray-800);">${escapeHtml(n.text)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  let timelineHtml = '';
  if (r.timeline && r.timeline.length > 0) {
    timelineHtml = `
      <div style="margin-top: 1.25rem;">
        <h4 style="margin: 0 0 0.65rem; font-size: 0.95rem; color: var(--navy);">Response Progress</h4>
        <div class="timeline">
          ${r.timeline.map(s => `
            <div class="step ${s.done ? 'done' : ''}">
              <span class="dot"></span>
              <div>
                <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 0.5rem;">
                  <strong style="font-size: 0.85rem; color: var(--navy);">${escapeHtml(s.title)}</strong>
                  <span class="step-time">${escapeHtml(s.time || '')}</span>
                </div>
                <p>${escapeHtml(s.desc || '')}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  const urgencyColor = r.urgency === 'High' ? 'urg-high' : (r.urgency === 'Medium' ? 'urg-med' : 'urg-low');
  const statusColor = r.status === 'Completed' ? 'done' : (r.status === 'Ongoing' ? 'pending' : 'info');

  document.getElementById('modalReqBody').innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
      <span class="badge ${urgencyColor}">${escapeHtml(r.urgency)} Urgency</span>
      <span class="badge ${statusColor}">${escapeHtml(r.status)}</span>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.85rem; background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 12px; padding: 1rem; font-size: 0.85rem;">
      <div>
        <span class="muted small" style="display: block;">Requester</span>
        <strong>${escapeHtml(r.student_name || 'Alex Morgan')}</strong>
      </div>
      <div>
        <span class="muted small" style="display: block;">Contact Phone</span>
        <a href="tel:${(r.student_phone || '').replace(/[^0-9]/g, '')}" style="color: var(--primary); font-weight: 700; display: inline-flex; align-items: center; gap: 0.3rem;">
          ${iconSvg('phone', 13)} ${escapeHtml(r.student_phone || '(555) 234-8831')}
        </a>
      </div>
      <div>
        <span class="muted small" style="display: block;">Location</span>
        <strong style="display: inline-flex; align-items: center; gap: 0.3rem;">${iconSvg('location', 13)} ${escapeHtml(r.location)}</strong>
      </div>
      <div>
        <span class="muted small" style="display: block;">Reported At</span>
        <strong>${escapeHtml(r.created)}</strong>
      </div>
      <div style="grid-column: 1 / -1;">
        <span class="muted small" style="display: block;">Assigned Medical Responder</span>
        <strong>${escapeHtml(r.assigned_to || 'Awaiting Responder Assignment')}</strong>
        ${r.eta ? `<span class="badge info" style="margin-left: 0.5rem;">ETA: ${escapeHtml(r.eta)}</span>` : ''}
      </div>
    </div>

    <div style="margin-top: 1rem;">
      <span class="muted small" style="display: block; font-weight: 600;">Concern & Description</span>
      <div style="background: white; border: 1px solid var(--gray-200); border-radius: 8px; padding: 0.75rem; margin-top: 0.35rem; font-size: 0.88rem; line-height: 1.5;">
        ${escapeHtml(r.details || r.issue)}
      </div>
    </div>

    ${timelineHtml}
    ${notesHtml}
  `;

  document.getElementById('modalReqFooter').innerHTML = `
    <button class="btn btn-outline" onclick="closeModal('requestDetailModal')">Close</button>
    <button class="btn btn-outline btn-sm" onclick="openNoteModal('${escapeHtml(r.id)}')">${iconSvg('note', 14)} Add Note</button>
    ${r.status !== 'Completed' && r.status !== 'Cancelled' ? `
      <button class="btn btn-outline-danger btn-sm" onclick="closeModal('requestDetailModal'); openCancelModal('${escapeHtml(r.id)}')">${iconSvg('x', 14)} Cancel</button>
    ` : ''}
  `;

  openModal('requestDetailModal');
}

// Copy to clipboard helper
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert(`Copied "${text}" to clipboard!`);
  }).catch(() => {
    prompt("Copy hotline number:", text);
  });
}

// Form helpers
function selectUrgency(level) {
  document.querySelectorAll('.urg-option').forEach(el => {
    el.classList.remove('selected-low', 'selected-med', 'selected-high');
  });
  const opt = document.getElementById(`opt-${level.toLowerCase()}`);
  if (opt) {
    opt.classList.add(`selected-${level.toLowerCase()}`);
    const radio = opt.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
  }
}

function setLocation(loc) {
  const el = document.getElementById('location');
  if (el) el.value = loc;
}

function quickSelectConcern(issue, urgency, symptoms) {
  const issueEl = document.getElementById('issue');
  const symptomsEl = document.getElementById('symptoms');
  if (issueEl) issueEl.value = issue;
  if (symptomsEl) symptomsEl.value = symptoms;
  selectUrgency(urgency);
}

function updateUrgencyRecommendation(issue) {
  if (issue === 'Breathing concern' || issue === 'Allergic reaction') {
    selectUrgency('High');
  } else if (issue === 'Injury' || issue === 'Pain') {
    selectUrgency('Medium');
  }
}

function detectLocation() {
  const locInput = document.getElementById('location');
  if (!locInput) return;

  if (navigator.geolocation) {
    locInput.value = 'Locating campus coordinates...';
    navigator.geolocation.getCurrentPosition(
      pos => {
        locInput.value = `Campus Geolocation • [${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}]`;
      },
      err => {
        locInput.value = 'Main Campus • Student Pavilion (GPS fallback)';
      },
      { timeout: 5000 }
    );
  } else {
    locInput.value = 'Main Campus • Student Pavilion';
  }
}

function fillSampleForm(type) {
  if (type === 'asthma') {
    document.getElementById('student_name').value = 'Jordan Miller';
    document.getElementById('student_phone').value = '(555) 723-9941';
    document.getElementById('issue').value = 'Breathing concern';
    document.getElementById('location').value = 'Science Complex • 3rd Floor Lab 302';
    document.getElementById('symptoms').value = 'Experiencing sudden shortness of breath and wheezing after chemical lab. Inhaler is in dormitory.';
    document.getElementById('details').value = 'Lab instructor is present. Please bring emergency nebulizer.';
    selectUrgency('High');
  } else if (type === 'injury') {
    document.getElementById('student_name').value = 'Casey Brooks';
    document.getElementById('student_phone').value = '(555) 431-8890';
    document.getElementById('issue').value = 'Injury';
    document.getElementById('location').value = 'Campus Recreation • Gymnasium Court B';
    document.getElementById('symptoms').value = 'Severe ankle sprain from landing awkwardly. Ankle is rapidly swelling and unable to bear any weight.';
    document.getElementById('details').value = 'Sitting on bench by court entrance. Need cold compress and wheelchair.';
    selectUrgency('Medium');
  }
}

// History filtering
function filterHistory(filter) {
  window.location.href = `history.php?filter=${filter}`;
}

function searchHistoryList(query) {
  const q = query.toLowerCase().trim();
  const items = document.querySelectorAll('#historyRequestList .request');
  let visibleCount = 0;

  items.forEach(item => {
    const searchData = item.getAttribute('data-search') || '';
    if (!q || searchData.includes(q)) {
      item.style.display = 'flex';
      visibleCount++;
    } else {
      item.style.display = 'none';
    }
  });
}

// Admin table filtering
function searchAdminTable(query) {
  const q = query.toLowerCase().trim();
  const rows = document.querySelectorAll('#adminRequestsTable tbody tr');
  rows.forEach(row => {
    const searchData = row.getAttribute('data-search') || '';
    row.style.display = (!q || searchData.includes(q)) ? '' : 'none';
  });
}

function filterAdminTableSelect(status) {
  const rows = document.querySelectorAll('#adminRequestsTable tbody tr');
  rows.forEach(row => {
    const rowStatus = row.getAttribute('data-status');
    row.style.display = (status === 'all' || rowStatus === status) ? '' : 'none';
  });
}

function filterAdminTableUrgency(urgency) {
  const rows = document.querySelectorAll('#adminRequestsTable tbody tr');
  rows.forEach(row => {
    const rowUrgency = row.getAttribute('data-urgency');
    row.style.display = (urgency === 'all' || rowUrgency === urgency) ? '' : 'none';
  });
}

function filterTableByStatus(status) {
  const select = document.getElementById('adminStatusFilter');
  if (select) {
    if (status === 'active') {
      const rows = document.querySelectorAll('#adminRequestsTable tbody tr');
      rows.forEach(row => {
        const rowStatus = row.getAttribute('data-status');
        row.style.display = (rowStatus !== 'Completed' && rowStatus !== 'Cancelled') ? '' : 'none';
      });
      select.value = 'all';
      return;
    }
    select.value = status;
    filterAdminTableSelect(status);
  }
}

function filterTableByUrgency(urgency) {
  const select = document.getElementById('adminUrgencyFilter');
  if (select) {
    select.value = urgency;
    filterAdminTableUrgency(urgency);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return text.toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
