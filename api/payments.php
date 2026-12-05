<?php

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    responder(['error' => 'Method not allowed'], 405);
}

requerirAdmin();

$input = leerJson();
$reservation = filter_var($input['id_reservation'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
$amount = $input['amount'] ?? null;
$method = $input['method'] ?? '';

if ($reservation === false) {
    responder(['error' => 'Please choose a reservation.'], 422);
}
if (!is_numeric($amount) || $amount <= 0 || $amount > 99999999) {
    responder(['error' => 'Amount must be a positive number.'], 422);
}
if (!in_array($method, ['cash', 'card'], true)) {
    responder(['error' => 'Invalid payment method.'], 422);
}

try {
    $pdo = conectar();

    // El procedimiento hace la transacción; el trigger valida la reservación
    $stmt = $pdo->prepare('CALL sp_register_payment(:id, :amount, :method)');
    $stmt->execute(['id' => $reservation, 'amount' => $amount, 'method' => $method]);

    responder(['message' => 'Payment registered'], 201);

} catch (PDOException $e) {
    if (($e->errorInfo[0] ?? '') === '45000') {
        responder(['error' => $e->errorInfo[2]], 409);
    }
    if (($e->errorInfo[1] ?? 0) === 1062) {
        responder(['error' => 'This reservation is already paid.'], 409);
    }
    error_log($e->getMessage());
    responder(['error' => 'Database error'], 500);
}
