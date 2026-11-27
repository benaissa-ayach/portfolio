<?php

declare(strict_types=1);

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
if ($path === '/api/contact.php') {
    require __DIR__ . '/contact.php';
    return true;
}

return false;
