DROP DATABASE IF EXISTS heart_of_greece;
CREATE DATABASE heart_of_greece;

USE heart_of_greece;

-- TABLES

CREATE TABLE products (
    id_product            INT(11)       NOT NULL AUTO_INCREMENT,
    name                  VARCHAR(100)  NOT NULL,
    price                 DECIMAL(8,2)  NOT NULL,
    description           TEXT          NOT NULL,
    image                 VARCHAR(255)  NOT NULL DEFAULT '',
    PRIMARY KEY (id_product)
) ENGINE=InnoDB;


CREATE TABLE users (
    id_user              INT(11)       NOT NULL AUTO_INCREMENT,
    name                 VARCHAR(100)  NOT NULL,
    email                VARCHAR(150)  NOT NULL,
    password             CHAR(40)      NOT NULL,
    phone                CHAR(10)      NOT NULL,
    dietary_preference   ENUM('Vegetarian', 'Vegan', 'Gluten-Free', 'Nut Allergy', 'None')
                                       NOT NULL DEFAULT 'None',
    favorite_dish        VARCHAR(100)  NULL DEFAULT NULL,
    rol                  ENUM('customer', 'admin')
                                       NOT NULL DEFAULT 'customer',
    PRIMARY KEY (id_user),
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE reservations (
    id_reservation       INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    id_user              INT NOT NULL,
    reservation_date     DATE NOT NULL,
    reservation_time     TIME NOT NULL,
    guests               INT NOT NULL,
    state                ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
    notes                VARCHAR(255) NULL,

    FOREIGN KEY (id_user) REFERENCES users (id_user)
) ENGINE=InnoDB;

-- INITIAL DATA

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
    ('Socrates Papadakis',    'socrates@example.com', SHA('socrates123'), '2112345678', 'None',        'Moussaka',    'customer'),
    ('Eleni Karagianni',      'eleni@example.com',    SHA('eleni123'),    '2105551234', 'Vegetarian',  'Spanakopita', 'customer'),
    ('Nikos Alexiou',         'nikos@example.com',    SHA('nikos123'),    '6945678901', 'Vegan',       'Gemista',     'customer'),
    ('Maria Dimitriou',       'maria@example.com',    SHA('maria123'),    '2310987654', 'Gluten-Free', 'Greek Salad', 'customer'),
    ('Giorgos Stavrou',       'giorgos@example.com',  SHA('giorgos123'),  '6971234567', 'Nut Allergy', 'Souvlaki',    'customer'),
    ('Sofia Papadopoulou',    'sofia@example.com',    SHA('sofia123'),    '2108889999', 'None',        NULL,          'customer'),
    ('Mochojojo', 'mocho@gornet.com',    SHA('admin123'),    '2100000000', 'None',        NULL,          'admin');

-- TEST QUERIES

SELECT * FROM products;
SELECT id_user, name, email, rol FROM users;