<?php

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    responder(['error' => 'Method not allowed'], 405);
}

function validarReservacion(array $input): array {
    $email = strtolower(trim((string) ($input['email'] ?? '')));
    $date = trim((string) ($input['date'] ?? ''));
    $time = trim((string) ($input['time'] ?? ''));
    $guests = $input['guests'] ?? null;
    $notes = trim((string) ($input['notes'] ?? ''));

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        responder(['error' => 'Please enter a valid email address.', 'field' => 'email'], 422);
    }

    $parsed = DateTime::createFromFormat('Y-m-d', $date);

    if (!$parsed || $parsed->format('Y-m-d') !== $date) {
        responder(['error' => 'Please choose a valid date.', 'field' => 'date'], 422);
    }

    if ($date < date('Y-m-d')) {
        responder(['error' => 'The date cannot be in the past.', 'field' => 'date'], 422);
    }

    if (!preg_match('/^([01][0-9]|2[0-3]):[0-5][0-9]$/', $time)) {
        responder(['error' => 'Please choose a valid time.', 'field' => 'time'], 422);
    }

    $guests = filter_var($guests, FILTER_VALIDATE_INT, [
        'options' => ['min_range' => 1, 'max_range' => 20],
    ]);

    if ($guests === false) {
        responder(['error' => 'Guests must be a number between 1 and 20.', 'field' => 'guests'], 422);
    }

    if (mb_strlen($notes) > 255) {
        responder(['error' => 'Notes must not exceed 255 characters.', 'field' => 'notes'], 422);
    }

    return [
        'email' => $email,
        'date' => $date,
        'time' => $time . ':00',
        'guests' => $guests,
        'notes' => $notes === '' ? null : $notes,
    ];
}

try {
    $pdo = conectar();

    $input = leerJson();
    $reservation = validarReservacion($input);

    $stmt = $pdo->prepare('SELECT id_user FROM users WHERE email = :email');
    $stmt->execute(['email' => $reservation['email']]);
    $user = $stmt->fetch();

    if (!$user) {
        responder([
            'error' => 'No account found with this email. Please register first.',
            'field' => 'email',
        ], 404);
    }

    $stmt = $pdo->prepare(
        'INSERT INTO reservations
            (id_user, reservation_date, reservation_time, guests, notes)
         VALUES
            (:id_user, :reservation_date, :reservation_time, :guests, :notes)'
    );
    $stmt->execute([
        'id_user' => (int) $user['id_user'],
        'reservation_date' => $reservation['date'],
        'reservation_time' => $reservation['time'],
        'guests' => $reservation['guests'],
        'notes' => $reservation['notes'],
    ]);

    responder([
        'id' => (int) $pdo->lastInsertId(),
        'date' => $reservation['date'],
        'time' => substr($reservation['time'], 0, 5),
        'guests' => $reservation['guests'],
        'state' => 'pending',
    ], 201);

} catch (PDOException $e) {

    error_log($e->getMessage());

    responder(['error' => 'Database error'], 500);
}