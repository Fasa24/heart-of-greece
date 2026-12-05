DROP DATABASE IF EXISTS heart_of_greece;
CREATE DATABASE heart_of_greece;
USE heart_of_greece;

-- TABLAS =======================================================================================================

CREATE TABLE products (
    id_product INT(11) NOT NULL PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(8,2)  NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255) NOT NULL DEFAULT ''
) ENGINE=InnoDB;


CREATE TABLE users (
    id_user INT(11) NOT NULL PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150)  NOT NULL UNIQUE,
    password CHAR(64) NOT NULL,
    phone VARBINARY(255) NOT NULL, 
    dietary_preference ENUM('Vegetarian', 'Vegan', 'Gluten-Free', 'Nut Allergy', 'None') NOT NULL DEFAULT 'None',
    favorite_dish VARCHAR(100)  NULL DEFAULT NULL,
    rol ENUM('customer', 'admin') NOT NULL DEFAULT 'customer'
) ENGINE=InnoDB;

CREATE TABLE reservations (
    id_reservation INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    id_user INT NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    guests INT NOT NULL,
    state ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
    notes VARCHAR(255) NULL,
    FOREIGN KEY (id_user) REFERENCES users (id_user)
) ENGINE=InnoDB;

CREATE TABLE suppliers (
    id_supplier INT NOT NULl PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    contact_name VARCHAR(100) NULL,
    phone CHAR(10) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    category VARCHAR(50)  NOT NULL
) ENGINE=InnoDB;

CREATE TABLE payments (
    id_payment INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    id_reservation INT NOT NULL UNIQUE,
    amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    method ENUM('cash','card') NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_reservation) REFERENCES reservations (id_reservation)
) ENGINE=InnoDB;

-- SET SESSION block_encryption_mode = 'aes-256-ecb';
SET @clave = 'demo';

-- DATOS INICIALES =======================================================================================================

INSERT INTO products (name, price, description, image) VALUES
    ('Classic Moussaka',  15.00, 'Layers of roasted eggplant, potatoes, seasoned ground beef, and creamy béchamel sauce.',                      '/heart-of-greece/assets/img/moussaka.png'),
    ('Chicken Souvlaki',  14.00, 'Grilled chicken skewers marinated with olive oil, lemon, and oregano, served with warm pita and tzatziki.',   '/heart-of-greece/assets/img/chicken-souvlaki.png'),
    ('Baklava',            7.00, 'Crispy layers of phyllo pastry filled with chopped nuts and finished with sweet honey syrup.',                '/heart-of-greece/assets/img/greek-baklava.png'),
    ('Greek Salad',       10.00, 'Fresh tomatoes, cucumber, red onion, Kalamata olives, feta cheese, and olive oil.',                            '/heart-of-greece/assets/img/greek-salad.webp'),
    ('Spanakopita',        9.00, 'Traditional phyllo pastry filled with spinach, feta cheese, and fresh herbs.',                                 '/heart-of-greece/assets/img/spanakopita.webp'),
    ('Pastitsio',         14.00, 'Baked Greek pasta with seasoned minced meat and a rich béchamel topping.',                                     '/heart-of-greece/assets/img/pastitsio.jpg'),
    ('Gyro Pita',         12.00, 'Warm pita bread filled with seasoned meat, tomatoes, onions, and tzatziki sauce.',                             '/heart-of-greece/assets/img/gyro-pita.jpg'),
    ('Lamb Kleftiko',     19.00, 'Slow-cooked lamb with garlic, lemon, herbs, and tender roasted potatoes.',                                     '/heart-of-greece/assets/img/lamb-kleftiko.jpg'),
    ('Dolmades',           8.00, 'Grape leaves stuffed with seasoned rice, fresh herbs, and lemon.',                                              '/heart-of-greece/assets/img/dolmades.jpg'),
    ('Keftedes',          11.00, 'Greek-style seasoned meatballs with herbs, served with a refreshing yogurt dip.',                              '/heart-of-greece/assets/img/keftedes.webp'),
    ('Grilled Octopus',   18.00, 'Tender grilled octopus seasoned with olive oil, lemon, and Mediterranean herbs.',                              '/heart-of-greece/assets/img/grilled-octopus.webp'),
    ('Tiropita',           8.00, 'Golden phyllo pastry filled with a delicious mixture of feta and Greek cheeses.',                               '/heart-of-greece/assets/img/tiropita.webp'),
    ('Fasolada',          10.00, 'Traditional Greek white bean soup with tomatoes, carrots, celery, and olive oil.',                              '/heart-of-greece/assets/img/fasolada.jpg'),
    ('Saganaki',           9.00, 'Pan-fried Greek cheese with a golden crust, served with fresh lemon.',                                          '/heart-of-greece/assets/img/saganaki.jpg'),
    ('Galaktoboureko',     7.00, 'Creamy semolina custard wrapped in crispy phyllo pastry and soaked in citrus syrup.',                           '/heart-of-greece/assets/img/galaktoboureko.jpg'),
    ('Gemista',           13.00, 'Tomatoes and bell peppers stuffed with seasoned rice, herbs, and Mediterranean vegetables.',                    '/heart-of-greece/assets/img/Gemista.jpg');


