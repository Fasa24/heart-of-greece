<?php

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    header('Allow: GET');
    responder(['error' => 'Method not allowed'], 405);
}

requerirAdmin();
header('Cache-Control: no-store');

$consultas = [
    'reservations' => 'SELECT r.id_reservation, u.name AS customer, r.reservation_date,
                              r.reservation_time, r.guests, r.state, r.notes
                       FROM reservations r
                       JOIN users u ON u.id_user = r.id_user
                       ORDER BY r.reservation_date DESC, r.reservation_time DESC',
    'payments'     => 'SELECT id_payment, id_reservation, amount, method, date
                       FROM payments
                       ORDER BY id_payment DESC',
    'suppliers'    => 'SELECT id_supplier, name, contact_name, phone, email, category
                       FROM suppliers
                       ORDER BY name',
    'users'        => 'SELECT id_user, name, email,
                              CAST(AES_DECRYPT(phone, :clave) AS CHAR) AS phone,
                              dietary_preference, favorite_dish, rol
                       FROM users
                       ORDER BY id_user',
];

$tabla = $_GET['table'] ?? '';

if (!is_string($tabla) || !isset($consultas[$tabla])) {
    responder(['error' => 'Invalid table'], 422);
}

try {
    $pdo = conectar();

    $stmt = $pdo->prepare($consultas[$tabla]);
    $stmt->execute($tabla === 'users' ? ['clave' => config()['AES_KEY']] : []);

    $respuesta = ['rows' => $stmt->fetchAll()];

    if ($tabla === 'payments') {
        $respuesta['summary'] = $pdo->query('SELECT * FROM v_total_earnings')->fetch();
    }

    responder($respuesta);

} catch (PDOException $e) {
    error_log($e->getMessage());
    responder(['error' => 'Database error'], 500);
}
