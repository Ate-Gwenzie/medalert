-- MedAlert Database Schema (Clean - No Placeholder Requests)
-- Database: medalert_db
-- Generated: 2026-11-20 15:38:32

CREATE DATABASE IF NOT EXISTS `medalert_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `medalert_db`;

SET FOREIGN_KEY_CHECKS=0;

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `user_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('student','nurse','clinic_staff','admin') NOT NULL DEFAULT 'student',
  `student_number` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_users_email` (`email`),
  UNIQUE KEY `uq_users_student_number` (`student_number`),
  KEY `idx_users_role_active` (`role`,`is_active`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `users` VALUES 
('1', 'Nurse Elena Vance', 'elena.vance@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, '1', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('2', 'Paramedic Jason Lee', 'jason.lee@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, '1', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('3', 'Dr. Aris Thorne', 'aris.thorne@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, '1', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('4', 'Officer Davis', 'officer.davis@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'clinic_staff', NULL, '1', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('5', 'Nurse Sarah Miller', 'sarah.miller@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, '1', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('6', 'Alex Morgan', 'alex.morgan@campus.edu', '(555) 234-8831', '$2y$10$Tpv8M9/YrFwwNyoHorBnRe3tPJ94eoWpJrchlNcQDqB7sroGuBpsS', 'student', 'STU-2026-8831', '1', '2026-11-20 22:09:04', '2026-11-20 22:09:04'),
('7', 'Jordan Miller', 'jordan.miller@campus.edu', '(555) 723-9941', '$2y$10$X2pzsqQ1guRRJQ55vUDBWe.l6wXcB/8FJG71WuYIwrUmJkiqxahaq', 'student', 'STU-2026-7239', '1', '2026-11-20 22:09:04', '2026-11-20 22:09:04'),
('8', 'Casey Brooks', 'casey.brooks@campus.edu', '(555) 431-8890', '$2y$10$dQHVrMpHgBi1U1qV1bSX2urVeu1avKTOZqJVe7TOwoylf4tsM2rx.', 'student', 'STU-2026-4318', '1', '2026-11-20 22:09:04', '2026-11-20 22:09:04'),
('9', 'Taylor Diaz', 'taylor.diaz@campus.edu', '(555) 882-1204', '$2y$10$uXJKj0NsgPdvqucdnCw7xOENdqlcqDD82rTxjwkrXblYLvLXogQmm', 'student', 'STU-2026-8821', '1', '2026-11-20 22:09:04', '2026-11-20 22:09:04'),
('10', 'Sam Chen', 'sam.chen@campus.edu', '(555) 601-3490', '$2y$10$CrH72yBp6cc.CIBlFmErQOewwsWjF6P37pvLaY6AHkIaxb69aK7Wi', 'student', 'STU-2026-6013', '1', '2026-11-20 22:09:05', '2026-11-20 22:09:05');

DROP TABLE IF EXISTS `responders`;
CREATE TABLE `responders` (
  `responder_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `badge_number` varchar(50) DEFAULT NULL,
  `responder_type` enum('nurse','physician','paramedic','first_responder','other') NOT NULL DEFAULT 'nurse',
  `availability` enum('available','busy','off_duty','inactive') NOT NULL DEFAULT 'available',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`responder_id`),
  UNIQUE KEY `uq_responders_user` (`user_id`),
  UNIQUE KEY `uq_responders_badge` (`badge_number`),
  KEY `idx_responders_availability` (`availability`),
  CONSTRAINT `fk_responders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `responders` VALUES 
('1', '1', '402', 'nurse', 'available', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('2', '2', '118', 'paramedic', 'available', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('3', '3', NULL, 'physician', 'available', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('4', '4', NULL, 'first_responder', 'available', '2026-11-20 20:34:51', '2026-11-20 22:09:04'),
('5', '5', NULL, 'nurse', 'available', '2026-11-20 20:34:51', '2026-11-20 22:09:04');

DROP TABLE IF EXISTS `medical_requests`;
CREATE TABLE `medical_requests` (
  `request_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `request_code` varchar(30) NOT NULL,
  `student_user_id` bigint(20) unsigned DEFAULT NULL,
  `student_name` varchar(150) NOT NULL,
  `student_phone` varchar(30) DEFAULT NULL,
  `concern_type` enum('Feeling unwell','Injury','Pain','Breathing concern','Allergic reaction','Other','Immediate Medical Assistance') NOT NULL,
  `details` text DEFAULT NULL,
  `location_text` varchar(500) NOT NULL,
  `latitude` decimal(10,7) DEFAULT NULL,
  `longitude` decimal(10,7) DEFAULT NULL,
  `urgency` enum('Low','Medium','High') NOT NULL DEFAULT 'Medium',
  `request_status` enum('Ongoing','Responder assigned','En route','Completed','Cancelled') NOT NULL DEFAULT 'Ongoing',
  `request_source` enum('standard','sos') NOT NULL DEFAULT 'standard',
  `eta_text` varchar(50) DEFAULT NULL,
  `cancellation_reason` varchar(500) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `completed_at` datetime DEFAULT NULL,
  PRIMARY KEY (`request_id`),
  UNIQUE KEY `uq_medical_requests_code` (`request_code`),
  KEY `idx_requests_student` (`student_user_id`,`created_at`),
  KEY `idx_requests_status_urgency` (`request_status`,`urgency`),
  KEY `idx_requests_created` (`created_at`),
  KEY `idx_requests_source` (`request_source`),
  CONSTRAINT `fk_requests_student` FOREIGN KEY (`student_user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DROP TABLE IF EXISTS `request_assignments`;
CREATE TABLE `request_assignments` (
  `assignment_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `request_id` bigint(20) unsigned NOT NULL,
  `responder_id` bigint(20) unsigned NOT NULL,
  `assigned_by` bigint(20) unsigned DEFAULT NULL,
  `eta_text` varchar(50) DEFAULT NULL,
  `assignment_status` enum('assigned','accepted','en_route','completed','reassigned','cancelled') NOT NULL DEFAULT 'assigned',
  `assigned_at` datetime NOT NULL DEFAULT current_timestamp(),
  `accepted_at` datetime DEFAULT NULL,
  `en_route_at` datetime DEFAULT NULL,
  `arrived_at` datetime DEFAULT NULL,
  `completed_at` datetime DEFAULT NULL,
  PRIMARY KEY (`assignment_id`),
  KEY `idx_assignments_request` (`request_id`,`assigned_at`),
  KEY `idx_assignments_responder` (`responder_id`,`assignment_status`),
  KEY `fk_assignments_assigned_by` (`assigned_by`),
  CONSTRAINT `fk_assignments_assigned_by` FOREIGN KEY (`assigned_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_assignments_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_assignments_responder` FOREIGN KEY (`responder_id`) REFERENCES `responders` (`responder_id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DROP TABLE IF EXISTS `request_notes`;
CREATE TABLE `request_notes` (
  `note_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `request_id` bigint(20) unsigned NOT NULL,
  `author_user_id` bigint(20) unsigned DEFAULT NULL,
  `author_name` varchar(150) NOT NULL,
  `note_text` text NOT NULL,
  `visibility` enum('internal','student_visible') NOT NULL DEFAULT 'internal',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`note_id`),
  KEY `idx_notes_request_date` (`request_id`,`created_at`),
  KEY `fk_notes_author` (`author_user_id`),
  CONSTRAINT `fk_notes_author` FOREIGN KEY (`author_user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_notes_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DROP TABLE IF EXISTS `request_timeline`;
CREATE TABLE `request_timeline` (
  `timeline_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `request_id` bigint(20) unsigned NOT NULL,
  `step_order` smallint(5) unsigned NOT NULL,
  `step_title` varchar(150) NOT NULL,
  `step_description` varchar(500) DEFAULT NULL,
  `step_status` enum('pending','in_progress','completed') NOT NULL DEFAULT 'pending',
  `event_time` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`timeline_id`),
  UNIQUE KEY `uq_timeline_request_order` (`request_id`,`step_order`),
  KEY `idx_timeline_request` (`request_id`),
  CONSTRAINT `fk_timeline_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DROP TABLE IF EXISTS `request_status_history`;
CREATE TABLE `request_status_history` (
  `history_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `request_id` bigint(20) unsigned NOT NULL,
  `changed_by` bigint(20) unsigned DEFAULT NULL,
  `previous_status` enum('Ongoing','Responder assigned','En route','Completed','Cancelled') DEFAULT NULL,
  `new_status` enum('Ongoing','Responder assigned','En route','Completed','Cancelled') NOT NULL,
  `change_note` varchar(500) DEFAULT NULL,
  `changed_at` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`history_id`),
  KEY `idx_status_history_request_date` (`request_id`,`changed_at`),
  KEY `fk_status_history_user` (`changed_by`),
  CONSTRAINT `fk_status_history_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_status_history_user` FOREIGN KEY (`changed_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `notification_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `request_id` bigint(20) unsigned DEFAULT NULL,
  `notification_type` varchar(60) NOT NULL,
  `title` varchar(180) NOT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `read_at` datetime DEFAULT NULL,
  PRIMARY KEY (`notification_id`),
  KEY `idx_notifications_user_read` (`user_id`,`is_read`,`created_at`),
  KEY `fk_notifications_request` (`request_id`),
  CONSTRAINT `fk_notifications_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_notifications_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

DROP TABLE IF EXISTS `medical_equipment`;
CREATE TABLE `medical_equipment` (
  `equipment_id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `equipment_code` varchar(50) NOT NULL,
  `name` varchar(150) NOT NULL,
  `category` varchar(100) NOT NULL,
  `location` varchar(255) NOT NULL,
  `status` enum('Available','In Use','Low Stock','Maintenance','Restock Required') NOT NULL DEFAULT 'Available',
  `quantity` int(11) NOT NULL DEFAULT 1,
  `minimum_quantity` int(11) NOT NULL DEFAULT 1,
  `last_inspected` datetime DEFAULT NULL,
  `assigned_to` varchar(150) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`equipment_id`),
  UNIQUE KEY `uq_equipment_code` (`equipment_code`),
  KEY `idx_equipment_status` (`status`),
  KEY `idx_equipment_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

SET FOREIGN_KEY_CHECKS=1;
