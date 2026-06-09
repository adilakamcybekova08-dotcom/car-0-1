<?php

include "db.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: register.html');
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$passwordConfirm = $_POST['password_confirm'] ?? '';

if ($name === '' || $email === '' || $password === '' || $passwordConfirm === '') {
    header('Location: register.html?error=required');
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: register.html?error=email');
    exit;
}

if ($password !== $passwordConfirm) {
    header('Location: register.html?error=password');
    exit;
}

$check = $conn->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
if (!$check) {
    header('Location: register.html?error=database');
    exit;
}

$check->bind_param('s', $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    $check->close();
    header('Location: register.html?error=duplicate');
    exit;
}

$check->close();

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$stmt = $conn->prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');

if (!$stmt) {
    header('Location: register.html?error=database');
    exit;
}

$stmt->bind_param('sss', $name, $email, $hashedPassword);

if ($stmt->execute()) {
    $stmt->close();
    header('Location: register.html?success=1');
    exit;
}

$stmt->close();
header('Location: register.html?error=database');
exit;
?>