INSERT INTO users (name, email, password, phone, dietary_preference, favorite_dish, rol) VALUES
    ('Socrates Papadakis',    'socrates@example.com', SHA2('socrates123', 256), AES_ENCRYPT('2112345678',@clave), 'None',        'Moussaka',    'customer'),
    ('Eleni Karagianni',      'eleni@example.com',    SHA2('eleni123', 256),    AES_ENCRYPT('2105551234',@clave), 'Vegetarian',  'Spanakopita', 'customer'),
    ('Nikos Alexiou',         'nikos@example.com',    SHA2('nikos123', 256),    AES_ENCRYPT('6945678901',@clave), 'Vegan',       'Gemista',     'customer'),
    ('Maria Dimitriou',       'maria@example.com',    SHA2('maria123', 256),    AES_ENCRYPT('2310987654',@clave), 'Gluten-Free', 'Greek Salad', 'customer'),
    ('Giorgos Stavrou',       'giorgos@example.com',  SHA2('giorgos123', 256),  AES_ENCRYPT('6971234567',@clave), 'Nut Allergy', 'Souvlaki',    'customer'),
    ('Sofia Papadopoulou',    'sofia@example.com',    SHA2('sofia123', 256),    AES_ENCRYPT('2108889999',@clave), 'None',        NULL,          'customer'),
    ('Mochojojo', 'mocho@gornet.com',    SHA2('admin123', 256),    AES_ENCRYPT('2100000000',@clave), 'None',        NULL,          'admin');

INSERT INTO reservations (id_user, reservation_date, reservation_time, guests, state, notes) VALUES
    (1, '2026-11-20', '14:00:00', 2, 'completed', NULL),
    (2, '2026-11-28', '19:30:00', 4, 'completed', 'Window table'),
    (3, '2026-12-12', '20:00:00', 2, 'pending',   NULL);

INSERT INTO suppliers (name, contact_name, phone, email, category) VALUES
    ('Aegean Meats',       'Kostas Marinos', '6121000001', 'ventas@aegeanmeats.com', 'Meat'),
    ('Olive Grove Market', 'Ana Lopez',      '6121000002', 'pedidos@olivegrove.com', 'Vegetables'),
    ('Delphi Dairy',       'Petros Ioannou', '6121000003', 'contacto@delphidairy.com', 'Dairy');

INSERT INTO payments (id_reservation, amount, method) VALUES
    (1, 30.00, 'card'),
    (2, 38.00, 'cash');
 
-- VISTA =======================================================================================================
CREATE VIEW v_total_earnings AS
SELECT COUNT(p.id_payment)                  AS total_payments,
       COALESCE(SUM(r.guests), 0)           AS total_guests,
       COALESCE(SUM(p.amount), 0)           AS total_earnings,
       COALESCE(AVG(p.amount), 0)           AS average_payment
FROM payments p
JOIN reservations r ON r.id_reservation = p.id_reservation;

-- TRIGGER =======================================================================================================
DELIMITER $$
CREATE TRIGGER t_validar_pago
BEFORE INSERT ON payments
FOR EACH ROW
BEGIN
    DECLARE state2 VARCHAR(20);
 
    SELECT state INTO state2 FROM reservations WHERE id_reservation = NEW.id_reservation;
 
    IF state2 = 'cancelled' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'La reservacion esta cancelada';
    END IF;
END$$
DELIMITER ;

-- PROCEDIMIENTO ALMACENADO =======================================================================================================

DELIMITER $$
CREATE PROCEDURE sp_register_payment(
    IN p_id_reservation INT,
    IN amount2 DECIMAL(10,2),
    IN method2 VARCHAR(10)
)
BEGIN
    DECLARE state2 VARCHAR(20);
 
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;

    START TRANSACTION;
 
    SELECT state INTO state2
    FROM reservations
    WHERE id_reservation = p_id_reservation
    FOR UPDATE;
 
    IF state2 IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'La reservacion no existe';
    END IF;
 
    INSERT INTO payments (id_reservation, amount, method)
    VALUES (p_id_reservation, amount2, method2);
 
    UPDATE reservations SET state = 'completed'
    WHERE id_reservation = p_id_reservation;
 
    COMMIT;
END$$
DELIMITER ;

-- USUARIO =======================================================================================================
CREATE USER IF NOT EXISTS 'app_user'@'localhost' IDENTIFIED BY 'app123';
GRANT SELECT, INSERT, UPDATE, DELETE ON heart_of_greece.products TO 'app_user'@'localhost';
GRANT SELECT, INSERT, UPDATE, DELETE ON heart_of_greece.suppliers TO 'app_user'@'localhost';
GRANT SELECT, INSERT, UPDATE ON heart_of_greece.users TO 'app_user'@'localhost';
GRANT SELECT, INSERT, UPDATE ON heart_of_greece.reservations TO 'app_user'@'localhost';
GRANT SELECT ON heart_of_greece.payments TO 'app_user'@'localhost';
GRANT SELECT ON heart_of_greece.v_total_earnings TO 'app_user'@'localhost';
GRANT EXECUTE ON PROCEDURE heart_of_greece.sp_register_payment TO 'app_user'@'localhost';

CREATE USER IF NOT EXISTS 'customer'@'localhost' IDENTIFIED BY 'customer123';
GRANT SELECT, INSERT, UPDATE, DELETE ON heart_of_greece.products TO 'customer'@'localhost';
FLUSH PRIVILEGES;

-- CONSULTAS DE PRUEBA =======================================================================================================

SELECT * FROM users;
SELECT * FROM products;
SELECT * FROM reservations;
SELECT * FROM suppliers;
SELECT * FROM payments;
SELECT * FROM v_total_earnings;
 
CALL sp_register_payment(3, 26.00, 'card');
SELECT * FROM reservations;
SELECT * FROM v_total_earnings;
 