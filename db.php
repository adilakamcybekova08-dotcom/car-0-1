<?php

$conn = new mysqli(
    "localhost",
    "root",
    ""
);

if ($conn->connect_error) {
    http_response_code(500);
    die("Базага туташкан жок");
}

$conn->set_charset("utf8mb4");

if (!$conn->query("CREATE DATABASE IF NOT EXISTS autolux CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")) {
    http_response_code(500);
    die("Базаны түзүү мүмкүн болгон жок");
}

if (!$conn->select_db("autolux")) {
    http_response_code(500);
    die("Базаны тандоо мүмкүн болгон жок");
}

$conn->query("CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(190) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
?>