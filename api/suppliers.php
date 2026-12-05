<?php

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    responder(['error' => 'Method not allowed'], 405);
}

requerirAdmin();

$input = leerJson();
$supplier = [];

foreach (['name', 'contact_name', 'phone', 'email', 'category'] as $campo) {
    $supplier[$campo] = trim((string) ($input[$campo] ?? ''));
}

if (mb_strlen($supplier['name']) < 3 || mb_strlen($supplier['name']) > 100) {
    responder(['error' => 'Name must have between 3 and 100 characters.'], 422);
}
if (mb_strlen($supplier['contact_name']) > 100) {
    responder(['error' => 'Contact name is too long.'], 422);
}
if (!preg_match('/^[0-9]{10}$/', $supplier['phone'])) {
    responder(['error' => 'Phone number must contain exactly 10 digits.'], 422);
}
if (!filter_var($supplier['email'], FILTER_VALIDATE_EMAIL) || strlen($supplier['email']) > 150) {
    responder(['error' => 'Please enter a valid email address.'], 422);
}
if ($supplier['category'] === '' || mb_strlen($supplier['category']) > 50) {
    responder(['error' => 'Category is required (max. 50 characters).'], 422);
}

$supplier['contact_name'] = $supplier['contact_name'] ?: null;

try {
    $pdo = conectar();

    $stmt = $pdo->prepare(
        'INSERT INTO suppliers (name, contact_name, phone, email, category)
         VALUES (:name, :contact_name, :phone, :email, :category)'
    );
    $stmt->execute($supplier);

    responder(['id' => (int) $pdo->lastInsertId(), 'name' => $supplier['name']], 201);

} catch (PDOException $e) {
    if (($e->errorInfo[1] ?? 0) === 1062) {
        responder(['error' => 'This email is already registered.'], 409);
    }
    error_log($e->getMessage());
    responder(['error' => 'Database error'], 500);
}
