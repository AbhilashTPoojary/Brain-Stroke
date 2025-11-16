-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 25, 2025 at 06:40 AM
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
-- Database: `brainstroke`
--

-- --------------------------------------------------------

--
-- Table structure for table `doctors`
--

CREATE TABLE `doctors` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `specialization` varchar(100) DEFAULT NULL,
  `contact` varchar(15) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctors`
--

INSERT INTO `doctors` (`id`, `user_id`, `specialization`, `contact`, `created_at`, `updated_at`, `image`) VALUES
(4, 57, 'nhmvhmvhmv', '6545876524', '2025-08-13 06:05:09', '2025-08-14 05:03:06', '1755147786141.jpg'),
(8, 61, 'cmcbdm', '9845874170', '2025-08-14 05:59:44', '2025-08-14 05:59:44', '1755151184771.jpg'),
(10, 77, 'edsh', '5632746523', '2025-08-19 16:39:01', '2025-08-19 16:39:01', '1755621541188.jpg'),
(11, 78, 'ewff', '6543875342', '2025-08-20 16:06:31', '2025-08-20 16:21:45', '1755706905942.png');

-- --------------------------------------------------------

--
-- Table structure for table `patients`
--

CREATE TABLE `patients` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `age` int(11) NOT NULL,
  `gender` enum('Male','Female','Other') NOT NULL,
  `address` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `contact` varchar(15) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `patients`
--

INSERT INTO `patients` (`id`, `user_id`, `age`, `gender`, `address`, `created_at`, `updated_at`, `contact`) VALUES
(6, 32, 23, 'Male', 'uppala', '2025-08-07 07:08:21', '2025-08-07 07:08:21', '3487984590'),
(7, 34, 27, 'Male', 'karmika Colony', '2025-08-07 12:14:22', '2025-08-07 12:14:22', '9876543465'),
(24, 66, 24, 'Male', 'Mulki', '2025-08-17 06:14:26', '2025-08-20 04:55:38', '6363741428'),
(28, 70, 75, 'Male', 'duytg shfgd', '2025-08-18 04:54:19', '2025-08-19 15:01:08', '6546786527'),
(32, 74, 34, 'Female', 'Kaikamba', '2025-08-19 06:26:10', '2025-08-19 06:36:04', '6546786527'),
(33, 75, 23, 'Female', 'Karmika colony shakthinagara', '2025-08-19 06:57:10', '2025-08-19 06:57:10', '6363741427');

-- --------------------------------------------------------

--
-- Table structure for table `samplee`
--

CREATE TABLE `samplee` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `otp` int(11) DEFAULT NULL,
  `otp_expiry` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `samplee`
--

INSERT INTO `samplee` (`id`, `name`, `email`, `password`, `role`, `created_at`, `otp`, `otp_expiry`) VALUES
(1, 'admin', 'admin@gmail.com', '123', 'admin', '2025-06-16 08:12:41', NULL, NULL),
(3, 'Maneesh', 'mansh@gmail.com', '123', 'user', '2025-07-31 06:52:42', NULL, NULL),
(4, 'Deekshith', 'deekshi@gmail.com', '123', 'admin', '2025-08-05 05:20:45', NULL, NULL),
(5, 'deekshi', 'de@gmail.com', '123', 'admin', '2025-08-05 05:21:48', NULL, NULL),
(6, 'deepak', 'deepu@gmail.com', '123', 'user', '2025-08-05 05:43:44', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `symptoms`
--

CREATE TABLE `symptoms` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `description` text NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `status` enum('verified','unverified','pending') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `symptoms`
--

INSERT INTO `symptoms` (`id`, `patient_id`, `doctor_id`, `description`, `image`, `status`, `created_at`, `updated_at`) VALUES
(8, 1, 57, 'dsds', '1755154875168.jpg', 'verified', '2025-08-14 07:01:15', '2025-08-14 07:01:32'),
(10, 1, 57, 'head pain', '1755155049393.jpg', 'unverified', '2025-08-14 07:04:09', '2025-08-24 11:34:43'),
(11, 1, 57, 'head pain', '1755155101073.jpg', 'pending', '2025-08-14 07:05:01', '2025-08-24 11:34:50'),
(12, 32, 61, 'fsdjfh', '1755155652518.jpg', 'verified', '2025-08-14 07:14:12', '2025-08-14 07:14:25'),
(13, 34, 57, 'hjfsdk', '1755238663645.png', 'verified', '2025-08-15 06:17:43', '2025-08-15 06:18:46');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('Admin','Doctor','Patient') NOT NULL,
  `otp` int(11) DEFAULT NULL,
  `otp_expiry` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `otp`, `otp_expiry`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'admin@gmail.com', '123', 'Admin', NULL, NULL, '2025-08-07 12:29:52', '2025-08-07 12:29:52'),
(32, 'Sachin kumar', 'Sacchu@gmail.com', '123', 'Patient', NULL, NULL, '2025-08-07 07:08:21', '2025-08-07 07:08:21'),
(34, 'Thilesh Kumar', 'thilesh@gmail.com', '123', 'Patient', NULL, NULL, '2025-08-07 12:14:22', '2025-08-07 12:14:22'),
(57, 'Gagan Shetty', 'abhilashpoojar03@gmail.com', 'nghvghn', 'Doctor', NULL, NULL, '2025-08-13 06:05:09', '2025-08-14 05:03:18'),
(61, 'Rachan Racchu', 'rachan6@gmail.com', '123', 'Doctor', NULL, NULL, '2025-08-14 05:59:44', '2025-08-15 04:34:55'),
(66, 'yadava', 'yadavak@gmail.com', '123', 'Patient', NULL, NULL, '2025-08-17 06:14:26', '2025-08-17 06:14:26'),
(70, 'Mohmmad khan', 'WE@gmail.com', '123', 'Patient', NULL, NULL, '2025-08-18 04:54:19', '2025-08-19 15:01:08'),
(74, 'Lolita', 'loli@gmail.com', '123', 'Patient', NULL, NULL, '2025-08-19 06:26:10', '2025-08-19 06:26:10'),
(75, 'abhi', 'ft@gmail.com', '123', 'Patient', NULL, NULL, '2025-08-19 06:57:10', '2025-08-19 06:57:10'),
(77, 'abhilash', 'lol@gmail.com', '123', 'Doctor', NULL, NULL, '2025-08-19 16:39:01', '2025-08-19 16:39:01'),
(78, 'Abhil', 'abhui@gmail.com', '123', 'Doctor', NULL, NULL, '2025-08-20 16:06:31', '2025-08-20 16:06:31');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `doctors`
--
ALTER TABLE `doctors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `patients`
--
ALTER TABLE `patients`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `samplee`
--
ALTER TABLE `samplee`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `symptoms`
--
ALTER TABLE `symptoms`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `doctors`
--
ALTER TABLE `doctors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `patients`
--
ALTER TABLE `patients`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `samplee`
--
ALTER TABLE `samplee`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `symptoms`
--
ALTER TABLE `symptoms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=79;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
