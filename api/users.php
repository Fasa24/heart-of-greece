<?php

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    responder(['error' => 'Method not allowed'], 405);
}

function validarUsuario(array $input): array {
    $name = trim((string) ($input['name'] ?? ''));
    $email = strtolower(trim((string) ($input['email'] ?? '')));
    $password = (string) ($input['password'] ?? '');
    $phone = trim((string) ($input['phone'] ?? ''));
    $diet = (string) ($input['dietary_preference'] ?? 'None');
    $favorite = trim((string) ($input['favorite_dish'] ?? ''));

    $dietas = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Nut Allergy', 'None'];

    if (mb_strlen($name) < 3 || mb_strlen($name) > 100) {
        responder(['error' => 'Full name must have between 3 and 100 characters.', 'field' => 'fullName'], 422);
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 150) {
        responder(['error' => 'Please enter a valid email address.', 'field' => 'email'], 422);
    }

    if (strlen($password) < 8) {
        responder(['error' => 'Password must be at least 8 characters long.', 'field' => 'password'], 422);
    }

    if (!preg_match('/^[0-9]{10}$/', $phone)) {
        responder(['error' => 'Phone number must contain exactly 10 digits.', 'field' => 'phone'], 422);
    }

    if (!in_array($diet, $dietas, true)) {
        responder(['error' => 'Invalid dietary preference.', 'field' => 'diet'], 422);
    }

    if (mb_strlen($favorite) > 100) {
        responder(['error' => 'Favorite dish must not exceed 100 characters.', 'field' => 'favoriteDish'], 422);
    }

    return [
        'name' => $name,
        'email' => $email,
        'password' => hash('sha256', $password),
        'phone' => $phone,
        'dietary_preference' => $diet,
        'favorite_dish' => $favorite === '' ? null : $favorite,
        'rol' => 'customer',
    ];
}

try {
    $pdo = conectar();

    $input = leerJson();
    $user = validarUsuario($input);

    $stmt = $pdo->prepare(
        'INSERT INTO users
            (name, email, password, phone, dietary_preference, favorite_dish, rol)
         VALUES
            (:name, :email, :password, AES_ENCRYPT(:phone, :clave), :dietary_preference, :favorite_dish, :rol)'
    );
    $stmt->execute($user + ['clave' => config()['AES_KEY']]);

    responder([
        'id' => (int) $pdo->lastInsertId(),
        'name' => $user['name'],
        'email' => $user['email'],
        'rol' => $user['rol'],
    ], 201);

} catch (PDOException $e) {

    if (($e->errorInfo[1] ?? 0) === 1062) {
        responder(['error' => 'This email is already registered.', 'field' => 'email'], 409);
    }

    error_log($e->getMessage());

    responder(['error' => 'Database error'], 500);
}