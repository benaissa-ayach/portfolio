<?php

declare(strict_types=1);

const MAX_BODY_BYTES = 65536;
const RATE_WINDOW = 600;
const RATE_PER_WINDOW = 5;
const FIELD_LIMITS = ['name' => 100, 'email' => 254, 'subject' => 150, 'message' => 5000];

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Vary: Origin');

$method = $_SERVER['REQUEST_METHOD'] ?? '';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if ($origin !== '') {
    if (!allowedOrigin($origin)) {
        respond(403, 'forbidden_origin');
    }

    header('Access-Control-Allow-Origin: ' . $origin);
}

if ($method === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    http_response_code(204);
    exit;
}

if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    respond(405, 'invalid_request');
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0]));
if ($contentType !== 'application/json') {
    respond(400, 'invalid_request');
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) {
    respond(413, 'invalid_request');
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($raw === false || $raw === '') {
    respond(400, 'invalid_request');
}

if (strlen($raw) > MAX_BODY_BYTES) {
    respond(413, 'invalid_request');
}

try {
    $payload = json_decode($raw, false, 8, JSON_THROW_ON_ERROR);
} catch (JsonException) {
    respond(400, 'invalid_request');
}

if (!is_object($payload)) {
    respond(400, 'invalid_request');
}

$input = get_object_vars($payload);
if (array_key_exists('website', $input) && $input['website'] !== '') {
    respond(200, 'sent');
}

$fields = [];
$errors = [];
foreach (FIELD_LIMITS as $key => $limit) {
    if (!array_key_exists($key, $input)) {
        $errors[$key] = 'required';
        continue;
    }

    if (!is_string($input[$key])) {
        $errors[$key] = 'invalid';
        continue;
    }

    $value = preg_replace('/^\s+|\s+$/u', '', $input[$key]);
    if ($value === '') {
        $errors[$key] = 'required';
        continue;
    }

    if (preg_match_all('/./us', $value) > $limit) {
        $errors[$key] = 'length';
        continue;
    }

    $controls = $key === 'message' ? '/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/' : '/[\x00-\x1F\x7F]/';
    if (preg_match($controls, $input[$key]) || ($key === 'email' && !validEmail($value))) {
        $errors[$key] = 'invalid';
        continue;
    }

    $fields[$key] = str_replace(["\r\n", "\r"], "\n", $value);
}

if ($errors !== []) {
    respond(422, 'invalid_fields', $errors);
}

try {
    $storage = storageDirectory();
    $retryAfter = reserveSubmission($storage, $_SERVER['REMOTE_ADDR'] ?? 'unknown');
    if ($retryAfter > 0) {
        header('Retry-After: ' . $retryAfter);
        respond(429, 'rate_limited');
    }

    deliverMessage($storage, $fields);
} catch (Throwable) {
    error_log('Portfolio contact service could not process a submission. Check its storage and mail configuration.');
    respond(503, 'delivery_unavailable');
}

respond(200, 'sent');

function respond(int $status, string $code, array $fields = []): never
{
    http_response_code($status);
    $response = ['ok' => $status < 400, 'code' => $code];
    if ($fields !== []) {
        $response['fields'] = $fields;
    }
    echo json_encode($response);
    exit;
}

function config(string $key, string $fallback = ''): string
{
    $value = getenv($key);
    return $value === false ? $fallback : trim($value);
}

function allowedOrigin(string $origin): bool
{
    if (!preg_match('~\Ahttps?://(?:[a-z0-9.-]+|\[[0-9a-f:]+\])(?::[0-9]+)?\z~i', $origin)) {
        return false;
    }

    $https = isset($_SERVER['HTTPS']) && !in_array(strtolower((string) $_SERVER['HTTPS']), ['off', ''], true);
    $sameOrigin = ($https ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? '');
    $allowed = array_map('trim', explode(',', config('CONTACT_ALLOWED_ORIGINS')));

    return strcasecmp($sameOrigin, $origin) === 0 || in_array($origin, $allowed, true);
}

function validEmail(string $email): bool
{
    return strlen($email) <= 254 && !preg_match('/[\x00-\x1F\x7F]/', $email)
        && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function storageDirectory(): string
{
    $directory = config('CONTACT_STORAGE_DIR');
    if ($directory === '' && PHP_SAPI === 'cli-server') {
        $id = substr(hash('sha256', __DIR__), 0, 12);
        $directory = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'portfolio-contact-' . $id;
        if (!is_dir($directory) && !@mkdir($directory, 0700) && !is_dir($directory)) {
            throw new RuntimeException('Could not create local storage.');
        }
    }

    $storage = $directory === '' ? false : realpath($directory);
    $public = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($storage === false || $public === false || !is_dir($storage) || !is_writable($storage)) {
        throw new RuntimeException('Private storage is unavailable.');
    }

    $storagePath = rtrim(str_replace('\\', '/', $storage), '/') . '/';
    $publicPath = rtrim(str_replace('\\', '/', $public), '/') . '/';
    if (PHP_OS_FAMILY === 'Windows') {
        $storagePath = strtolower($storagePath);
        $publicPath = strtolower($publicPath);
    }

    if (str_starts_with($storagePath, $publicPath)) {
        throw new RuntimeException('Contact storage must be outside the document root.');
    }

    return $storage;
}

function reserveSubmission(string $directory, string $ip): int
{
    $lock = @fopen($directory . '/rate-limit.lock', 'c');
    if ($lock === false) {
        throw new RuntimeException('Could not open the rate limiter.');
    }

    try {
        if (!flock($lock, LOCK_EX)) {
            throw new RuntimeException('Could not lock the rate limiter.');
        }

        $statePath = $directory . '/rate-limit.json';
        $state = [];
        if (is_file($statePath)) {
            $storedState = @file_get_contents($statePath);
            $state = $storedState === false ? null : json_decode($storedState, true, 8, JSON_THROW_ON_ERROR);
            if (!is_array($state)) {
                throw new RuntimeException('Could not read the rate limiter.');
            }
        }

        $now = time();
        $cutoff = $now - RATE_WINDOW;
        foreach ($state as $key => $timestamps) {
            $active = array_values(array_filter($timestamps, static fn ($time) => is_int($time) && $time > $cutoff));
            if ($active === []) {
                unset($state[$key]);
            } else {
                $state[$key] = $active;
            }
        }

        $key = hash('sha256', $ip);
        $attempts = $state[$key] ?? [];
        if (count($attempts) >= RATE_PER_WINDOW) {
            return max(1, $attempts[0] + RATE_WINDOW - $now);
        }

        $attempts[] = $now;
        $state[$key] = $attempts;
        writeRateState($directory, $statePath, json_encode($state, JSON_THROW_ON_ERROR));
        return 0;
    } finally {
        fclose($lock);
    }
}

function writeRateState(string $directory, string $path, string $data): void
{
    $temp = @tempnam($directory, 'rate-');
    if ($temp === false) {
        throw new RuntimeException('Could not prepare rate limiter storage.');
    }

    try {
        if (@file_put_contents($temp, $data) !== strlen($data) || !@rename($temp, $path)) {
            throw new RuntimeException('Could not save the rate limiter.');
        }
    } finally {
        if (is_file($temp)) {
            @unlink($temp);
        }
    }
}

function deliverMessage(string $directory, array $fields): void
{
    $transport = config('CONTACT_TRANSPORT', 'mail');
    if ($transport === 'file' && PHP_SAPI === 'cli-server') {
        $record = json_encode(['receivedAt' => gmdate(DATE_ATOM)] + $fields, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR) . "\n";
        if (@file_put_contents($directory . '/messages.jsonl', $record, FILE_APPEND | LOCK_EX) !== strlen($record)) {
            throw new RuntimeException('Could not record the local message.');
        }
        return;
    }

    $from = config('CONTACT_FROM');
    $to = config('CONTACT_TO', 'benaissaayach13@gmail.com');
    if ($transport !== 'mail' || !validEmail($from) || !validEmail($to) || !is_callable('mail')) {
        throw new RuntimeException('Mail delivery is not configured.');
    }

    $text = "From: {$fields['name']} <{$fields['email']}>\n"
        . "Subject: {$fields['subject']}\n\n{$fields['message']}\n";
    $headers = [
        'From' => $from,
        'Reply-To' => $fields['email'],
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];

    if (!@mail($to, 'Portfolio contact form', chunk_split(base64_encode($text)), $headers)) {
        throw new RuntimeException('The mail server rejected the message.');
    }
}
