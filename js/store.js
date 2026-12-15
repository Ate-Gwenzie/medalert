/**
 * MedAlert - Client-Side Persistent Store (No Database / Vercel-Ready)
 * All requests, staff, equipment, notifications, and session state are stored in localStorage.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'medalert_app_state_v1';
  const FLASH_KEY = 'medalert_flash_toast_v1';

  let memoryFallback = null;

  function formatNow() {
    const d = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const m = months[d.getMonth()];
    const day = d.getDate();
    const yr = d.getFullYear();
    let hrs = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, '0');
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12 || 12;
    return `${m} ${day}, ${yr} • ${hrs}:${mins} ${ampm}`;
  }

  function formatTimeShort() {
    const d = new Date();
    let hrs = d.getHours();
    const mins = String(d.getMinutes()).padStart(2, '0');
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12 || 12;
    return `${hrs}:${mins} ${ampm}`;
  }

  function createSeedData() {
    return {
      lastId: 'MA-2026-1051',
      nextSeq: 1052,
      nextStaffId: 6,
      nextEquipmentId: 7,
      nextNotifId: 4,
      nextAccountId: 6,
      user: null,
      accounts: [
        {
          account_id: 1,
          full_name: 'Admin Coordinator',
          email: 'admin@campus.edu',
          phone: '(555) 0100',
          role: 'admin',
          campus_id: 'ADM-2026-001',
          status: 'Active'
        },
        {
          account_id: 2,
          full_name: 'Nurse Elena Vance',
          email: 'elena.vance@campus.edu',
          phone: '(555) 0141',
          role: 'nurse',
          campus_id: 'RN-402',
          status: 'Active'
        },
        {
          account_id: 3,
          full_name: 'Paramedic Jason Lee',
          email: 'jason.lee@campus.edu',
          phone: '(555) 0142',
          role: 'paramedic',
          campus_id: 'EMT-118',
          status: 'Active'
        },
        {
          account_id: 4,
          full_name: 'Alex Morgan',
          email: 'alex.morgan@campus.edu',
          phone: '(555) 234-8831',
          role: 'student',
          campus_id: 'STU-2026-8831',
          status: 'Active'
        },
        {
          account_id: 5,
          full_name: 'Jordan Miller',
          email: 'jordan.miller@campus.edu',
          phone: '(555) 723-9941',
          role: 'student',
          campus_id: 'STU-2026-7239',
          status: 'Active'
        }
      ],
      staff: [
        {
          responder_id: 1,
          full_name: 'Nurse Elena Vance',
          email: 'elena.vance@campus.edu',
          phone: '(555) 0141',
          badge_number: '402',
          responder_type: 'nurse',
          availability: 'busy'
        },
        {
          responder_id: 2,
          full_name: 'Paramedic Jason Lee',
          email: 'jason.lee@campus.edu',
          phone: '(555) 0142',
          badge_number: '118',
          responder_type: 'paramedic',
          availability: 'busy'
        },
        {
          responder_id: 3,
          full_name: 'Dr. Aris Thorne',
          email: 'aris.thorne@campus.edu',
          phone: '(555) 0143',
          badge_number: '205',
          responder_type: 'physician',
          availability: 'available'
        },
        {
          responder_id: 4,
          full_name: 'Officer Davis',
          email: 'officer.davis@campus.edu',
          phone: '(555) 0199',
          badge_number: '310',
          responder_type: 'campus_safety',
          availability: 'available'
        },
        {
          responder_id: 5,
          full_name: 'Nurse Sarah Miller',
          email: 'sarah.miller@campus.edu',
          phone: '(555) 0145',
          badge_number: '414',
          responder_type: 'nurse',
          availability: 'available'
        }
      ],
      requests: [
        {
          id: 'MA-2026-1051',
          student_name: 'Alex Morgan',
          student_phone: '(555) 234-8831',
          issue: 'Feeling unwell',
          details: 'Severe dizziness, nausea, and feeling faint after exam.',
          location: 'Main Campus • Library 2nd Floor (Quiet Study Rm 204)',
          needed_items: 'Wheelchair, Cold Compress',
          urgency: 'High',
          status: 'En route',
          eta: '3 mins',
          assigned_to: 'Nurse Elena Vance (Badge #402)',
          created: 'Today • 2:51 PM',
          cancellation_reason: null,
          timeline: [
            { title: 'Request Received', desc: 'Logged into campus emergency triage system', time: '2:51 PM', done: true },
            { title: 'Clinic Triage Review', desc: 'Assessed by Registered Nurse at Health Center', time: '2:54 PM', done: true },
            { title: 'Responder Assigned', desc: 'Nurse Elena Vance dispatched from Health Center', time: '2:57 PM', done: true },
            { title: 'En Route to Location', desc: 'Approaching Library 2nd Floor with medical kit', time: '3:04 PM', done: true },
            { title: 'Care & Resolution', desc: 'On-site medical assessment & post-care advice', time: 'Pending', done: false }
          ],
          notes: [
            { by: 'Triage Desk', time: '2:55 PM', text: 'High urgency flagged. First-aid kit & wheelchair dispatched.' },
            { by: 'Nurse Vance', time: '3:04 PM', text: 'Entering Library via West entrance. Contacting student.' }
          ]
        },
        {
          id: 'MA-2026-1049',
          student_name: 'Jordan Miller',
          student_phone: '(555) 723-9941',
          issue: 'Breathing concern',
          details: 'Sudden onset asthma exacerbation during lab. Inhaler unavailable.',
          location: 'Science Complex • 3rd Floor Lab 302',
          needed_items: 'Asthma Inhaler / Nebulizer, Portable Oxygen Kit',
          urgency: 'High',
          status: 'Responder assigned',
          eta: '2 mins',
          assigned_to: 'Paramedic Jason Lee (Badge #118)',
          created: 'Today • 2:34 PM',
          cancellation_reason: null,
          timeline: [
            { title: 'Request Received', desc: 'Logged with high severity alert', time: '2:34 PM', done: true },
            { title: 'Clinic Triage Review', desc: 'Reviewed by Dr. Thorne. Dispatched ALS paramedic unit', time: '2:39 PM', done: true },
            { title: 'Responder Assigned', desc: 'Paramedic Jason Lee dispatched with nebulizer kit', time: '2:44 PM', done: true },
            { title: 'En Route to Location', desc: 'Approaching Science Complex elevators', time: 'In progress', done: false },
            { title: 'Care & Resolution', desc: 'Bronchodilator administration & student recovery', time: 'Pending', done: false }
          ],
          notes: [
            { by: 'Lab Supervisor', time: '2:37 PM', text: 'Student seated by emergency eye-wash station. Oxygen kit requested.' },
            { by: 'Paramedic Lee', time: '3:01 PM', text: 'Emergency mobile cart deployed. In transit via skywalk.' }
          ]
        },
        {
          id: 'MA-2026-1048',
          student_name: 'Casey Brooks',
          student_phone: '(555) 431-8890',
          issue: 'Injury',
          details: 'Acute ankle inversion sprain during intramural basketball.',
          location: 'Campus Recreation • Gymnasium Court B',
          needed_items: 'Ice Pack, Elastic Bandage, Crutches',
          urgency: 'Medium',
          status: 'Completed',
          eta: 'Arrived',
          assigned_to: 'Nurse Elena Vance (Badge #402)',
          created: 'Today • 12:09 PM',
          cancellation_reason: null,
          timeline: [
            { title: 'Request Received', desc: 'Sports incident alert logged', time: '12:09 PM', done: true },
            { title: 'Clinic Triage Review', desc: 'Assessed for fracture risk', time: '12:17 PM', done: true },
            { title: 'Responder Assigned', desc: 'Nurse Vance arrived with compression kit', time: '12:29 PM', done: true },
            { title: 'En Route to Location', desc: 'Arrived at Rec Center Court B', time: '12:39 PM', done: true },
            { title: 'Care & Resolution', desc: 'Compression wrap applied; crutches issued. Resolution logged.', time: '1:09 PM', done: true }
          ],
          notes: [
            { by: 'Intramural Referee', time: '12:14 PM', text: 'Game stopped. Cold compress applied immediately.' },
            { by: 'Nurse Vance', time: '12:59 PM', text: 'Bandaged & splinted ankle. Crutches provided. Advised R.I.C.E. protocol.' }
          ]
        },
        {
          id: 'MA-2026-1045',
          student_name: 'Taylor Diaz',
          student_phone: '(555) 882-1204',
          issue: 'Feeling unwell',
          details: 'Dehydration and dizziness during outdoor track practice.',
          location: 'Athletics Zone • Track & Field Bleachers Section 4',
          urgency: 'Low',
          status: 'Completed',
          eta: 'Resolved',
          assigned_to: 'Dr. Aris Thorne (Badge #205)',
          created: 'Today • 9:09 AM',
          cancellation_reason: null,
          timeline: [
            { title: 'Request Received', desc: 'Incident logged by track coach', time: '9:09 AM', done: true },
            { title: 'Clinic Triage Review', desc: 'Assessed as heat fatigue', time: '9:24 AM', done: true },
            { title: 'Responder Assigned', desc: 'Campus Physician dispatched', time: '9:39 AM', done: true },
            { title: 'En Route to Location', desc: 'Arrived at Track bleachers', time: '9:49 AM', done: true },
            { title: 'Care & Resolution', desc: 'Vitals checked; hydration therapy completed. Cleared for rest.', time: '10:09 AM', done: true }
          ],
          notes: [
            { by: 'Coach Reynolds', time: '9:19 AM', text: 'Resting in shaded bleachers. Drinking electrolyte water.' },
            { by: 'Dr. Thorne', time: '9:59 AM', text: 'Vitals stabilized (BP 118/76). Released to dorm after 30 min observation.' }
          ]
        },
        {
          id: 'MA-2026-1042',
          student_name: 'Sam Chen',
          student_phone: '(555) 601-3490',
          issue: 'Allergic reaction',
          details: 'Localized urticaria and mild lip swelling after dining hall meal.',
          location: 'University Dining Commons • West Hall Dining Table 12',
          urgency: 'Medium',
          status: 'Completed',
          eta: 'Resolved',
          assigned_to: 'Nurse Sarah Miller (Badge #414)',
          created: 'Yesterday • 9:09 PM',
          cancellation_reason: null,
          timeline: [
            { title: 'Request Received', desc: 'Allergy concern logged', time: '9:09 PM', done: true },
            { title: 'Clinic Triage Review', desc: 'Allergy assessment confirmed no airway compromise', time: '9:24 PM', done: true },
            { title: 'Responder Assigned', desc: 'Nurse Sarah Miller dispatched with epi-kit standby', time: '9:39 PM', done: true },
            { title: 'En Route to Location', desc: 'Arrived at West Hall Dining', time: '9:49 PM', done: true },
            { title: 'Care & Resolution', desc: 'Antihistamine given; student cleared to return to dormitory.', time: '10:29 PM', done: true }
          ],
          notes: [
            { by: 'Dining Manager', time: '9:19 PM', text: 'Student alerted desk of peanut cross-contact in dessert.' },
            { by: 'Nurse Miller', time: '9:59 PM', text: 'Oral antihistamine administered. Monitored for 45 mins. No anaphylaxis.' }
          ]
        }
      ],
      equipment: [
        {
          equipment_id: 1,
          equipment_code: 'EQ-NEB-03',
          name: 'Ultrasonic Emergency Nebulizer & Saline',
          category: 'Respiratory Support',
          location: 'Health Center • Triage Bay 1',
          status: 'Restock Required',
          quantity: 0,
          minimum_quantity: 2,
          last_inspected: 'Nov 18, 2026',
          assigned_to: null,
          notes: 'Albuterol & saline vials depleted after morning asthma response.'
        },
        {
          equipment_id: 2,
          equipment_code: 'EQ-TRM-02',
          name: 'Advanced Trauma & Bleeding Control Pack',
          category: 'First Aid & Trauma',
          location: 'Campus Recreation • Gymnasium Court B',
          status: 'Low Stock',
          quantity: 1,
          minimum_quantity: 2,
          last_inspected: 'Nov 19, 2026',
          assigned_to: null,
          notes: 'Contains tourniquet, hemostatic gauze, and cold packs.'
        },
        {
          equipment_id: 3,
          equipment_code: 'EQ-OXY-01',
          name: 'Portable Medical Oxygen Tank (O2 5L)',
          category: 'Respiratory Support',
          location: 'Science Complex • 3rd Floor Station',
          status: 'In Use',
          quantity: 2,
          minimum_quantity: 1,
          last_inspected: 'Nov 20, 2026',
          assigned_to: 'Paramedic Jason Lee (Badge #118)',
          notes: 'Checked out for incident MA-2026-1049 at Science Lab 302.'
        },
        {
          equipment_id: 4,
          equipment_code: 'EQ-AED-01',
          name: 'Automated External Defibrillator (AED) Unit',
          category: 'Life Support & Resuscitation',
          location: 'Main Campus • Library Lobby',
          status: 'Available',
          quantity: 3,
          minimum_quantity: 1,
          last_inspected: 'Nov 20, 2026',
          assigned_to: null,
          notes: 'Battery 100%, adult & pediatric pads sealed.'
        },
        {
          equipment_id: 5,
          equipment_code: 'EQ-SPL-04',
          name: 'SAM Splint & Cervical Collar Kit',
          category: 'Orthopedic & Splints',
          location: 'Athletics Zone • Track Field House',
          status: 'Available',
          quantity: 4,
          minimum_quantity: 2,
          last_inspected: 'Nov 17, 2026',
          assigned_to: null,
          notes: 'Includes elastic wraps and malleable splints.'
        },
        {
          equipment_id: 6,
          equipment_code: 'EQ-MOB-02',
          name: 'Foldable Transport Wheelchair',
          category: 'Mobility & Evacuation',
          location: 'Student Union • Main Security Desk',
          status: 'Available',
          quantity: 2,
          minimum_quantity: 1,
          last_inspected: 'Nov 19, 2026',
          assigned_to: null,
          notes: 'Tires & brakes verified ready for rapid campus transport.'
        }
      ],
      notifications: [
        {
          notification_id: 1,
          notification_type: 'emergency',
          title: 'High Urgency Incident: MA-2026-1051',
          message: 'Alex Morgan reported severe dizziness at Main Campus • Library 2nd Floor. Nurse Elena Vance en route.',
          is_read: false,
          time_ago: '4 mins ago'
        },
        {
          notification_id: 2,
          notification_type: 'emergency_supplies',
          title: 'Emergency Supplies Needed: Ultrasonic Nebulizer & Saline',
          message: '[High Priority] Health Center • Triage Bay 1 has 0 units in stock (minimum: 2). Restock required.',
          is_read: false,
          time_ago: '18 mins ago'
        },
        {
          notification_id: 3,
          notification_type: 'dispatch',
          title: 'Responder Dispatched: MA-2026-1049',
          message: 'Paramedic Jason Lee assigned to Science Complex • 3rd Floor Lab 302 (ETA 2 mins).',
          is_read: true,
          time_ago: '26 mins ago'
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.requests) && Array.isArray(parsed.staff) && Array.isArray(parsed.equipment)) {
          if (!Array.isArray(parsed.accounts)) {
            const seed = createSeedData();
            parsed.accounts = seed.accounts;
            parsed.nextAccountId = seed.nextAccountId;
          }
          return parsed;
        }
      }
    } catch (e) {
      // Fallback safely to memory
    }
    if (memoryFallback) return memoryFallback;
    const seeded = createSeedData();
    saveState(seeded);
    return seeded;
  }

  function saveState(state) {
    memoryFallback = state;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (e) {
      // Ignore quota / private browsing errors gracefully
    }
  }

  function buildTimelineForStatus(status, existingTimeline, meta) {
    const tNow = formatTimeShort();
    const base = existingTimeline && existingTimeline.length === 5
      ? existingTimeline.map(s => ({ ...s }))
      : [
          { title: 'Request Received', desc: 'Logged into campus emergency triage system', time: tNow, done: true },
          { title: 'Admin Review & Validation', desc: 'Awaiting Admin review and nurse assignment', time: 'Pending', done: false },
          { title: 'Nurse / Responder Assigned', desc: 'Awaiting Admin nurse assignment & validation', time: 'Pending', done: false },
          { title: 'En Route to Location', desc: 'Responder moving to reported campus zone', time: 'Pending', done: false },
          { title: 'Care & Resolution', desc: 'On-site care & clinic log completion', time: 'Pending', done: false }
        ];

    const responderLabel = (meta && meta.assigned_to) ? meta.assigned_to : 'Assigned medical responder';

    if (status === 'Ongoing') {
      base[0].done = true;
      base[1] = { title: 'Admin Review & Validation', desc: 'Awaiting Admin review and nurse assignment', time: 'Pending', done: false };
      base[2] = { title: 'Nurse / Responder Assigned', desc: 'Awaiting Admin nurse assignment & validation', time: 'Pending', done: false };
      base[3] = { ...base[3], done: false, time: 'Pending' };
      base[4] = { ...base[4], done: false, time: 'Pending' };
    } else if (status === 'Responder assigned') {
      base[0].done = true;
      base[1] = { title: 'Admin Review & Validation', desc: 'Request validated and nurse dispatch authorized by Admin', time: base[1].time === 'Pending' ? tNow : base[1].time, done: true };
      base[2] = { title: 'Nurse / Responder Assigned', desc: `${responderLabel} assigned & validated by Admin`, time: tNow, done: true };
      base[3] = { ...base[3], done: false, time: 'Pending' };
      base[4] = { ...base[4], done: false, time: 'Pending' };
    } else if (status === 'En route') {
      base[0].done = true;
      base[1] = { ...base[1], done: true, time: base[1].time === 'Pending' ? tNow : base[1].time };
      base[2] = { ...base[2], done: true, time: base[2].time === 'Pending' ? tNow : base[2].time };
      base[3] = { title: 'En Route to Location', desc: `${responderLabel} is heading to your campus location`, time: tNow, done: true };
      base[4] = { ...base[4], done: false, time: 'Pending' };
    } else if (status === 'Completed') {
      base.forEach((step, idx) => {
        step.done = true;
        if (step.time === 'Pending' || step.time === 'In progress') step.time = tNow;
        if (idx === 4) {
          step.desc = 'Medical care completed and incident resolved.';
          step.time = tNow;
        }
      });
    } else if (status === 'Cancelled') {
      base[0].done = true;
      base[4] = { title: 'Request Cancelled', desc: (meta && meta.cancellation_reason) ? meta.cancellation_reason : 'Cancelled by user or triage desk.', time: tNow, done: true };
    }
    return base;
  }

  function formatStaffDisplay(staffMember) {
    if (!staffMember) return '';
    return staffMember.badge_number
      ? `${staffMember.full_name} (Badge #${staffMember.badge_number})`
      : staffMember.full_name;
  }

  const Store = {
    getState: loadState,

    resetDemoData() {
      const fresh = createSeedData();
      // Preserve current user login so user isn't unexpectedly kicked out
      const current = loadState();
      fresh.user = current.user || null;
      saveState(fresh);
      return fresh;
    },

    // ---- FLASH TOAST (Survives redirect) ----
    setFlashToast(type, msg) {
      try {
        if (global.sessionStorage) {
          global.sessionStorage.setItem(FLASH_KEY, JSON.stringify({ type, msg }));
        }
      } catch (e) {}
    },

    consumeFlashToast() {
      try {
        if (!global.sessionStorage) return null;
        const raw = global.sessionStorage.getItem(FLASH_KEY);
        if (!raw) return null;
        global.sessionStorage.removeItem(FLASH_KEY);
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    },

    // ---- USER / AUTH ----
    getUser() {
      return loadState().user || null;
    },

    isStaff() {
      const u = this.getUser();
      if (!u || !u.role) return false;
      return ['nurse', 'clinic_staff', 'admin', 'paramedic', 'physician'].includes(u.role);
    },

    isAdmin() {
      const u = this.getUser();
      return !!(u && u.role === 'admin');
    },

    loginUser(username, role) {
      const state = loadState();
      const cleanName = (username || '').trim() || 'Alex Morgan';
      let finalRole = role || 'student';
      let email = `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@campus.edu`;
      let phone = '(555) 234-8831';

      // Match against staff roster if applicable
      const matchedStaff = state.staff.find(
        s => s.full_name.toLowerCase() === cleanName.toLowerCase() ||
             s.email.toLowerCase() === cleanName.toLowerCase()
      );
      if (matchedStaff) {
        finalRole = matchedStaff.responder_type || 'nurse';
        email = matchedStaff.email;
        phone = matchedStaff.phone;
      }

      state.user = {
        name: matchedStaff ? matchedStaff.full_name : cleanName,
        role: finalRole,
        email,
        phone
      };
      saveState(state);
      return state.user;
    },

    logoutUser() {
      const state = loadState();
      state.user = null;
      saveState(state);
    },

    // ---- REQUESTS ----
    getRequests() {
      return loadState().requests;
    },

    getRequestById(id) {
      return loadState().requests.find(r => r.id === id) || null;
    },

    getRequestByCode(code) {
      const q = (code || '').trim().toUpperCase();
      if (!q) return null;
      const reqs = loadState().requests;
      return reqs.find(r => r.id.toUpperCase() === q)
        || reqs.find(r => r.id.toUpperCase().endsWith('-' + q))
        || null;
    },

    getLastRequest() {
      const state = loadState();
      if (state.lastId) {
        const found = state.requests.find(r => r.id === state.lastId);
        if (found) return found;
      }
      const active = state.requests.find(r => r.status !== 'Completed' && r.status !== 'Cancelled');
      return active || state.requests[0] || null;
    },

    isAssignedToCurrentUser(reqOrAssignedStr) {
      const user = this.getUser();
      if (!user || !user.name) return false;
      const assigned = typeof reqOrAssignedStr === 'string'
        ? reqOrAssignedStr
        : (reqOrAssignedStr && reqOrAssignedStr.assigned_to) || '';
      if (!assigned) return false;
      return assigned.toLowerCase().includes(user.name.toLowerCase());
    },

    getScopedRequests() {
      const reqs = this.getRequests();
      if (this.isStaff() && !this.isAdmin()) {
        return reqs.filter(r => this.isAssignedToCurrentUser(r));
      }
      return reqs;
    },

    getMetrics(subset) {
      const reqs = Array.isArray(subset) ? subset : this.getRequests();
      const activeStatuses = ['Ongoing', 'Responder assigned', 'En route'];
      const total = reqs.length;
      const active = reqs.filter(r => activeStatuses.includes(r.status)).length;
      const highUrgency = reqs.filter(r => r.urgency === 'High' && r.status !== 'Completed' && r.status !== 'Cancelled').length;
      const completed = reqs.filter(r => r.status === 'Completed').length;
      const user = this.getUser();
      const myTarget = user && this.isStaff() ? user.name : 'Elena Vance';
      const myAssignments = reqs.filter(r => (r.assigned_to || '').toLowerCase().includes(myTarget.toLowerCase()));
      return { total, active, highUrgency, completed, myAssignments };
    },

    getScopedMetrics() {
      return this.getMetrics(this.getScopedRequests());
    },

    createRequest(data) {
      const state = loadState();
      const id = `MA-2026-${state.nextSeq++}`;
      const tShort = formatTimeShort();
      const detailsCombined = [data.symptoms, data.details].filter(Boolean).join(' — ') || data.issue;

      const req = {
        id,
        student_name: (data.student_name || '').trim() || 'Alex Morgan',
        student_email: (data.student_email || '').trim(),
        student_phone: (data.student_phone || '').trim() || '(555) 234-8831',
        issue: data.issue || 'Feeling unwell',
        details: detailsCombined,
        location: (data.location || '').trim(),
        needed_items: (data.needed_items || '').trim(),
        urgency: ['Low', 'Medium', 'High'].includes(data.urgency) ? data.urgency : 'Medium',
        status: 'Ongoing',
        eta: data.urgency === 'High' ? '3-5 mins' : '6-8 mins',
        assigned_to: null,
        created: formatNow(),
        cancellation_reason: null,
        pending_reassignment: null,
        timeline: [
          { title: 'Request Received', desc: 'Logged into campus emergency triage system', time: tShort, done: true },
          { title: 'Admin Review & Validation', desc: 'Queued for Admin validation & nurse assignment', time: 'Pending', done: false },
          { title: 'Nurse / Responder Assigned', desc: 'Awaiting Admin nurse assignment', time: 'Pending', done: false },
          { title: 'En Route to Location', desc: 'Responder preparing medical kit', time: 'Pending', done: false },
          { title: 'Care & Resolution', desc: 'On-site medical care & evaluation', time: 'Pending', done: false }
        ],
        notes: [
          { by: 'MedAlert Intake', time: tShort, text: `Request submitted (${data.urgency} Urgency) at ${data.location}.` }
        ]
      };

      state.requests.unshift(req);
      state.lastId = id;

      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'emergency',
        title: `${req.urgency} Priority Request: ${id}`,
        message: `${req.student_name} reported ${req.issue} at ${req.location}.`,
        is_read: false,
        time_ago: 'Just now'
      });

      saveState(state);
      return req;
    },

    quickSos(location) {
      const state = loadState();
      const user = state.user;
      const id = `MA-2026-${state.nextSeq++}`;
      const tShort = formatTimeShort();
      const cleanLoc = (location || '').trim() || 'Main Campus • Quad / Library Steps';

      const req = {
        id,
        student_name: user ? user.name : 'Campus SOS Alert',
        student_phone: (user && user.phone) ? user.phone : '(555) 0199',
        issue: 'Immediate Medical Assistance',
        details: 'One-Tap Emergency SOS Beacon triggered. Immediate responder dispatch requested.',
        location: cleanLoc,
        needed_items: 'Emergency First-Aid Kit, AED Standby',
        urgency: 'High',
        status: 'Ongoing',
        eta: '2-4 mins',
        assigned_to: null,
        created: formatNow(),
        cancellation_reason: null,
        pending_reassignment: null,
        timeline: [
          { title: 'SOS Beacon Triggered', desc: 'High-priority emergency alert transmitted', time: tShort, done: true },
          { title: 'Admin Priority Review', desc: 'Flagged at top of Admin & Clinic Dispatch Queue', time: 'Pending', done: false },
          { title: 'Nurse / Responder Assigned', desc: 'Awaiting Admin validation & immediate dispatch', time: 'Pending', done: false },
          { title: 'En Route to Location', desc: 'Emergency kit & AED standby', time: 'Pending', done: false },
          { title: 'Care & Resolution', desc: 'On-scene stabilization & evaluation', time: 'Pending', done: false }
        ],
        notes: [
          { by: 'SOS Beacon', time: tShort, text: `1-Tap SOS activated at ${cleanLoc}.` }
        ]
      };

      state.requests.unshift(req);
      state.lastId = id;
      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'emergency',
        title: `URGENT 1-TAP SOS: ${id}`,
        message: `Emergency SOS triggered at ${cleanLoc}. Immediate response required.`,
        is_read: false,
        time_ago: 'Just now'
      });

      saveState(state);
      return req;
    },

    updateRequest(id, patch) {
      const state = loadState();
      const req = state.requests.find(r => r.id === id);
      if (!req) return null;

      if (patch.student_name !== undefined) req.student_name = patch.student_name.trim() || req.student_name;
      if (patch.student_email !== undefined) req.student_email = patch.student_email.trim();
      if (patch.student_phone !== undefined) req.student_phone = patch.student_phone.trim() || req.student_phone;
      if (patch.issue !== undefined) req.issue = patch.issue;
      if (patch.location !== undefined) req.location = patch.location.trim() || req.location;
      if (patch.needed_items !== undefined) req.needed_items = patch.needed_items.trim();
      if (patch.urgency !== undefined) req.urgency = patch.urgency;
      if (patch.details !== undefined) req.details = patch.details.trim();
      if (patch.eta !== undefined) req.eta = patch.eta.trim();
      if (patch.assigned_to !== undefined) req.assigned_to = patch.assigned_to ? patch.assigned_to : null;

      if (patch.status !== undefined && patch.status !== req.status) {
        req.status = patch.status;
        req.timeline = buildTimelineForStatus(req.status, req.timeline, req);
      }

      req.notes = req.notes || [];
      req.notes.push({
        by: (state.user && state.user.name) ? state.user.name : 'Clinic Staff',
        time: formatTimeShort(),
        text: 'Incident record updated.'
      });

      saveState(state);
      return req;
    },

    updateRequestStatus(id, newStatus) {
      const state = loadState();
      const req = state.requests.find(r => r.id === id);
      if (!req) return null;

      req.status = newStatus;
      if (newStatus === 'Completed') req.eta = 'Resolved';
      if (newStatus === 'Cancelled') req.eta = 'Cancelled';
      req.timeline = buildTimelineForStatus(newStatus, req.timeline, req);

      req.notes = req.notes || [];
      req.notes.push({
        by: (state.user && state.user.name) ? state.user.name : 'Clinic Dispatch',
        time: formatTimeShort(),
        text: `Status changed to "${newStatus}".`
      });

      saveState(state);
      return req;
    },

    assignResponder(id, responderDisplay, eta) {
      const state = loadState();
      if (!state.user || state.user.role !== 'admin') return null;
      const req = state.requests.find(r => r.id === id);
      if (!req) return null;

      const adminName = state.user.name || 'Campus Health Admin';
      req.assigned_to = responderDisplay;
      req.eta = (eta || '').trim() || '4 mins';
      req.pending_reassignment = null;
      req.validated_by = adminName;
      if (req.status === 'Ongoing') {
        req.status = 'Responder assigned';
      }
      req.timeline = buildTimelineForStatus(req.status, req.timeline, req);

      req.notes = req.notes || [];
      req.notes.push({
        by: adminName,
        time: formatTimeShort(),
        text: `Validated request and assigned ${responderDisplay} (ETA: ${req.eta}).`
      });

      // Mark matched staff member busy
      state.staff.forEach(s => {
        if (responderDisplay.includes(s.full_name)) {
          s.availability = 'busy';
        }
      });

      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'dispatch',
        title: `Responder Assigned & Validated: ${id}`,
        message: `${adminName} assigned ${responderDisplay} to ${req.location} (ETA ${req.eta}).`,
        is_read: false,
        time_ago: 'Just now'
      });

      saveState(state);
      return req;
    },

    requestReassignment(id, requestedTo, reason, eta) {
      const state = loadState();
      const cleanTo = (requestedTo || '').trim();
      const cleanReason = (reason || '').trim();
      if (!cleanTo || !cleanReason) {
        return { ok: false, error: 'Please select a nurse and provide a reason for reassignment.' };
      }

      const req = state.requests.find(r => r.id === id);
      if (!req) return { ok: false, error: 'Request not found.' };
      if (!req.assigned_to) {
        return { ok: false, error: 'Initial nurse assignment must be validated by Admin first.' };
      }

      const staffUser = state.user;
      const requesterName = (staffUser && staffUser.name) ? staffUser.name : 'Clinic Staff';
      const tShort = formatTimeShort();

      req.pending_reassignment = {
        requested_to: cleanTo,
        current_assigned: req.assigned_to,
        reason: cleanReason,
        eta: (eta || '').trim() || req.eta || '4 mins',
        requested_by: requesterName,
        requested_at: formatNow(),
        requested_time: tShort
      };

      req.notes = req.notes || [];
      req.notes.push({
        by: requesterName,
        time: tShort,
        text: `Requested nurse reassignment to ${cleanTo} (Pending Admin Approval). Reason: ${cleanReason}`
      });

      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'admin',
        title: `Reassignment Approval Needed: ${id}`,
        message: `${requesterName} requested reassigning ${id} to ${cleanTo}. Reason: ${cleanReason}`,
        is_read: false,
        time_ago: 'Just now'
      });

      saveState(state);
      return { ok: true, request: req };
    },

    approveReassignment(id) {
      const state = loadState();
      if (!state.user || state.user.role !== 'admin') {
        return { ok: false, error: 'Only Admin can approve nurse reassignments.' };
      }
      const req = state.requests.find(r => r.id === id);
      if (!req || !req.pending_reassignment) {
        return { ok: false, error: 'No pending reassignment request found.' };
      }

      const p = req.pending_reassignment;
      const adminName = state.user.name || 'Campus Health Admin';
      const prevAssigned = req.assigned_to;
      req.assigned_to = p.requested_to;
      req.eta = p.eta || req.eta || '4 mins';
      req.pending_reassignment = null;
      req.validated_by = adminName;
      if (req.status === 'Ongoing') {
        req.status = 'Responder assigned';
      }
      req.timeline = buildTimelineForStatus(req.status, req.timeline, req);

      state.staff.forEach(s => {
        if (p.requested_to.includes(s.full_name)) {
          s.availability = 'busy';
        }
      });

      req.notes = req.notes || [];
      req.notes.push({
        by: adminName,
        time: formatTimeShort(),
        text: `Approved reassignment from ${prevAssigned || 'Unassigned'} to ${p.requested_to} (ETA: ${req.eta}). Reason: ${p.reason}`
      });

      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'dispatch',
        title: `Reassignment Approved: ${id}`,
        message: `${adminName} approved ${p.requested_to} for ${id} (${req.location}).`,
        is_read: false,
        time_ago: 'Just now'
      });

      saveState(state);
      return { ok: true, request: req };
    },

    rejectReassignment(id, reasonNote) {
      const state = loadState();
      if (!state.user || state.user.role !== 'admin') {
        return { ok: false, error: 'Only Admin can decline nurse reassignments.' };
      }
      const req = state.requests.find(r => r.id === id);
      if (!req || !req.pending_reassignment) {
        return { ok: false, error: 'No pending reassignment request found.' };
      }

      const p = req.pending_reassignment;
      const adminName = state.user.name || 'Campus Health Admin';
      const extra = (reasonNote || '').trim();
      req.pending_reassignment = null;

      req.notes = req.notes || [];
      req.notes.push({
        by: adminName,
        time: formatTimeShort(),
        text: `Declined reassignment request to ${p.requested_to}${extra ? ` (${extra})` : ''}. Original responder ${req.assigned_to || 'remains unassigned'} retained.`
      });

      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'admin',
        title: `Reassignment Declined: ${id}`,
        message: `${adminName} declined reassignment of ${id} to ${p.requested_to}.`,
        is_read: false,
        time_ago: 'Just now'
      });

      saveState(state);
      return { ok: true, request: req };
    },

    getPendingReassignments() {
      return loadState().requests.filter(r => Boolean(r.pending_reassignment));
    },

    addNote(id, author, noteText) {
      const state = loadState();
      const req = state.requests.find(r => r.id === id);
      if (!req || !noteText.trim()) return null;

      req.notes = req.notes || [];
      req.notes.push({
        by: (author || '').trim() || 'Clinic Staff',
        time: formatTimeShort(),
        text: noteText.trim()
      });

      saveState(state);
      return req;
    },

    cancelRequest(id, reason) {
      const state = loadState();
      const req = state.requests.find(r => r.id === id);
      if (!req) return null;

      const cleanReason = (reason || '').trim() || 'Cancelled by user';
      req.status = 'Cancelled';
      req.eta = 'Cancelled';
      req.cancellation_reason = cleanReason;
      req.timeline = buildTimelineForStatus('Cancelled', req.timeline, req);
      req.notes = req.notes || [];
      req.notes.push({
        by: 'User',
        time: formatTimeShort(),
        text: `Request cancelled. Reason: ${cleanReason}.`
      });

      saveState(state);
      return req;
    },

    deleteRequest(id) {
      const state = loadState();
      state.requests = state.requests.filter(r => r.id !== id);
      if (state.lastId === id) {
        state.lastId = state.requests[0] ? state.requests[0].id : null;
      }
      saveState(state);
    },

    // ---- STAFF ----
    getStaff() {
      const state = loadState();
      const activeStatuses = ['Ongoing', 'Responder assigned', 'En route'];
      return state.staff.map(st => {
        const match = state.requests.find(
          r => activeStatuses.includes(r.status) && (r.assigned_to || '').includes(st.full_name)
        );
        return {
          ...st,
          display_name: formatStaffDisplay(st),
          active_assignment: match ? `${match.id} • ${match.location}` : null
        };
      });
    },

    getAvailableResponderLabels() {
      return this.getStaff()
        .filter(s => s.availability !== 'off_duty')
        .map(s => s.display_name);
    },

    getStaffStats() {
      const staff = loadState().staff;
      return {
        total: staff.length,
        available: staff.filter(s => s.availability === 'available').length,
        busy: staff.filter(s => s.availability === 'busy').length,
        off_duty: staff.filter(s => s.availability !== 'available' && s.availability !== 'busy').length
      };
    },

    addStaff(data) {
      const state = loadState();
      const name = (data.name || '').trim();
      if (!name) return null;
      const member = {
        responder_id: state.nextStaffId++,
        full_name: name,
        email: (data.email || '').trim() || `${name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@campus.edu`,
        phone: (data.phone || '').trim() || '(555) 0100',
        badge_number: (data.badge || '').trim() || String(Math.floor(200 + Math.random() * 799)),
        responder_type: data.responder_type || 'nurse',
        availability: data.availability || 'available'
      };
      state.staff.push(member);
      saveState(state);
      return member;
    },

    updateStaff(responderId, patch) {
      const state = loadState();
      const member = state.staff.find(s => Number(s.responder_id) === Number(responderId));
      if (!member) return null;
      if (patch.full_name !== undefined) member.full_name = patch.full_name.trim() || member.full_name;
      if (patch.badge_number !== undefined) member.badge_number = patch.badge_number.trim();
      if (patch.responder_type !== undefined) member.responder_type = patch.responder_type;
      if (patch.email !== undefined) member.email = patch.email.trim();
      if (patch.phone !== undefined) member.phone = patch.phone.trim();
      if (patch.availability !== undefined) member.availability = patch.availability;
      saveState(state);
      return member;
    },

    updateStaffStatus(responderId, status) {
      return this.updateStaff(responderId, { availability: status });
    },

    deleteStaff(responderId) {
      const state = loadState();
      state.staff = state.staff.filter(s => Number(s.responder_id) !== Number(responderId));
      saveState(state);
    },

    // ---- EQUIPMENT ----
    getEquipment() {
      const order = { 'Restock Required': 1, 'Low Stock': 2, 'In Use': 3, 'Maintenance': 4, 'Available': 5 };
      return [...loadState().equipment].sort((a, b) => (order[a.status] || 9) - (order[b.status] || 9));
    },

    getEquipmentStats() {
      const items = loadState().equipment;
      const available = items.filter(i => i.status === 'Available').length;
      const inUse = items.filter(i => i.status === 'In Use').length;
      const lowStock = items.filter(i => i.status === 'Low Stock').length;
      const restockRequired = items.filter(i => i.status === 'Restock Required').length;
      return {
        total: items.length,
        available,
        in_use: inUse,
        low_stock: lowStock,
        restock_required: restockRequired,
        alert_count: lowStock + restockRequired
      };
    },

    addEquipment(data) {
      const state = loadState();
      const catPrefix = (data.category || 'GEN').replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'GEN';
      const code = (data.code || '').trim() || `EQ-${catPrefix}-${Math.floor(10 + Math.random() * 89)}`;
      const qty = Math.max(0, parseInt(data.quantity, 10) || 0);
      const minQty = Math.max(1, parseInt(data.minimum_quantity, 10) || 1);
      let status = data.status || 'Available';
      if (!data.status) {
        status = qty === 0 ? 'Restock Required' : (qty < minQty ? 'Low Stock' : 'Available');
      }

      const item = {
        equipment_id: state.nextEquipmentId++,
        equipment_code: code,
        name: (data.name || '').trim() || 'Medical Equipment',
        category: data.category || 'First Aid & Trauma',
        location: (data.location || '').trim() || 'Health Center',
        status,
        quantity: qty,
        minimum_quantity: minQty,
        last_inspected: 'Today',
        assigned_to: (data.assigned_to || '').trim() || null,
        notes: (data.notes || '').trim() || ''
      };
      state.equipment.unshift(item);
      saveState(state);
      return item;
    },

    updateEquipment(equipmentId, patch) {
      const state = loadState();
      const item = state.equipment.find(e => Number(e.equipment_id) === Number(equipmentId));
      if (!item) return null;

      if (patch.equipment_code !== undefined) item.equipment_code = patch.equipment_code.trim() || item.equipment_code;
      if (patch.name !== undefined) item.name = patch.name.trim() || item.name;
      if (patch.category !== undefined) item.category = patch.category;
      if (patch.location !== undefined) item.location = patch.location.trim() || item.location;
      if (patch.quantity !== undefined) item.quantity = Math.max(0, parseInt(patch.quantity, 10) || 0);
      if (patch.minimum_quantity !== undefined) item.minimum_quantity = Math.max(1, parseInt(patch.minimum_quantity, 10) || 1);
      if (patch.status !== undefined) item.status = patch.status;
      if (patch.assigned_to !== undefined) item.assigned_to = patch.assigned_to ? patch.assigned_to.trim() : null;
      if (patch.notes !== undefined) item.notes = patch.notes.trim();
      item.last_inspected = 'Today';

      saveState(state);
      return item;
    },

    checkoutEquipment(equipmentId, assignedTo, incidentRef) {
      const state = loadState();
      const item = state.equipment.find(e => Number(e.equipment_id) === Number(equipmentId));
      if (!item) return null;

      item.status = 'In Use';
      item.assigned_to = assignedTo;
      const refNote = `Checked out to ${assignedTo}${incidentRef ? ` (${incidentRef})` : ''}.`;
      item.notes = item.notes ? `${item.notes} | ${refNote}` : refNote;
      saveState(state);
      return item;
    },

    returnEquipment(equipmentId) {
      const state = loadState();
      const item = state.equipment.find(e => Number(e.equipment_id) === Number(equipmentId));
      if (!item) return null;

      item.assigned_to = null;
      item.status = item.quantity === 0 ? 'Restock Required' : (item.quantity < item.minimum_quantity ? 'Low Stock' : 'Available');
      saveState(state);
      return item;
    },

    deleteEquipment(equipmentId) {
      const state = loadState();
      state.equipment = state.equipment.filter(e => Number(e.equipment_id) !== Number(equipmentId));
      saveState(state);
    },

    // ---- NOTIFICATIONS ----
    getNotifications() {
      return loadState().notifications;
    },

    getUnreadNotifCount() {
      return loadState().notifications.filter(n => !n.is_read).length;
    },

    addSupplyRequestNotification(supplyItem, location, urgency, details) {
      const state = loadState();
      state.notifications.unshift({
        notification_id: state.nextNotifId++,
        notification_type: 'emergency_supplies',
        title: `Emergency Supplies Needed: ${supplyItem}`,
        message: `[${urgency}] ${location} requested supplies: ${supplyItem}. ${details || 'Immediate restock requested.'}`,
        is_read: false,
        time_ago: 'Just now'
      });
      saveState(state);
    },

    markNotifRead(id) {
      const state = loadState();
      const n = state.notifications.find(x => Number(x.notification_id) === Number(id));
      if (n) n.is_read = true;
      saveState(state);
    },

    markAllNotifsRead() {
      const state = loadState();
      state.notifications.forEach(n => { n.is_read = true; });
      saveState(state);
    },

    getTrackUrl(id) {
      const cleanId = encodeURIComponent(String(id || '').trim());
      try {
        if (global.location && global.location.href && !String(global.location.href).startsWith('about:')) {
          return new URL(`track.html?code=${cleanId}`, global.location.href).href;
        }
      } catch (e) {
        // Fallback below
      }
      return `track.html?code=${cleanId}`;
    },

    buildGmailPayload(reqOrId, opts) {
      const req = typeof reqOrId === 'string' ? this.getRequestById(reqOrId) : reqOrId;
      if (!req) return null;

      const options = opts || {};
      const toEmail = (req.student_email || '').trim();
      const trackUrl = this.getTrackUrl(req.id);
      const wantPdf = Boolean(options.attachPdf) && req.status === 'Completed';

      const subject = wantPdf
        ? `MedAlert Completed Medical Report — ${req.id}`
        : `MedAlert Medical Request Confirmation — ${req.id}`;

      const bodyLines = [
        'MEDALERT CAMPUS EMERGENCY & HEALTH RESPONSE',
        '============================================',
        `Tracking Code: ${req.id}`,
        `Status: ${req.status}`,
        `Patient Name: ${req.student_name || 'N/A'}`,
        `Gmail: ${toEmail || 'Not provided'}`,
        `Contact Phone: ${req.student_phone || 'N/A'}`,
        `Primary Concern: ${req.issue || 'N/A'}`,
        `Urgency: ${req.urgency || 'Medium'}`,
        `Campus Location: ${req.location || 'N/A'}`,
        `Medicine / Equipment Needed: ${req.needed_items || 'None specified'}`,
        `Assigned Responder: ${req.assigned_to || 'Awaiting Admin validation & nurse assignment'}`,
        `Submitted At: ${req.created || ''}`,
        '',
        `Clinical Details: ${req.details || req.issue || ''}`,
        '',
        `Track Live Progress / Scan QR Link: ${trackUrl}`
      ];

      if (wantPdf) {
        bodyLines.push(
          '',
          `Attached: MedAlert_Report_${req.id}.pdf (Official Completed Incident Report)`
        );
      } else {
        bodyLines.push(
          '',
          'Note: Request confirmation is sent without a PDF while in progress. The completed PDF report will be attached automatically once status becomes Completed.'
        );
      }

      return { req, to: toEmail, subject, text: bodyLines.join('\n'), wantPdf };
    },

    buildGmailComposeUrl(reqOrId, opts) {
      const p = this.buildGmailPayload(reqOrId, opts);
      if (!p) return '';
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(p.to)}&su=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(p.text)}`;
    },

    buildCompletedPdfData(req) {
      if (!req) return { ok: false, error: 'Request not found.' };
      if (req.status !== 'Completed') {
        return { ok: false, error: 'PDF report can only be generated or sent when the request status is Completed.' };
      }

      const toAscii = v => String(v === null || v === undefined ? '' : v)
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014]/g, '-')
        .replace(/\u2022/g, '*')
        .replace(/[^\x20-\x7E]/g, ' ');

      const escapePdfText = s => toAscii(s)
        .replace(/\\/g, '\\\\')
        .replace(/\(/g, '\\(')
        .replace(/\)/g, '\\)');

      const wrapText = (prefix, text, maxLen) => {
        const words = toAscii(text).split(/\s+/).filter(Boolean);
        const out = [];
        let line = prefix;
        words.forEach(w => {
          if ((line + (line ? ' ' : '') + w).length > maxLen && line.trim()) {
            out.push(line);
            line = '  ' + w;
          } else {
            line = line ? (line + ' ' + w) : w;
          }
        });
        if (line) out.push(line);
        return out.length ? out : [prefix];
      };

      const rawLines = [
        { bold: true, size: 14, text: 'MEDALERT - COMPLETED MEDICAL INCIDENT REPORT' },
        { bold: false, size: 9, text: `Generated: ${new Date().toLocaleString()}   |   Tracking URL: ${this.getTrackUrl(req.id)}` },
        { bold: false, size: 10, text: '--------------------------------------------------------------------------------' },
        { bold: true, size: 11, text: `Incident Reference: ${req.id}   |   Status: COMPLETED` },
        { bold: false, size: 10, text: `Patient Name: ${req.student_name || 'N/A'}` },
        { bold: false, size: 10, text: `Gmail Address: ${req.student_email || 'Not provided'}` },
        { bold: false, size: 10, text: `Contact Phone: ${req.student_phone || 'N/A'}` },
        { bold: false, size: 10, text: `Submitted At: ${req.created || 'N/A'}` },
        { bold: false, size: 10, text: `Urgency Level: ${req.urgency || 'Medium'}` },
        { bold: false, size: 10, text: `Assigned Responder: ${req.assigned_to || 'Campus Health Staff'}` },
        { bold: false, size: 10, text: '' },
        ...wrapText('Primary Concern: ', req.issue || 'N/A', 84).map(t => ({ bold: false, size: 10, text: t })),
        ...wrapText('Campus Location: ', req.location || 'N/A', 84).map(t => ({ bold: false, size: 10, text: t })),
        ...wrapText('Medicine / Equipment: ', req.needed_items || 'None specified', 84).map(t => ({ bold: false, size: 10, text: t })),
        ...wrapText('Clinical Details: ', req.details || req.issue || 'N/A', 84).map(t => ({ bold: false, size: 10, text: t })),
        { bold: false, size: 10, text: '' },
        { bold: true, size: 11, text: 'RESPONSE TIMELINE' }
      ];

      (req.timeline || []).forEach((s, idx) => {
        const head = `${idx + 1}. [${s.done ? 'DONE' : 'PENDING'}] ${s.title} (${s.time || ''})`;
        rawLines.push({ bold: true, size: 9.5, text: head });
        wrapText('   ', s.desc || '', 84).forEach(t => rawLines.push({ bold: false, size: 9.5, text: t }));
      });

      if (req.notes && req.notes.length > 0) {
        rawLines.push({ bold: false, size: 10, text: '' });
        rawLines.push({ bold: true, size: 11, text: 'DISPATCH & CLINICAL NOTES' });
        req.notes.forEach(n => {
          wrapText(`- ${n.by} (${n.time}): `, n.text || '', 84).forEach(t => rawLines.push({ bold: false, size: 9.5, text: t }));
        });
      }

      const pages = [];
      let currentOps = [];
      let y = 744;
      rawLines.forEach(item => {
        const lineStep = (item.size || 10) + 5;
        if (y < 54) {
          pages.push(currentOps.join('\n'));
          currentOps = [];
          y = 744;
        }
        const fontRef = item.bold ? '/F2' : '/F1';
        currentOps.push(`BT ${fontRef} ${item.size} Tf 48 ${y} Td (${escapePdfText(item.text)}) Tj ET`);
        y -= lineStep;
      });
      if (currentOps.length > 0 || pages.length === 0) pages.push(currentOps.join('\n'));

      const objects = [];
      const addObj = body => {
        objects.push(body);
        return objects.length;
      };
      const catalogId = addObj('');
      const pagesId = addObj('');
      const font1Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
      const font2Id = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

      const pageIds = [];
      pages.forEach(streamContent => {
        const contentId = addObj(`<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`);
        const pageId = addObj(
          `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >> >> /Contents ${contentId} 0 R >>`
        );
        pageIds.push(pageId);
      });

      objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
      objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(pid => `${pid} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

      const enc = new TextEncoder();
      const chunks = ['%PDF-1.4\n'];
      let byteLen = enc.encode(chunks[0]).length;
      const offsets = [0];

      objects.forEach((body, idx) => {
        offsets.push(byteLen);
        const objStr = `${idx + 1} 0 obj\n${body}\nendobj\n`;
        chunks.push(objStr);
        byteLen += enc.encode(objStr).length;
      });

      const xrefStart = byteLen;
      const xrefLines = [`xref\n0 ${objects.length + 1}\n`, '0000000000 65535 f \n'];
      for (let i = 1; i <= objects.length; i++) {
        xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
      }
      xrefLines.push(`trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);
      chunks.push(...xrefLines);

      const pdfStr = chunks.join('');
      const blob = new Blob([pdfStr], { type: 'application/pdf' });
      const filename = `MedAlert_Report_${req.id}.pdf`;
      const base64 = typeof btoa === 'function' ? btoa(pdfStr) : Buffer.from(pdfStr, 'binary').toString('base64');

      return { ok: true, filename, blob, pdfText: pdfStr, base64 };
    },

    exportCompletedRequestPdf(id) {
      const req = this.getRequestById(id);
      const data = this.buildCompletedPdfData(req);
      if (!data.ok) return data;

      if (typeof document !== 'undefined' && document.body) {
        const url = URL.createObjectURL(data.blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = data.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      return data;
    },

    async sendRequestEmail(id, opts) {
      const req = this.getRequestById(id);
      if (!req) return { ok: false, error: 'Request not found.' };
      if (!req.student_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(req.student_email.trim())) {
        return { ok: false, error: 'No valid Gmail address is set on this request.' };
      }

      const wantPdf = Boolean(opts && opts.attachPdf);
      if (wantPdf && req.status !== 'Completed') {
        return { ok: false, error: 'PDF attachment can only be sent when the request status is Completed.' };
      }

      const payload = this.buildGmailPayload(req, { attachPdf: wantPdf });
      let attachment = null;
      if (wantPdf) {
        const pdfData = this.buildCompletedPdfData(req);
        if (!pdfData.ok) return pdfData;
        attachment = { filename: pdfData.filename, base64: pdfData.base64 };
      }

      if (typeof global.fetch !== 'function') {
        return { ok: false, error: 'Network fetch API unavailable.' };
      }

      try {
        const res = await global.fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: payload.to,
            subject: payload.subject,
            text: payload.text,
            status: req.status,
            attachment
          })
        });
        let data = null;
        try {
          data = await res.json();
        } catch (e) {
          return { ok: false, error: 'Email API unreachable. Deploy to Vercel with GMAIL_USER and GMAIL_APP_PASSWORD configured.' };
        }
        if (!res.ok || !data || !data.ok) {
          return {
            ok: false,
            missingEnv: Boolean(data && data.missingEnv),
            error: (data && data.error) || 'Automatic email delivery failed.'
          };
        }

        const state = loadState();
        const stored = state.requests.find(r => r.id === id);
        if (stored) {
          stored.last_email_status = wantPdf
            ? `Auto-sent Completed PDF (${formatTimeShort()})`
            : `Auto-sent Request Confirmation (${formatTimeShort()})`;
          saveState(state);
        }
        return { ok: true, to: payload.to, attachedPdf: wantPdf, messageId: data.messageId };
      } catch (err) {
        return { ok: false, error: 'Unable to reach /api/send-email.' };
      }
    },

    // ---- CAMPUS USER ACCOUNTS (ADMIN USER MANAGEMENT) ----
    getAccounts() {
      return loadState().accounts || [];
    },

    addAccount(data) {
      const state = loadState();
      state.accounts = state.accounts || [];
      const name = (data.full_name || '').trim();
      if (!name) return null;
      const acct = {
        account_id: state.nextAccountId ? state.nextAccountId++ : (state.accounts.length + 1),
        full_name: name,
        email: (data.email || '').trim() || `${name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@campus.edu`,
        phone: (data.phone || '').trim() || '(555) 0100',
        role: data.role || 'student',
        campus_id: (data.campus_id || '').trim() || `USR-${Math.floor(1000 + Math.random() * 8999)}`,
        status: data.status || 'Active'
      };
      state.accounts.unshift(acct);
      saveState(state);
      return acct;
    },

    updateAccount(accountId, patch) {
      const state = loadState();
      const acct = (state.accounts || []).find(a => Number(a.account_id) === Number(accountId));
      if (!acct) return null;
      if (patch.full_name !== undefined) acct.full_name = patch.full_name.trim() || acct.full_name;
      if (patch.email !== undefined) acct.email = patch.email.trim();
      if (patch.phone !== undefined) acct.phone = patch.phone.trim();
      if (patch.role !== undefined) acct.role = patch.role;
      if (patch.campus_id !== undefined) acct.campus_id = patch.campus_id.trim();
      if (patch.status !== undefined) acct.status = patch.status;
      saveState(state);
      return acct;
    },

    deleteAccount(accountId) {
      const state = loadState();
      state.accounts = (state.accounts || []).filter(a => Number(a.account_id) !== Number(accountId));
      saveState(state);
    },

    // ---- CSV, JSON & SQL DATABASE EXPORT / IMPORT ----
    exportFullJsonBackup() {
      const data = JSON.stringify(loadState(), null, 2);
      const blob = new Blob([data], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `medalert_database_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    importJsonDatabase(jsonText) {
      const parsed = JSON.parse(jsonText);
      if (!parsed || !Array.isArray(parsed.requests) || !Array.isArray(parsed.staff) || !Array.isArray(parsed.equipment)) {
        throw new Error('Invalid MedAlert JSON database structure.');
      }
      const current = loadState();
      if (!Array.isArray(parsed.accounts)) parsed.accounts = current.accounts || createSeedData().accounts;
      if (!Array.isArray(parsed.notifications)) parsed.notifications = current.notifications || [];
      parsed.user = current.user || null;
      saveState(parsed);
      return parsed;
    },

    exportSqlDatabase(subset) {
      const st = loadState();
      const sqlStr = v => (v === null || v === undefined ? 'NULL' : `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "''")}'`);
      const requestsToExport = Array.isArray(subset) ? subset : (st.requests || []);
      const lines = [
        `-- MedAlert Database Export (Generated ${new Date().toISOString()})`,
        '-- Compatible with MySQL / MariaDB',
        'CREATE DATABASE IF NOT EXISTS `medalert_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
        'USE `medalert_db`;',
        '',
        '-- Campus User Accounts',
        'CREATE TABLE IF NOT EXISTS `accounts` (`account_id` INT PRIMARY KEY, `full_name` VARCHAR(150), `email` VARCHAR(190), `phone` VARCHAR(40), `role` VARCHAR(40), `campus_id` VARCHAR(60), `status` VARCHAR(30));'
      ];

      (st.accounts || []).forEach(a => {
        lines.push(`INSERT INTO \`accounts\` VALUES (${Number(a.account_id)}, ${sqlStr(a.full_name)}, ${sqlStr(a.email)}, ${sqlStr(a.phone)}, ${sqlStr(a.role)}, ${sqlStr(a.campus_id)}, ${sqlStr(a.status)});`);
      });

      lines.push('', '-- Responders / Nurses');
      lines.push('CREATE TABLE IF NOT EXISTS `responders` (`responder_id` INT PRIMARY KEY, `full_name` VARCHAR(150), `email` VARCHAR(190), `phone` VARCHAR(40), `badge_number` VARCHAR(40), `responder_type` VARCHAR(40), `availability` VARCHAR(30));');
      (st.staff || []).forEach(s => {
        lines.push(`INSERT INTO \`responders\` VALUES (${Number(s.responder_id)}, ${sqlStr(s.full_name)}, ${sqlStr(s.email)}, ${sqlStr(s.phone)}, ${sqlStr(s.badge_number)}, ${sqlStr(s.responder_type)}, ${sqlStr(s.availability)});`);
      });

      lines.push('', '-- Medical Requests & Incident History');
      lines.push('CREATE TABLE IF NOT EXISTS `medical_requests` (`request_code` VARCHAR(40) PRIMARY KEY, `student_name` VARCHAR(150), `student_phone` VARCHAR(40), `issue` VARCHAR(120), `location` VARCHAR(255), `needed_items` TEXT, `urgency` VARCHAR(20), `status` VARCHAR(40), `eta` VARCHAR(40), `assigned_to` VARCHAR(150), `created` VARCHAR(80), `details` TEXT);');
      requestsToExport.forEach(r => {
        lines.push(`INSERT INTO \`medical_requests\` VALUES (${sqlStr(r.id)}, ${sqlStr(r.student_name)}, ${sqlStr(r.student_phone)}, ${sqlStr(r.issue)}, ${sqlStr(r.location)}, ${sqlStr(r.needed_items || '')}, ${sqlStr(r.urgency)}, ${sqlStr(r.status)}, ${sqlStr(r.eta || '')}, ${sqlStr(r.assigned_to || '')}, ${sqlStr(r.created)}, ${sqlStr(r.details || '')});`);
      });

      lines.push('', '-- Medical Equipment & Supplies');
      lines.push('CREATE TABLE IF NOT EXISTS `medical_equipment` (`equipment_id` INT PRIMARY KEY, `equipment_code` VARCHAR(40), `name` VARCHAR(150), `category` VARCHAR(100), `location` VARCHAR(200), `status` VARCHAR(40), `quantity` INT, `minimum_quantity` INT, `assigned_to` VARCHAR(150), `notes` TEXT);');
      (st.equipment || []).forEach(e => {
        lines.push(`INSERT INTO \`medical_equipment\` VALUES (${Number(e.equipment_id)}, ${sqlStr(e.equipment_code)}, ${sqlStr(e.name)}, ${sqlStr(e.category)}, ${sqlStr(e.location)}, ${sqlStr(e.status)}, ${Number(e.quantity)}, ${Number(e.minimum_quantity)}, ${sqlStr(e.assigned_to || '')}, ${sqlStr(e.notes || '')});`);
      });

      lines.push('', '-- Notifications');
      lines.push('CREATE TABLE IF NOT EXISTS `notifications` (`notification_id` INT PRIMARY KEY, `notification_type` VARCHAR(50), `title` VARCHAR(180), `message` TEXT, `is_read` TINYINT, `time_ago` VARCHAR(50));');
      (st.notifications || []).forEach(n => {
        lines.push(`INSERT INTO \`notifications\` VALUES (${Number(n.notification_id)}, ${sqlStr(n.notification_type)}, ${sqlStr(n.title)}, ${sqlStr(n.message)}, ${n.is_read ? 1 : 0}, ${sqlStr(n.time_ago)});`);
      });

      const blob = new Blob([lines.join('\n')], { type: 'application/sql;charset=utf-8;' });
      if (typeof document !== 'undefined') {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `medalert_database_${new Date().toISOString().slice(0, 10)}.sql`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      return blob;
    },

    exportRequestsExcel(subset) {
      const list = Array.isArray(subset) ? subset : this.getRequests();
      const rows = [
        ['ID', 'Student Name', 'Contact Phone', 'Issue', 'Location', 'Medicine / Equipment Needed', 'Urgency', 'Status', 'Assigned Responder', 'Created At', 'Details']
      ];
      list.forEach(r => {
        rows.push([
          r.id,
          r.student_name || 'N/A',
          r.student_phone || 'N/A',
          r.issue || '',
          r.location || '',
          r.needed_items || 'None specified',
          r.urgency || '',
          r.status || '',
          r.assigned_to || 'Unassigned',
          r.created || '',
          r.details || ''
        ]);
      });

      const escXml = v => String(v === null || v === undefined ? '' : v)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

      const colName = idx => {
        let s = '';
        let n = idx + 1;
        while (n > 0) {
          const rem = (n - 1) % 26;
          s = String.fromCharCode(65 + rem) + s;
          n = Math.floor((n - 1) / 26);
        }
        return s;
      };

      const sheetRowsXml = rows.map((row, rIdx) => {
        const cells = row.map((val, cIdx) => {
          const ref = `${colName(cIdx)}${rIdx + 1}`;
          return `<c r="${ref}" t="inlineStr"><is><t>${escXml(val)}</t></is></c>`;
        }).join('');
        return `<row r="${rIdx + 1}">${cells}</row>`;
      }).join('');

      const files = [
        {
          name: '[Content_Types].xml',
          data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
            '<Default Extension="xml" ContentType="application/xml"/>' +
            '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
            '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
            '</Types>'
        },
        {
          name: '_rels/.rels',
          data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
            '</Relationships>'
        },
        {
          name: 'xl/workbook.xml',
          data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
            '<sheets><sheet name="Incidents" sheetId="1" r:id="rId1"/></sheets>' +
            '</workbook>'
        },
        {
          name: 'xl/_rels/workbook.xml.rels',
          data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
            '</Relationships>'
        },
        {
          name: 'xl/worksheets/sheet1.xml',
          data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
            `<sheetData>${sheetRowsXml}</sheetData>` +
            '</worksheet>'
        }
      ];

      // Build valid STORE-mode ZIP archive for genuine .xlsx output
      const crcTable = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        crcTable[i] = c >>> 0;
      }
      const crc32 = bytes => {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
      };

      const enc = new TextEncoder();
      const localParts = [];
      const centralParts = [];
      let offset = 0;

      files.forEach(f => {
        const nameBytes = enc.encode(f.name);
        const dataBytes = enc.encode(f.data);
        const crc = crc32(dataBytes);

        const lh = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(lh.buffer);
        lv.setUint32(0, 0x04034B50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint16(8, 0, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, dataBytes.length, true);
        lv.setUint32(22, dataBytes.length, true);
        lv.setUint16(26, nameBytes.length, true);
        lh.set(nameBytes, 30);

        const ch = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(ch.buffer);
        cv.setUint32(0, 0x02014B50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, dataBytes.length, true);
        cv.setUint32(24, dataBytes.length, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint32(42, offset, true);
        ch.set(nameBytes, 46);

        localParts.push(lh, dataBytes);
        centralParts.push(ch);
        offset += lh.length + dataBytes.length;
      });

      const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
      const eocd = new Uint8Array(22);
      const ev = new DataView(eocd.buffer);
      ev.setUint32(0, 0x06054B50, true);
      ev.setUint16(8, files.length, true);
      ev.setUint16(10, files.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, offset, true);

      const blob = new Blob([...localParts, ...centralParts, eocd], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      if (typeof document !== 'undefined') {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `medalert_incidents_${new Date().toISOString().slice(0, 10)}.xlsx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      return blob;
    },

    exportRequestsCsv(subset) {
      return this.exportSqlDatabase(subset);
    }
  };

  global.MedAlertStore = Store;
})(window);
