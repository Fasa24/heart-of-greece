-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 01-12-2026 a las 21:36:39
-- Versión del servidor: 10.11.16-MariaDB
-- Versión de PHP: 8.5.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `heart_of_greece`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `products`
--

CREATE TABLE `products` (
  `id_product` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `price` decimal(8,2) NOT NULL,
  `description` text NOT NULL,
  `image` varchar(255) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `products`
--

INSERT INTO `products` (`id_product`, `name`, `price`, `description`, `image`) VALUES
(1, 'Chicken Souvlaki', 17.00, 'Grilled marinated chicken skewers seasoned with traditional Greek herbs and spices.', '/heart-of-greece/assets/img/chicken-souvlaki.png'),
(2, 'Moussaka', 17.00, 'Grilled marinated chicken skewers seasoned with traditional Greek herbs and spices.', '/heart-of-greece/assets/img/moussaka.png'),
(3, 'Greek Salad', 10.00, 'Fresh tomatoes, cucumber, red onion, Kalamata olives, feta cheese, and olive oil.', '/heart-of-greece/assets/img/greek-salad.webp'),
(4, 'Baklava', 7.00, 'Crispy layers of phyllo pastry filled with chopped nuts and finished with sweet honey syrup.', '/heart-of-greece/assets/img/greek-baklava.png'),
(5, 'Spanakopita', 9.00, 'Traditional phyllo pastry filled with spinach, feta cheese, and fresh herbs.', '/heart-of-greece/assets/img/spanakopita.webp'),
(6, 'Pastitsio', 14.00, 'Baked Greek pasta with seasoned minced meat and a rich béchamel topping.', '/heart-of-greece/assets/img/pastitsio.jpg'),
(7, 'Gyro Pita', 12.00, 'Warm pita bread filled with seasoned meat, tomatoes, onions, and tzatziki sauce.', '/heart-of-greece/assets/img/gyro-pita.jpg'),
(8, 'Lamb Kleftiko', 19.00, 'Slow-cooked lamb with garlic, lemon, herbs, and tender roasted potatoes.', '/heart-of-greece/assets/img/lamb-kleftiko.jpg'),
(9, 'Dolmades', 8.00, 'Grape leaves stuffed with seasoned rice, fresh herbs, and lemon.', '/heart-of-greece/assets/img/dolmades.jpg'),
(10, 'Keftedes', 11.00, 'Greek-style seasoned meatballs with herbs, served with a refreshing yogurt dip.', '/heart-of-greece/assets/img/keftedes.webp'),
(11, 'Grilled Octopus', 18.00, 'Tender grilled octopus seasoned with olive oil, lemon, and Mediterranean herbs.', '/heart-of-greece/assets/img/grilled-octopus.webp'),
(12, 'Tiropita', 8.00, 'Golden phyllo pastry filled with a delicious mixture of feta and Greek cheeses.', '/heart-of-greece/assets/img/tiropita.webp'),
(13, 'Fasolada', 10.00, 'Traditional Greek white bean soup with tomatoes, carrots, celery, and olive oil.', '/heart-of-greece/assets/img/fasolada.jpg'),
(14, 'Saganaki', 9.00, 'Pan-fried Greek cheese with a golden crust, served with fresh lemon.', '/heart-of-greece/assets/img/saganaki.jpg'),
(15, 'Galaktoboureko', 7.00, 'Creamy semolina custard wrapped in crispy phyllo pastry and soaked in citrus syrup.', '/heart-of-greece/assets/img/galaktoboureko.jpg'),
(16, 'Gemista', 13.00, 'Tomatoes and bell peppers stuffed with seasoned rice, herbs, and Mediterranean vegetables.', '/heart-of-greece/assets/img/Gemista.jpg');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `users`
--

CREATE TABLE `users` (
  `id_user` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` char(40) NOT NULL,
  `phone` char(10) NOT NULL,
  `dietary_preference` enum('Vegetarian','Vegan','Gluten-Free','Nut Allergy','None') NOT NULL DEFAULT 'None',
  `favorite_dish` varchar(100) DEFAULT NULL,
  `rol` enum('customer','admin') NOT NULL DEFAULT 'customer'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


--
-- Estructura de tabla para la tabla `reservations`
--

CREATE TABLE `reservations` (
    `id_reservation` INT NOT NULL AUTO_INCREMENT,
    `id_user` INT NOT NULL,
    `reservation_date` DATE NOT NULL,
    `reservation_time` TIME NOT NULL,
    `guests` INT NOT NULL,
    `state` ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
    `notes` VARCHAR(255) NULL,
    PRIMARY KEY (`id_reservation`)
   /* CONSTRAINT `fk_reservation_user`
        FOREIGN KEY (`id_user`)
        REFERENCES `users` (`id_user`),
    CONSTRAINT `chk_reservation_guests` CHECK (`guests` > 0)*/
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


--
-- Volcado de datos para la tabla `reservations`
--

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id_product`);

--
-- Indices de la tabla `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id_user`),
  ADD UNIQUE KEY `uq_users_email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `products`
--
ALTER TABLE `products`
  MODIFY `id_product` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `users`
--
ALTER TABLE `users`
  MODIFY `id_user` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;



/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
