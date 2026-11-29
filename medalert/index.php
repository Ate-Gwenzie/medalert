<?php
/**
 * MedAlert - Campus Emergency & Health Support Platform
 * Faithful implementation based on the MedAlert Figma Design System.
 * Fully responsive across Desktop, Tablet, and Mobile devices.
 *
 * Main Router / Entry Point
 */

$view = $_GET['view'] ?? 'mainpage';

switch ($view) {
    case 'form':
        require_once __DIR__ . '/form.php';
        break;
    case 'sent':
        require_once __DIR__ . '/sent.php';
        break;
    case 'history':
        require_once __DIR__ . '/history.php';
        break;
    case 'admin':
        require_once __DIR__ . '/admin.php';
        break;
    case 'login':
        require_once __DIR__ . '/login.php';
        break;
    case 'home':
    case 'mainpage':
    default:
        require_once __DIR__ . '/mainpage.php';
        break;
}
