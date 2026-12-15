/**
 * MedAlert - Shared UI Layout, Icons, Toasts & Interactive Modals
 */
(function (global) {
  'use strict';

  function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function icon(name, cls = '', size = 18) {
    const classAttr = `svg-icon ${cls}`.trim();
    const s = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    const wrap = (inner, extraAttrs = s) =>
      `<svg class="${escapeHtml(classAttr)}" width="${size}" height="${size}" viewBox="0 0 24 24" ${extraAttrs}>${inner}</svg>`;

    switch (name) {
      case 'siren':
      case 'alert':
        return wrap('<path d="M7 12a5 5 0 0 1 10 0v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-5z"/><path d="M5 21h14"/><path d="M12 3v3"/><path d="M4 6l2.5 1.5"/><path d="M20 6l-2.5 1.5"/><line x1="12" y1="12" x2="12" y2="16"/>');
      case 'phone':
        return wrap('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>');
      case 'bolt':
      case 'zap':
        return wrap('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>');
      case 'location':
      case 'map-pin':
        return wrap('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>');
      case 'shield':
        return wrap('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>');
      case 'user':
        return wrap('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>');
      case 'eye':
        return wrap('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>');
      case 'clipboard':
        return wrap('<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/>');
      case 'inbox':
        return wrap('<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>');
      case 'search':
        return wrap('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>');
      case 'download':
        return wrap('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>');
      case 'printer':
        return wrap('<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>');
      case 'refresh':
        return wrap('<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>');
      case 'warning':
        return wrap('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>');
      case 'check':
        return wrap('<polyline points="20 6 9 17 4 12"/>');
      case 'x':
      case 'cross-x':
        return wrap('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>');
      case 'cross':
      case 'medical-cross':
        return wrap('<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z"/>', 'fill="currentColor"');
      case 'clock':
        return wrap('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>');
      case 'doctor':
      case 'medic':
        return wrap('<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/>');
      case 'note':
        return wrap('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>');
      case 'lock':
        return wrap('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>');
      case 'bell':
        return wrap('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>');
      case 'package':
      case 'supplies':
        return wrap('<line x1="16.5" y1="9.4" x2="7.55" y2="4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/>');
      case 'home':
        return wrap('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>');
      case 'plus':
        return wrap('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>');
      case 'grid':
        return wrap('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>');
      case 'list':
        return wrap('<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>');
      case 'lungs':
        return wrap('<path d="M12 2v8"/><path d="M8 6h8"/><path d="M8 12c-2.5 0-5 2-5 5.5A4.5 4.5 0 0 0 7.5 22c2.5 0 3.5-2.5 3.5-5.5V10"/><path d="M16 12c2.5 0 5 2 5 5.5a4.5 4.5 0 0 1-4.5 4.5c-2.5 0-3.5-2.5-3.5-5.5V10"/>');
      case 'bandage':
        return wrap('<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.5"/>');
      case 'pulse':
        return wrap('<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>');
      case 'book':
        return wrap('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>');
      case 'microscope':
        return wrap('<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0-7-7h1"/><circle cx="9" cy="9" r="2"/><path d="M9 3v4"/><path d="M19 7l-3 3"/>');
      case 'basketball':
        return wrap('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>');
      case 'burger':
        return wrap('<path d="M4 11a8 8 0 0 1 16 0H4z"/><rect x="3" y="15" width="18" height="4" rx="2"/><line x1="4" y1="11" x2="20" y2="11"/>');
      case 'building':
        return wrap('<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="9" y1="6" x2="9.01" y2="6"/><line x1="15" y1="6" x2="15.01" y2="6"/><line x1="9" y1="10" x2="9.01" y2="10"/><line x1="15" y1="10" x2="15.01" y2="10"/><line x1="9" y1="14" x2="9.01" y2="14"/><line x1="15" y1="14" x2="15.01" y2="14"/>');
      case 'mail':
        return wrap('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>');
      case 'qr':
        return wrap('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="3" height="3"/><line x1="21" y1="14" x2="21" y2="17"/><line x1="14" y1="21" x2="17" y2="21"/><line x1="21" y1="21" x2="21" y2="21"/>');
      case 'camera':
        return wrap('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>');
      case 'file-text':
        return wrap('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>');
      case 'edit':
        return wrap('<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>');
      case 'trash':
        return wrap('<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>');
      case 'dot-green':
        return wrap('<circle cx="12" cy="12" r="7"/>', 'fill="#16A34A" stroke="none"');
      case 'dot-yellow':
      case 'dot-amber':
        return wrap('<circle cx="12" cy="12" r="7"/>', 'fill="#D97706" stroke="none"');
      case 'dot-red':
        return wrap('<circle cx="12" cy="12" r="7"/>', 'fill="#DC2626" stroke="none"');
      default:
        return '';
    }
  }

  function statusClass(s) {
    if (s === 'Completed') return 'done';
    if (s === 'Responder assigned' || s === 'En route') return 'info';
    if (s === 'Cancelled') return 'cancelled';
    return 'pending';
  }

  function urgencyClass(u) {
    if (u === 'High') return 'urg-high';
    if (u === 'Medium') return 'urg-med';
    return 'urg-low';
  }

  function badge(s) {
    if (!s) return '<span class="badge" style="background: var(--gray-100); color: var(--gray-600); border: 1px solid var(--gray-300);">0</span>';
    return `<span class="badge ${statusClass(s)}">${escapeHtml(s)}</span>`;
  }

  function urgencyBadge(u) {
    if (!u) return '<span class="badge" style="background: var(--gray-100); color: var(--gray-600);">0</span>';
    return `<span class="badge ${urgencyClass(u)}">${escapeHtml(u)} Urgency</span>`;
  }

  function showToast(type, msg) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type || 'info'}`;
    toast.innerHTML = `
      <div>${escapeHtml(msg)}</div>
      <button type="button" class="toast-close" aria-label="Close notification">&times;</button>
    `;
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.35s ease';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 380);
    }, 4500);
  }

  function renderHeader(navView) {
    const host = document.getElementById('app-header');
    if (!host) return;

    const Store = global.MedAlertStore;
    const isStaff = Store.isStaff();
    const isAdmin = Store.isAdmin();
    const user = Store.getUser();
    const metrics = Store.getMetrics();
    const eqStats = Store.getEquipmentStats();
    const staffStats = Store.getStaffStats();
    const unreadNotifs = Store.getUnreadNotifCount();

    const linksHtml = isStaff
      ? `
        ${isAdmin ? `
          <a class="${navView === 'admin-console' ? 'active' : ''}" href="admin-console.html">
            Admin Console
          </a>
        ` : ''}
        <a class="${navView === 'admin' ? 'active' : ''}" href="admin.html">
          Clinic Dashboard
          ${metrics.active > 0 ? `<span class="badge urg-high" style="margin-left:0.35rem;font-size:0.65rem;padding:0.15rem 0.45rem;">${metrics.active}</span>` : ''}
        </a>
        <a class="${navView === 'equipment' ? 'active' : ''}" href="equipment.html">
          Medical Equipment
          ${eqStats.alert_count > 0 ? `<span class="badge urg-med" style="margin-left:0.35rem;font-size:0.65rem;padding:0.15rem 0.45rem;">${eqStats.alert_count}</span>` : ''}
        </a>
        ${isAdmin ? `
          <a class="${navView === 'staff' ? 'active' : ''}" href="staff.html">
            Staff Management
            <span class="badge info" style="margin-left:0.35rem;font-size:0.65rem;padding:0.15rem 0.45rem;">${staffStats.available} Active</span>
          </a>
        ` : ''}
        <a class="${navView === 'history' ? 'active' : ''}" href="history.html">Incident Log</a>
      `
      : `
        <a class="${navView === 'form' ? 'active' : ''}" href="form.html">+ New Request</a>
        <a class="${navView === 'track' ? 'active' : ''}" href="track.html">Track Request</a>
        <a class="${navView === 'history' ? 'active' : ''}" href="history.html">Request History</a>
      `;

    let authHtml = '';
    if (isStaff && user) {
      authHtml = `
        <div style="display:flex;align-items:center;gap:0.6rem;font-size:0.82rem;">
          <span style="font-weight:700;color:var(--navy);display:inline-flex;align-items:center;gap:0.3rem;">
            ${icon(isAdmin ? 'shield' : 'doctor', '', 15)} ${escapeHtml(user.name)}
            <span class="badge ${isAdmin ? 'urg-high' : 'info'}" style="font-size:0.65rem;padding:0.12rem 0.4rem;">${isAdmin ? 'ADMIN' : 'STAFF'}</span>
          </span>
          ${!isAdmin ? `<a href="login.html?role=admin" class="staff-link" style="font-size:0.78rem;">Admin Login</a>` : ''}
          <button type="button" class="staff-link" onclick="MedAlertUI.handleLogout()" style="color:var(--primary);text-decoration:underline;font-weight:600;font-size:0.78rem;padding:0.2rem 0.4rem;background:none;border:none;cursor:pointer;">
            Sign Out
          </button>
        </div>
      `;
    } else {
      authHtml = `
        <a href="login.html" class="staff-link" title="Admin &amp; Clinic Staff Sign In">
          ${icon('lock', '', 15)} Admin / Staff Login
        </a>
      `;
    }

    if (typeof document !== 'undefined' && document.head && !document.querySelector('link[rel="icon"]')) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/jpeg';
      link.href = 'assets/medalert-logo.jpg';
      document.head.appendChild(link);
    }

    host.innerHTML = `
      <header class="top">
        <a class="brand-wrap" href="mainpage.html">
          <div class="brand-icon"><img src="assets/medalert-logo.jpg" alt="MedAlert Logo"></div>
          <div class="brand-text">
            <span class="brand">Med<span>Alert</span></span>
            <span class="sub">CAMPUS EMERGENCY &amp; HEALTH RESPONSE</span>
          </div>
        </a>

        <nav class="links">${linksHtml}</nav>

        <div class="nav-actions">
          ${authHtml}
          <button type="button" class="notif-btn" onclick="openNotificationsModal()" title="Notifications (Emergency &amp; Supplies Alerts)" aria-label="Notifications">
            ${icon('bell', '', 19)}
            ${unreadNotifs > 0 ? `<span class="notif-badge">${unreadNotifs}</span>` : ''}
          </button>
        </div>
      </header>
    `;
  }

  function renderMobileNav(navView) {
    const host = document.getElementById('app-mobile-nav');
    if (!host) return;
    const isStaff = global.MedAlertStore.isStaff();

    host.innerHTML = `
      <nav class="mobile-nav">
        <a class="${navView === 'mainpage' ? 'active' : ''}" href="mainpage.html">
          ${icon('home', '', 20)}
          <span>Home</span>
        </a>
        <a class="${navView === 'form' ? 'active' : ''}" href="form.html">
          ${icon('plus', '', 20)}
          <span>Request</span>
        </a>
        <a class="${navView === 'track' ? 'active' : ''}" href="track.html">
          ${icon('search', '', 20)}
          <span>Track</span>
        </a>
        <a class="${navView === 'history' ? 'active' : ''}" href="history.html">
          ${icon('list', '', 20)}
          <span>History</span>
        </a>
        ${isStaff ? `
          <a class="${navView === 'admin-console' ? 'active' : ''}" href="admin-console.html">
            ${icon('shield', '', 20)}
            <span>Admin</span>
          </a>
          <a class="${navView === 'admin' ? 'active' : ''}" href="admin.html">
            ${icon('grid', '', 20)}
            <span>Clinic</span>
          </a>
        ` : ''}
        <button type="button" class="sos-nav-btn" onclick="openEmergencyModal()">
          ${icon('siren', '', 20)}
          <span>SOS</span>
        </button>
      </nav>
    `;
  }

  function renderFooter() {
    const host = document.getElementById('app-footer');
    if (!host) return;
    host.innerHTML = `
      <footer class="foot">
        MedAlert Campus Emergency &amp; Health Platform · Local Browser Storage Mode · <a href="medalert_landing_page.html" style="text-decoration:underline;">Product Overview</a> · Real emergency? Call 911 immediately.
      </footer>
    `;
  }

  function renderModals() {
    const host = document.getElementById('app-modals');
    if (!host) return;

    const Store = global.MedAlertStore;
    const responders = Store.getAvailableResponderLabels();
    const responderOpts = responders.map(r => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join('');
    const user = Store.getUser();
    const defaultLoc = 'Main Campus • Quad / Library Steps';

    host.innerHTML = `
      <!-- 1. INCIDENT DETAILS MODAL -->
      <div class="modal-backdrop" id="requestDetailModal">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <span class="eyebrow" id="modalReqEyebrow">INCIDENT DETAILS</span>
              <h3 id="modalReqId">Incident Details</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('requestDetailModal')">&times;</button>
          </div>
          <div class="modal-body" id="modalReqBody"></div>
          <div class="modal-footer" id="modalReqFooter">
            <button type="button" class="btn btn-outline" onclick="closeModal('requestDetailModal')">Close</button>
          </div>
        </div>
      </div>

      <!-- 2. EMERGENCY HOTLINES MODAL -->
      <div class="modal-backdrop" id="emergencyHotlineModal">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-header" style="background:#FEF2F2;border-color:#FECACA;">
            <div>
              <span class="eyebrow" style="color:var(--primary);">IMMEDIATE ASSISTANCE</span>
              <h3 style="color:var(--primary);display:flex;align-items:center;gap:0.5rem;">
                ${icon('siren', '', 20)} Emergency Hotlines
              </h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('emergencyHotlineModal')">&times;</button>
          </div>
          <div class="modal-body">
            <p class="small muted" style="margin-bottom:1.25rem;">Click any hotline to dial immediately, or copy the direct response number for your campus:</p>
            <div style="display:flex;flex-direction:column;gap:0.85rem;">
              <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:12px;padding:1rem;display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <strong style="color:var(--primary);font-size:1.05rem;">National Emergency Services</strong>
                  <div class="small muted">Police, Fire &amp; City Ambulance</div>
                </div>
                <a class="btn btn-danger btn-sm" href="tel:911">${icon('phone', '', 14)} Dial 911</a>
              </div>
              <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:12px;padding:1rem;display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <strong style="color:var(--primary);font-size:1.05rem;">Student Health Center</strong>
                  <div class="small muted">Registered Nurse Triage (555) 0144</div>
                </div>
                <div style="display:flex;gap:0.35rem;">
                  <button type="button" class="btn btn-outline btn-sm" onclick="copyToClipboard('(555) 0144')">${icon('clipboard', '', 14)} Copy</button>
                  <a class="btn btn-primary btn-sm" href="tel:5550144">${icon('phone', '', 14)} Call</a>
                </div>
              </div>
              <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:12px;padding:1rem;display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <strong style="color:var(--purple);font-size:1.05rem;">Crisis Counseling Support</strong>
                  <div class="small muted">Confidential Emotional Support (555) 0188</div>
                </div>
                <div style="display:flex;gap:0.35rem;">
                  <button type="button" class="btn btn-outline btn-sm" onclick="copyToClipboard('(555) 0188')">${icon('clipboard', '', 14)} Copy</button>
                  <a class="btn btn-outline btn-sm" href="tel:5550188" style="color:var(--purple);">${icon('phone', '', 14)} Call</a>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" onclick="closeModal('emergencyHotlineModal')">Close</button>
          </div>
        </div>
      </div>

      <!-- 3. ONE-TAP SOS MODAL -->
      <div class="modal-backdrop" id="sosModal">
        <div class="modal-card" style="max-width:480px;">
          <div class="modal-header" style="background:#FEF2F2;border-color:#FECACA;">
            <div>
              <span class="eyebrow" style="color:var(--primary);">HIGH PRIORITY BEACON</span>
              <h3 style="color:var(--primary);display:flex;align-items:center;gap:0.5rem;">${icon('siren', '', 20)} Trigger Campus SOS</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('sosModal')">&times;</button>
          </div>
          <form id="sosModalForm">
            <div class="modal-body">
              <p style="font-weight:600;color:var(--navy);margin-bottom:0.5rem;">This triggers an immediate high-priority beacon to campus safety &amp; clinic responders.</p>
              <p class="small muted" style="margin-bottom:1.25rem;">Use for severe emergencies requiring instant mobile response.</p>
              <div class="field">
                <label for="sos_location">Confirm Your Current Location</label>
                <input id="sos_location" name="location" value="${escapeHtml(defaultLoc)}" required>
              </div>
            </div>
            <div class="modal-footer" style="background:#fff;">
              <button type="button" class="btn btn-outline" onclick="closeModal('sosModal')">Cancel</button>
              <button type="submit" class="btn btn-danger">${icon('siren', '', 16)} Send Instant SOS Now</button>
            </div>
          </form>
        </div>
      </div>

      <!-- 4. ASSIGN RESPONDER / REQUEST REASSIGNMENT MODAL -->
      <div class="modal-backdrop" id="assignModal">
        <div class="modal-card" style="max-width:480px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow" id="assignModalEyebrow">ADMIN DISPATCH &amp; VALIDATION</span>
              <h3 id="assignModalTitle">Assign Medical Responder</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('assignModal')">&times;</button>
          </div>
          <form id="assignModalForm">
            <input type="hidden" id="assignModalReqId" value="">
            <div class="modal-body">
              <div id="assignModalNotice" style="display:none;background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;padding:0.7rem 0.85rem;border-radius:8px;font-size:0.82rem;margin-bottom:1rem;line-height:1.45;"></div>
              <div class="field" style="margin-bottom:1rem;">
                <label for="assignResponderSelect" id="assignResponderLabel">Select Available Responder</label>
                <select id="assignResponderSelect" required>${responderOpts}</select>
              </div>
              <div class="field" id="assignReasonFieldWrap" style="display:none;margin-bottom:1rem;">
                <label for="assignReasonSelect">Reason for Reassignment *</label>
                <select id="assignReasonSelect">
                  <option value="">-- Select Reason --</option>
                  <option value="Nurse currently occupied with another emergency">Nurse currently occupied with another emergency</option>
                  <option value="Shift handover / End of shift">Shift handover / End of shift</option>
                  <option value="Closer responder available near location">Closer responder available near location</option>
                  <option value="Specialized medical skill required">Specialized medical skill required</option>
                  <option value="Other">Other</option>
                </select>
                <div id="assignReasonOtherWrap" class="other-input-wrap" style="display:none;">
                  <input id="assignReasonOtherInput" placeholder="Specify exact reason for reassignment...">
                  <button type="button" class="btn btn-outline btn-sm other-reset-btn" id="assignReasonOtherReset" title="Back to preset reasons">&times; List</button>
                </div>
              </div>
              <div class="field">
                <label for="assignEtaInput">Estimated Arrival Time (ETA)</label>
                <input id="assignEtaInput" value="4 mins" placeholder="e.g. 3-5 mins" required>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" onclick="closeModal('assignModal')">Cancel</button>
              <button type="submit" class="btn btn-primary" id="assignModalSubmitBtn">Assign &amp; Validate &rarr;</button>
            </div>
          </form>
        </div>
      </div>

      <!-- 5. ADD TRIAGE NOTE MODAL -->
      <div class="modal-backdrop" id="noteModal">
        <div class="modal-card" style="max-width:480px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">INCIDENT LOG</span>
              <h3 id="noteModalTitle">Add Dispatch / Triage Note</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('noteModal')">&times;</button>
          </div>
          <form id="noteModalForm">
            <input type="hidden" id="noteModalReqId" value="">
            <div class="modal-body">
              <div class="field" style="margin-bottom:1rem;">
                <label for="noteAuthor">Logged By</label>
                <input id="noteAuthor" value="${escapeHtml(user ? user.name : 'Clinic Triage Desk')}" required>
              </div>
              <div class="field">
                <label for="noteContent">Note / Update Details</label>
                <textarea id="noteContent" placeholder="Enter clinical observation, responder location, or follow-up note..." required></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" onclick="closeModal('noteModal')">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Note</button>
            </div>
          </form>
        </div>
      </div>

      <!-- 5B. EDIT INCIDENT MODAL -->
      <div class="modal-backdrop" id="editRequestModal">
        <div class="modal-card" style="max-width:560px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">EDIT INCIDENT</span>
              <h3 id="editReqModalTitle">Edit Medical Request</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('editRequestModal')">&times;</button>
          </div>
          <form id="editRequestModalForm">
            <input type="hidden" id="editReqId" value="">
            <div class="modal-body">
              <div class="formgrid">
                <div class="field">
                  <label for="editReqStudent">Requester Name</label>
                  <input id="editReqStudent" required>
                </div>
                <div class="field">
                  <label for="editReqPhone">Contact Phone</label>
                  <input id="editReqPhone" required>
                </div>
                <div class="field full">
                  <label for="editReqEmail">Gmail Address</label>
                  <input id="editReqEmail" type="email" placeholder="student@gmail.com">
                </div>
                <div class="field">
                  <label for="editReqIssue">Primary Concern</label>
                  <select id="editReqIssue" required>
                    <option value="Feeling unwell">Feeling unwell</option>
                    <option value="Injury">Injury</option>
                    <option value="Pain">Pain</option>
                    <option value="Breathing concern">Breathing concern</option>
                    <option value="Allergic reaction">Allergic reaction</option>
                    <option value="Immediate Medical Assistance">Immediate Medical Assistance</option>
                    <option value="Other">Other</option>
                  </select>
                  <div id="editReqIssueOtherWrap" style="display:none;gap:0.4rem;align-items:center;">
                    <input id="editReqIssueOther" placeholder="Specify medical concern..." style="flex:1;">
                    <button type="button" id="editReqIssueResetBtn" class="btn btn-outline btn-sm" title="Back to dropdown">&larr; List</button>
                  </div>
                </div>
                <div class="field">
                  <label for="editReqUrgency">Urgency</label>
                  <select id="editReqUrgency" required>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div class="field">
                  <label for="editReqStatus">Status</label>
                  <select id="editReqStatus" required>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Responder assigned">Responder assigned</option>
                    <option value="En route">En route</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div class="field">
                  <label for="editReqEta">ETA / Resolution</label>
                  <input id="editReqEta" placeholder="e.g. 4 mins">
                </div>
                <div class="field full">
                  <label for="editReqLocation">Campus Location</label>
                  <input id="editReqLocation" required>
                </div>
                <div class="field full">
                  <label for="editReqNeededItems">Medicine / Equipment Needed (Optional)</label>
                  <input id="editReqNeededItems" placeholder="e.g. Asthma Inhaler, Ice Pack, Bandages...">
                </div>
                <div class="field full">
                  <label for="editReqDetails">Concern &amp; Clinical Details</label>
                  <textarea id="editReqDetails"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer" style="justify-content:space-between;">
              <button type="button" class="btn btn-outline-danger btn-sm" id="editReqDeleteBtn">${icon('trash', '', 14)} Delete Incident</button>
              <div style="display:flex;gap:0.5rem;">
                <button type="button" class="btn btn-outline" onclick="closeModal('editRequestModal')">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- 6. CANCEL REQUEST MODAL -->
      <div class="modal-backdrop" id="cancelModal">
        <div class="modal-card" style="max-width:460px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow" style="color:var(--amber);">CANCEL REQUEST</span>
              <h3 id="cancelModalTitle">Cancel Medical Request</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('cancelModal')">&times;</button>
          </div>
          <form id="cancelModalForm">
            <input type="hidden" id="cancelModalReqId" value="">
            <div class="modal-body">
              <p class="small muted">Are you sure you want to cancel this request? Responders will stand down.</p>
              <div class="field">
                <label for="cancelReason">Reason for Cancellation</label>
                <select id="cancelReason">
                  <option value="Resolved on own / Feeling better">Resolved on own / Feeling better</option>
                  <option value="Accidental submission">Accidental submission</option>
                  <option value="Transported by friend / family">Transported by friend / family</option>
                  <option value="Other">Other</option>
                </select>
                <div id="cancelReasonOtherWrap" style="display:none;gap:0.4rem;align-items:center;">
                  <input id="cancelReasonOther" placeholder="Specify reason for cancellation..." style="flex:1;">
                  <button type="button" id="cancelReasonResetBtn" class="btn btn-outline btn-sm" title="Back to dropdown">&larr; List</button>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" onclick="closeModal('cancelModal')">Keep Request</button>
              <button type="submit" class="btn btn-danger">Confirm Cancellation</button>
            </div>
          </form>
        </div>
      </div>

      <!-- 7. NOTIFICATIONS MODAL -->
      <div class="modal-backdrop" id="notificationsModal">
        <div class="modal-card" style="max-width:640px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">LIVE CAMPUS TRIAGE FEED</span>
              <h3 id="notifModalHeaderTitle" style="display:flex;align-items:center;gap:0.5rem;margin:0.2rem 0 0;">
                ${icon('bell', '', 20)} Notifications &amp; Alerts
              </h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('notificationsModal')">&times;</button>
          </div>
          <div class="modal-body" style="padding-top:1rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:0.5rem;">
              <div class="pills" style="margin:0;">
                <button type="button" class="pill active" id="notifPill-all" onclick="filterNotifications('all')">All</button>
                <button type="button" class="pill" id="notifPill-emergency" onclick="filterNotifications('emergency')">${icon('siren', '', 14)} Emergencies</button>
                <button type="button" class="pill" id="notifPill-emergency_supplies" onclick="filterNotifications('emergency_supplies')">${icon('package', '', 14)} Supplies Needed</button>
              </div>
              <button type="button" id="markAllNotifsBtn" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:0.25rem 0.6rem;">
                ${icon('check', '', 12)} Mark all read
              </button>
            </div>
            <div class="notif-list" id="notificationsContainer"></div>
          </div>
        </div>
      </div>

      <!-- 8. REQUEST EMERGENCY SUPPLIES MODAL -->
      <div class="modal-backdrop" id="requestSuppliesModal">
        <div class="modal-card" style="max-width:500px;">
          <div class="modal-header" style="background:#FFFBEB;border-color:#FDE68A;">
            <div>
              <span class="eyebrow" style="color:var(--amber);">SUPPLY REQUISITION</span>
              <h3 style="color:var(--navy);display:flex;align-items:center;gap:0.5rem;margin:0.2rem 0 0;">
                ${icon('package', '', 18)} Request Emergency Supplies
              </h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('requestSuppliesModal')">&times;</button>
          </div>
          <form id="requestSuppliesForm">
            <div class="modal-body">
              <p class="small muted" style="margin-bottom:1rem;">Notify the clinic triage desk that supplies are needed or depleted at a campus station.</p>
              <div class="field" style="margin-bottom:1rem;">
                <label for="suppliesItemSelect">Supply Item / Kit Needed</label>
                <select id="suppliesItemSelect" required>
                  <option value="Advanced Trauma & Bleeding Control Pack">Advanced Trauma &amp; Bleeding Control Pack</option>
                  <option value="Automated External Defibrillator (AED) Unit">AED Adult / Pediatric Electrode Pads</option>
                  <option value="Portable Medical Oxygen Tank (O2 5L)">Portable Medical Oxygen Tank (O2 5L)</option>
                  <option value="Ultrasonic Emergency Nebulizer & Saline">Ultrasonic Emergency Nebulizer &amp; Saline</option>
                  <option value="SAM Splint & Cervical Collar Kit">SAM Splint &amp; Cervical Collar Kit</option>
                  <option value="Sterile Gauze, Bandages & Hemostatic Dressings">Sterile Gauze, Bandages &amp; Hemostatic Dressings</option>
                  <option value="Foldable Transport Wheelchair">Transport Wheelchair Replacement</option>
                  <option value="Other Medical Equipment">Other Medical Equipment / Supplies</option>
                </select>
                <div id="suppliesItemOtherWrap" style="display:none;gap:0.4rem;align-items:center;">
                  <input id="suppliesItemOther" placeholder="Specify exact medicine or supply item..." style="flex:1;">
                  <button type="button" id="suppliesItemResetBtn" class="btn btn-outline btn-sm" title="Back to dropdown">&larr; List</button>
                </div>
              </div>
              <div class="field" style="margin-bottom:1rem;">
                <label for="suppliesLocation">Campus Location / Station</label>
                <input id="suppliesLocation" value="Campus Recreation • Gymnasium Court B" required>
              </div>
              <div class="field" style="margin-bottom:1rem;">
                <label for="suppliesUrgency">Priority Level</label>
                <select id="suppliesUrgency">
                  <option value="Immediate Emergency">Immediate Emergency (Zero stock remaining)</option>
                  <option value="High Priority" selected>High Priority (Low reserve level)</option>
                  <option value="Standard Restock">Standard Scheduled Restock</option>
                </select>
              </div>
              <div class="field">
                <label for="suppliesDetails">Additional Details / Quantity</label>
                <textarea id="suppliesDetails" placeholder="Specify quantity, current stock, or emergency context..."></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" onclick="closeModal('requestSuppliesModal')">Cancel</button>
              <button type="submit" class="btn btn-primary">${icon('package', '', 14)} Submit Supply Request</button>
            </div>
          </form>
        </div>
      </div>

      <!-- 9. CHECKOUT EQUIPMENT MODAL -->
      <div class="modal-backdrop" id="checkoutEquipmentModal">
        <div class="modal-card" style="max-width:480px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">EQUIPMENT DISPATCH</span>
              <h3 id="checkoutModalTitle">Check Out Equipment</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('checkoutEquipmentModal')">&times;</button>
          </div>
          <form id="checkoutEquipmentForm">
            <input type="hidden" id="checkoutEquipmentId" value="">
            <div class="modal-body">
              <div class="field" style="margin-bottom:1.1rem;">
                <label for="checkoutResponderSelect">Assign to Responder / Clinic Staff</label>
                <select id="checkoutResponderSelect" required>
                  ${responderOpts}
                  <option value="Clinic Observation Room">Clinic Observation Room</option>
                  <option value="First Response Mobile Unit">First Response Mobile Unit</option>
                </select>
              </div>
              <div class="field">
                <label for="checkoutIncidentRef">Associated Incident Ref (Optional)</label>
                <input id="checkoutIncidentRef" placeholder="e.g. MA-2026-1051 or Routine On-Duty">
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" onclick="closeModal('checkoutEquipmentModal')">Cancel</button>
              <button type="submit" class="btn btn-primary">Confirm Checkout</button>
            </div>
          </form>
        </div>
      </div>

      <!-- 10. ADD EQUIPMENT MODAL -->
      <div class="modal-backdrop" id="addEquipmentModal">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">INVENTORY MANAGEMENT</span>
              <h3>Add Medical Tool / Equipment</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('addEquipmentModal')">&times;</button>
          </div>
          <form id="addEquipmentForm">
            <div class="modal-body">
              <div class="formgrid">
                <div class="field">
                  <label for="eqCode">Equipment Code</label>
                  <input id="eqCode" placeholder="e.g. EQ-AED-04">
                </div>
                <div class="field">
                  <label for="eqCategory">Category</label>
                  <select id="eqCategory" required>
                    <option value="Life Support & Resuscitation">Life Support &amp; Resuscitation</option>
                    <option value="First Aid & Trauma">First Aid &amp; Trauma</option>
                    <option value="Respiratory Support">Respiratory Support</option>
                    <option value="Mobility & Evacuation">Mobility &amp; Evacuation</option>
                    <option value="Diagnostics & Monitoring">Diagnostics &amp; Monitoring</option>
                    <option value="Orthopedic & Splints">Orthopedic &amp; Splints</option>
                  </select>
                </div>
                <div class="field full">
                  <label for="eqName">Equipment / Tool Name</label>
                  <input id="eqName" placeholder="e.g. Pediatric Defibrillator Kit" required>
                </div>
                <div class="field full">
                  <label for="eqLocation">Campus Station / Location</label>
                  <input id="eqLocation" placeholder="e.g. Science Complex • 2nd Floor Corridor" required>
                </div>
                <div class="field">
                  <label for="eqQty">Quantity in Stock</label>
                  <input type="number" id="eqQty" value="2" min="0" required>
                </div>
                <div class="field">
                  <label for="eqMinQty">Minimum Reserve Level</label>
                  <input type="number" id="eqMinQty" value="1" min="1" required>
                </div>
                <div class="field full">
                  <label for="eqNotes">Notes / Specifications</label>
                  <textarea id="eqNotes" placeholder="Battery status, sterilization date, or accessories included..."></textarea>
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

      <!-- 10B. EDIT EQUIPMENT MODAL -->
      <div class="modal-backdrop" id="editEquipmentModal">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">EDIT INVENTORY</span>
              <h3>Edit Equipment Item</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('editEquipmentModal')">&times;</button>
          </div>
          <form id="editEquipmentForm">
            <input type="hidden" id="editEqId" value="">
            <div class="modal-body">
              <div class="formgrid">
                <div class="field">
                  <label for="editEqCode">Equipment Code</label>
                  <input id="editEqCode" required>
                </div>
                <div class="field">
                  <label for="editEqStatus">Status</label>
                  <select id="editEqStatus" required>
                    <option value="Available">Available</option>
                    <option value="In Use">In Use</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Restock Required">Restock Required</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
                <div class="field full">
                  <label for="editEqName">Equipment / Tool Name</label>
                  <input id="editEqName" required>
                </div>
                <div class="field">
                  <label for="editEqCategory">Category</label>
                  <select id="editEqCategory" required>
                    <option value="Life Support & Resuscitation">Life Support &amp; Resuscitation</option>
                    <option value="First Aid & Trauma">First Aid &amp; Trauma</option>
                    <option value="Respiratory Support">Respiratory Support</option>
                    <option value="Mobility & Evacuation">Mobility &amp; Evacuation</option>
                    <option value="Diagnostics & Monitoring">Diagnostics &amp; Monitoring</option>
                    <option value="Orthopedic & Splints">Orthopedic &amp; Splints</option>
                  </select>
                </div>
                <div class="field">
                  <label for="editEqLocation">Campus Station / Location</label>
                  <input id="editEqLocation" required>
                </div>
                <div class="field">
                  <label for="editEqQty">Quantity in Stock</label>
                  <input type="number" id="editEqQty" min="0" required>
                </div>
                <div class="field">
                  <label for="editEqMinQty">Minimum Reserve</label>
                  <input type="number" id="editEqMinQty" min="1" required>
                </div>
                <div class="field full">
                  <label for="editEqNotes">Notes / Specifications</label>
                  <textarea id="editEqNotes"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer" style="justify-content:space-between;">
              <button type="button" class="btn btn-outline-danger btn-sm" id="editEqDeleteBtn">${icon('trash', '', 14)} Delete Item</button>
              <div style="display:flex;gap:0.5rem;">
                <button type="button" class="btn btn-outline" onclick="closeModal('editEquipmentModal')">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- 11. ADD STAFF MODAL -->
      <div class="modal-backdrop" id="addStaffModal">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">CLINIC ROSTER</span>
              <h3>Add Staff Responder</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('addStaffModal')">&times;</button>
          </div>
          <form id="addStaffForm">
            <div class="modal-body">
              <div class="formgrid">
                <div class="field full">
                  <label for="staffFullName">Full Name &amp; Title</label>
                  <input id="staffFullName" placeholder="e.g. Nurse Clara Oswald, RN" required>
                </div>
                <div class="field">
                  <label for="staffBadge">Badge Number</label>
                  <input id="staffBadge" placeholder="e.g. 405" required>
                </div>
                <div class="field">
                  <label for="staffType">Responder Role / Type</label>
                  <select id="staffType" required>
                    <option value="nurse">Nurse</option>
                    <option value="paramedic">Paramedic</option>
                    <option value="physician">Physician / Doctor</option>
                    <option value="first_aid">First Aid Responder</option>
                    <option value="campus_safety">Campus Safety Officer</option>
                  </select>
                </div>
                <div class="field">
                  <label for="staffEmail">Campus Email</label>
                  <input type="email" id="staffEmail" placeholder="c.oswald@campus.edu">
                </div>
                <div class="field">
                  <label for="staffPhone">Direct Contact Phone</label>
                  <input id="staffPhone" placeholder="(555) 0148">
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

      <!-- 11B. EDIT STAFF MODAL -->
      <div class="modal-backdrop" id="editStaffModal">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">EDIT ROSTER MEMBER</span>
              <h3>Edit Staff Responder</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('editStaffModal')">&times;</button>
          </div>
          <form id="editStaffForm">
            <input type="hidden" id="editStaffId" value="">
            <div class="modal-body">
              <div class="formgrid">
                <div class="field full">
                  <label for="editStaffName">Full Name &amp; Title</label>
                  <input id="editStaffName" required>
                </div>
                <div class="field">
                  <label for="editStaffBadge">Badge Number</label>
                  <input id="editStaffBadge" required>
                </div>
                <div class="field">
                  <label for="editStaffType">Responder Role / Type</label>
                  <select id="editStaffType" required>
                    <option value="nurse">Nurse</option>
                    <option value="paramedic">Paramedic</option>
                    <option value="physician">Physician / Doctor</option>
                    <option value="first_aid">First Aid Responder</option>
                    <option value="campus_safety">Campus Safety Officer</option>
                  </select>
                </div>
                <div class="field">
                  <label for="editStaffAvail">Duty Status</label>
                  <select id="editStaffAvail" required>
                    <option value="available">Available</option>
                    <option value="busy">Busy / Dispatched</option>
                    <option value="off_duty">Off Duty</option>
                  </select>
                </div>
                <div class="field">
                  <label for="editStaffPhone">Direct Phone</label>
                  <input id="editStaffPhone">
                </div>
                <div class="field full">
                  <label for="editStaffEmail">Campus Email</label>
                  <input type="email" id="editStaffEmail">
                </div>
              </div>
            </div>
            <div class="modal-footer" style="justify-content:space-between;">
              <button type="button" class="btn btn-outline-danger btn-sm" id="editStaffDeleteBtn">${icon('trash', '', 14)} Remove Staff</button>
              <div style="display:flex;gap:0.5rem;">
                <button type="button" class="btn btn-outline" onclick="closeModal('editStaffModal')">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- 12. ADD / EDIT CAMPUS ACCOUNT MODAL (ADMIN USER MANAGEMENT) -->
      <div class="modal-backdrop" id="accountModal">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-header">
            <div>
              <span class="eyebrow">USER DIRECTORY</span>
              <h3 id="accountModalTitle">Add Campus User</h3>
            </div>
            <button type="button" class="modal-close" onclick="closeModal('accountModal')">&times;</button>
          </div>
          <form id="accountModalForm">
            <input type="hidden" id="acctId" value="">
            <div class="modal-body">
              <div class="formgrid">
                <div class="field full">
                  <label for="acctName">Full Name</label>
                  <input id="acctName" placeholder="e.g. Morgan Lee" required>
                </div>
                <div class="field">
                  <label for="acctRole">Account Role</label>
                  <select id="acctRole" required>
                    <option value="student">Student</option>
                    <option value="nurse">Nurse</option>
                    <option value="paramedic">Paramedic</option>
                    <option value="physician">Physician</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div class="field">
                  <label for="acctCampusId">Campus / Badge ID</label>
                  <input id="acctCampusId" placeholder="e.g. STU-2026-0192">
                </div>
                <div class="field">
                  <label for="acctEmail">Campus Email</label>
                  <input type="email" id="acctEmail" placeholder="name@campus.edu">
                </div>
                <div class="field">
                  <label for="acctPhone">Phone</label>
                  <input id="acctPhone" placeholder="(555) 0100">
                </div>
                <div class="field full">
                  <label for="acctStatus">Account Status</label>
                  <select id="acctStatus" required>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="modal-footer" style="justify-content:space-between;">
              <button type="button" class="btn btn-outline-danger btn-sm" id="acctDeleteBtn" style="display:none;">${icon('trash', '', 14)} Delete User</button>
              <div style="display:flex;gap:0.5rem;margin-left:auto;">
                <button type="button" class="btn btn-outline" onclick="closeModal('accountModal')">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Account</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    `;

    wireModalEvents();
  }

  function refreshResponderSelects() {
    const responders = global.MedAlertStore.getAvailableResponderLabels();
    const opts = responders.map(r => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join('');
    const assignSel = document.getElementById('assignResponderSelect');
    if (assignSel) assignSel.innerHTML = opts;
    const checkoutSel = document.getElementById('checkoutResponderSelect');
    if (checkoutSel) {
      checkoutSel.innerHTML = opts +
        '<option value="Clinic Observation Room">Clinic Observation Room</option>' +
        '<option value="First Response Mobile Unit">First Response Mobile Unit</option>';
    }
  }

  function renderNotificationsFeed() {
    const Store = global.MedAlertStore;
    const list = Store.getNotifications();
    const unread = Store.getUnreadNotifCount();

    const titleEl = document.getElementById('notifModalHeaderTitle');
    if (titleEl) {
      titleEl.innerHTML = `${icon('bell', '', 20)} Notifications &amp; Alerts ${unread > 0 ? `<span class="badge urg-high" style="font-size:0.72rem;padding:0.2rem 0.5rem;">${unread} Unread</span>` : ''}`;
    }

    const allPill = document.getElementById('notifPill-all');
    if (allPill) allPill.textContent = `All (${list.length})`;

    const markAllBtn = document.getElementById('markAllNotifsBtn');
    if (markAllBtn) markAllBtn.style.display = unread > 0 ? 'inline-flex' : 'none';

    const container = document.getElementById('notificationsContainer');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:2.5rem 1rem;color:var(--gray-500);">
          <div style="margin-bottom:0.5rem;color:var(--gray-400);display:flex;justify-content:center;">${icon('check', '', 40)}</div>
          <strong style="color:var(--navy);display:block;font-size:1rem;">All caught up!</strong>
          <p class="small muted" style="margin:0.2rem 0 0;">No unread emergency alerts or supplies requests currently pending.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(n => {
      const isUnread = !n.is_read;
      const nType = n.notification_type || 'dispatch';
      const cardTypeClass = nType === 'emergency' ? 'emergency' : (nType === 'emergency_supplies' ? 'supplies' : 'dispatch');
      const iconName = nType === 'emergency' ? 'siren' : (nType === 'emergency_supplies' ? 'package' : 'doctor');
      return `
        <div class="notif-card ${cardTypeClass} ${isUnread ? 'unread' : ''}" data-type="${escapeHtml(nType)}">
          <div class="notif-card-icon">${icon(iconName, '', 18)}</div>
          <div class="notif-card-content">
            <div class="notif-card-header">
              <span class="notif-card-title">${escapeHtml(n.title)}</span>
              <span class="notif-card-time">${escapeHtml(n.time_ago)}</span>
            </div>
            <div class="notif-card-desc">${escapeHtml(n.message)}</div>
            <div class="notif-card-actions">
              ${nType === 'emergency_supplies'
                ? `<a href="equipment.html" class="btn btn-primary btn-sm" style="font-size:0.74rem;padding:0.25rem 0.6rem;">${icon('bandage', '', 13)} View Supplies &amp; Restock</a>`
                : (nType === 'emergency'
                  ? `<a href="admin.html" class="btn btn-danger btn-sm" style="font-size:0.74rem;padding:0.25rem 0.6rem;">${icon('siren', '', 13)} View Clinic Dispatch</a>`
                  : '')}
              ${isUnread ? `<button type="button" class="btn btn-outline btn-sm" style="font-size:0.72rem;padding:0.2rem 0.5rem;" onclick="MedAlertUI.markNotifRead(${n.notification_id})">${icon('check', '', 12)} Mark read</button>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function wireModalEvents() {
    const Store = global.MedAlertStore;

    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', e => {
        if (e.target === modal) closeModal(modal.id);
      });
    });

    const sosForm = document.getElementById('sosModalForm');
    if (sosForm) {
      sosForm.addEventListener('submit', e => {
        e.preventDefault();
        const loc = document.getElementById('sos_location').value;
        Store.quickSos(loc);
        closeModal('sosModal');
        Store.setFlashToast('emergency', 'High-Priority SOS Alert logged! Help is being dispatched.');
        global.location.href = 'sent.html';
      });
    }

    bindOtherSelect('assignReasonSelect', 'assignReasonOtherWrap', 'assignReasonOtherInput', 'assignReasonOtherReset', 'Other', '');

    const assignForm = document.getElementById('assignModalForm');
    if (assignForm) {
      assignForm.addEventListener('submit', e => {
        e.preventDefault();
        const id = document.getElementById('assignModalReqId').value;
        const resp = document.getElementById('assignResponderSelect').value;
        const eta = document.getElementById('assignEtaInput').value;

        if (Store.isAdmin()) {
          const updated = Store.assignResponder(id, resp, eta);
          if (!updated) {
            showToast('error', 'Unable to assign responder.');
            return;
          }
          closeModal('assignModal');
          showToast('success', `Validated & assigned ${resp} to ${id}.`);
          triggerRefresh();
        } else {
          const reason = getSelectOrOtherValue('assignReasonSelect', 'assignReasonOtherInput');
          const res = Store.requestReassignment(id, resp, reason, eta);
          if (!res.ok) {
            showToast('error', res.error || 'Please provide a reason for reassignment.');
            return;
          }
          closeModal('assignModal');
          showToast('info', `Reassignment request for ${id} sent to Admin for approval.`);
          triggerRefresh();
        }
      });
    }

    const noteForm = document.getElementById('noteModalForm');
    if (noteForm) {
      noteForm.addEventListener('submit', e => {
        e.preventDefault();
        const id = document.getElementById('noteModalReqId').value;
        const author = document.getElementById('noteAuthor').value;
        const note = document.getElementById('noteContent').value;
        Store.addNote(id, author, note);
        document.getElementById('noteContent').value = '';
        closeModal('noteModal');
        showToast('info', `Note logged for incident ${id}.`);
        triggerRefresh();
      });
    }

    const editReqForm = document.getElementById('editRequestModalForm');
    if (editReqForm) {
      editReqForm.addEventListener('submit', e => {
        e.preventDefault();
        const id = document.getElementById('editReqId').value;
        const prevReq = Store.getRequestById(id);
        const prevStatus = prevReq ? prevReq.status : '';
        const nextStatus = document.getElementById('editReqStatus').value;
        Store.updateRequest(id, {
          student_name: document.getElementById('editReqStudent').value,
          student_email: document.getElementById('editReqEmail').value,
          student_phone: document.getElementById('editReqPhone').value,
          issue: global.MedAlertUI.getSelectOrOtherValue('editReqIssue', 'editReqIssueOther'),
          urgency: document.getElementById('editReqUrgency').value,
          status: nextStatus,
          eta: document.getElementById('editReqEta').value,
          location: document.getElementById('editReqLocation').value,
          needed_items: document.getElementById('editReqNeededItems').value,
          details: document.getElementById('editReqDetails').value
        });
        closeModal('editRequestModal');
        showToast('success', `Incident ${id} updated.`);
        triggerRefresh();
        if (global.MedAlertUI && typeof global.MedAlertUI.notifyCompletionEmailIfNeeded === 'function') {
          global.MedAlertUI.notifyCompletionEmailIfNeeded(id, prevStatus, nextStatus);
        }
      });
    }

    const deleteReqBtn = document.getElementById('editReqDeleteBtn');
    if (deleteReqBtn) {
      deleteReqBtn.addEventListener('click', () => {
        const id = document.getElementById('editReqId').value;
        if (confirm(`Delete incident ${id}? This removes it from local storage.`)) {
          Store.deleteRequest(id);
          closeModal('editRequestModal');
          showToast('warning', `Incident ${id} deleted.`);
          triggerRefresh();
        }
      });
    }

    const cancelForm = document.getElementById('cancelModalForm');
    if (cancelForm) {
      cancelForm.addEventListener('submit', e => {
        e.preventDefault();
        const id = document.getElementById('cancelModalReqId').value;
        const reason = global.MedAlertUI.getSelectOrOtherValue('cancelReason', 'cancelReasonOther');
        Store.cancelRequest(id, reason);
        closeModal('cancelModal');
        showToast('warning', `Request ${id} cancelled.`);
        triggerRefresh();
      });
    }

    const markAllBtn = document.getElementById('markAllNotifsBtn');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        Store.markAllNotifsRead();
        renderNotificationsFeed();
        renderHeader(global.MEDALERT_PAGE || 'mainpage');
        showToast('info', 'All notifications marked as read.');
      });
    }

    const suppliesForm = document.getElementById('requestSuppliesForm');
    if (suppliesForm) {
      suppliesForm.addEventListener('submit', e => {
        e.preventDefault();
        const item = global.MedAlertUI.getSelectOrOtherValue('suppliesItemSelect', 'suppliesItemOther');
        const loc = document.getElementById('suppliesLocation').value;
        const urg = document.getElementById('suppliesUrgency').value;
        const det = document.getElementById('suppliesDetails').value;
        Store.addSupplyRequestNotification(item, loc, urg, det);
        document.getElementById('suppliesDetails').value = '';
        closeModal('requestSuppliesModal');
        showToast('warning', 'Emergency supply request logged! Notification alert created.');
        triggerRefresh();
      });
    }

    const checkoutForm = document.getElementById('checkoutEquipmentForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', e => {
        e.preventDefault();
        const eqId = document.getElementById('checkoutEquipmentId').value;
        const assignedTo = document.getElementById('checkoutResponderSelect').value;
        const ref = document.getElementById('checkoutIncidentRef').value;
        Store.checkoutEquipment(eqId, assignedTo, ref);
        document.getElementById('checkoutIncidentRef').value = '';
        closeModal('checkoutEquipmentModal');
        showToast('success', `Equipment checked out to ${assignedTo}.`);
        triggerRefresh();
      });
    }

    const addEqForm = document.getElementById('addEquipmentForm');
    if (addEqForm) {
      addEqForm.addEventListener('submit', e => {
        e.preventDefault();
        const item = Store.addEquipment({
          code: document.getElementById('eqCode').value,
          category: document.getElementById('eqCategory').value,
          name: document.getElementById('eqName').value,
          location: document.getElementById('eqLocation').value,
          quantity: document.getElementById('eqQty').value,
          minimum_quantity: document.getElementById('eqMinQty').value,
          notes: document.getElementById('eqNotes').value
        });
        addEqForm.reset();
        document.getElementById('eqQty').value = 2;
        document.getElementById('eqMinQty').value = 1;
        closeModal('addEquipmentModal');
        showToast('success', `Added ${item.name} to equipment inventory.`);
        triggerRefresh();
      });
    }

    const editEqForm = document.getElementById('editEquipmentForm');
    if (editEqForm) {
      editEqForm.addEventListener('submit', e => {
        e.preventDefault();
        const eqId = document.getElementById('editEqId').value;
        Store.updateEquipment(eqId, {
          equipment_code: document.getElementById('editEqCode').value,
          status: document.getElementById('editEqStatus').value,
          name: document.getElementById('editEqName').value,
          category: document.getElementById('editEqCategory').value,
          location: document.getElementById('editEqLocation').value,
          quantity: document.getElementById('editEqQty').value,
          minimum_quantity: document.getElementById('editEqMinQty').value,
          notes: document.getElementById('editEqNotes').value
        });
        closeModal('editEquipmentModal');
        showToast('success', 'Equipment record updated.');
        triggerRefresh();
      });
    }

    const delEqBtn = document.getElementById('editEqDeleteBtn');
    if (delEqBtn) {
      delEqBtn.addEventListener('click', () => {
        const eqId = document.getElementById('editEqId').value;
        if (confirm('Remove this equipment item from inventory?')) {
          Store.deleteEquipment(eqId);
          closeModal('editEquipmentModal');
          showToast('warning', 'Equipment item removed.');
          triggerRefresh();
        }
      });
    }

    const addStaffForm = document.getElementById('addStaffForm');
    if (addStaffForm) {
      addStaffForm.addEventListener('submit', e => {
        e.preventDefault();
        const member = Store.addStaff({
          name: document.getElementById('staffFullName').value,
          badge: document.getElementById('staffBadge').value,
          responder_type: document.getElementById('staffType').value,
          email: document.getElementById('staffEmail').value,
          phone: document.getElementById('staffPhone').value
        });
        addStaffForm.reset();
        closeModal('addStaffModal');
        if (member) {
          showToast('success', `Added ${member.full_name} to clinic staff roster.`);
          refreshResponderSelects();
          triggerRefresh();
        }
      });
    }

    const editStaffForm = document.getElementById('editStaffForm');
    if (editStaffForm) {
      editStaffForm.addEventListener('submit', e => {
        e.preventDefault();
        const id = document.getElementById('editStaffId').value;
        Store.updateStaff(id, {
          full_name: document.getElementById('editStaffName').value,
          badge_number: document.getElementById('editStaffBadge').value,
          responder_type: document.getElementById('editStaffType').value,
          availability: document.getElementById('editStaffAvail').value,
          phone: document.getElementById('editStaffPhone').value,
          email: document.getElementById('editStaffEmail').value
        });
        closeModal('editStaffModal');
        showToast('success', 'Staff profile updated.');
        refreshResponderSelects();
        triggerRefresh();
      });
    }

    const delStaffBtn = document.getElementById('editStaffDeleteBtn');
    if (delStaffBtn) {
      delStaffBtn.addEventListener('click', () => {
        const id = document.getElementById('editStaffId').value;
        if (confirm('Remove this staff responder from the roster?')) {
          Store.deleteStaff(id);
          closeModal('editStaffModal');
          showToast('warning', 'Staff responder removed.');
          refreshResponderSelects();
          triggerRefresh();
        }
      });
    }

    global.MedAlertUI.bindOtherSelect('editReqIssue', 'editReqIssueOtherWrap', 'editReqIssueOther', 'editReqIssueResetBtn', 'Other');
    global.MedAlertUI.bindOtherSelect('cancelReason', 'cancelReasonOtherWrap', 'cancelReasonOther', 'cancelReasonResetBtn', 'Other');
    global.MedAlertUI.bindOtherSelect('suppliesItemSelect', 'suppliesItemOtherWrap', 'suppliesItemOther', 'suppliesItemResetBtn', 'Other Medical Equipment');

    const acctForm = document.getElementById('accountModalForm');
    if (acctForm) {
      acctForm.addEventListener('submit', e => {
        e.preventDefault();
        const id = document.getElementById('acctId').value;
        const payload = {
          full_name: document.getElementById('acctName').value,
          role: document.getElementById('acctRole').value,
          campus_id: document.getElementById('acctCampusId').value,
          email: document.getElementById('acctEmail').value,
          phone: document.getElementById('acctPhone').value,
          status: document.getElementById('acctStatus').value
        };
        if (id) {
          Store.updateAccount(id, payload);
          showToast('success', 'User account updated.');
        } else {
          Store.addAccount(payload);
          showToast('success', 'Campus user account created.');
        }
        closeModal('accountModal');
        triggerRefresh();
      });
    }

    const delAcctBtn = document.getElementById('acctDeleteBtn');
    if (delAcctBtn) {
      delAcctBtn.addEventListener('click', () => {
        const id = document.getElementById('acctId').value;
        if (id && confirm('Remove this user account?')) {
          Store.deleteAccount(id);
          closeModal('accountModal');
          showToast('warning', 'User account removed.');
          triggerRefresh();
        }
      });
    }
  }

  function triggerRefresh() {
    const page = global.MEDALERT_PAGE || 'mainpage';
    renderHeader(page);
    renderMobileNav(page);
    if (typeof global.renderCurrentPage === 'function') {
      global.renderCurrentPage();
    }
  }

  // Global modal helpers matching original inline handlers
  global.openModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };

  global.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  global.openEmergencyModal = function () {
    global.openModal('emergencyHotlineModal');
  };

  global.openSosModal = function () {
    global.openModal('sosModal');
  };

  global.openNotificationsModal = function () {
    renderNotificationsFeed();
    global.openModal('notificationsModal');
  };

  global.filterNotifications = function (type) {
    document.querySelectorAll('#notificationsModal .pill').forEach(p => p.classList.remove('active'));
    const pill = document.getElementById(`notifPill-${type}`);
    if (pill) pill.classList.add('active');
    document.querySelectorAll('.notif-card').forEach(c => {
      const cType = c.getAttribute('data-type');
      c.style.display = (type === 'all' || cType === type) ? 'flex' : 'none';
    });
  };

  global.openAssignModal = function (id) {
    const Store = global.MedAlertStore;
    const isAdmin = Store.isAdmin();
    const r = Store.getRequestById(id);

    if (!isAdmin && (!r || !r.assigned_to)) {
      showToast('warning', 'Only the Admin can validate and assign the initial nurse.');
      return;
    }

    refreshResponderSelects();
    document.getElementById('assignModalReqId').value = id;

    const eyebrow = document.getElementById('assignModalEyebrow');
    const title = document.getElementById('assignModalTitle');
    const notice = document.getElementById('assignModalNotice');
    const respLabel = document.getElementById('assignResponderLabel');
    const reasonWrap = document.getElementById('assignReasonFieldWrap');
    const reasonSel = document.getElementById('assignReasonSelect');
    const submitBtn = document.getElementById('assignModalSubmitBtn');
    const etaInput = document.getElementById('assignEtaInput');

    if (etaInput && r && r.eta) {
      etaInput.value = r.eta;
    }

    if (isAdmin) {
      if (eyebrow) eyebrow.textContent = 'ADMIN DISPATCH & VALIDATION';
      if (title) title.textContent = (r && r.assigned_to) ? `Reassign Nurse for ${id}` : `Assign & Validate Nurse for ${id}`;
      if (respLabel) respLabel.textContent = 'Select Available Nurse / Responder';
      if (notice) {
        if (r && r.pending_reassignment) {
          notice.style.display = 'block';
          notice.innerHTML = `<strong>Pending Staff Request:</strong> ${escapeHtml(r.pending_reassignment.requested_by)} requested <strong>${escapeHtml(r.pending_reassignment.requested_to)}</strong>.<br>Reason: ${escapeHtml(r.pending_reassignment.reason)}`;
        } else {
          notice.style.display = 'none';
          notice.innerHTML = '';
        }
      }
      if (reasonWrap) reasonWrap.style.display = 'none';
      if (reasonSel) reasonSel.required = false;
      const otherInp = document.getElementById('assignReasonOtherInput');
      if (otherInp) otherInp.required = false;
      if (submitBtn) submitBtn.innerHTML = (r && r.assigned_to) ? 'Confirm Nurse Reassignment &rarr;' : 'Assign &amp; Validate &rarr;';
    } else {
      if (eyebrow) eyebrow.textContent = 'STAFF REASSIGNMENT REQUEST';
      if (title) title.textContent = `Request Nurse Reassignment (${id})`;
      if (respLabel) respLabel.textContent = 'Select Replacement Nurse / Responder';
      if (notice) {
        notice.style.display = 'block';
        notice.innerHTML = `<strong>Admin Approval Required:</strong> Current responder (<strong>${escapeHtml(r.assigned_to)}</strong>) remains active until Admin validates your reason and approves this reassignment.`;
      }
      if (reasonWrap) reasonWrap.style.display = 'block';
      setSelectOrOtherValue('assignReasonSelect', 'assignReasonOtherWrap', 'assignReasonOtherInput', '');
      if (submitBtn) submitBtn.innerHTML = 'Submit for Admin Approval &rarr;';
    }

    global.openModal('assignModal');
  };

  global.openNoteModal = function (id) {
    document.getElementById('noteModalReqId').value = id;
    document.getElementById('noteModalTitle').textContent = `Add Triage Note to ${id}`;
    global.openModal('noteModal');
  };

  global.openEditRequestModal = function (id) {
    const r = global.MedAlertStore.getRequestById(id);
    if (!r) return;
    document.getElementById('editReqId').value = r.id;
    document.getElementById('editReqModalTitle').textContent = `Edit ${r.id}`;
    document.getElementById('editReqStudent').value = r.student_name || '';
    document.getElementById('editReqEmail').value = r.student_email || '';
    document.getElementById('editReqPhone').value = r.student_phone || '';
    global.MedAlertUI.setSelectOrOtherValue('editReqIssue', 'editReqIssueOtherWrap', 'editReqIssueOther', r.issue || 'Feeling unwell');
    document.getElementById('editReqUrgency').value = r.urgency || 'Medium';
    document.getElementById('editReqStatus').value = r.status || 'Ongoing';
    document.getElementById('editReqEta').value = r.eta || '';
    document.getElementById('editReqLocation').value = r.location || '';
    document.getElementById('editReqNeededItems').value = r.needed_items || '';
    document.getElementById('editReqDetails').value = r.details || '';
    global.openModal('editRequestModal');
  };

  global.openCancelModal = function (id) {
    document.getElementById('cancelModalReqId').value = id;
    document.getElementById('cancelModalTitle').textContent = `Cancel Request ${id}`;
    global.MedAlertUI.setSelectOrOtherValue('cancelReason', 'cancelReasonOtherWrap', 'cancelReasonOther', 'Resolved on own / Feeling better');
    global.openModal('cancelModal');
  };

  global.openRequestSuppliesModal = function (itemName = '', location = '') {
    if (itemName) {
      global.MedAlertUI.setSelectOrOtherValue('suppliesItemSelect', 'suppliesItemOtherWrap', 'suppliesItemOther', itemName);
    } else {
      global.MedAlertUI.setSelectOrOtherValue('suppliesItemSelect', 'suppliesItemOtherWrap', 'suppliesItemOther', 'Advanced Trauma & Bleeding Control Pack');
    }
    if (location) {
      const loc = document.getElementById('suppliesLocation');
      if (loc) loc.value = location;
    }
    global.openModal('requestSuppliesModal');
  };

  global.openCheckoutEquipmentModal = function (id, code, name) {
    refreshResponderSelects();
    document.getElementById('checkoutModalTitle').textContent = `Check Out: ${code} - ${name}`;
    document.getElementById('checkoutEquipmentId').value = id;
    global.openModal('checkoutEquipmentModal');
  };

  global.openAddEquipmentModal = function () {
    global.openModal('addEquipmentModal');
  };

  global.openEditEquipmentModal = function (id) {
    const item = global.MedAlertStore.getEquipment().find(e => Number(e.equipment_id) === Number(id));
    if (!item) return;
    document.getElementById('editEqId').value = item.equipment_id;
    document.getElementById('editEqCode').value = item.equipment_code;
    document.getElementById('editEqStatus').value = item.status;
    document.getElementById('editEqName').value = item.name;
    document.getElementById('editEqCategory').value = item.category;
    document.getElementById('editEqLocation').value = item.location;
    document.getElementById('editEqQty').value = item.quantity;
    document.getElementById('editEqMinQty').value = item.minimum_quantity;
    document.getElementById('editEqNotes').value = item.notes || '';
    global.openModal('editEquipmentModal');
  };

  global.openAddStaffModal = function () {
    global.openModal('addStaffModal');
  };

  global.openEditStaffModal = function (id) {
    const member = global.MedAlertStore.getStaff().find(s => Number(s.responder_id) === Number(id));
    if (!member) return;
    document.getElementById('editStaffId').value = member.responder_id;
    document.getElementById('editStaffName').value = member.full_name;
    document.getElementById('editStaffBadge').value = member.badge_number || '';
    document.getElementById('editStaffType').value = member.responder_type || 'nurse';
    document.getElementById('editStaffAvail').value = member.availability || 'available';
    document.getElementById('editStaffPhone').value = member.phone || '';
    document.getElementById('editStaffEmail').value = member.email || '';
    global.openModal('editStaffModal');
  };

  global.openAccountModal = function (accountId) {
    const form = document.getElementById('accountModalForm');
    if (form) form.reset();
    const delBtn = document.getElementById('acctDeleteBtn');
    if (accountId) {
      const acct = (global.MedAlertStore.getAccounts() || []).find(a => Number(a.account_id) === Number(accountId));
      if (!acct) return;
      document.getElementById('accountModalTitle').textContent = `Edit ${acct.full_name}`;
      document.getElementById('acctId').value = acct.account_id;
      document.getElementById('acctName').value = acct.full_name || '';
      document.getElementById('acctRole').value = acct.role || 'student';
      document.getElementById('acctCampusId').value = acct.campus_id || '';
      document.getElementById('acctEmail').value = acct.email || '';
      document.getElementById('acctPhone').value = acct.phone || '';
      document.getElementById('acctStatus').value = acct.status || 'Active';
      if (delBtn) delBtn.style.display = 'inline-flex';
    } else {
      document.getElementById('accountModalTitle').textContent = 'Add Campus User';
      document.getElementById('acctId').value = '';
      if (delBtn) delBtn.style.display = 'none';
    }
    global.openModal('accountModal');
  };

  global.showRequestModal = function (id) {
    const Store = global.MedAlertStore;
    const r = Store.getRequestById(id);
    if (!r) return;

    const isStaff = Store.isStaff();
    const isAdmin = Store.isAdmin();
    const doneSteps = (r.timeline || []).filter(s => s.done).length;
    const totalSteps = Math.max(1, (r.timeline || []).length);
    const pct = r.status === 'Cancelled' ? 100 : Math.round((doneSteps / totalSteps) * 100);

    document.getElementById('modalReqEyebrow').textContent = `REQUEST RECORD • ${r.id}`;
    document.getElementById('modalReqId').textContent = `${r.student_name || 'Student'} — ${r.issue}`;

    let pendingReassignHtml = '';
    if (r.pending_reassignment) {
      const pr = r.pending_reassignment;
      pendingReassignHtml = `
        <div style="background:#FFFBEB;border:1px solid #FDE68A;border-radius:10px;padding:0.85rem 1rem;margin-bottom:1.1rem;font-size:0.84rem;color:#78350F;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
            <strong style="color:#92400E;">Pending Nurse Reassignment (Awaiting Admin Approval)</strong>
            <span class="small">${escapeHtml(pr.requested_time || pr.requested_at || '')}</span>
          </div>
          <div>Requested Replacement: <strong>${escapeHtml(pr.requested_to)}</strong> (from ${escapeHtml(pr.current_assigned || 'Unassigned')})</div>
          <div style="margin-top:0.25rem;">Reason: <strong>${escapeHtml(pr.reason)}</strong> &middot; Requested by ${escapeHtml(pr.requested_by || 'Clinic Staff')}</div>
          ${isAdmin ? `
            <div style="display:flex;gap:0.5rem;margin-top:0.65rem;">
              <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.approveReassignmentFromModal('${escapeHtml(r.id)}')">${icon('check', '', 13)} Approve Reassignment</button>
              <button type="button" class="btn btn-outline-danger btn-sm" onclick="MedAlertUI.rejectReassignmentFromModal('${escapeHtml(r.id)}')">${icon('x', '', 13)} Decline</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    let notesHtml = '';
    if (r.notes && r.notes.length > 0) {
      notesHtml = `
        <div style="margin-top:1.25rem;">
          <h4 style="margin:0 0 0.5rem;font-size:0.9rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--gray-500);">Dispatch &amp; Clinical Notes</h4>
          <div style="background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:0.85rem;display:flex;flex-direction:column;gap:0.6rem;">
            ${r.notes.map(n => `
              <div style="font-size:0.82rem;padding-bottom:0.5rem;border-bottom:1px dashed var(--gray-300);">
                <div style="display:flex;justify-content:space-between;font-weight:700;color:var(--gray-700);">
                  <span>${escapeHtml(n.by)}</span>
                  <span class="small muted">${escapeHtml(n.time)}</span>
                </div>
                <div style="margin-top:0.2rem;color:var(--gray-800);">${escapeHtml(n.text)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    let timelineHtml = '';
    if (r.timeline && r.timeline.length > 0) {
      timelineHtml = `
        <div style="margin-top:1.25rem;">
          <h4 style="margin:0 0 0.65rem;font-size:0.9rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--gray-500);">Response Progress (${doneSteps}/${totalSteps} Steps)</h4>
          <div class="timeline" style="margin:0.5rem 0;">
            ${r.timeline.map(s => `
              <div class="step ${s.done ? 'done' : ''}">
                <span class="dot"></span>
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;">
                    <strong style="font-size:0.85rem;color:var(--navy);">${escapeHtml(s.title)}</strong>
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

    let assignControlHtml = '';
    if (isAdmin) {
      assignControlHtml = `<button type="button" class="btn btn-outline btn-sm" onclick="closeModal('requestDetailModal'); openAssignModal('${escapeHtml(r.id)}')">${icon('doctor', '', 14)} ${r.assigned_to ? 'Reassign Nurse' : 'Assign &amp; Validate Nurse'}</button>`;
    } else if (r.assigned_to) {
      assignControlHtml = `<button type="button" class="btn btn-outline btn-sm" onclick="closeModal('requestDetailModal'); openAssignModal('${escapeHtml(r.id)}')">${icon('doctor', '', 14)} Request Reassignment</button>`;
    } else {
      assignControlHtml = `<span class="badge pending">Awaiting Admin Validation</span>`;
    }

    const staffControlBar = isStaff ? `
      <div style="background:#F8FAFC;border:1px solid var(--gray-200);border-radius:10px;padding:0.85rem 1rem;margin-bottom:1.1rem;">
        <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--gray-500);margin-bottom:0.6rem;">
          ${isAdmin ? 'Admin Validation &amp; Dispatch Controls' : 'Clinic Staff Response Controls'}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
          ${(isAdmin || r.assigned_to) ? `
            <select id="modalStatusSelect" style="width:auto;padding:0.4rem 0.65rem;font-size:0.8rem;">
              ${['Ongoing', 'Responder assigned', 'En route', 'Completed', 'Cancelled'].map(s => `
                <option value="${escapeHtml(s)}" ${r.status === s ? 'selected' : ''}>${escapeHtml(s)}</option>
              `).join('')}
            </select>
            <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.updateStatusFromModal('${escapeHtml(r.id)}')">Update Status</button>
          ` : ''}
          ${assignControlHtml}
          <button type="button" class="btn btn-outline btn-sm" onclick="closeModal('requestDetailModal'); openEditRequestModal('${escapeHtml(r.id)}')">${icon('edit', '', 14)} Edit Info</button>
        </div>
      </div>
    ` : '';

    document.getElementById('modalReqBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;flex-wrap:wrap;gap:0.5rem;">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          ${urgencyBadge(r.urgency)}
          ${badge(r.status)}
        </div>
        <span style="font-size:0.8rem;font-weight:700;color:var(--gray-600);">Progress: ${pct}%</span>
      </div>

      ${pendingReassignHtml}
      ${staffControlBar}

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.85rem;background:var(--gray-50);border:1px solid var(--gray-200);border-radius:12px;padding:1rem;font-size:0.85rem;">
        <div>
          <span class="muted small" style="display:block;">Requester</span>
          <strong>${escapeHtml(r.student_name || 'Alex Morgan')}</strong>
        </div>
        <div>
          <span class="muted small" style="display:block;">Contact Phone</span>
          <a href="tel:${escapeHtml((r.student_phone || '').replace(/[^0-9]/g, ''))}" style="color:var(--primary);font-weight:700;display:inline-flex;align-items:center;gap:0.3rem;">
            ${icon('phone', '', 13)} ${escapeHtml(r.student_phone || '(555) 234-8831')}
          </a>
        </div>
        <div>
          <span class="muted small" style="display:block;">Gmail Address</span>
          <strong>${escapeHtml(r.student_email || 'Not provided')}</strong>
        </div>
        <div>
          <span class="muted small" style="display:block;">Campus Location</span>
          <strong style="display:inline-flex;align-items:center;gap:0.3rem;">${icon('location', '', 13)} ${escapeHtml(r.location)}</strong>
        </div>
        <div>
          <span class="muted small" style="display:block;">Submitted At</span>
          <strong>${escapeHtml(r.created)}</strong>
        </div>
        <div>
          <span class="muted small" style="display:block;">Estimated Arrival (ETA)</span>
          <strong>${escapeHtml(r.eta || 'Updating...')}</strong>
        </div>
        <div style="grid-column:1 / -1;">
          <span class="muted small" style="display:block;">Assigned Medical Responder</span>
          <strong>${escapeHtml(r.assigned_to || 'Awaiting Assignment')}</strong>
        </div>
        <div style="grid-column:1 / -1;">
          <span class="muted small" style="display:block;">Medicine / Equipment Requested</span>
          <strong style="color:${r.needed_items ? 'var(--primary)' : 'var(--gray-500)'};display:inline-flex;align-items:center;gap:0.3rem;">
            ${icon('package', '', 13)} ${escapeHtml(r.needed_items || 'None specified')}
          </strong>
        </div>
      </div>

      <div style="margin-top:1rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;background:#fff;border:1px solid var(--gray-200);border-radius:10px;padding:0.85rem;">
        <div style="flex:1;min-width:200px;">
          <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--gray-500);margin-bottom:0.35rem;">Gmail &amp; Incident Report File</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn btn-outline btn-sm" onclick="MedAlertUI.sendViaGmail('${escapeHtml(r.id)}', false)">${icon('mail', '', 14)} Send Request via Gmail</button>
            ${r.status === 'Completed' ? `
              <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.downloadCompletedPdf('${escapeHtml(r.id)}')">${icon('file-text', '', 14)} Download PDF</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="MedAlertUI.sendViaGmail('${escapeHtml(r.id)}', true)">${icon('mail', '', 14)} Send Completed PDF via Gmail</button>
            ` : `
              <span class="badge pending" style="font-size:0.72rem;">PDF unlocks only when Completed</span>
            `}
          </div>
        </div>
        <div class="qr-box" style="padding:0.45rem;">
          ${global.MedAlertQR ? global.MedAlertQR.renderSvg(Store.getTrackUrl(r.id), 76) : ''}
          <span style="font-size:0.65rem;font-weight:700;font-family:monospace;color:var(--navy);">${escapeHtml(r.id)}</span>
        </div>
      </div>

      <div style="margin-top:1rem;">
        <span class="muted small" style="display:block;font-weight:600;">Concern &amp; Clinical Description</span>
        <div style="background:white;border:1px solid var(--gray-200);border-radius:8px;padding:0.75rem;margin-top:0.35rem;font-size:0.88rem;line-height:1.5;">
          ${escapeHtml(r.details || r.issue)}
        </div>
      </div>
      ${timelineHtml}
      ${notesHtml}
    `;

    document.getElementById('modalReqFooter').innerHTML = `
      <a class="btn btn-outline btn-sm" href="track.html?code=${encodeURIComponent(r.id)}">${icon('search', '', 14)} Tracker Page</a>
      <button type="button" class="btn btn-outline btn-sm" onclick="openNoteModal('${escapeHtml(r.id)}')">${icon('note', '', 14)} Add Note</button>
      ${r.status !== 'Completed' && r.status !== 'Cancelled' ? `
        <button type="button" class="btn btn-outline-danger btn-sm" onclick="closeModal('requestDetailModal'); openCancelModal('${escapeHtml(r.id)}')">${icon('x', '', 14)} Cancel Request</button>
      ` : ''}
      <button type="button" class="btn btn-dark btn-sm" onclick="closeModal('requestDetailModal')">Close</button>
    `;

    global.openModal('requestDetailModal');
  };

  global.copyToClipboard = function (text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('info', `Copied "${text}" to clipboard.`);
      }).catch(() => {
        showToast('info', `Hotline number: ${text}`);
      });
    } else {
      showToast('info', `Hotline number: ${text}`);
    }
  };

  function bindOtherSelect(selectId, wrapId, inputId, resetBtnId, otherValue = 'Other', onResetValue = '') {
    const sel = document.getElementById(selectId);
    const wrap = document.getElementById(wrapId);
    const inp = document.getElementById(inputId);
    const resetBtn = document.getElementById(resetBtnId);
    if (!sel || !wrap || !inp) return;

    const showInput = () => {
      sel.style.display = 'none';
      sel.required = false;
      wrap.style.display = 'flex';
      inp.required = true;
      inp.focus();
    };

    const showSelect = (val = onResetValue) => {
      wrap.style.display = 'none';
      inp.required = false;
      inp.value = '';
      sel.style.display = '';
      sel.required = true;
      sel.value = val;
    };

    sel.addEventListener('change', () => {
      if (sel.value === otherValue) {
        inp.value = '';
        showInput();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        showSelect(onResetValue);
        sel.focus();
      });
    }
  }

  function getSelectOrOtherValue(selectId, inputId) {
    const sel = document.getElementById(selectId);
    const inp = document.getElementById(inputId);
    if (inp && sel && sel.style.display === 'none') {
      return inp.value.trim();
    }
    return sel ? sel.value.trim() : '';
  }

  function setSelectOrOtherValue(selectId, wrapId, inputId, value) {
    const sel = document.getElementById(selectId);
    const wrap = document.getElementById(wrapId);
    const inp = document.getElementById(inputId);
    if (!sel || !wrap || !inp) return;

    const hasOption = Array.from(sel.options).some(o => o.value === value);
    if (hasOption || !value) {
      wrap.style.display = 'none';
      inp.required = false;
      inp.value = '';
      sel.style.display = '';
      sel.required = true;
      sel.value = value || '';
    } else {
      sel.style.display = 'none';
      sel.required = false;
      wrap.style.display = 'flex';
      inp.required = true;
      inp.value = value;
    }
  }

  global.MedAlertUI = {
    escapeHtml,
    icon,
    badge,
    urgencyBadge,
    showToast,
    renderHeader,
    renderMobileNav,
    renderFooter,
    renderModals,
    triggerRefresh,
    bindOtherSelect,
    getSelectOrOtherValue,
    setSelectOrOtherValue,
    downloadCompletedPdf(id) {
      const res = global.MedAlertStore.exportCompletedRequestPdf(id);
      if (!res.ok) {
        showToast('warning', res.error || 'PDF report is only available when the request status is Completed.');
        return;
      }
      showToast('success', `Downloaded ${res.filename}.`);
    },
    async sendViaGmail(id, withPdf) {
      const Store = global.MedAlertStore;
      const r = Store.getRequestById(id);
      if (!r) return;
      if (withPdf && r.status !== 'Completed') {
        showToast('warning', 'PDF file can only be generated and sent when the request status is Completed.');
        return;
      }
      showToast('info', withPdf ? `Sending Completed PDF report for ${id} to ${r.student_email || 'Gmail'}...` : `Sending request ${id} to ${r.student_email || 'Gmail'}...`);
      const res = await Store.sendRequestEmail(id, { attachPdf: Boolean(withPdf) });
      if (!res.ok) {
        showToast(res.missingEnv ? 'warning' : 'error', res.error || 'Automatic email send failed.');
        return;
      }
      showToast('success', res.attachedPdf
        ? `Completed PDF report automatically sent to ${res.to}.`
        : `Request confirmation automatically sent to ${res.to}.`);
      triggerRefresh();
    },
    async notifyCompletionEmailIfNeeded(id, prevStatus, newStatus) {
      if (newStatus !== 'Completed' || prevStatus === 'Completed') return;
      const Store = global.MedAlertStore;
      const r = Store.getRequestById(id);
      if (!r || !r.student_email) return;
      const res = await Store.sendRequestEmail(id, { attachPdf: true });
      if (res.ok) {
        showToast('success', `Completed! PDF report automatically attached & sent to ${res.to}.`);
        triggerRefresh();
      } else if (res.missingEnv) {
        showToast('warning', 'Request completed. Configure GMAIL_USER & GMAIL_APP_PASSWORD in Vercel Env Vars to auto-email the PDF.');
      } else {
        showToast('warning', `Request completed, but auto-email failed: ${res.error}`);
      }
    },
    markNotifRead(id) {
      global.MedAlertStore.markNotifRead(id);
      renderNotificationsFeed();
      renderHeader(global.MEDALERT_PAGE || 'mainpage');
    },
    updateStatusFromModal(id) {
      const sel = document.getElementById('modalStatusSelect');
      if (!sel) return;
      const prevReq = global.MedAlertStore.getRequestById(id);
      const prevStatus = prevReq ? prevReq.status : '';
      global.MedAlertStore.updateRequestStatus(id, sel.value);
      showToast('success', `Request ${id} updated to "${sel.value}".`);
      triggerRefresh();
      global.showRequestModal(id);
      this.notifyCompletionEmailIfNeeded(id, prevStatus, sel.value);
    },
    approveReassignmentFromModal(id) {
      const res = global.MedAlertStore.approveReassignment(id);
      if (!res.ok) {
        showToast('error', res.error || 'Unable to approve reassignment.');
        return;
      }
      showToast('success', `Approved nurse reassignment for ${id}.`);
      triggerRefresh();
      global.showRequestModal(id);
    },
    rejectReassignmentFromModal(id) {
      const res = global.MedAlertStore.rejectReassignment(id);
      if (!res.ok) {
        showToast('error', res.error || 'Unable to decline reassignment.');
        return;
      }
      showToast('info', `Declined nurse reassignment for ${id}.`);
      triggerRefresh();
      global.showRequestModal(id);
    },
    handleLogout() {
      global.MedAlertStore.logoutUser();
      global.MedAlertStore.setFlashToast('info', 'You have been signed out.');
      global.location.href = 'mainpage.html';
    }
  };
})(window);
