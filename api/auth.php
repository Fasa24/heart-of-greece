<?php

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

iniciarSesion();

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    header('Cache-Control: no-store');

    if (empty($_SESSION['id_user'])) {
        responder(['logged_in' => false]);
    }

    responder([
        'logged_in' => true,
        'id' => (int) $_SESSION['id_user'],
        'name' => $_SESSION['name'],
        'rol' => $_SESSION['rol'],
    ]);
}

if ($method === 'POST') {
    try {
        $input = leerJson();

        $email = strtolower(trim((string) ($input['email'] ?? '')));
        $password = (string) ($input['password'] ?? '');

        if ($email === '' || $password === '') {
            responder(['error' => 'Email and password are required.'], 422);
        }

        $pdo = conectar();

        $stmt = $pdo->prepare(
            'SELECT id_user, name, password, rol FROM users WHERE email = :email'
        );
        $stmt->execute(['email' => $email]);
        $user = $stmt->fetch();

        if (!$user || !hash_equals($user['password'], hash('sha256', $password))) {
            responder(['error' => 'Invalid email or password.'], 401);
        }

        session_regenerate_id(true);

        $_SESSION['id_user'] = (int) $user['id_user'];
        $_SESSION['name'] = $user['name'];
        $_SESSION['rol'] = $user['rol'];

        responder([
            'logged_in' => true,
            'id' => (int) $user['id_user'],
            'name' => $user['name'],
            'rol' => $user['rol'],
        ]);

    } catch (PDOException $e) {
        error_log($e->getMessage());
        responder(['error' => 'Database error'], 500);
    }
}

if ($method === 'DELETE') {
    $_SESSION = [];

    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            $params['secure'],
            $params['httponly']
        );
    }

    session_destroy();
    http_response_code(204);
    exit;
}

header('Allow: GET, POST, DELETE');
responder(['error' => 'Method not allowed'], 405);