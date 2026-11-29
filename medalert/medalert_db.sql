-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3308
-- Generation Time: Nov 20, 2026 at 03:17 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `medalert_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `medical_requests`
--

CREATE TABLE `medical_requests` (
  `request_id` bigint(20) UNSIGNED NOT NULL,
  `request_code` varchar(30) NOT NULL,
  `student_user_id` bigint(20) UNSIGNED DEFAULT NULL,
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
  `completed_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `medical_requests`
--

INSERT INTO `medical_requests` (`request_id`, `request_code`, `student_user_id`, `student_name`, `student_phone`, `concern_type`, `details`, `location_text`, `latitude`, `longitude`, `urgency`, `request_status`, `request_source`, `eta_text`, `cancellation_reason`, `created_at`, `updated_at`, `completed_at`) VALUES
(1, 'MA-2026-1051', 6, 'Alex Morgan', '(555) 234-8831', 'Feeling unwell', 'Severe dizziness, nausea, and feeling faint after exam.', 'Main Campus • Library 2nd Floor (Quiet Study Rm 204)', NULL, NULL, 'High', 'Ongoing', 'standard', '3 mins', NULL, '2026-11-20 14:51:05', '2026-11-20 14:51:05', NULL),
(2, 'MA-2026-1049', 7, 'Jordan Miller', '(555) 723-9941', 'Breathing concern', 'Sudden onset asthma exacerbation during lab. Inhaler unavailable.', 'Science Complex • 3rd Floor Lab 302', NULL, NULL, 'High', 'En route', 'standard', '2 mins', NULL, '2026-11-20 14:34:05', '2026-11-20 14:34:05', NULL),
(3, 'MA-2026-1048', 8, 'Casey Brooks', '(555) 431-8890', 'Injury', 'Acute ankle inversion sprain during intramural basketball.', 'Campus Recreation • Gymnasium Court B', NULL, NULL, 'Medium', 'Completed', 'standard', 'Arrived', NULL, '2026-11-20 12:09:05', '2026-11-20 12:09:05', NULL),
(4, 'MA-2026-1045', 9, 'Taylor Diaz', '(555) 882-1204', 'Feeling unwell', 'Dehydration and dizziness during outdoor track practice.', 'Athletics Zone • Track & Field Bleachers Section 4', NULL, NULL, 'Low', 'Completed', 'standard', 'Resolved', NULL, '2026-11-20 09:09:05', '2026-11-20 09:09:05', NULL),
(5, 'MA-2026-1042', 10, 'Sam Chen', '(555) 601-3490', 'Allergic reaction', 'Localized urticaria and mild lip swelling after dining hall meal.', 'University Dining Commons • West Hall Dining Table 12', NULL, NULL, 'Medium', 'Completed', 'standard', 'Resolved', NULL, '2026-11-19 21:09:05', '2026-11-19 21:09:05', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `notification_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `request_id` bigint(20) UNSIGNED DEFAULT NULL,
  `notification_type` varchar(60) NOT NULL,
  `title` varchar(180) NOT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `read_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `request_assignments`
--

CREATE TABLE `request_assignments` (
  `assignment_id` bigint(20) UNSIGNED NOT NULL,
  `request_id` bigint(20) UNSIGNED NOT NULL,
  `responder_id` bigint(20) UNSIGNED NOT NULL,
  `assigned_by` bigint(20) UNSIGNED DEFAULT NULL,
  `eta_text` varchar(50) DEFAULT NULL,
  `assignment_status` enum('assigned','accepted','en_route','completed','reassigned','cancelled') NOT NULL DEFAULT 'assigned',
  `assigned_at` datetime NOT NULL DEFAULT current_timestamp(),
  `accepted_at` datetime DEFAULT NULL,
  `en_route_at` datetime DEFAULT NULL,
  `arrived_at` datetime DEFAULT NULL,
  `completed_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `request_assignments`
--

INSERT INTO `request_assignments` (`assignment_id`, `request_id`, `responder_id`, `assigned_by`, `eta_text`, `assignment_status`, `assigned_at`, `accepted_at`, `en_route_at`, `arrived_at`, `completed_at`) VALUES
(1, 1, 1, NULL, '3 mins', 'assigned', '2026-11-20 14:51:05', NULL, NULL, NULL, NULL),
(2, 2, 2, NULL, '2 mins', 'en_route', '2026-11-20 14:34:05', NULL, NULL, NULL, NULL),
(3, 3, 1, NULL, 'Arrived', 'completed', '2026-11-20 12:09:05', NULL, NULL, NULL, NULL),
(4, 4, 3, NULL, 'Resolved', 'completed', '2026-11-20 09:09:05', NULL, NULL, NULL, NULL),
(5, 5, 5, NULL, 'Resolved', 'completed', '2026-11-19 21:09:05', NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `request_notes`
--

CREATE TABLE `request_notes` (
  `note_id` bigint(20) UNSIGNED NOT NULL,
  `request_id` bigint(20) UNSIGNED NOT NULL,
  `author_user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `author_name` varchar(150) NOT NULL,
  `note_text` text NOT NULL,
  `visibility` enum('internal','student_visible') NOT NULL DEFAULT 'internal',
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `request_notes`
--

INSERT INTO `request_notes` (`note_id`, `request_id`, `author_user_id`, `author_name`, `note_text`, `visibility`, `created_at`) VALUES
(1, 1, NULL, 'Triage Desk', 'High urgency flagged. First-aid kit & wheelchair dispatched.', 'student_visible', '2026-11-20 14:55:05'),
(2, 1, NULL, 'Nurse Vance', 'Entering Library via West entrance. Contacting student.', 'student_visible', '2026-11-20 15:04:05'),
(3, 2, NULL, 'Lab Supervisor', 'Student seated by emergency eye-wash station. Oxygen kit requested.', 'student_visible', '2026-11-20 14:37:05'),
(4, 2, NULL, 'Paramedic Lee', 'Emergency mobile cart deployed. In transit via skywalk.', 'student_visible', '2026-11-20 15:01:05'),
(5, 3, NULL, 'Intramural Referee', 'Game stopped. Cold compress applied immediately.', 'student_visible', '2026-11-20 12:14:05'),
(6, 3, NULL, 'Nurse Vance', 'Bandaged & splinted ankle. Crutches provided. Advised R.I.C.E. protocol.', 'student_visible', '2026-11-20 12:59:05'),
(7, 4, NULL, 'Coach Reynolds', 'Resting in shaded bleachers. Drinking electrolyte water.', 'student_visible', '2026-11-20 09:19:05'),
(8, 4, NULL, 'Dr. Thorne', 'Vitals stabilized (BP 118/76). Released to dorm after 30 min observation.', 'student_visible', '2026-11-20 09:59:05'),
(9, 5, NULL, 'Dining Manager', 'Student alerted desk of peanut cross-contact in dessert.', 'student_visible', '2026-11-19 21:19:05'),
(10, 5, NULL, 'Nurse Miller', 'Oral antihistamine administered. Monitored for 45 mins. No anaphylaxis.', 'student_visible', '2026-11-19 21:59:05');

-- --------------------------------------------------------

--
-- Table structure for table `request_status_history`
--

CREATE TABLE `request_status_history` (
  `history_id` bigint(20) UNSIGNED NOT NULL,
  `request_id` bigint(20) UNSIGNED NOT NULL,
  `changed_by` bigint(20) UNSIGNED DEFAULT NULL,
  `previous_status` enum('Ongoing','Responder assigned','En route','Completed','Cancelled') DEFAULT NULL,
  `new_status` enum('Ongoing','Responder assigned','En route','Completed','Cancelled') NOT NULL,
  `change_note` varchar(500) DEFAULT NULL,
  `changed_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `request_timeline`
--

CREATE TABLE `request_timeline` (
  `timeline_id` bigint(20) UNSIGNED NOT NULL,
  `request_id` bigint(20) UNSIGNED NOT NULL,
  `step_order` smallint(5) UNSIGNED NOT NULL,
  `step_title` varchar(150) NOT NULL,
  `step_description` varchar(500) DEFAULT NULL,
  `step_status` enum('pending','in_progress','completed') NOT NULL DEFAULT 'pending',
  `event_time` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `request_timeline`
--

INSERT INTO `request_timeline` (`timeline_id`, `request_id`, `step_order`, `step_title`, `step_description`, `step_status`, `event_time`, `created_at`) VALUES
(1, 1, 1, 'Request Received', 'Logged into campus emergency triage system', 'completed', '2026-11-20 14:51:05', '2026-11-20 14:51:05'),
(2, 1, 2, 'Clinic Triage Review', 'Assessed by Registered Nurse at Health Center', 'completed', '2026-11-20 14:54:05', '2026-11-20 14:51:05'),
(3, 1, 3, 'Responder Assigned', 'Nurse Elena Vance dispatched from Health Center', 'completed', '2026-11-20 14:57:05', '2026-11-20 14:51:05'),
(4, 1, 4, 'En Route to Location', 'Approaching Library 2nd Floor with medical kit', 'completed', '2026-11-20 15:04:05', '2026-11-20 14:51:05'),
(5, 1, 5, 'Care & Resolution', 'On-site medical assessment & post-care advice', 'pending', NULL, '2026-11-20 14:51:05'),
(6, 2, 1, 'Request Received', 'Logged with high severity alert', 'completed', '2026-11-20 14:34:05', '2026-11-20 14:34:05'),
(7, 2, 2, 'Clinic Triage Review', 'Reviewed by Dr. Thorne. Dispatched ALS paramedic unit', 'completed', '2026-11-20 14:39:05', '2026-11-20 14:34:05'),
(8, 2, 3, 'Responder Assigned', 'Paramedic Jason Lee dispatched with nebulizer kit', 'completed', '2026-11-20 14:44:05', '2026-11-20 14:34:05'),
(9, 2, 4, 'En Route to Location', 'Approaching Science Complex elevators', 'in_progress', '2026-11-20 15:01:05', '2026-11-20 14:34:05'),
(10, 2, 5, 'Care & Resolution', 'Bronchodilator administration & student recovery', 'pending', NULL, '2026-11-20 14:34:05'),
(11, 3, 1, 'Request Received', 'Sports incident alert logged', 'completed', '2026-11-20 12:09:05', '2026-11-20 12:09:05'),
(12, 3, 2, 'Clinic Triage Review', 'Assessed for fracture risk', 'completed', '2026-11-20 12:17:05', '2026-11-20 12:09:05'),
(13, 3, 3, 'Responder Assigned', 'Nurse Vance arrived with compression kit', 'completed', '2026-11-20 12:29:05', '2026-11-20 12:09:05'),
(14, 3, 4, 'En Route to Location', 'Arrived at Rec Center Court B', 'completed', '2026-11-20 12:39:05', '2026-11-20 12:09:05'),
(15, 3, 5, 'Care & Resolution', 'Compression wrap applied; crutches issued. Resolution logged.', 'completed', '2026-11-20 13:09:05', '2026-11-20 12:09:05'),
(16, 4, 1, 'Request Received', 'Incident logged by track coach', 'completed', '2026-11-20 09:09:05', '2026-11-20 09:09:05'),
(17, 4, 2, 'Clinic Triage Review', 'Assessed as heat fatigue', 'completed', '2026-11-20 09:24:05', '2026-11-20 09:09:05'),
(18, 4, 3, 'Responder Assigned', 'Campus Physician dispatched', 'completed', '2026-11-20 09:39:05', '2026-11-20 09:09:05'),
(19, 4, 4, 'En Route to Location', 'Arrived at Track bleachers', 'completed', '2026-11-20 09:49:05', '2026-11-20 09:09:05'),
(20, 4, 5, 'Care & Resolution', 'Vitals checked; hydration therapy completed. Cleared for rest.', 'completed', '2026-11-20 10:09:05', '2026-11-20 09:09:05'),
(21, 5, 1, 'Request Received', 'Allergy concern logged', 'completed', '2026-11-19 21:09:05', '2026-11-19 21:09:05'),
(22, 5, 2, 'Clinic Triage Review', 'Allergy assessment confirmed no airway compromise', 'completed', '2026-11-19 21:24:05', '2026-11-19 21:09:05'),
(23, 5, 3, 'Responder Assigned', 'Nurse Sarah Miller dispatched with epi-kit standby', 'completed', '2026-11-19 21:39:05', '2026-11-19 21:09:05'),
(24, 5, 4, 'En Route to Location', 'Arrived at West Hall Dining', 'completed', '2026-11-19 21:49:05', '2026-11-19 21:09:05'),
(25, 5, 5, 'Care & Resolution', 'Antihistamine given; student cleared to return to dormitory.', 'completed', '2026-11-19 22:29:05', '2026-11-19 21:09:05');

-- --------------------------------------------------------

--
-- Table structure for table `responders`
--

CREATE TABLE `responders` (
  `responder_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `badge_number` varchar(50) DEFAULT NULL,
  `responder_type` enum('nurse','physician','paramedic','first_responder','other') NOT NULL DEFAULT 'nurse',
  `availability` enum('available','busy','off_duty','inactive') NOT NULL DEFAULT 'available',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `responders`
--

INSERT INTO `responders` (`responder_id`, `user_id`, `badge_number`, `responder_type`, `availability`, `created_at`, `updated_at`) VALUES
(1, 1, '402', 'nurse', 'available', '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(2, 2, '118', 'paramedic', 'available', '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(3, 3, NULL, 'physician', 'available', '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(4, 4, NULL, 'first_responder', 'available', '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(5, 5, NULL, 'nurse', 'available', '2026-11-20 12:34:51', '2026-11-20 14:09:04');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('student','nurse','clinic_staff','admin') NOT NULL DEFAULT 'student',
  `student_number` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `student_number`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Nurse Elena Vance', 'elena.vance@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, 1, '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(2, 'Paramedic Jason Lee', 'jason.lee@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, 1, '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(3, 'Dr. Aris Thorne', 'aris.thorne@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, 1, '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(4, 'Officer Davis', 'officer.davis@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'clinic_staff', NULL, 1, '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(5, 'Nurse Sarah Miller', 'sarah.miller@example.invalid', NULL, '!SET_REAL_PASSWORD_HASH!', 'nurse', NULL, 1, '2026-11-20 12:34:51', '2026-11-20 14:09:04'),
(6, 'Alex Morgan', 'alex.morgan@campus.edu', '(555) 234-8831', '$2y$10$Tpv8M9/YrFwwNyoHorBnRe3tPJ94eoWpJrchlNcQDqB7sroGuBpsS', 'student', 'STU-2026-8831', 1, '2026-11-20 14:09:04', '2026-11-20 14:09:04'),
(7, 'Jordan Miller', 'jordan.miller@campus.edu', '(555) 723-9941', '$2y$10$X2pzsqQ1guRRJQ55vUDBWe.l6wXcB/8FJG71WuYIwrUmJkiqxahaq', 'student', 'STU-2026-7239', 1, '2026-11-20 14:09:04', '2026-11-20 14:09:04'),
(8, 'Casey Brooks', 'casey.brooks@campus.edu', '(555) 431-8890', '$2y$10$dQHVrMpHgBi1U1qV1bSX2urVeu1avKTOZqJVe7TOwoylf4tsM2rx.', 'student', 'STU-2026-4318', 1, '2026-11-20 14:09:04', '2026-11-20 14:09:04'),
(9, 'Taylor Diaz', 'taylor.diaz@campus.edu', '(555) 882-1204', '$2y$10$uXJKj0NsgPdvqucdnCw7xOENdqlcqDD82rTxjwkrXblYLvLXogQmm', 'student', 'STU-2026-8821', 1, '2026-11-20 14:09:04', '2026-11-20 14:09:04'),
(10, 'Sam Chen', 'sam.chen@campus.edu', '(555) 601-3490', '$2y$10$CrH72yBp6cc.CIBlFmErQOewwsWjF6P37pvLaY6AHkIaxb69aK7Wi', 'student', 'STU-2026-6013', 1, '2026-11-20 14:09:05', '2026-11-20 14:09:05');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `medical_requests`
--
ALTER TABLE `medical_requests`
  ADD PRIMARY KEY (`request_id`),
  ADD UNIQUE KEY `uq_medical_requests_code` (`request_code`),
  ADD KEY `idx_requests_student` (`student_user_id`,`created_at`),
  ADD KEY `idx_requests_status_urgency` (`request_status`,`urgency`),
  ADD KEY `idx_requests_created` (`created_at`),
  ADD KEY `idx_requests_source` (`request_source`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`notification_id`),
  ADD KEY `idx_notifications_user_read` (`user_id`,`is_read`,`created_at`),
  ADD KEY `fk_notifications_request` (`request_id`);

--
-- Indexes for table `request_assignments`
--
ALTER TABLE `request_assignments`
  ADD PRIMARY KEY (`assignment_id`),
  ADD KEY `idx_assignments_request` (`request_id`,`assigned_at`),
  ADD KEY `idx_assignments_responder` (`responder_id`,`assignment_status`),
  ADD KEY `fk_assignments_assigned_by` (`assigned_by`);

--
-- Indexes for table `request_notes`
--
ALTER TABLE `request_notes`
  ADD PRIMARY KEY (`note_id`),
  ADD KEY `idx_notes_request_date` (`request_id`,`created_at`),
  ADD KEY `fk_notes_author` (`author_user_id`);

--
-- Indexes for table `request_status_history`
--
ALTER TABLE `request_status_history`
  ADD PRIMARY KEY (`history_id`),
  ADD KEY `idx_status_history_request_date` (`request_id`,`changed_at`),
  ADD KEY `fk_status_history_user` (`changed_by`);

--
-- Indexes for table `request_timeline`
--
ALTER TABLE `request_timeline`
  ADD PRIMARY KEY (`timeline_id`),
  ADD UNIQUE KEY `uq_timeline_request_order` (`request_id`,`step_order`),
  ADD KEY `idx_timeline_request` (`request_id`);

--
-- Indexes for table `responders`
--
ALTER TABLE `responders`
  ADD PRIMARY KEY (`responder_id`),
  ADD UNIQUE KEY `uq_responders_user` (`user_id`),
  ADD UNIQUE KEY `uq_responders_badge` (`badge_number`),
  ADD KEY `idx_responders_availability` (`availability`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `uq_users_email` (`email`),
  ADD UNIQUE KEY `uq_users_student_number` (`student_number`),
  ADD KEY `idx_users_role_active` (`role`,`is_active`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `medical_requests`
--
ALTER TABLE `medical_requests`
  MODIFY `request_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `notification_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `request_assignments`
--
ALTER TABLE `request_assignments`
  MODIFY `assignment_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `request_notes`
--
ALTER TABLE `request_notes`
  MODIFY `note_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `request_status_history`
--
ALTER TABLE `request_status_history`
  MODIFY `history_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `request_timeline`
--
ALTER TABLE `request_timeline`
  MODIFY `timeline_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `responders`
--
ALTER TABLE `responders`
  MODIFY `responder_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `medical_requests`
--
ALTER TABLE `medical_requests`
  ADD CONSTRAINT `fk_requests_student` FOREIGN KEY (`student_user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `fk_notifications_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_notifications_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `request_assignments`
--
ALTER TABLE `request_assignments`
  ADD CONSTRAINT `fk_assignments_assigned_by` FOREIGN KEY (`assigned_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_assignments_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_assignments_responder` FOREIGN KEY (`responder_id`) REFERENCES `responders` (`responder_id`) ON UPDATE CASCADE;

--
-- Constraints for table `request_notes`
--
ALTER TABLE `request_notes`
  ADD CONSTRAINT `fk_notes_author` FOREIGN KEY (`author_user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_notes_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `request_status_history`
--
ALTER TABLE `request_status_history`
  ADD CONSTRAINT `fk_status_history_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_status_history_user` FOREIGN KEY (`changed_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `request_timeline`
--
ALTER TABLE `request_timeline`
  ADD CONSTRAINT `fk_timeline_request` FOREIGN KEY (`request_id`) REFERENCES `medical_requests` (`request_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `responders`
--
ALTER TABLE `responders`
  ADD CONSTRAINT `fk_responders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
