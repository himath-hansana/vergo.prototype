-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 30, 2026 at 05:54 AM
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
-- Database: `vergo_wear`
--

-- --------------------------------------------------------

--
-- Table structure for table `activitylog`
--

CREATE TABLE `activitylog` (
  `id` int(11) NOT NULL,
  `order_id` varchar(191) NOT NULL,
  `user_id` int(11) NOT NULL,
  `action_description` varchar(191) NOT NULL,
  `timestamp` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activitylog`
--

INSERT INTO `activitylog` (`id`, `order_id`, `user_id`, `action_description`, `timestamp`) VALUES
(1, 'ee421c7b-37a5-4eb7-aed7-8a34ca8649af', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:58:34.815'),
(2, 'b640a567-a15a-46f7-b1b6-80fd6620e976', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:58:50.732'),
(3, 'a975d982-a95a-48f7-986f-d0f70323a697', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:58:58.301'),
(4, '9760d976-8b04-415f-88b0-c90eb0d97449', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:02.748'),
(5, '9320c5de-b43f-4ca7-ba18-dcc5f01ff60a', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:06.472'),
(6, '8e57083c-17c1-4cd2-b1a8-0b43d24789a5', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:09.757'),
(7, '5c7abbc7-bdde-41a1-8462-59e4867b5780', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:13.465'),
(8, '27e5bfcc-d5f3-48f0-bfdd-21917e56cfdf', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:17.391'),
(9, '1cd32e4a-5ec2-4afc-a555-159e20891752', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:24.304'),
(10, '192c2468-798f-4103-b708-8cea83f6fcf4', 1, 'Order Dispatched via Koombiyo', '2026-01-29 16:59:29.098'),
(11, '041851c4-fa3f-4836-aab1-159214b4a118', 1, 'Order Dispatched via Koombiyo', '2026-01-29 17:00:18.904'),
(12, '72e83fa8-a2fa-4948-b02e-063179e365fd', 4, 'Order Dispatched via Koombiyo', '2026-01-29 17:14:34.624'),
(13, '9209da6f-8a64-41f3-80a1-756d9a0a4ffe', 1, 'Order Dispatched via Koombiyo', '2026-01-29 17:27:59.988'),
(14, 'de09ca20-713a-4f0d-a8f0-62a773e2a7c0', 1, 'Order Dispatched via Koombiyo', '2026-01-29 17:28:08.047'),
(15, '3eec9414-0767-44d8-a165-6b32767b9332', 1, 'Order Dispatched via Koombiyo', '2026-01-29 17:35:34.294'),
(16, '0ea8b6b9-4ada-46b4-ace9-7c93704f8acf', 1, 'Order Dispatched via Koombiyo', '2026-01-29 17:35:41.784'),
(17, '32a73f80-1c47-4be8-8738-f161d58c2ec1', 5, 'Order Dispatched via Koombiyo', '2026-01-29 17:41:33.255'),
(18, 'b4c1da82-efe4-49b1-9dd6-99bdefc24eeb', 1, 'Order Dispatched via Koombiyo', '2026-01-29 17:45:04.896'),
(19, '2b2c1796-2a5b-48c0-90d3-21439fc0d7a4', 4, 'Order Dispatched via Koombiyo', '2026-01-30 03:52:28.811');

-- --------------------------------------------------------

--
-- Table structure for table `inventory`
--

CREATE TABLE `inventory` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `owner_id` int(11) NOT NULL,
  `size` varchar(191) NOT NULL,
  `color` varchar(191) NOT NULL,
  `stock_quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `order`
--

CREATE TABLE `order` (
  `id` varchar(191) NOT NULL,
  `customer_name` varchar(191) NOT NULL,
  `phone_primary` varchar(191) NOT NULL,
  `address` varchar(191) NOT NULL,
  `district` varchar(191) NOT NULL,
  `total_amount` double NOT NULL,
  `courier_fee` double NOT NULL,
  `payment_method` enum('COD','BANK_TRANSFER','CARD') NOT NULL,
  `payment_status` enum('PENDING','VERIFIED','PAID') NOT NULL DEFAULT 'PENDING',
  `order_status` enum('NEW','CLAIMED','READY','DISPATCHED') NOT NULL DEFAULT 'NEW',
  `payment_proof_img` varchar(191) DEFAULT NULL,
  `employee_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order`
--

INSERT INTO `order` (`id`, `customer_name`, `phone_primary`, `address`, `district`, `total_amount`, `courier_fee`, `payment_method`, `payment_status`, `order_status`, `payment_proof_img`, `employee_id`) VALUES
('041851c4-fa3f-4836-aab1-159214b4a118', 'Himath', '098765432', '322gjhsdjgfjshgfjshdfgdsfsf', 'Colombo', 3250, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('0ea8b6b9-4ada-46b4-ace9-7c93704f8acf', '456', '456', '456', 'Kandy', 6300, 300, 'BANK_TRANSFER', 'PENDING', 'DISPATCHED', NULL, 1),
('192c2468-798f-4103-b708-8cea83f6fcf4', 'fsgdggsg', '24352535', 'resgdrgdfgsdrg', 'Colombo', 3250, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('1cd32e4a-5ec2-4afc-a555-159e20891752', 'Test Customer 1', '0775013872', '100 Test Lane, Jaffna', 'Jaffna', 1500, 400, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('27e5bfcc-d5f3-48f0-bfdd-21917e56cfdf', '23423424', '234243', '243242424', 'Colombo', 6250, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('2b2c1796-2a5b-48c0-90d3-21439fc0d7a4', 'Himath Hansana', '0769723323', 'digfigififisfisf', 'Colombo', 1750, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 4),
('32a73f80-1c47-4be8-8738-f161d58c2ec1', '456', '456', '456', 'Trincomalee', 4950, 300, 'COD', 'PENDING', 'DISPATCHED', NULL, 5),
('3eec9414-0767-44d8-a165-6b32767b9332', '345', '345', '345', 'Jaffna', 1900, 400, 'BANK_TRANSFER', 'PENDING', 'DISPATCHED', NULL, 1),
('5c7abbc7-bdde-41a1-8462-59e4867b5780', 'Test Customer 4', '0774115881', '103 Test Lane, Galle', 'Galle', 1800, 250, 'BANK_TRANSFER', 'VERIFIED', 'DISPATCHED', NULL, 1),
('72e83fa8-a2fa-4948-b02e-063179e365fd', '123', '123', '123', 'Colombo', 1750, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 4),
('8e57083c-17c1-4cd2-b1a8-0b43d24789a5', 'Test Customer 2', '0776573990', '101 Test Lane, Colombo', 'Colombo', 1600, 250, 'BANK_TRANSFER', 'VERIFIED', 'DISPATCHED', NULL, 1),
('9209da6f-8a64-41f3-80a1-756d9a0a4ffe', '1234', '124', '12313', 'Trincomalee', 1950, 300, 'BANK_TRANSFER', 'PENDING', 'DISPATCHED', NULL, 1),
('9320c5de-b43f-4ca7-ba18-dcc5f01ff60a', 'Test Customer 3', '0771102916', '102 Test Lane, Kandy', 'Kandy', 1700, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('9760d976-8b04-415f-88b0-c90eb0d97449', 'Himath Hansana', '0769723323', '22/14, Gangodawila, Nugegoda.', 'Colombo', 3250, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('a975d982-a95a-48f7-986f-d0f70323a697', 'ertetetet', '234242424', 'edsdfsdfsfsfs', 'Colombo', 1750, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('b4c1da82-efe4-49b1-9dd6-99bdefc24eeb', '678', '678', '678', 'Jaffna', 3400, 400, 'BANK_TRANSFER', 'VERIFIED', 'DISPATCHED', NULL, 1),
('b640a567-a15a-46f7-b1b6-80fd6620e976', 'Test Customer 5', '077273156', '104 Test Lane, Trincomalee', 'Trincomalee', 1900, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1),
('de09ca20-713a-4f0d-a8f0-62a773e2a7c0', '1234', '1234', '1234', 'Galle', 1850, 300, 'BANK_TRANSFER', 'VERIFIED', 'DISPATCHED', NULL, 1),
('ee421c7b-37a5-4eb7-aed7-8a34ca8649af', 'dsfgdsfg', '13214324', '234142222241243213', 'Colombo', 3250, 250, 'COD', 'PENDING', 'DISPATCHED', NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `description` varchar(191) DEFAULT NULL,
  `price` double NOT NULL,
  `image_url` varchar(191) DEFAULT NULL,
  `category` varchar(191) DEFAULT NULL,
  `district_fees` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`district_fees`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`id`, `name`, `description`, `price`, `image_url`, `category`, `district_fees`) VALUES
(1, 'Vergo T-Shirt Basic', 'Cotton basic t-shirt', 1500, NULL, 'T-Shirts', '{\"Jaffna\":400,\"Colombo\":250}');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL,
  `phone_number` varchar(191) DEFAULT NULL,
  `role` enum('admin','employee','customer') NOT NULL DEFAULT 'customer',
  `password_hash` varchar(191) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `name`, `email`, `phone_number`, `role`, `password_hash`) VALUES
(1, 'Super Admin', 'admin@vergo.wear', NULL, 'admin', 'hashed_password_123'),
(2, 'John Logistics', 'employee1@vergo.wear', NULL, 'employee', 'hashed_password_123'),
(3, 'Logistics User 2', 'emp2@vergo.wear', NULL, 'employee', 'password123'),
(4, 'Himath Hansana', 'himath@gmail.com', NULL, 'employee', 'password123'),
(5, 'Ajex', 'ajex@gmail.com', NULL, 'employee', 'password123');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activitylog`
--
ALTER TABLE `activitylog`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ActivityLog_order_id_fkey` (`order_id`),
  ADD KEY `ActivityLog_user_id_fkey` (`user_id`);

--
-- Indexes for table `inventory`
--
ALTER TABLE `inventory`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Inventory_product_id_fkey` (`product_id`),
  ADD KEY `Inventory_owner_id_fkey` (`owner_id`);

--
-- Indexes for table `order`
--
ALTER TABLE `order`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Order_employee_id_fkey` (`employee_id`);

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `User_email_key` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activitylog`
--
ALTER TABLE `activitylog`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `inventory`
--
ALTER TABLE `inventory`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `product`
--
ALTER TABLE `product`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activitylog`
--
ALTER TABLE `activitylog`
  ADD CONSTRAINT `ActivityLog_order_id_fkey` FOREIGN KEY (`order_id`) REFERENCES `order` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `ActivityLog_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `inventory`
--
ALTER TABLE `inventory`
  ADD CONSTRAINT `Inventory_owner_id_fkey` FOREIGN KEY (`owner_id`) REFERENCES `user` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `Inventory_product_id_fkey` FOREIGN KEY (`product_id`) REFERENCES `product` (`id`) ON UPDATE CASCADE;

--
-- Constraints for table `order`
--
ALTER TABLE `order`
  ADD CONSTRAINT `Order_employee_id_fkey` FOREIGN KEY (`employee_id`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
