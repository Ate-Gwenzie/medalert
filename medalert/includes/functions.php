<?php
/**
 * Helper functions for MedAlert
 * Clean utility methods for sanitization, status badges, SVG icons, and formatting.
 */

// HTML escaping helper
function h($v) {
    return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
}

// Initial requests returns empty array (data is retrieved directly from database)
function getInitialRequests() {
    return [];
}

// Status CSS class mapper
function statusClass($s) {
    switch ($s) {
        case 'Completed': return 'done';
        case 'Responder assigned':
        case 'En route': return 'info';
        case 'Cancelled': return 'cancelled';
        case 'Ongoing':
        default: return 'pending';
    }
}

// Urgency CSS class mapper
function urgencyClass($u) {
    switch ($u) {
        case 'High': return 'urg-high';
        case 'Medium': return 'urg-med';
        case 'Low':
        default: return 'urg-low';
    }
}

// Status HTML badge component
function badge($s) {
    if (empty($s)) {
        return '<span class="badge" style="background: var(--gray-100); color: var(--gray-600); border: 1px solid var(--gray-300);">0</span>';
    }
    return '<span class="badge ' . statusClass($s) . '">' . h($s) . '</span>';
}

// Urgency HTML badge component
function urgencyBadge($u) {
    if (empty($u)) {
        return '<span class="badge" style="background: var(--gray-100); color: var(--gray-600);">0</span>';
    }
    return '<span class="badge ' . urgencyClass($u) . '">' . h($u) . ' Urgency</span>';
}

// Check whether current logged-in user is clinic staff or responder
function isStaff(): bool {
    if (empty($_SESSION['user']) || empty($_SESSION['user']['role'])) {
        return false;
    }
    return in_array($_SESSION['user']['role'], ['nurse', 'clinic_staff', 'admin'], true);
}

/**
 * Universal SVG Icon helper for crisp, lightweight, accessible UI icons
 */
function icon(string $name, string $class = '', int $size = 18): string {
    $classAttr = trim('svg-icon ' . $class);
    $strokeAttrs = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

    switch ($name) {
        case 'siren':
        case 'alert':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M7 12a5 5 0 0 1 10 0v5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-5z"/><path d="M5 21h14"/><path d="M12 3v3"/><path d="M4 6l2.5 1.5"/><path d="M20 6l-2.5 1.5"/><line x1="12" y1="12" x2="12" y2="16"/></svg>';

        case 'phone':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

        case 'bolt':
        case 'zap':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';

        case 'location':
        case 'map-pin':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

        case 'shield':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';

        case 'user':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

        case 'eye':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';

        case 'clipboard':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/></svg>';

        case 'inbox':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>';

        case 'search':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';

        case 'download':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';

        case 'printer':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>';

        case 'refresh':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>';

        case 'warning':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';

        case 'check':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><polyline points="20 6 9 17 4 12"/></svg>';

        case 'x':
        case 'cross-x':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

        case 'cross':
        case 'medical-cross':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z"/></svg>';

        case 'clock':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';

        case 'doctor':
        case 'medic':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/></svg>';

        case 'note':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>';

        case 'lock':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';

        case 'bell':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';

        case 'package':
        case 'supplies':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><line x1="16.5" y1="9.4" x2="7.55" y2="4.24"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>';

        case 'home':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';

        case 'plus':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';

        case 'grid':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>';

        case 'list':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>';

        case 'external-link':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';

        case 'lungs':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M12 2v8"/><path d="M8 6h8"/><path d="M8 12c-2.5 0-5 2-5 5.5A4.5 4.5 0 0 0 7.5 22c2.5 0 3.5-2.5 3.5-5.5V10"/><path d="M16 12c2.5 0 5 2 5 5.5a4.5 4.5 0 0 1-4.5 4.5c-2.5 0-3.5-2.5-3.5-5.5V10"/></svg>';

        case 'bandage':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.5"/></svg>';

        case 'pulse':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>';

        case 'book':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';

        case 'microscope':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0-7-7h1"/><circle cx="9" cy="9" r="2"/><path d="M9 3v4"/><path d="M19 7l-3 3"/></svg>';

        case 'basketball':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';

        case 'burger':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><path d="M4 11a8 8 0 0 1 16 0H4z"/><rect x="3" y="15" width="18" height="4" rx="2"/><line x1="4" y1="11" x2="20" y2="11"/></svg>';

        case 'building':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" ' . $strokeAttrs . '><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="9" y1="6" x2="9.01" y2="6"/><line x1="15" y1="6" x2="15.01" y2="6"/><line x1="9" y1="10" x2="9.01" y2="10"/><line x1="15" y1="10" x2="15.01" y2="10"/><line x1="9" y1="14" x2="9.01" y2="14"/><line x1="15" y1="14" x2="15.01" y2="14"/></svg>';

        case 'dot-green':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="#16A34A" stroke="none"><circle cx="12" cy="12" r="7"/></svg>';

        case 'dot-yellow':
        case 'dot-amber':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="#D97706" stroke="none"><circle cx="12" cy="12" r="7"/></svg>';

        case 'dot-red':
            return '<svg class="' . h($classAttr) . '" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="#DC2626" stroke="none"><circle cx="12" cy="12" r="7"/></svg>';

        default:
            return '';
    }
}
